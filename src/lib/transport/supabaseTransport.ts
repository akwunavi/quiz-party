// ═══ RoomTransport поверх Supabase — сегодняшний код, перенесённый как есть ═══
//
// Никакой новой логики. Каждый метод — это ровно тот запрос, что раньше
// стоял прямо в gameActions.ts/hooks/*.ts/blitzApi.ts и т.д., просто
// собранный в одном файле. `onConflict` скопирован дословно из живого кода
// (см. комментарий у types.ts) — НЕ трогать без сверки с реальным
// уникальным индексом в supabase/migrations.
//
// Все методы идут через `withNetResilience` (таймаут + один ретрай на
// сетевую ошибку), НЕ через `callTransport`/actionStatus: часть операций
// вызывается автопереходами и фоновыми проверками (patchSession — из
// таймеров и авто-раскрытия ответа, patchAnswer — из автопроверки на
// HostScreen, heartbeat — раз в 5 сек с телефона игрока), а не только по
// клику ведущего. Если завести их в общую шину статуса, индикатор «идёт
// запрос»/«нет связи» на проекторе и в админке замигает на каждом таком
// фоновом вызове — это уже видимое изменение поведения экрана, которого в
// этом шаге НЕТ. Явные действия ведущего (кнопки в AdminPage.tsx) как и
// раньше сами оборачивают вызов в `runAction` на своей стороне — это не
// менялось. `callTransport` в net.ts остаётся точкой, через которую можно
// подключить статус-бар точечно для новых write-путей в будущем.
import { ScoreConflict } from './scoreConflict'
import { supabase } from '../supabase'
import { withNetResilience } from './net'
import { device } from './teamDevice'
import { matchesReceipt } from './answerReceipt'
import type { Answer, GameState, Team } from '../../types/quiz'
import type { BlitzState } from '../blitzState'
import type {
  AnswerPatch, AnswerUpsert, CasResult, DeleteAnswersBy, RoomTransport, SessionPatch, TeamPatch,
  TeamUpsert,
} from './types'

export const supabaseTransport: RoomTransport = {
  async readSession(roomId) {
    if (!roomId) return null
    // Бросаем на error, как listTeams/listAnswers ниже — иначе временный
    // сбой сети (не смертельная сетевая ошибка внутри withNetResilience,
    // а обычный ответ Supabase вида {data:null, error:{...}}) неотличим от
    // «комнаты не существует», и поллинг обнуляет gameState. useGameState
    // тогда рисует «Загрузка…», HostScreen размонтирует текущую фазу
    // целиком — отсюда мигание экрана и перезапуск музыки/таймера
    // посреди игры на ровном месте, без всякого реального обрыва игры.
    const { data, error } = await withNetResilience(signal =>
      supabase.from('game_sessions').select('*').eq('id', roomId).abortSignal(signal).maybeSingle())
    if (error) throw error
    return (data as GameState) ?? null
  },

  async patchSession(roomId, patch: SessionPatch) {
    await withNetResilience(async signal => {
      const { error } = await supabase.from('game_sessions')
        .update(patch as never).eq('id', roomId).abortSignal(signal)
      if (error) throw error
    })
  },

  // 9.60 (миграция 0014, HANDOFF §3bw): защищённая запись через триггер
  // state_rev. Ретрай внутри withNetResilience: если первый запрос
  // физически прошёл на сервере, а ответ потерялся в пути, повторный
  // запрос увидит конфликт версии (0 строк, current уже на новой версии).
  //
  // ⚠ ПОПРАВКА (ревью 9.62, HANDOFF §3bx, находка 7): предыдущая версия
  // этого комментария утверждала, что вызывающий (updateMelodyBag)
  // «корректно поймёт это как уже применённое» — это НЕВЕРНО. `fn`
  // идемпотентна по контракту и на уже применённом состоянии вернёт
  // `null` → итог `skipped` → `melodyClick` бросает «кнопка устарела»,
  // хотя действие реально прошло. Ведущий увидит безобидную ложную
  // ошибку вместо тихого дубликата записи — это НЕ то же самое, что
  // «корректно поймёт». Дешёвого способа отличить «конфликт из-за
  // чужого действия» от «конфликт из-за собственного повторного запроса»
  // не нашли — оставлено как есть: ложная ошибка безопаснее тихого дубля.
  async casSession(roomId, expectedRev, patch: SessionPatch): Promise<CasResult> {
    return await withNetResilience(async signal => {
      const { data, error } = await supabase.from('game_sessions')
        .update(patch as never).eq('id', roomId).eq('state_rev', expectedRev)
        .abortSignal(signal).select('state_rev')
      if (error) throw error
      const rows = (data as { state_rev: number }[] | null) ?? []
      if (rows.length > 0) return { ok: true, stateRev: rows[0].state_rev }

      // 0 строк: либо версия реально другая (обычный конфликт CAS), либо
      // RLS молча не пустил запись под условием доступа (Supabase на это
      // не отвечает ошибкой — просто не находит строк). Отличаем по тому,
      // совпадает ли версия у СВЕЖЕ прочитанной строки с той, что мы ждали.
      const { data: cur, error: readErr } = await supabase.from('game_sessions')
        .select('*').eq('id', roomId).abortSignal(signal).maybeSingle()
      if (readErr) throw readErr
      const current = (cur as GameState) ?? null
      if (current?.state_rev === expectedRev) {
        throw new Error('запись состояния не прошла: у этого входа нет прав на комнату — войдите заново')
      }
      return { ok: false, current }
    })
  },

  async serverNow() {
    const { data, error } = await supabase.rpc('server_now')
    if (error) throw error
    const ms = Date.parse(String(data))
    if (!Number.isFinite(ms)) throw new Error('server_now: непонятный ответ')
    return ms
  },

  async listTeams(gameId) {
    // Бросаем на error (а не молча отдаём []): хук useTeams различает
    // «пришёл пустой список» (перезаписать состояние) и «запрос не
    // получился» (оставить прежний список, как было в коде до переноса,
    // где на это же решение работала проверка `if (data)`).
    const { data, error } = await withNetResilience(signal =>
      supabase.from('teams').select('*').eq('game_id', gameId).abortSignal(signal))
    if (error) throw error
    return (data as Team[]) ?? []
  },

  async upsertTeam(row: TeamUpsert) {
    // 10.80: идентичность — id (миграция 0020 снимает unique(name)); без id —
    // всегда новая строка, по имени команды не склеиваем.
    const { data, error } = await withNetResilience(signal => row.id
      ? supabase.from('teams').upsert(row as never, { onConflict: 'id' })
        .abortSignal(signal).select().single()
      : supabase.from('teams').insert(row as never)
        .abortSignal(signal).select().single())
    if (error) throw error
    return data as Team
  },

  async patchTeam(id, patch: TeamPatch) {
    await withNetResilience(async signal => {
      const { error } = await supabase.from('teams').update(patch as never)
        .eq('id', id).abortSignal(signal)
      if (error) throw error
    })
  },

  async deleteTeam(id) {
    await withNetResilience(async signal => {
      const { error } = await supabase.from('teams').delete().eq('id', id).abortSignal(signal)
      if (error) throw error
    })
  },

  async listAnswers(gameId, roundNumber, teamId) {
    // Тот же смысл, что у listTeams выше: error бросаем, чтобы хук мог
    // оставить прежние ответы вместо того, чтобы затереть их пустым списком.
    const { data, error } = await withNetResilience(signal => {
      let q = supabase.from('answers').select('*').eq('game_id', gameId)
      if (roundNumber !== undefined) q = q.eq('round_number', roundNumber)
      if (teamId) q = q.eq('team_id', teamId)
      return q.abortSignal(signal)
    })
    if (error) throw error
    const rows = (data as Answer[]) ?? []
    if (rows.length < 1000) return rows
    // При множестве правок в «Шпионе» в игре бывает больше лимита PostgREST.
    // Перечитываем с устойчивым порядком, чтобы не потерять итоговые строки.
    const all: Answer[] = []
    for (;;) {
      const page = await withNetResilience(signal => {
        let q = supabase.from('answers').select('*').eq('game_id', gameId)
        if (roundNumber !== undefined) q = q.eq('round_number', roundNumber)
        if (teamId) q = q.eq('team_id', teamId)
        return q.order('created_at').order('id').range(all.length, all.length + 999).abortSignal(signal)
      })
      if (page.error) throw page.error
      const part = (page.data as Answer[]) ?? []
      all.push(...part)
      if (part.length < 1000) return all
    }
  },

  async playerSheet(game, round, team, race) {
    const { data, error } = await withNetResilience(signal =>
      supabase.rpc('team_sheet', { ...device(game, team), r: round, race }).abortSignal(signal))
    if (error) throw error
    if (!Array.isArray(data?.rows) || (race && !Array.isArray(data.counts))) throw Error('Нет данных команды')
    return { rows: data.rows as Answer[], counts: data.counts ?? [] }
  },

  async submitAnswer(row) {
    return withNetResilience(async signal => {
      const { data, error } = await supabase.rpc('team_submit', {
        ...device(row.game_id, row.team_id), r: row.round_number,
        ref: row.question_ref, reply: row.answer_text,
        points: row.stake ?? null, set_points: row.stake !== undefined,
      }).abortSignal(signal)
      if (error?.code === 'QS001') throw Object.assign(new Error(error.message), { name: 'SprintClosed' })
      if (error) throw error
      return !!data && matchesReceipt(row, data as AnswerUpsert)
    })
  },

  async upsertAnswers(rows: AnswerUpsert[], guard) {
    if (guard) {
      const row = rows[0]
      if (rows.length !== 1) throw new ScoreConflict()
      const a = guard.expected
      if (a) {
        if (row.game_id !== a.game_id || row.team_id !== a.team_id || row.round_number !== a.round_number
          || row.question_ref !== a.question_ref) throw new ScoreConflict()
        const { answer_text, stake, is_correct, updated_at } = row
        return supabaseTransport.patchAnswer(a.id, { answer_text, stake, is_correct, updated_at }, { expected: a })
      }
      // Первый ввод. Уникальный индекс не даст затереть параллельную вставку.
      return withNetResilience(async signal => {
        const { error } = await supabase.from('answers').insert(row as never).abortSignal(signal)
        if (error?.code === '23505') throw new ScoreConflict()
        if (error) throw error
      })
    }
    await withNetResilience(async signal => {
      const { error } = await supabase.from('answers')
        .upsert(rows as never, { onConflict: 'team_id,question_ref' }).abortSignal(signal)
      if (error?.code === 'QS001') throw Object.assign(new Error(error.message), { name: 'SprintClosed' })
      if (error) throw error
    })
  },

  async patchAnswer(id, patch: AnswerPatch, options) {
    await withNetResilience(async signal => {
      const update = supabase.from('answers').update(patch as never).eq('id', id)
      const a = options?.expected
      if (a) {
        if (a.id !== id) throw new ScoreConflict()
        update.eq('game_id', a.game_id).eq('team_id', a.team_id).eq('question_ref', a.question_ref)
          .eq('round_number', a.round_number)
        // accepted_at меняется вместе с текстом. Не отправляем текст ответа в URL.
        for (const key of ['updated_at', 'accepted_at', 'is_correct', 'stake'] as const) {
          const value = a[key]
          if (value == null) update.is(key, null)
          else update.eq(key, value)
        }
        const { data, error } = await update.select('id').abortSignal(signal)
        if (error) throw error
        if (data?.length !== 1) throw new ScoreConflict()
        return
      }
      if (options?.onlyUngraded) update.is('is_correct', null)
      const { error } = await update.abortSignal(signal)
      if (error) throw error
    })
  },

  async deleteAnswers(by: DeleteAnswersBy) {
    return await withNetResilience(async signal => {
      if ('game_id' in by) {
        await supabase.from('answers').delete().eq('game_id', by.game_id).abortSignal(signal)
        const { count } = await supabase.from('answers')
          .select('id', { count: 'exact', head: true }).eq('game_id', by.game_id).abortSignal(signal)
        return count ?? 0
      }
      await supabase.from('answers').delete().in('team_id', by.team_id_in).abortSignal(signal)
      const { count } = await supabase.from('answers')
        .select('id', { count: 'exact', head: true }).in('team_id', by.team_id_in).abortSignal(signal)
      return count ?? 0
    })
  },

  async readBlitz(gameId, roundNumber) {
    // Та же поправка, что у readSession выше: бросаем на error вместо
    // молчаливого null — иначе временный сбой сети на одном тике поллинга
    // (blitzApi.ts createPollLoop) обнулял state, компонент блица/мелодии
    // перемонтировался на пустом месте и трек начинал играть заново.
    const { data, error } = await withNetResilience(signal =>
      supabase.from('blitz_state').select('state')
        .eq('game_id', gameId).eq('round_number', roundNumber).abortSignal(signal).maybeSingle())
    if (error) throw error
    const st = (data as { state?: BlitzState } | null)?.state
    return st && Array.isArray(st.order) ? st : null
  },

  async writeBlitz(gameId, roundNumber, state, createOnly) {
    await withNetResilience(async signal => {
      const { error } = await supabase.from('blitz_state').upsert({
        game_id: gameId, round_number: roundNumber,
        state, updated_at: new Date().toISOString(),
      }, { onConflict: 'game_id,round_number', ...(createOnly && { ignoreDuplicates: true }) }).abortSignal(signal)
      if (error) throw error
    })
  },

  async markQuestionShown(row) {
    // Не блокирует игру, если не записалось — тайминг это аналитика,
    // а не то, без чего раунд не может продолжаться (см. gameActions.ts
    // startTimer до переноса).
    try {
      await withNetResilience(async signal => {
        const { error } = await supabase.from('question_shown').upsert({
          game_id: row.gameId, round_number: row.roundNumber,
          question_ref: row.questionRef, shown_at: row.shownAt,
        }, { onConflict: 'game_id,question_ref' }).abortSignal(signal)
        if (error) throw error
      })
    } catch (err) {
      console.error('время показа вопроса не записалось', err)
    }
  },

  async setPackStatus(packId, status) {
    await withNetResilience(async signal => {
      const { error } = await supabase.from('packs').update({ status })
        .eq('id', packId).abortSignal(signal)
      if (error) throw error
    })
  },
}
