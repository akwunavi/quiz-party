// ═══ Заливка локальной игры (шаг 6/Part B) обратно в облако ═══
//
// Шаг 7 плана офлайн-устойчивости (issue #4/#5). Локальный сервер бара
// отдаёт весь прогон игры одним снимком (`GET /api/export` на
// `local-server/server.mjs`, скачивается со страницы `/local` как файл).
// Здесь — приёмная сторона: облачная админка читает этот файл и
// воспроизводит его в Supabase через тот же `RoomTransport`, что и обычная
// игра (см. `src/lib/transport/types.ts`).
//
// Заливка ОДНОСТОРОННЯЯ и РУЧНАЯ: ведущий сам выбирает файл, видит сводку
// и подтверждает. Автомерджа нет — если в облаке параллельно что-то
// записалось, разбирается ведущий глазами, не код.
//
// ВАЖНО про id команд (10.80). Команды заливаются с ЛОКАЛЬНЫМ id — повторная
// заливка того же файла идемпотентна (та же строка), а две команды с одним
// названием не склеиваются. Карта локальный id → облачный id оставлена на
// случай, если облако вернёт другой id; ею перекладываются `team_id` в
// ответах и результатах блица.
import type { Answer, GameState, Team } from '../types/quiz'
import { normalizeBlitzRefs } from './blitzRef'
import type { BlitzState } from './blitzState'
import type { AnswerUpsert } from './transport/types'
import { room } from './transport'
import { getRoomId } from './room'

export type LocalExportTeam = Pick<Team, 'name' | 'color' | 'icon'> & {
  id: string
  game_id?: string | null
  last_seen_at?: string | null
}

export type LocalExportAnswer = {
  game_id?: string | null
  team_id: string
  question_ref: string
  round_number: number
  answer_text: string
  stake?: number | null
  is_correct?: boolean | null
  updated_at?: string
}

export type LocalExportBlitz = {
  game_id?: string | null
  round_number: number
  state: BlitzState
}

/** Форма файла, отдаваемого `GET /api/export` (см. `local-server/server.mjs`). */
export type LocalExport = {
  session: Partial<GameState> & { game_id: string }
  teams: LocalExportTeam[]
  answers: LocalExportAnswer[]
  blitz: LocalExportBlitz[]
}

/** Разбор файла: понятная ошибка вместо необработанного исключения, если
 *  файл битый или это не экспорт локальной игры (правило проекта — объяснять,
 *  а не молчать). */
export function parseLocalExport(text: string): LocalExport {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('Файл повреждён: это не JSON.')
  }
  if (!data || typeof data !== 'object') {
    throw new Error('Файл повреждён: ожидался объект экспорта.')
  }
  const d = data as Record<string, unknown>
  const session = d.session
  if (!session || typeof session !== 'object' || typeof (session as Record<string, unknown>).game_id !== 'string'
    || !(session as Record<string, unknown>).game_id) {
    throw new Error('В файле нет сессии игры (session.game_id) — это не экспорт с /local.')
  }
  if (!Array.isArray(d.teams)) throw new Error('В файле нет списка команд (teams).')
  if (!Array.isArray(d.answers)) throw new Error('В файле нет списка ответов (answers).')
  return {
    session: session as LocalExport['session'],
    teams: d.teams as LocalExportTeam[],
    answers: d.answers as LocalExportAnswer[],
    blitz: Array.isArray(d.blitz) ? d.blitz as LocalExportBlitz[] : [],
  }
}

// Старый /api/export мог содержать команды и ответы всех игр на сервере.
// Берём один и тот же срез перед сводкой и перед первой записью. Сам файл
// не меняем. Без меток на строках читаем только старые одиночные игры.
function currentGame(data: LocalExport) {
  const game = data.session.game_id
  const foreign = (row: { game_id?: string | null }) => !!row.game_id && row.game_id !== game
  const mixed = data.teams.some(foreign) || data.answers.some(foreign) || data.blitz.some(foreign)
  if (mixed && (data.teams.some(t => !t.game_id) || data.answers.some(a => !a.game_id))) {
    throw new Error('В файле несколько игр, но часть команд или ответов без номера игры. Нельзя разделить их однозначно.')
  }
  const teams = data.teams.filter(t => !foreign(t))
  const answers = data.answers.filter(a => !foreign(a))
  // Блиц уже отбирался по сессии даже в старых выгрузках без game_id на строках.
  const blitz = data.blitz.filter(b => !foreign(b))
  if (mixed && !teams.length) throw new Error('В файле нет команд текущей игры.')
  if (teams.some(t => typeof t.id !== 'string' || !t.id.trim())) {
    throw new Error('В файле есть команда без идентификатора.')
  }
  const teamIds = new Set(teams.map(t => t.id))
  if (teamIds.size !== teams.length || data.teams.some(t => foreign(t) && teamIds.has(t.id))) {
    throw new Error('В файле повторяется идентификатор команды. Нельзя однозначно отнести ответы к игре.')
  }
  for (const a of answers) {
    if (!teamIds.has(a.team_id)) {
      throw new Error(`Ответ ссылается на неизвестную команду (team_id=${a.team_id}) — файл повреждён.`)
    }
  }
  for (const { state } of blitz) {
    if (!Array.isArray(state?.order)) throw new Error('В файле повреждён порядок команд блица.')
    const order = new Set(state.order)
    if (order.size !== state.order.length || state.order.some(id => !teamIds.has(id)) ||
        (state.timedOutTeam != null && !order.has(state.timedOutTeam))) {
      throw new Error('В блице неверно указан состав команд.')
    }
    for (const scores of [state.left, state.correct, state.missed]) {
      if (!order.size && scores == null) continue
      if (!scores || typeof scores !== 'object' || Array.isArray(scores) ||
          Object.keys(scores).length !== order.size ||
          Object.entries(scores).some(([id, value]) => !order.has(id) || !Number.isFinite(value))) {
        throw new Error('В блице не совпадают состав и результаты команд.')
      }
    }
  }
  const excludedRows = data.teams.length + data.answers.length + data.blitz.length
    - teams.length - answers.length - blitz.length
  return { teams, answers, blitz, excludedRows }
}

export type ImportSummary = {
  excludedRows: number
  teamsCount: number
  answersCount: number
  blitzRoundsCount: number
  /** Сколько команд/ответов из файла уже есть в облаке с теми же ключами
   *  (совпадение по имени команды и по паре team_id+question_ref после
   *  переноса имени в облачный id) — эти строки заливка перезапишет.
   *  Для свежей игры (новый game_id) обычно 0 — ноль здесь ЧЕСТНЫЙ: ничего
   *  и не перезапишется, так как в облаке под этим game_id ничего нет. */
  teamsOverwritten: number
  answersOverwritten: number
}

/** Сводка «что будет перезаписано» — читает облако (без записи), чтобы
 *  показать ведущему перед подтверждением. */
export async function summarizeLocalImport(source: LocalExport): Promise<ImportSummary> {
  const data = currentGame(source)
  const gameId = source.session.game_id
  const [existingTeams, existingAnswers] = await Promise.all([
    room.listTeams(gameId),
    room.listAnswers(gameId),
  ])
  // 10.80: команды совпадают по id (заливка идёт с локальным id), не по имени
  const existingIds = new Set(existingTeams.map(t => t.id))
  const teamsOverwritten = data.teams.filter(t => existingIds.has(t.id)).length

  const answers = normalizeBlitzRefs(data.answers)
  const existingAnswerKeys = new Set(normalizeBlitzRefs(existingAnswers).map((a: Answer) => `${a.team_id}|${a.question_ref}`))
  const answersOverwritten = answers.filter(a =>
    existingAnswerKeys.has(`${a.team_id}|${a.question_ref}`)).length

  return {
    excludedRows: data.excludedRows,
    teamsCount: data.teams.length,
    answersCount: answers.length,
    blitzRoundsCount: data.blitz.length,
    teamsOverwritten,
    answersOverwritten,
  }
}

/** Текст для confirm() — коротко, числами, как просит CLAUDE.md. */
export function summaryText(s: ImportSummary): string {
  const lines = [
    `Команд: ${s.teamsCount}`,
    `Ответов: ${s.answersCount}`,
  ]
  if (s.blitzRoundsCount > 0) lines.push(`Раундов блица: ${s.blitzRoundsCount}`)
  if (s.excludedRows) lines.push(`Пропущено записей других игр: ${s.excludedRows}`)
  const overwritten = s.teamsOverwritten + s.answersOverwritten
  lines.push(overwritten > 0
    ? `Перезапишет уже существующих записей: ${overwritten} (команд: ${s.teamsOverwritten}, ответов: ${s.answersOverwritten})`
    : 'Совпадений с уже существующим в облаке не найдено — новая запись.')
  return lines.join('\n')
}

/** Собственно заливка. Порядок важен: команды первыми (нужна карта id),
 *  затем ответы одним upsertAnswers, затем блиц, затем сессия — чтобы
 *  patchSession не указывал на игру, для которой ещё нет ни команд, ни
 *  ответов, если что-то из середины упадёт. */
export async function importLocalGame(source: LocalExport): Promise<void> {
  const data = currentGame(source)
  const gameId = source.session.game_id

  const teamIdMap = new Map<string, string>()
  for (const t of data.teams) {
    const cloud = await room.upsertTeam({
      id: t.id, name: t.name, color: t.color, icon: t.icon ?? null,
      game_id: gameId, last_seen_at: t.last_seen_at ?? null,
    })
    teamIdMap.set(t.id, cloud.id)
  }

  const answerRows: AnswerUpsert[] = normalizeBlitzRefs(data.answers).map(a => {
    const cloudTeamId = teamIdMap.get(a.team_id)
    if (!cloudTeamId) {
      throw new Error(`Ответ ссылается на неизвестную команду (team_id=${a.team_id}) — файл повреждён.`)
    }
    return {
      team_id: cloudTeamId, game_id: gameId,
      question_ref: a.question_ref, round_number: a.round_number,
      answer_text: a.answer_text, stake: a.stake ?? null, is_correct: a.is_correct ?? null,
      updated_at: a.updated_at ?? new Date().toISOString(),
    }
  })
  if (answerRows.length > 0) await room.upsertAnswers(answerRows)

  const toCloud = (id: string) => teamIdMap.get(id) ?? id
  const remap = (scores: Record<string, number>) =>
    Object.fromEntries(Object.entries(scores).map(([id, value]) => [toCloud(id), value]))
  for (const { state, round_number } of data.blitz) {
    await room.writeBlitz(gameId, round_number, {
      ...state, order: state.order.map(toCloud),
      ...(state.left && { left: remap(state.left) }),
      ...(state.correct && { correct: remap(state.correct) }),
      ...(state.missed && { missed: remap(state.missed) }),
      ...(state.timedOutTeam && { timedOutTeam: toCloud(state.timedOutTeam) }),
    })
  }

  // id — идентичность строки game_sessions в облаке (роль/номер комнаты),
  // не переносим его с локального сервера; updated_at обновит сам транспорт.
  // state_rev (9.60, миграция 0014) — версия ОБЛАЧНОЙ строки, управляется
  // триггером БД; чужая версия с локального сервера сюда не переносится.
  const { id: _id, updated_at: _updatedAt, state_rev: _stateRev, ...sessionPatch } = source.session
  void _id; void _updatedAt; void _stateRev
  await room.patchSession(getRoomId(), { ...sessionPatch, game_id: gameId })
}
