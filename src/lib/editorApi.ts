// ═══ CRUD редактора + журнал правок ═══
import { supabase } from './supabase'
import { bankOrder, bankKey, fitsBankTarget, hasBankQuestions, type NewQuestionMode } from './editorBank'
import type { EditorUser } from './auth'
import { canEditPack } from './packRights'
export { defaultModeFor, type NewQuestionMode } from './editorBank'
import type { Pack, RoundBase, Question, MechanicKey, Answer, Team, PackPlay } from '../types/quiz'
import type { LoadedPack } from './packLoader'
import { statPages, statBatches } from './statPages'
import type { RatingRow } from './ratings'
import { shownKey } from './exportCsv'
import { DUEL_ROUND_DEFAULTS } from './duelEditor'
import { MAZE_ROUND_DEFAULTS } from './mazeEditor'
import { DOG_NAMES, DEFAULT_COURSE_SEC, raceArenaId } from './bulldog/config'

export async function log(entity: string, entity_id: string, action: string, diff?: unknown) {
  const { data } = await supabase.auth.getUser()
  if (!data.user) return
  await supabase.from('edit_log').insert({
    editor: data.user.id, entity, entity_id, action, diff: diff ?? null,
  })
}

// ── Пакеты ──
/** Строка списка пакетов редактора: пакет + число раундов и отыгрышей (для подписи в строке). Банк и архив — тоже здесь
 *  (в `listPacks` их нет: она кормит выбор пакета на игре). Счётчики считает база (`count: 'exact'`, без выборки строк —
 *  лимит в 1000 строк не занижает число); не вышло получить — `null`, подпись рисует «—», а не неверное число. */
export interface PackListItem { pack: Pack; rounds: number | null; plays: number | null; bankQuestions: number | null; bankRubrics: number | null }
export async function listPacksForEditor(): Promise<PackListItem[]> {
  const { data, error } = await supabase.from('packs').select('*').order('updated_at', { ascending: false })
  if (error) throw error
  const packs = (data ?? []) as Pack[]
  const countOf = async (table: string, col: string, id: string): Promise<number | null> => {
    try {
      const { count, error: e } = await supabase.from(table).select('id', { count: 'exact', head: true }).eq(col, id)
      return e || count == null ? null : count
    } catch { return null }
  }
  const bankQuestionsOf = async (bankId: string): Promise<number | null> => {
    try {
      const { data: rr, error: e1 } = await supabase.from('pack_rounds').select('id').eq('pack_id', bankId)
      if (e1) return null
      const ids = ((rr ?? []) as { id: string }[]).map(r => r.id)
      if (!ids.length) return 0
      const { count, error: e2 } = await supabase.from('pack_questions').select('id', { count: 'exact', head: true }).in('round_id', ids)
      return e2 || count == null ? null : count
    } catch { return null }
  }
  const items = await Promise.all(packs.map(async (p): Promise<PackListItem> => {
    const isBank = p.status === 'bank'
    const [rounds, plays, bankQuestions] = await Promise.all([
      countOf('pack_rounds', 'pack_id', p.id), countOf('pack_plays', 'pack_id', p.id),
      isBank ? bankQuestionsOf(p.id) : Promise.resolve(0),
    ])
    return { pack: p, rounds, plays, bankQuestions: isBank ? bankQuestions : 0, bankRubrics: isBank ? rounds : 0 }
  }))
  const order = (p: Pack) => (p.status === 'bank' ? 0 : p.status === 'archived' ? 2 : 1)
  return items.sort((a, b) => order(a.pack) - order(b.pack))
}

export async function createPack(name: string): Promise<Pack> {
  const { data, error } = await supabase.from('packs')
    .insert({ name }).select().single()
  if (error) throw error
  void log('pack', data.id, 'create', { name })
  return data as Pack
}

export async function renamePack(id: string, name: string) {
  const { error } = await supabase.from('packs').update({ name }).eq('id', id).select('id').single()
  if (error) throw error
  void log('pack', id, 'update', { name })
}

export async function setPackStatus(id: string, status: Pack['status']) {
  const { error } = await supabase.from('packs').update({ status }).eq('id', id).select('id').single()
  if (error) throw error
  void log('pack', id, 'status', { status })
}

export async function setPackSettings(id: string, settings: Record<string, unknown>, expected?: string) {
  const update = supabase.from('packs').update({ settings }).eq('id', id)
  const { error } = await (expected ? update.eq('updated_at', expected) : update).select('id').single()
  if (error) throw error
  void log('pack', id, 'update', { settings: Object.keys(settings) })
}

export async function setPackTheme(id: string, theme: string) {
  const { error } = await supabase.from('packs').update({ theme }).eq('id', id).select('id').single()
  if (error) throw error
}

/** Дублирование пакета целиком (раунды + вопросы). */
export async function duplicatePack(id: string): Promise<Pack> {
  const { data, error } = await supabase.rpc('duplicate_editor_pack', { p_pack_id: id })
  if (error) throw error
  if (!data || typeof data.id !== 'string' || data.id === id) throw new Error('Создание копии не подтверждено')
  void log('pack', data.id, 'duplicate', { from: id })
  return data as Pack
}

// ── Раунды ──
/** Создать раунд.
 *
 *  Позицию считаем ЗДЕСЬ, как максимум + 1, а не берём количество раундов
 *  из интерфейса. Позиции не обязаны начинаться с нуля и идти подряд:
 *  после удалений и перестановок в реальных пакетах встречается [1,2] и
 *  [1..6]. При двух раундах с позициями [1,2] «количество» давало 2 —
 *  позиция занята, и вставка падала с 409 duplicate key.
 *
 *  Аргумент position оставлен для совместимости с вызовами, но
 *  игнорируется: единственный источник истины — сама таблица. */
export async function createRound(pack_id: string, _position: number, mechanic: MechanicKey, title: string) {
  const { data: maxRow, error: readError } = await supabase.from('pack_rounds')
    .select('position').eq('pack_id', pack_id)
    .order('position', { ascending: false }).limit(1).maybeSingle()
  if (readError) throw readError
  const position = ((maxRow as { position?: number } | null)?.position ?? -1) + 1

  const defaults: Record<string, unknown> = mechanic === 'stakes_unique'
    ? { stakesValues: [0, 1, 2, 3, 4, 5] }
    : mechanic === 'stakes_free' ? { stakesValues: [0, 2] }
    : mechanic === 'jeopardy' ? { themes: [] }
    : mechanic === 'crossword' ? { grid: null }
    : mechanic === 'sprint'
      ? { pointsPerQuestion: 2, allCorrectBonus: 5, startDelaySec: 5, afterTimerSec: 5 }
    : mechanic === 'race'
      ? { dogs: [...DOG_NAMES], betSec: 30, courseSec: DEFAULT_COURSE_SEC, arenaId: raceArenaId(undefined) }
    : mechanic === 'melody'
      ? { themes: [], spinSec: 5, bidSec: 10, answerSec: 30, passAnswerSec: 10, topLimit: 'auto', voidTies: true }   // 10.91: новые раунды — топ-ставки «авто» + гашение; старые не меняются
    : mechanic === 'blitz'
      ? { teamSeconds: 60, timeoutPenalty: 10 }
    : mechanic === 'anagram'
      ? { mode: 'standard', pointsPerQuestion: 1, hintIntervalSec: 10 }
    : mechanic === 'melody_duel'
      ? { ...DUEL_ROUND_DEFAULTS }   // 10.130: автопроверка в шаблоне НОВОГО раунда включена (рекомендация, решение ведущего не принято)
    : mechanic === 'spy' ? { discussionSec: 60, spyPoints: 1 }
    : mechanic === 'maze'
      ? { ...MAZE_ROUND_DEFAULTS, placePoints: [...MAZE_ROUND_DEFAULTS.placePoints] }   // 10.139: то же про автопроверку, что у дуэли
    : {}
  const { data, error } = await supabase.from('pack_rounds').insert({
    pack_id, position, mechanic, title_lines: [title.toUpperCase()],
    rules: [], settings: defaults,
    timer_seconds: mechanic === 'sprint' ? 120 : 30,
    // «Скрэмбл» показывает ответ ВСЕГДА сразу после вопроса (HANDOFF §3ca):
    // результат гонки — «кто первый», его объявляют сразу, не в конце раунда
    answers_reveal: mechanic === 'anagram' ? 'after_question' : 'after_round',
  }).select().single()
  if (error) throw error
  void log('round', data.id, 'create', { mechanic })
  return data as RoundBase
}

export async function updateRound(id: string, patch: Partial<RoundBase>) {
  const { error } = await supabase.from('pack_rounds').update(patch).eq('id', id).select('id').single()
  if (error) throw error
  void log('round', id, 'update', patch)
}

type Positioned = { id: string; position: number }

async function swapPositions(
  kind: 'round' | 'question', parent: string, a: Positioned, b: Positioned,
) {
  if (!parent || !a.id || !b.id || a.id === b.id || a.position === b.position) {
    throw new Error('Проверьте выбранные позиции')
  }
  const { data, error } = await supabase.rpc('swap_editor_positions', {
    p_kind: kind, p_parent_id: parent, p_first: a.id, p_second: b.id,
    p_first_position: a.position, p_second_position: b.position,
  })
  if (error) throw error
  if (data === 'unchanged') return
  if (data !== 'saved') throw new Error('Порядок изменился. Обновите список.')
  void log(kind, a.id, 'update', { position: b.position, exchangedWith: b.id })
}

export async function swapRounds(a: RoundBase, b: RoundBase) {
  if (a.pack_id !== b.pack_id) throw new Error('Раунды из разных пакетов')
  return swapPositions('round', a.pack_id, a, b)
}

export async function deleteRound(id: string) {  // только owner (RLS)
  const { error } = await supabase.from('pack_rounds').delete().eq('id', id).select('id').single()
  if (error) throw error
}

// ── Вопросы ──
export async function createQuestion(round_id: string, mode: NewQuestionMode = 'free_text') {
  // позиция: max по всем (включая скрытые) + 1 — иначе конфликт unique(round_id, position)
  const { data: maxRow, error: readError } = await supabase.from('pack_questions')
    .select('position').eq('round_id', round_id)
    .order('position', { ascending: false }).limit(1).maybeSingle()
  if (readError) throw readError
  const position = (maxRow?.position ?? -1) + 1
  const answer = mode === 'crossword_word'
    ? { mode, word: '' }
    : mode === 'anagram'
      ? { mode, phrase: '', order: [] }
    : mode === 'choice'
      ? { mode, choices: ['А', 'Б', 'В', 'Г'].map(k => ({ key: k, text: '' })), correct_choice: '', display: '' }
      : { mode, correct: '', display: '' }
  const { data, error } = await supabase.from('pack_questions').insert({
    round_id, position, answer,
  }).select().single()
  if (error) throw error
  void log('question', data.id, 'create')
  return data as Question
}

export async function deleteQuestion(id: string, roundId?: string) {
  const request = supabase.from('pack_questions').delete().eq('id', id)
  const { error } = await (roundId ? request.eq('round_id', roundId).select('id').single() : request)
  if (error) throw error
  void log('question', id, 'update', { deleted: true })
}

export async function updateQuestion(id: string, patch: Partial<Question>, roundId?: string) {
  const request = supabase.from('pack_questions').update(patch).eq('id', id)
  const { error } = await (roundId ? request.eq('round_id', roundId).select('id').single() : request)
  if (error) throw error
  void log('question', id, 'update', { fields: Object.keys(patch) })
}

export async function hideQuestion(id: string, hidden: boolean, roundId?: string) {
  const request = supabase.from('pack_questions').update({ hidden }).eq('id', id)
  const { error } = await (roundId ? request.eq('round_id', roundId).select('id').single() : request)
  if (error) throw error
  void log('question', id, hidden ? 'hide' : 'restore')
}

// ═══ БАНК ВОПРОСОВ ═══
// Банк — пакет со статусом 'bank'. Его раунды работают как рубрики.

/** Просмотр списка или подборки не создаёт пустой пакет. */
export async function listBanks(): Promise<Pack[]> {
  const { data, error } = await supabase.from('packs').select('*').eq('status', 'bank')
  if (error) throw error
  return ((data ?? []) as Pack[]).sort(bankOrder)
}

export async function findBank(): Promise<Pack | null> {
  return (await listBanks())[0] ?? null
}

export async function getOrCreateBank(): Promise<Pack> {
  const bank = await findBank()
  if (bank) return bank
  const { data: created, error } = await supabase.from('packs')
    .insert({ name: 'Банк вопросов', status: 'bank' }).select().single()
  if (error) throw error
  return created as Pack
}

// Проверяем заново перед отправкой. Пока открыт выбор, могли измениться роли,
// приватность, механика, содержимое раунда и сами вопросы.
export async function prepareTransfer(
  action: 'move' | 'copy', userId: string, sourceRounds: RoundBase[], target: RoundBase,
  bank: Pack, game: Pack,
) {
  const expected = [...sourceRounds, target]
  const [role, packs, rounds, existing] = await Promise.all([
    supabase.from('editor_roles').select('role,can_edit_all').eq('user_id', userId).single(),
    supabase.from('packs').select('id,status,is_private,created_by').in('id', [bank.id, game.id]),
    statBatches<RoundBase>(expected.map(r => r.id), async ids => {
      const { data, error } = await supabase.from('pack_rounds').select('id,pack_id,mechanic').in('id', ids)
      if (error) throw error
      return data as RoundBase[]
    }),
    statPages<Question>((a, b) => supabase.from('pack_questions').select('*', { count: 'exact' })
      .eq('round_id', target.id).order('position').range(a, b)),
  ])
  if (role.error || !role.data || !['owner', 'editor'].includes(role.data.role) || packs.error) throw new Error('Проверьте права')
  const user: EditorUser = { id: userId, email: '', display_name: '', role: role.data.role, can_edit_all: !!role.data.can_edit_all }
  const fresh = (packs.data ?? []) as Pack[]
  const library = fresh.find(p => p.id === bank.id)
  const current = fresh.find(p => p.id === game.id)
  const toBank = target.pack_id === bank.id
  if (!library || !current || library.status !== 'bank' || current.status === 'bank' ||
      !!library.is_private !== !!bank.is_private || !!current.is_private !== !!game.is_private ||
      !canEditPack(user, current) || (library.is_private && user.role !== 'owner') ||
      ((toBank || action === 'move') && !canEditPack(user, library)) ||
      target.pack_id !== (toBank ? library.id : current.id) ||
      sourceRounds.some(r => r.pack_id !== (toBank ? current.id : library.id)) ||
      expected.some(r => !hasBankQuestions(r.mechanic) || !rounds.some(x =>
        x.id === r.id && x.pack_id === r.pack_id && x.mechanic === r.mechanic))) {
    throw new Error('Назначение или доступ изменились')
  }
  // Номер позиции и список дублей берём из одного снимка. Одновременная
  // вставка из другой вкладки получит конфликт unique(round_id, position).
  let position = existing.reduce((max, q) => Math.max(max, q.position), -1) + 1
  const keys = new Set(existing.filter(q => !q.hidden).map(bankKey))
  return async (question: Question) => {
    const { id, round_id } = question
    const source = sourceRounds.find(r => r.id === round_id)
    if (!source) throw new Error('Вопрос из другой рубрики')
    const { data: row, error: readError } = await supabase.from('pack_questions').select('*')
      .eq('id', id).eq('round_id', round_id).eq('hidden', false).single()
    if (readError) throw readError
    const src = row as Question
    const key = bankKey(src)
    if (key !== bankKey(question) || !fitsBankTarget(src, target.mechanic, toBank) || keys.has(key)) {
      throw new Error('Список вопросов изменился')
    }
    const { data: result, error } = await supabase.rpc('transfer_editor_question', {
      p_action: action, p_question_id: id, p_target_id: target.id, p_position: position,
      p_expected: {
        round: round_id, source: source.pack_id, target: target.pack_id, bank: library.id,
        sourceMechanic: source.mechanic, targetMechanic: target.mechanic,
        sourcePrivate: !!(toBank ? current : library).is_private,
        targetPrivate: !!(toBank ? library : current).is_private,
        question: src,
      },
    })
    if (error) throw error
    if (typeof result !== 'string' || !result || (action === 'move') !== (result === id)) {
      throw new Error('Список вопросов или доступ изменились. Обновите список.')
    }
    if (action === 'move') void log('question', id, 'update', { from: round_id, to: target.id })
    else void log('question', result, 'duplicate', { from: id })
    keys.add(key)
    position++
  }
}

export async function swapQuestions(
  a: Positioned & { round_id?: string }, b: Positioned & { round_id?: string }, roundId: string,
) {
  if ((a.round_id && a.round_id !== roundId) || (b.round_id && b.round_id !== roundId)) {
    throw new Error('Вопросы из разных раундов')
  }
  return swapPositions('question', roundId, a, b)
}

/** Выгрузка пакета в CSV для Excel.
 *  Excel не понимает JSON без плясок, поэтому основной формат — таблица.
 *  BOM в начале обязателен: без него Excel открывает кириллицу кракозябрами. */
export { exportPackCsv } from './exportCsv'

/** История отыгрышей пакета (миграция 0013), новые сверху. Разовый фетч,
 *  как и остальной экспорт редактора — не живой экран, полинг не нужен. */
export async function listPackPlays(packId: string): Promise<PackPlay[]> {
  return statPages<PackPlay>((from, to) => supabase.from('pack_plays')
    .select('*', { count: 'exact' }).eq('pack_id', packId)
    .order('played_at', { ascending: false }).order('id').range(from, to))
}

/** Ответы и тайминг игр пакета (issue #3, расширено миграцией 0013).
 *  Разовый фетч, а не хук с поллингом — редактор не живой экран, кнопка
 *  жмётся один раз, полинг тут был бы просто лишним трафиком в фоне.
 *  @param gameIds Список игр, по которым собрать статистику. Не задан —
 *  берём ВСЮ историю пакета (pack_plays); если истории нет (пакет доигран
 *  до 0013) — фолбэк на last_game_id; если и его нет — пустой результат,
 *  выгрузка идёт без колонок статистики, как раньше. */
export async function fetchPackGameData(
  pack: Pick<Pack, 'id' | 'last_game_id'>,
  gameIds?: string[],
) {
  let plays: PackPlay[] = []
  let ids = gameIds
  if (!ids) {
    plays = await listPackPlays(pack.id)
    ids = plays.length ? plays.map(p => p.game_id)
      : pack.last_game_id ? [pack.last_game_id] : []
  }
  if (!ids.length) {
    return {
      answers: [] as Answer[], teams: [] as Team[],
      shownAt: new Map<string, string>(), plays,
    }
  }
  const [answers, shown] = await Promise.all([
    statBatches(ids, batch => statPages<Answer>((from, to) => supabase.from('answers')
      .select('*', { count: 'exact' }).in('game_id', batch).order('id').range(from, to))),
    statBatches(ids, batch => statPages<{ game_id: string; question_ref: string; shown_at: string }>(
      (from, to) => supabase.from('question_shown')
        .select('game_id, question_ref, shown_at', { count: 'exact' }).in('game_id', batch)
        .order('game_id').order('question_ref').range(from, to))),
  ])
  // teams НЕ тянем по game_id: в строках, созданных ДО 10.80 (когда
  // upsertTeam шёл по имени), одна строка команды переиспользовалась между
  // играми и её game_id перезаписывался последней игрой — выборка по game_id
  // для старых отыгрышей вернёт пусто → «?» вместо имени в CSV. Тянем по id
  // из уникальных team_id, реально встретившихся в ответах.
  const teams = await statBatches(answers.map(a => a.team_id), batch =>
    statPages<Team>((from, to) => supabase.from('teams')
      .select('*', { count: 'exact' }).in('id', batch).order('id').range(from, to)))
  return {
    answers, teams,
    shownAt: new Map(shown.map(r => [shownKey(r.game_id, r.question_ref), r.shown_at])),
    plays,
  }
}

/** Отчёт запрашивается только из редактора. История группируется по игре,
 * даже если старые записи переиспользовали команду на нескольких вечерах. */
export async function fetchReport(pack: LoadedPack, selected?: string) {
  const games = selected ? [selected] : undefined
  const data = await fetchPackGameData(pack, games)
  const ids = games ?? (data.plays.length ? data.plays.map(p => p.game_id)
    : pack.last_game_id ? [pack.last_game_id] : [])
  const [roster, ratings] = await Promise.all([
    statBatches(ids, batch => statPages<Team>((from, to) => supabase.from('teams')
      .select('id,name,game_id,color,icon,last_seen_at', { count: 'exact' })
      .in('game_id', batch).order('id').range(from, to))),
    statBatches(ids, batch => statPages<RatingRow>((from, to) => supabase.from('question_ratings')
      .select('game_id,team_id,question_ref,round_number,rating,comment', { count: 'exact' })
      .in('game_id', batch).order('game_id').order('team_id').order('question_ref').range(from, to))),
  ])
  const teams = [...new Map([...data.teams, ...roster].map(t => [t.id, t])).values()]
  return { ...data, ids, teams, ratings }
}

/** Выгрузка пакета в JSON — страховка перед удалением медиа или раунда. */
export function exportPackJson(pack: LoadedPack) {
  return JSON.stringify({
    exported_at: new Date().toISOString(),
    pack: { id: pack.id, name: pack.name, theme: pack.theme, status: pack.status, settings: pack.settings },
    rounds: pack.rounds.map(r => ({
      id: r.id, position: r.position, title_lines: r.title_lines,
      title: r.title_lines.join(' '), mechanic: r.mechanic,
      rules_audio: r.rules_audio, answers_reveal: r.answers_reveal, meta_line_override: r.meta_line_override,
      timer_seconds: r.timer_seconds, off_scoreboard: r.off_scoreboard,
      rules: r.rules, settings: r.settings,
      questions: r.questions.map(q => ({
        id: q.id, position: q.position, text: q.question_text, answer: q.answer,
        is_final_question: q.is_final_question,
        service: {
          topic: q.service?.topic, word1: q.service?.word1, word2: q.service?.word2,
          layout: q.service?.layout, openLetters: q.service?.openLetters,
        },
        note: q.answer_note, media: q.media, hidden: q.hidden,
        played_at: q.played_at,
      })),
    })),
  }, null, 2)
}

/** Отметить вопрос отыгранным. Ставится автоматически в момент ПОКАЗА —
 *  так отметка остаётся, даже если игра прервалась на середине.
 *  Ошибку глушим: провал отметки не должен ломать ход раунда. */
export async function markPlayed(id: string, roundId: string): Promise<void> {
  await supabase.from('pack_questions')
    .update({ played_at: new Date().toISOString() }).eq('id', id).eq('round_id', roundId)
}
