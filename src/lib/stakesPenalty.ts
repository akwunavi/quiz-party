// ═══ Штраф за непоставленную ставку («Ставки уникальные», stakes_unique) ═══
// Чистый модуль: без сети, без DOM. Его читают computeTotals И computeRoundScores
// (одна функция на обе таблицы — разойтись они не могут), пульт, телефон,
// редактор и сверка devSeed. HANDOFF §3gn.
//
// ПРАВИЛА ВЕДУЩЕГО (словами):
//  1. На каждый вопрос нужно и поставить ставку, и ответить.
//  2. Не поставлена ставка → вычитается значение НЕИСПОЛЬЗОВАННОЙ ставки.
//     Штраф привязан к вопросу без ставки: неиспользованные значения идут по
//     возрастанию вопросам без ставки в порядке раунда (сумма от порядка не
//     зависит). Ставка 0 — поставленная ставка, не «пропуск».
//  3. Вопрос со ставкой, но без ответа (пусто и вердикта нет) = неверный: −ставка.
//  4. Применяется с момента показа ответов раунда. Во время приёма ответов
//     минуса нет — только предпросмотр «будет −N». Момент закрытия — строка
//     `q-adjust-stk-<раунд>` (на команду), её пишет пульт.
//  5. Считается ТОЛЬКО по таблице answers (по строкам команды), не по тому, что
//     видит телефон.
//
// РАЗМЕР ШТРАФА НЕ ХРАНИТСЯ — он пересчитывается из строк ответов при каждом
// подсчёте. Хранится только маркер закрытия и (отдельным ключом) отмена штрафа
// ведущим `q-adjust-stkoff-<раунд>`: answer_text 'waive' — не штрафовать,
// 'keep' — вернуть (последняя запись побеждает, строка одна на команду).

import type { Answer } from '../types/quiz'
import type { LoadedPack } from './packLoader'
import { autocheck } from './autocheck'
import { normalize } from './answerCheck'

/** РЕШЕНИЕ ВЕДУЩЕГО (подтверждено): команда без единой строки в раунде
 *  (не отвечала и не ставила) ШТРАФУЕТСЯ, как остальные — на сумму всего набора
 *  ставок. Ведущий при необходимости снимает штраф кнопкой «НЕ ШТРАФОВАТЬ».
 *  Для этого маркер закрытия пишется ВСЕМ командам, существующим на момент
 *  закрытия (в т. ч. без строк); команда, зарегистрированная позже, маркера за
 *  закрытый раунд не получает и штрафа за раунд, которого не видела, не имеет.
 *  Константа переключает ветку одним значением (false — старое поведение). */
export const PENALIZE_TEAM_WITHOUT_ROWS = true

/** Готовая строка для «Правил раунда» (кнопка в редакторе). */
export const STAKES_PENALTY_RULE =
  'Нужно и поставить ставку, и ответить. Вопрос без ставки — минус значение неиспользованной ставки; ставка без ответа — ответ неверный.'

/** answer_text маркера, когда раунд снова открыт для ответов */
export const STK_OPEN = 'open'
export const STK_CLOSE_PREFIX = 'q-adjust-stk-'
export const STK_WAIVE_PREFIX = 'q-adjust-stkoff-'
export const stkCloseRef = (ri: number) => `${STK_CLOSE_PREFIX}${ri}`
export const stkWaiveRef = (ri: number) => `${STK_WAIVE_PREFIX}${ri}`
/** служебная строка штрафа (маркер/отмена) — не ручная коррекция и не ответ */
export const isStakesServiceRef = (ref: string) => ref.startsWith(STK_CLOSE_PREFIX) || ref.startsWith(STK_WAIVE_PREFIX)

/** «Почему такие баллы?» на пульте (ревью 10.88): сколько ответов команды и сколько из них оценено/ждёт оценки. Служебные маркеры штрафа
 *  (`q-adjust-stk-*`) — не ответы команды и в счёт не идут; строки заявок (`…-bid`) оценки не требуют. */
export function teamAnswerCounts(answers: { team_id: string; question_ref: string; is_correct: boolean | null }[], teamId: string):
  { total: number; graded: number; pending: number } {
  const mine = answers.filter(a => a.team_id === teamId && !isStakesServiceRef(a.question_ref))
  return {
    total: mine.length,
    graded: mine.filter(a => a.is_correct !== null).length,
    pending: mine.filter(a => a.is_correct === null && !a.question_ref.endsWith('-bid')).length,
  }
}

type Round = LoadedPack['rounds'][number]
type Question = Round['questions'][number]

export type StakesPenaltyStatus =
  | 'off'        // штраф у раунда выключен / не та механика / бумага
  | 'no_rows'    // у команды нет ни одной строки в раунде: штраф есть (если закрыт), статус — для подсказки на пульте
  | 'ok'
  | 'mismatch'   // число вопросов ≠ числу значений набора и т.п.: «неиспользованная» часть не начислена

export interface StakesPenaltyLine {
  questionId: string
  /** номер вопроса в раунде, с 0 */
  index: number
  kind: 'unused' | 'empty'
  /** сколько вычитается (≥ 0) */
  value: number
}

export interface StakesPenaltyResult {
  status: StakesPenaltyStatus
  lines: StakesPenaltyLine[]
  /** полный размер штрафа по текущим строкам (≥ 0) — «будет −N» */
  amount: number
  /** раунд уже закрыт для этой команды (есть маркер) */
  closed: boolean
  /** ведущий отменил штраф */
  waived: boolean
  /** что реально вычитается из счёта (≥ 0): amount, если закрыт и не отменён */
  applied: number
  /** вопросов с текстом, но без вердикта и без автопроверки — штраф за них не начислен */
  unchecked: number
  /** причины, по которым штраф посчитан не полностью (для пульта/телефона) */
  warnings: string[]
}

const NONE: StakesPenaltyResult = {
  status: 'off', lines: [], amount: 0, closed: false, waived: false, applied: 0, unchecked: 0, warnings: [],
}

/** Штраф вообще применим к раунду: механика, галочка, не бумага. */
export function stakesPenaltyActive(round: Round, playMode?: string): boolean {
  if (round.mechanic !== 'stakes_unique') return false
  if (playMode === 'paper') return false          // на бумаге ставок в базе нет
  return (round.settings as { penalizeMissingStakes?: boolean }).penalizeMissingStakes === true
}

/** Набор ставок раунда; по умолчанию 0–5. */
export function stakeValuesOf(round: Round): number[] {
  const v = (round.settings as { stakesValues?: number[] }).stakesValues
  return Array.isArray(v) ? v : [0, 1, 2, 3, 4, 5]
}

/** Вопросы, участвующие в игре (скрытые в игре не показываются; загрузчик их
 *  обычно и так не отдаёт). Телефон и пульт считают по тому же списку. */
export const visibleQuestions = (round: Round): Question[] => round.questions.filter(q => !q.hidden)

/** Набор годится для штрафа: не пуст, без повторов, по числу вопросов. */
export function stakesSetProblem(values: number[], questionCount: number): string | null {
  if (values.length === 0) return 'набор ставок пуст'
  if (new Set(values).size !== values.length) return 'в наборе ставок есть повторы'
  if (values.length !== questionCount)
    return `вопросов ${questionCount}, а значений ставок ${values.length}`
  return null
}

/** Автопроверка для счётчика «не проверено». `autocheck` сам терпим к урезанному
 *  пакету телефона (нет correct* — вернёт null, не бросит), поэтому обёртки нет:
 *  null здесь значит «проверить нечем». */
const safeAutocheck = (q: Question, text: string): boolean | null => autocheck(q.answer, text)

const blank = (t: string | null | undefined) => !normalize(t ?? '')

/** Штраф команды в раунде `ri`. `answers` — любые строки (фильтруем сами). */
export function computeStakesPenalty(
  round: Round, ri: number, teamId: string, answers: Answer[], playMode?: string,
): StakesPenaltyResult {
  if (!stakesPenaltyActive(round, playMode)) return NONE
  const questions = visibleQuestions(round)
  const mine = answers.filter(a => a.team_id === teamId)
  const byRef = new Map<string, Answer>()
  for (const a of mine) byRef.set(a.question_ref, a)

  // маркер с текстом 'open' — раунд снова принимает ответы (вернулись «Назад»), минуса нет
  const closed = byRef.has(stkCloseRef(ri)) && byRef.get(stkCloseRef(ri))?.answer_text !== STK_OPEN
  const waived = byRef.get(stkWaiveRef(ri))?.answer_text === 'waive'
  const hasRows = questions.some(q => byRef.has(`q-${q.id}`))

  if (!hasRows && !PENALIZE_TEAM_WITHOUT_ROWS) {
    return { ...NONE, status: 'no_rows', closed, waived }
  }

  const warnings: string[] = []
  const lines: StakesPenaltyLine[] = []
  let unchecked = 0

  // ── часть 1: «пустой ответ со ставкой = неверный» (действует всегда) ──
  const rowOf = (q: Question) => byRef.get(`q-${q.id}`)
  const missing: number[] = []                 // индексы вопросов без ставки
  const usedValues = new Set<number>()
  questions.forEach((q, i) => {
    const a = rowOf(q)
    if (!a || a.stake == null) { missing.push(i); return }
    const st = Number(a.stake)
    usedValues.add(st)
    // явный вердикт ведущего уважается: он уже в счёте раунда (верно +ставка+1,
    // неверно −ставка), второй раз не вычитаем
    if (a.is_correct != null) return
    if (blank(a.answer_text)) {
      // пусто и вердикта нет — неверный ответ (autocheck на пустом тексте всегда null)
      lines.push({ questionId: q.id, index: i, kind: 'empty', value: st })
    } else if (safeAutocheck(q, a.answer_text) === null) {
      unchecked++        // текст есть, проверить нечем (режим «none») — без штрафа
    }   // иначе у ответа есть автовердикт: штрафа за непустой ответ нет при любом вердикте
  })
  if (unchecked > 0) warnings.push(`не проверено вопросов: ${unchecked} — штраф за них не начислен`)

  // ── часть 2: «неиспользованные ставки» ──
  const values = stakeValuesOf(round)
  let status: StakesPenaltyStatus = 'ok'
  if (missing.length > 0) {
    const problem = stakesSetProblem(values, questions.length)
    if (problem) {
      status = 'mismatch'
      warnings.push(`${problem} — штраф за непоставленные ставки не начислен`)
    } else {
      const unused = values.filter(v => !usedValues.has(v)).sort((a, b) => a - b)
      if (unused.length !== missing.length) {
        // повторная ставка или значение вне набора: однозначно распределить нельзя
        status = 'mismatch'
        warnings.push('ставки команды не сходятся с набором (повтор или значение вне набора) — штраф за непоставленные не начислен')
      } else {
        missing.forEach((qi, k) => {
          lines.push({ questionId: questions[qi].id, index: qi, kind: 'unused', value: unused[k] })
        })
      }
    }
  }

  lines.sort((a, b) => a.index - b.index)
  const amount = lines.reduce((s, l) => s + l.value, 0)
  const applied = closed && !waived ? amount : 0
  if (!hasRows && status === 'ok') status = 'no_rows'
  return { status, lines, amount, closed, waived, applied, unchecked, warnings }
}

/** Сколько вычесть из счёта раунда (≥ 0) — единая точка для обеих функций totals.ts. */
export function stakesPenaltyApplied(
  round: Round, ri: number, teamId: string, answers: Answer[], playMode?: string,
): number {
  return computeStakesPenalty(round, ri, teamId, answers, playMode).applied
}

/** Состояние игры → вид для `stakesRoundClosed`: слайд-брифинг «перед итогами»
 *  (show_at: 'finale', фаза info у последнего раунда) — это уже конец игры. */
export function gameViewOf(
  pack: LoadedPack,
  gs: { phase: string; round_number: number; question_index: number; reveal?: boolean },
): StakesGameView {
  const slide = gs.phase === 'info' ? pack.settings?.info_slides?.[gs.question_index] : undefined
  return {
    phase: slide?.show_at === 'finale' ? 'finale' : gs.phase,
    round_number: gs.round_number, question_index: gs.question_index, reveal: gs.reveal,
  }
}

/** Состояние игры, нужное для решения «раунд закрыт». */
export interface StakesGameView {
  phase: string; round_number: number; question_index: number; reveal?: boolean
}

/** Раунд закрыт для штрафа по состоянию игры (пульт пишет маркер, когда это true).
 *  Прошлые раунды — закрыты всегда; текущий — с показа ответов:
 *  show_answers — закрыт (при after_question вопросы уже отыграны); при
 *  after_question ответ показывается на самом экране вопроса — закрыт на
 *  ПОСЛЕДНЕМ вопросе, когда ответ показан (reveal); табло/перерыв/подсчёт/
 *  финал после раунда — закрыт. Во время приёма ответов — нет. */
export function stakesRoundClosed(round: Round, ri: number, game: StakesGameView): boolean {
  if (ri < game.round_number) return true
  if (ri > game.round_number) return false
  switch (game.phase) {
    case 'show_answers': case 'scoreboard': case 'break': case 'counting': case 'finale':
      return true
    case 'question': case 'answer_time':
      return round.answers_reveal === 'after_question' && game.reveal === true
        && game.question_index >= visibleQuestions(round).length - 1
    default:
      return false
  }
}

/** Фазы, в которых раунд принимает ответы (нет «показан разбор»). */
const ACCEPTING_PHASES = ['question', 'recap', 'answer_time']

/** Игра РЕАЛЬНО вернулась к приёму ответов раунда `ri`: идёт приём ответов в этом
 *  раунде или в более раннем. info/слайд/перерыв/интро/табло — не возврат: маркеры
 *  не трогаем (ручной слайд не должен снимать уже начисленный штраф). */
export function stakesRoundAcceptsAgain(round: Round, ri: number, game: StakesGameView): boolean {
  if (!ACCEPTING_PHASES.includes(game.phase)) return false
  if (ri < game.round_number) return false
  return !stakesRoundClosed(round, ri, game)
}

/** Где нужно записать маркер закрытия: [раунд, команды без маркера]. */
export function markersToWrite(
  pack: LoadedPack, teamIds: string[], answers: Answer[],
  game: StakesGameView,
): { ri: number; teamId: string }[] {
  const playMode = pack.settings?.play_mode
  const out: { ri: number; teamId: string }[] = []
  pack.rounds.forEach((round, ri) => {
    if (!stakesPenaltyActive(round, playMode)) return
    if (!stakesRoundClosed(round, ri, game)) return
    // ранний раунд, в котором никто не отвечал (пропущен), не трогаем
    const refs = new Set(visibleQuestions(round).map(q => `q-${q.id}`))
    if (!answers.some(a => refs.has(a.question_ref))) return
    const ref = stkCloseRef(ri)
    // раунд уже закрывался (маркер в ЛЮБОМ состоянии, и 'open' тоже): команда без
    // строк и без маркера пришла ПОСЛЕ — раунда не видела, штрафа за него не получает
    const alreadyClosed = answers.some(a => a.question_ref === ref)
    for (const teamId of teamIds) {
      if (alreadyClosed && !answers.some(a => a.team_id === teamId && (refs.has(a.question_ref) || a.question_ref === ref)))
        continue
      // нет маркера или он «открыт» (раунд переоткрывали) — пишем закрытый
      if (!answers.some(a => a.team_id === teamId && a.question_ref === ref && a.answer_text !== STK_OPEN))
        out.push({ ri, teamId })
    }
  })
  return out
}

/** Подсказка телефону: что сервер видит у команды (для плашки-предупреждения). */
export function stakesPhoneSummary(
  round: Round, teamId: string, answers: Answer[],
): { placed: number[]; withoutStake: number[]; withoutAnswer: number[] } {
  const rows = new Map(answers.filter(a => a.team_id === teamId).map(a => [a.question_ref, a]))
  const placed: number[] = [], withoutStake: number[] = [], withoutAnswer: number[] = []
  visibleQuestions(round).forEach((q, i) => {
    const a = rows.get(`q-${q.id}`)
    if (a?.stake != null) placed.push(Number(a.stake)); else withoutStake.push(i)
    if (!a || blank(a.answer_text)) withoutAnswer.push(i)
  })
  return { placed, withoutStake, withoutAnswer }
}

/** Где маркер закрытия надо перевести в «открыт»: игра вернулась на приём ответов
 *  (или в более ранний раунд) — во время приёма ответов минуса нет. */
export function markersToReopen(
  pack: LoadedPack, teamIds: string[], answers: Answer[], game: StakesGameView,
): { ri: number; teamId: string }[] {
  const playMode = pack.settings?.play_mode
  const out: { ri: number; teamId: string }[] = []
  pack.rounds.forEach((round, ri) => {
    if (!stakesPenaltyActive(round, playMode)) return
    if (!stakesRoundAcceptsAgain(round, ri, game)) return
    const ref = stkCloseRef(ri)
    for (const teamId of teamIds) {
      if (answers.some(a => a.team_id === teamId && a.question_ref === ref && a.answer_text !== STK_OPEN))
        out.push({ ri, teamId })
    }
  })
  return out
}

/** Какую ставку считать «текущей» на телефоне. Серверные данные побеждают
 *  устаревшее локальное (ставку могли поменять с другого телефона команды), но
 *  локальное значение держится НЕ по часам, а пока сервер его не подтвердил:
 *  — есть неотправленная запись в очереди → локальное;
 *  — сервер уже показывает именно его → оно же;
 *  — ставку поставили на ЭТОМ телефоне (`localAt`, мс по серверным часам), а строка на
 *    сервере не новее (`serverAt`) или значения нет → опрос просто отстаёт, держим локальное;
 *  — строка на сервере новее нашего клика → её поменяли с другого телефона, сервер;
 *  — локальное осталось с прошлого сеанса (`localAt` нет) → сервер. */
export function resolveStake(o: {
  local: number | undefined; server: number | undefined; pending: boolean
  localAt?: number; serverAt?: number
}): number | undefined {
  if (o.local === undefined) return o.server
  if (o.pending) return o.local
  if (o.server === o.local) return o.local
  if (o.server === undefined) return o.local
  if (!o.localAt) return o.server
  if (o.serverAt === undefined || o.serverAt <= o.localAt) return o.local
  return o.server
}

/** Какой ответ отправить вместе со ставкой: локальный; если его нет, а ответ ЯВНО
 *  стёрт на этом телефоне (`cleared`) — пустой; иначе серверный (введён с другого
 *  телефона команды). Пустая строка вместо неизвестного стёрла бы чужой ответ, а
 *  серверный вместо стёртого — воскресил бы его. */
export function answerTextForStake(
  local: string | undefined, server: string | undefined, cleared = false,
): string {
  if (local !== undefined) return local
  if (cleared) return ''
  return server ?? ''
}

/** Ответ «стёрт на этом телефоне» ещё действует? Нет, если после стирания на сервере появился
 *  НЕпустой ответ новее момента стирания — его вписали с другого телефона команды, и стирать
 *  его ставкой нельзя. `clearedAt` и `serverAt` — мс по часам базы. */
export function clearedStillApplies(
  clearedAt: number | undefined, server: { text?: string | null; at?: number } | undefined,
): boolean {
  if (clearedAt === undefined) return false
  if (server && !blank(server.text) && server.at !== undefined && server.at > clearedAt) return false
  return true
}
