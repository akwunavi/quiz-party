import { editorRounds, editorQuestions } from './editorRows'
// ═══ CRUD редактора + журнал правок ═══
import { supabase } from './supabase'
import type { Pack, RoundBase, Question, MechanicKey, Answer, Team, PackPlay } from '../types/quiz'
import type { LoadedPack } from './packLoader'
import { historyByIds, historyPages } from './historyPages'
import { shownKey } from './exportCsv'
import { DUEL_ROUND_DEFAULTS } from './duelEditor'
import { MAZE_ROUND_DEFAULTS } from './mazeEditor'

async function log(entity: string, entity_id: string, action: string, diff?: unknown) {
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
  const { error } = await supabase.from('packs').update({ name }).eq('id', id)
  if (error) throw error
  void log('pack', id, 'update', { name })
}

export async function setPackStatus(id: string, status: Pack['status']) {
  const { error } = await supabase.from('packs').update({ status }).eq('id', id)
  if (error) throw error
  void log('pack', id, 'status', { status })
}

// Разные поля могут сохраняться одновременно (например, две загрузки).
// Читаем настройки заново при конфликте, меняем только переданные ключи.
const writes = new Map<string, Promise<void>>()
export async function setPackSettings(id: string, patch: Record<string, unknown>) {
  const prior = writes.get(id) ?? Promise.resolve()
  const write = prior.catch(() => undefined).then(async () => {
    for (let attempt = 0; attempt < 3; attempt++) {
      const current = await supabase.from('packs').select('settings,updated_at').eq('id', id).single()
      if (current.error || !current.data?.updated_at) throw new Error('Не удалось прочитать настройки.')
      const settings = { ...(current.data.settings ?? {}), ...patch }
      const result = await supabase.from('packs').update({ settings }).eq('id', id)
        .eq('updated_at', current.data.updated_at).select('id').maybeSingle()
      if (result.error) throw result.error
      if (result.data) {
        void log('pack', id, 'update', { settings: Object.keys(patch) })
        return
      }
    }
    throw new Error('Запись настроек не подтверждена. Обновите пакет.')
  })
  writes.set(id, write)
  try { await write } finally { if (writes.get(id) === write) writes.delete(id) }
}

export async function setPackTheme(id: string, theme: string) {
  const { error } = await supabase.from('packs').update({ theme }).eq('id', id)
  if (error) throw error
}

/** Дублирование пакета целиком (раунды + вопросы). */
export async function duplicatePack(id: string): Promise<Pack> {
  const { data: src, error: sourceError } = await supabase.from('packs').select('*').eq('id', id).single()
  if (sourceError || !src) throw new Error('Не удалось прочитать исходный пакет.')
  const rounds = await editorRounds(id)
  const questions = await editorQuestions(rounds.map(r => r.id))
  // Читаем всё до первой записи. Видимость задаём сразу, включая закрытые пакеты.
  const { data: copy, error: createError } = await supabase.from('packs').insert({
    name: `${src.name} (копия)`, theme: src.theme, settings: src.settings,
    is_private: src.is_private, status: 'draft',
  }).select().single()
  if (createError || !copy) throw new Error('Создание копии не подтверждено. Проверьте список пакетов.')
  try {
    for (const r of rounds) {
      const { data: newRound, error } = await supabase.from('pack_rounds').insert({
        ...stripIds(r), pack_id: copy.id,
      }).select().single()
      if (error || !newRound) throw new Error()
      const rows = questions.filter(q => q.round_id === r.id)
        .map(q => ({ ...stripIds(q), round_id: newRound.id }))
      for (let i = 0; i < rows.length; i += 50) {
        const batch = rows.slice(i, i + 50)
        const result = await supabase.from('pack_questions').insert(batch).select('id')
        if (result.error || result.data?.length !== batch.length) throw new Error()
      }
    }
  } catch {
    throw new Error('Копия могла сохраниться частично. Проверьте черновик перед повтором.')
  }
  void log('pack', copy.id, 'duplicate', { from: id })
  return copy
}

function stripIds<T extends { id?: string }>(row: T): Omit<T, 'id'> {
  const { id: _id, ...rest } = row
  return rest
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
  const { data: maxRow, error: maxError } = await supabase.from('pack_rounds')
    .select('position').eq('pack_id', pack_id)
    .order('position', { ascending: false }).limit(1).maybeSingle()
  if (maxError) throw maxError
  const position = ((maxRow as { position?: number } | null)?.position ?? -1) + 1

  const defaults: Record<string, unknown> = mechanic === 'stakes_unique'
    ? { stakesValues: [0, 1, 2, 3, 4, 5] }
    : mechanic === 'stakes_free' ? { stakesValues: [0, 2] }
    : mechanic === 'jeopardy' ? { themes: [] }
    : mechanic === 'crossword' ? { grid: null }
    : mechanic === 'sprint'
      ? { pointsPerQuestion: 2, allCorrectBonus: 5, startDelaySec: 5, afterTimerSec: 5 }
    : mechanic === 'race'
      ? { dogs: ['Фрэнк', 'Зефир', 'Рокки', 'Пупс', 'Луна'], betSec: 30, courseSec: 42 }
    : mechanic === 'melody'
      ? { themes: [], spinSec: 5, bidSec: 10, answerSec: 30, passAnswerSec: 10, topLimit: 'auto', voidTies: true }   // 10.91: новые раунды — топ-ставки «авто» + гашение; старые не меняются
    : mechanic === 'blitz'
      ? { teamSeconds: 60, timeoutPenalty: 10 }
    : mechanic === 'anagram'
      ? { mode: 'standard', pointsPerQuestion: 1, hintIntervalSec: 10, maxEdits: 2 }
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

type Position = { id: string; position: number }

// Обновляем только ещё не перемещённые строки. При обрыве проверяем,
// на каком шаге остановились, и выводим строку с временной позиции.
async function swapPositions(table: 'pack_questions' | 'pack_rounds', a: Position, b: Position) {
  if (a.id === b.id || a.position === b.position) return
  const temp = Math.min(-1, a.position - 1, b.position - 1)
  const move = async (id: string, from: number, position: number) => {
    const { error } = await supabase.from(table).update({ position })
      .eq('id', id).eq('position', from).select('id').single()
    if (error) throw error
  }
  try {
    await move(a.id, a.position, temp)
    await move(b.id, b.position, a.position)
    await move(a.id, temp, b.position)
  } catch (error) {
    try {
      const current = await supabase.from(table).select('id,position').in('id', [a.id, b.id])
      if (current.error) throw current.error
      const first = current.data?.find(row => row.id === a.id)
      const second = current.data?.find(row => row.id === b.id)
      if (first?.position === temp && second?.position === b.position) await move(a.id, temp, a.position)
      if (first?.position === temp && second?.position === a.position) await move(a.id, temp, b.position)
    } catch { /* при недоступности базы не перезаписываем позиции вслепую */ }
    throw error
  }
  const kind = table === 'pack_questions' ? 'question' : 'round'
  void log(kind, a.id, 'update', { position: b.position })
  void log(kind, b.id, 'update', { position: a.position })
}

export async function swapRounds(a: RoundBase, b: RoundBase) {
  await swapPositions('pack_rounds', a, b)
}

export async function deleteRound(id: string) {  // только owner (RLS)
  const { error } = await supabase.from('pack_rounds').delete().eq('id', id)
  if (error) throw error
}

// ── Вопросы ──
export type NewQuestionMode = 'free_text' | 'crossword_word' | 'choice' | 'anagram'

export function defaultModeFor(mechanic: string): NewQuestionMode {
  if (mechanic === 'anagram') return 'anagram'
  if (mechanic === 'crossword' || mechanic === 'four_pics') return 'crossword_word'
  if (mechanic === 'test_stop' || mechanic === 'stakes_unique') return 'choice'
  return 'free_text'
}

export async function createQuestion(round_id: string, mode: NewQuestionMode = 'free_text') {
  // позиция: max по всем (включая скрытые) + 1 — иначе конфликт unique(round_id, position)
  const { data: maxRow, error: maxError } = await supabase.from('pack_questions')
    .select('position').eq('round_id', round_id)
    .order('position', { ascending: false }).limit(1).maybeSingle()
  if (maxError) throw maxError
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

export async function deleteQuestion(id: string) {  // только owner (RLS)
  const { error } = await supabase.from('pack_questions').delete().eq('id', id)
  if (error) throw error
  void log('question', id, 'update', { deleted: true })
}

export async function updateQuestion(id: string, patch: Partial<Question>) {
  const { error } = await supabase.from('pack_questions').update(patch).eq('id', id).select('id').single()
  if (error) throw error
  void log('question', id, 'update', { fields: Object.keys(patch) })
}

export async function hideQuestion(id: string, hidden: boolean) {
  const { error } = await supabase.from('pack_questions').update({ hidden }).eq('id', id)
  if (error) throw error
  void log('question', id, hidden ? 'hide' : 'restore')
}

// ═══ БАНК ВОПРОСОВ ═══
// Банк — пакет со статусом 'bank'. Его раунды работают как рубрики
// («кино», «музыка», «про город»), а вопросы копируются в рабочие пакеты.
// Копируются, а НЕ переносятся: вопрос должен остаться в банке для будущих игр.

/** Найти банк или создать, если его ещё нет. Банк один на всех. */
export async function getOrCreateBank(): Promise<Pack> {
  const { data, error: readError } = await supabase.from('packs').select('*')
    .eq('status', 'bank').limit(1).maybeSingle()
  if (readError) throw readError
  if (data) return data as Pack
  const { data: created, error } = await supabase.from('packs')
    .insert({ name: 'Банк вопросов', status: 'bank' }).select().single()
  if (error) throw error
  return created as Pack
}

/** Скопировать вопрос в конец указанного раунда (в любую сторону: банк ⇄ пакет). */
export async function copyQuestionTo(questionId: string, targetRoundId: string) {
  const { data: q, error: e1 } = await supabase.from('pack_questions')
    .select('*').eq('id', questionId).single()
  if (e1) throw e1
  const { data: maxRow, error: maxError } = await supabase.from('pack_questions')
    .select('position').eq('round_id', targetRoundId)
    .order('position', { ascending: false }).limit(1).maybeSingle()
  if (maxError) throw maxError
  const src = q as Question & { service?: unknown; is_final_question?: boolean }
  const { data, error } = await supabase.from('pack_questions').insert({
    round_id: targetRoundId,
    position: (maxRow?.position ?? -1) + 1,
    question_text: src.question_text,
    // media копируем ССЫЛКАМИ: файл остаётся в хранилище исходного пакета,
    // повторной загрузки не требуется
    media: src.media,
    answer: src.answer,
    answer_note: src.answer_note,
    service: src.service ?? {},
    is_final_question: src.is_final_question ?? false,
  }).select().single()
  if (error) throw error
  void log('question', data.id, 'duplicate', { from: questionId })
  return data as Question
}

/** ПЕРЕНЕСТИ вопрос в банк: копия в рубрику + удаление из раунда.
 *  Порядок важен: сначала успешная копия, только потом удаление —
 *  иначе при обрыве связи вопрос пропал бы совсем. */
export async function moveQuestionToBank(
  questionId: string, bankRoundId: string, canDelete: boolean,
) {
  await copyQuestionTo(questionId, bankRoundId)
  if (canDelete) await deleteQuestion(questionId)
  else await hideQuestion(questionId, true)   // у редактора нет прав на удаление
}

/** Поменять два вопроса местами. Как и у раундов, через временную позицию:
 *  на паре (round_id, position) висит unique, прямой обмен упрётся в него. */
export async function swapQuestions(
  a: { id: string; position: number }, b: { id: string; position: number },
) {
  await swapPositions('pack_questions', a, b)
}

/** Выгрузка пакета в CSV для Excel.
 *  Excel не понимает JSON без плясок, поэтому основной формат — таблица.
 *  BOM в начале обязателен: без него Excel открывает кириллицу кракозябрами. */
export { exportPackCsv } from './exportCsv'

/** История отыгрышей пакета (миграция 0013), новые сверху. Разовый фетч,
 *  как и остальной экспорт редактора — не живой экран, полинг не нужен. */
export async function listPackPlays(packId: string): Promise<PackPlay[]> {
  return historyPages<PackPlay>((from, to) => supabase.from('pack_plays')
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
  type Shown = { game_id: string; question_ref: string; shown_at: string }
  const [answers, shown] = await Promise.all([
    historyByIds(ids, batch => historyPages<Answer>((from, to) => supabase.from('answers')
      .select('*', { count: 'exact' }).in('game_id', batch).order('id').range(from, to))),
    historyByIds(ids, batch => historyPages<Shown>((from, to) => supabase.from('question_shown')
      .select('game_id, question_ref, shown_at', { count: 'exact' }).in('game_id', batch)
      .order('game_id').order('question_ref').range(from, to))),
  ])
  // teams НЕ тянем по game_id: в строках, созданных ДО 10.80 (когда
  // upsertTeam шёл по имени), одна строка команды переиспользовалась между
  // играми и её game_id перезаписывался последней игрой — выборка по game_id
  // для старых отыгрышей вернёт пусто → «?» вместо имени в CSV. Тянем по id
  // из уникальных team_id, реально встретившихся в ответах.
  const teams = await historyByIds(answers.map(a => a.team_id), batch =>
    historyPages<Team>((from, to) => supabase.from('teams')
      .select('*', { count: 'exact' }).in('id', batch).order('id').range(from, to)))
  return {
    answers, teams,
    shownAt: new Map(shown.map(r => [shownKey(r.game_id, r.question_ref), r.shown_at])),
    plays,
  }
}

/** Выгрузка пакета в JSON — страховка перед удалением медиа или раунда. */
export function exportPackJson(pack: LoadedPack) {
  return JSON.stringify({
    exported_at: new Date().toISOString(),
    pack: { id: pack.id, status: pack.status, is_private: pack.is_private, name: pack.name, theme: pack.theme, settings: pack.settings },
    rounds: pack.rounds.map(r => ({
      id: r.id, position: r.position, title_lines: r.title_lines, rules_audio: r.rules_audio,
      answers_reveal: r.answers_reveal, meta_line_override: r.meta_line_override, status: r.status,
      title: r.title_lines.join(' '), mechanic: r.mechanic,
      timer_seconds: r.timer_seconds, off_scoreboard: r.off_scoreboard,
      rules: r.rules, settings: r.settings,
      questions: r.questions.map(q => ({
        id: q.id, service: q.service, status: q.status, is_final_question: q.is_final_question,
        position: q.position, text: q.question_text, answer: q.answer,
        note: q.answer_note, media: q.media, hidden: q.hidden,
        played_at: q.played_at,
      })),
    })),
  }, null, 2)
}

/** Отметить вопрос отыгранным. Ставится автоматически в момент ПОКАЗА —
 *  так отметка остаётся, даже если игра прервалась на середине.
 *  Ошибку глушим: провал отметки не должен ломать ход раунда. */
export async function markPlayed(id: string): Promise<void> {
  await supabase.from('pack_questions')
    .update({ played_at: new Date().toISOString() }).eq('id', id)
}
