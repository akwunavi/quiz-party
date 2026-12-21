// ═══ ФИНАЛ С РАСКРЫТИЕМ ЗАКРЫТЫХ РАУНДОВ — ЧИСТЫЙ ПЛАН (без сети, без DOM, без оформления) ═══
// 10.84, HANDOFF §3gm. Отдельно от «кожи»: тема рисует кадры (src/ny/book/BookFinale.tsx), а ЧТО и В КАКОМ ПОРЯДКЕ показывать решает этот файл.
// Чтобы подключить другую тему, нужна только новая «кожа» над теми же кадрами — логику, шаги и тайминги здесь менять не надо.
//
// Идея (решение ведущего):
//  · «последнее табло» — последний по порядку раунд пакета с настройкой show_scoreboard_after (lib/flow.ts). Баллы ДО него включительно —
//    ОТКРЫТЫЙ счёт: игроки его видели. Зачётные раунды ПОСЛЕ него — ЗАКРЫТЫЕ (счёт скрыт до финала). Нет ни одного табло — все раунды открытые.
//  · шаг 0 «гонка»: полосы растут по открытым раундам, места меняются (всё само, медленно);
//  · шаг 1 «завеса»: счёт прячется за «?»; шаги 2…N+1 — раскрытие команд по одной, от ПОСЛЕДНЕГО места по открытому счёту к первому
//    (в духе Евровидения: команда показывает открытый счёт, к нему добавляются закрытые раунды, она встаёт в таблицу среди УЖЕ раскрытых,
//    нераскрытые остаются ниже со «?»). Последняя (лидер открытого счёта) раскрывается особо — закрытые раунды по одному, пауза, вспышка;
//  · последний шаг — таблица «разбивка по раундам».
// Суммы НЕ пересчитываются: итог берётся из computeTotals, очки раундов — из computeRoundScores, места — из rankTeams (plan получает их готовыми).
// Расхождение (ручная корректировка и т. п.) относится на последний показываемый раунд, чтобы итог на экране всегда равнялся итогу в таблице.
import type { Answer, Team, GameState } from '../types/quiz'
import { computeRoundScores, computeTotals } from './totals'
import { rankTeams } from './ranking'
import { sortTeamsForLobby } from './teamOrder'
import { displayRoundNumber, type LoadedPack } from './roundMeta'

/** Тайминги шагов, мс. Медленный темп: проектор смотрят издалека. */
export const FIN_T = {
  lead: 1200,        // пауза до первого раунда гонки
  popToGrow: 900,    // от появления «+N» до роста полосы
  grow: 2400,        // рост полосы / счёт очков
  reorder: 3900,     // от начала раунда до перестановки строк
  move: 1900,        // перестановка строк
  roundEnd: 700,     // пауза после перестановки
  veil: 2800,        // завеса «?»
  winnerHold: 5000,  // победитель без раскрытия: вспышка и пауза
  revealPop: 1200,   // команда показала открытый счёт → «+N»
  revealGrow: 1500,  // → рост полосы
  revealMove: 4500,  // → встала в таблицу
  revealEnd: 1500,   // пауза после перестановки
  suspense: 3500,    // лидер: затемнение, пауза перед первым закрытым раундом
  drum: 1700,        // лидер: барабанная дробь перед каждым закрытым раундом
  partHold: 3000,    // лидер: рост полосы + пауза после закрытого раунда
  moveWait: 800,     // лидер: перед перестановкой
  flashHold: 4800,   // лидер: вспышка победителя
  table: 1800,       // переход к таблице
} as const

/** Через сколько после конца шага включается следующий в режиме «автоматически». */
export const FIN_AUTO_GAP_MS = 15_000
/** Фаза A (гонка) переходит к «завесе» сама — маленькая пауза после конца. */
export const FIN_RACE_GAP_MS = 1500

// ───────────────────────── вход ─────────────────────────
export interface FinaleInput {
  /** id команд в порядке РЕГИСТРАЦИИ (стартовый порядок строк, без намёка на итог) */
  teamIds: string[]
  /** итоговый рейтинг из rankTeams: порядок, сумма, место */
  ranked: { id: string; total: number; place: number }[]
  /** по индексу раунда пакета: зачётный ли и есть ли после него табло; num/title — подпись */
  rounds: { scored: boolean; board: boolean; num: string; title: string }[]
  /** очки по раундам (computeRoundScores), индекс — раунд пакета */
  roundScores: Map<string, number[]>
}

// ───────────────────────── кадры ─────────────────────────
export type RowTone = 'idle' | 'hot' | 'veil' | 'win' | 'dim'
export interface DeltaFrame { text: string; kind: 'up' | 'dn' | 'zero'; key: number; sub?: string }
export interface RowFrame {
  slot: number
  /** доля полосы 0…1 (от максимального счёта игры) */
  frac: number
  /** null — «?» */
  score: number | null
  /** null — «·» */
  rank: number | null
  delta: DeltaFrame | null
  tone: RowTone
  /** барабанная дробь: счёт дрожит */
  drum: boolean
}
export type PipState = 'done' | 'cur' | 'todo' | 'secret'
export interface Frame {
  /** мс от начала шага */
  at: number
  rows: Record<string, RowFrame>
  label: string
  pips: { label: string; state: PipState }[]
  vig: boolean
  flash: boolean
  /** показывать таблицу «разбивка по раундам» вместо полос */
  table: boolean
}
export interface Timeline { frames: Frame[]; durationMs: number }

export type FinaleStep =
  | { kind: 'race' }
  | { kind: 'veil' }
  | { kind: 'reveal'; teamId: string; index: number; last: boolean }
  | { kind: 'table' }

export interface TableRow { id: string; parts: number[]; best: boolean[]; total: number; place: number }
export interface FinalePlan {
  teamIds: string[]
  finalOrder: string[]
  place: Map<string, number>
  total: Map<string, number>
  openRounds: number[]
  closedRounds: number[]
  /** очки по открытым раундам (с поправкой расхождения, если закрытых нет) */
  openParts: Map<string, number[]>
  /** накопленный открытый счёт после каждого открытого раунда: cum[id][k-1] */
  cum: Map<string, number[]>
  open: Map<string, number>
  /** очки по закрытым раундам (с поправкой расхождения в последнем) */
  closedParts: Map<string, number[]>
  closedSum: Map<string, number>
  /** порядок по открытому счёту, лучшая команда первой */
  openOrder: string[]
  /** порядок раскрытия: от последнего места по открытому счёту к первому */
  revealOrder: string[]
  hasReveal: boolean
  maxScore: number
  steps: FinaleStep[]
  rounds: FinaleInput['rounds']
  scoredIdx: number[]
  table: { cols: { idx: number; num: string; title: string }[]; rows: TableRow[] }
}

const EPS = 1e-9
const fmt = (n: number): string => {
  const r = Math.round(n * 100) / 100
  return String(Object.is(r, -0) ? 0 : r)
}

/** «+7», «−3», «0» — тот же вид, что у меток прироста (resultsPlan.deltaView). */
export function deltaFrame(d: number, key: number, sub?: string): DeltaFrame {
  const r = Math.round(d * 100) / 100
  if (r === 0) return { text: '0', kind: 'zero', key, sub }
  return r > 0 ? { text: `+${fmt(r)}`, kind: 'up', key, sub } : { text: `−${fmt(-r)}`, kind: 'dn', key, sub }
}

/** Плотная нумерация мест (как rankTeams): равные очки — одно место, следующее не пропускается. */
export function denseRanks(ids: string[], score: (id: string) => number): Map<string, number> {
  const sorted = [...ids].sort((a, b) => score(b) - score(a))
  const out = new Map<string, number>()
  let place = 0, prev: number | null = null
  for (const id of sorted) {
    const s = score(id)
    if (prev === null || Math.abs(s - prev) > EPS) place += 1
    prev = s
    out.set(id, place)
  }
  return out
}

// ───────────────────────── план ─────────────────────────
export function buildFinalePlan(inp: FinaleInput): FinalePlan {
  const ids = inp.teamIds
  const finalOrder = inp.ranked.map(r => r.id)
  const finalIdx = new Map(finalOrder.map((id, i) => [id, i]))
  const regIdx = new Map(ids.map((id, i) => [id, i]))
  const place = new Map(inp.ranked.map(r => [r.id, r.place]))
  const total = new Map(inp.ranked.map(r => [r.id, r.total]))
  for (const id of ids) if (!total.has(id)) { total.set(id, 0); place.set(id, ids.length) }

  const scoredIdx = inp.rounds.map((r, i) => (r.scored ? i : -1)).filter(i => i >= 0)
  let lastBoard = -1
  inp.rounds.forEach((r, i) => { if (r.board) lastBoard = i })
  const openRounds = lastBoard < 0 ? scoredIdx : scoredIdx.filter(i => i <= lastBoard)
  const closedRounds = lastBoard < 0 ? [] : scoredIdx.filter(i => i > lastBoard)

  const rs = (id: string, i: number) => inp.roundScores.get(id)?.[i] ?? 0
  const openParts = new Map<string, number[]>(), closedParts = new Map<string, number[]>()
  const cum = new Map<string, number[]>(), open = new Map<string, number>(), closedSum = new Map<string, number>()
  for (const id of ids) {
    const op = openRounds.map(i => rs(id, i))
    const cp = closedRounds.map(i => rs(id, i))
    const drift = (total.get(id) ?? 0) - op.reduce((a, b) => a + b, 0) - cp.reduce((a, b) => a + b, 0)
    if (Math.abs(drift) > EPS) {
      if (cp.length) cp[cp.length - 1] += drift
      else if (op.length) op[op.length - 1] += drift
    }
    let s = 0
    const c = op.map(v => (s += v))
    openParts.set(id, op); closedParts.set(id, cp); cum.set(id, c)
    open.set(id, s)
    closedSum.set(id, cp.reduce((a, b) => a + b, 0))
  }

  const plan0 = { ids, finalIdx, regIdx, openParts, cum }
  const openOrder = orderAtK(plan0, openRounds.length)
  const revealOrder = [...openOrder].reverse()
  const hasReveal = closedRounds.length > 0 && ids.length > 0

  let maxScore = 1
  for (const id of ids) {
    maxScore = Math.max(maxScore, total.get(id) ?? 0, ...(cum.get(id) ?? []))
  }

  const steps: FinaleStep[] = []
  if (openRounds.length > 0 && ids.length > 0) steps.push({ kind: 'race' })
  if (hasReveal) {
    steps.push({ kind: 'veil' })
    revealOrder.forEach((teamId, index) => steps.push({ kind: 'reveal', teamId, index, last: index === revealOrder.length - 1 }))
  }
  steps.push({ kind: 'table' })

  // таблица «разбивка по раундам»: колонки — зачётные раунды, победитель раунда (максимум в колонке) отмечен (все равные максимуму, если он > 0)
  const cols = scoredIdx.map(idx => ({ idx, num: inp.rounds[idx].num, title: inp.rounds[idx].title }))
  const rows: TableRow[] = finalOrder.map(id => {
    const parts = scoredIdx.map(i => rs(id, i))
    const drift = (total.get(id) ?? 0) - parts.reduce((a, b) => a + b, 0)
    if (Math.abs(drift) > EPS && parts.length) parts[parts.length - 1] += drift
    return { id, parts, best: parts.map(() => false), total: total.get(id) ?? 0, place: place.get(id) ?? 0 }
  })
  // подсветка = победитель РАУНДА (максимум в колонке среди команд, если он > 0; равные максимуму подсвечены все)
  cols.forEach((_, ci) => {
    const mx = Math.max(0, ...rows.map(r => r.parts[ci]))
    if (mx > 0) rows.forEach(r => { r.best[ci] = Math.abs(r.parts[ci] - mx) < EPS })
  })

  return {
    teamIds: ids, finalOrder, place, total, openRounds, closedRounds, openParts, cum, open, closedParts, closedSum,
    openOrder, revealOrder, hasReveal, maxScore, steps, rounds: inp.rounds, scoredIdx, table: { cols, rows },
  }
}

interface OrderCtx { ids: string[]; finalIdx: Map<string, number>; regIdx: Map<string, number>; openParts: Map<string, number[]>; cum: Map<string, number[]> }
/** Порядок команд после k открытых раундов: больше очков — выше; при равенстве — раунды с конца (как rankTeams), затем итоговый рейтинг. k = 0 — порядок регистрации. */
function orderAtK(c: OrderCtx, k: number): string[] {
  if (k <= 0) return [...c.ids]
  const val = (id: string) => c.cum.get(id)?.[k - 1] ?? 0
  return [...c.ids].sort((a, b) => {
    const d = val(b) - val(a)
    if (Math.abs(d) > EPS) return d
    const pa = c.openParts.get(a) ?? [], pb = c.openParts.get(b) ?? []
    for (let i = k - 1; i >= 0; i--) {
      const dd = (pb[i] ?? 0) - (pa[i] ?? 0)
      if (Math.abs(dd) > EPS) return dd
    }
    return (c.finalIdx.get(a) ?? 0) - (c.finalIdx.get(b) ?? 0) || (c.regIdx.get(a) ?? 0) - (c.regIdx.get(b) ?? 0)
  })
}

/** Порядок и места после k открытых раундов (для кадров гонки). */
export function openStandings(plan: FinalePlan, k: number): { order: string[]; place: Map<string, number> } {
  const finalIdx = new Map(plan.finalOrder.map((id, i) => [id, i]))
  const regIdx = new Map(plan.teamIds.map((id, i) => [id, i]))
  const order = orderAtK({ ids: plan.teamIds, finalIdx, regIdx, openParts: plan.openParts, cum: plan.cum }, k)
  const val = (id: string) => (k <= 0 ? 0 : plan.cum.get(id)?.[k - 1] ?? 0)
  return { order, place: denseRanks(plan.teamIds, val) }
}

/**
 * Слоты строк, когда раскрыто k команд: раскрытые — сверху, по итоговому рейтингу среди себя; нераскрытые — ниже, в порядке открытого счёта.
 * Каждый вызов — перестановка 0…N-1: строки никогда не занимают один слот (нет наложений).
 */
export function revealLayout(plan: FinalePlan, k: number): Map<string, number> {
  const R = new Set(plan.revealOrder.slice(0, k))
  const top = plan.finalOrder.filter(id => R.has(id))
  const rest = plan.openOrder.filter(id => !R.has(id))
  const slots = new Map<string, number>()
  ;[...top, ...rest].forEach((id, i) => slots.set(id, i))
  return slots
}

/** Места среди уже раскрытых (плотная нумерация по итоговой сумме). */
export function revealedPlaces(plan: FinalePlan, k: number): Map<string, number> {
  const R = plan.revealOrder.slice(0, k)
  return denseRanks(R, id => plan.total.get(id) ?? 0)
}

// ───────────────────────── шаги и управление ─────────────────────────
export const clampStep = (plan: FinalePlan, q: number | null | undefined): number =>
  Math.min(Math.max(0, Math.floor(Number.isFinite(q as number) ? (q as number) : 0)), plan.steps.length - 1)

export type FinaleMode = 'secret' | 'show' | 'bar'
type FinaleState = Pick<GameState, 'game_id' | 'melody'>

// Сценарий выбирается заново для каждой игры. Старый reveal отражает
// в том числе бумажный режим и не означает явного выбора «Бара».
export function finaleSettings(g: FinaleState) {
  const fin = g.melody?.fin
  return fin?.game != null && fin.game !== g.game_id ? undefined : fin
}

export const finaleMode = (g: FinaleState): FinaleMode => {
  const mode = finaleSettings(g)?.scenario
  return mode === 'show' || mode === 'bar' ? mode : 'secret'
}

/** «Откуда жали» для переходов финала. Ревью 10.88: берём СЫРОЙ `question_index` из базы, а не подрезанный `clampStep` — если план стал короче
 *  номера шага в базе (закрыли/открыли раунд, поправили оценки), с подрезанным номером «Далее/Назад» вечно отвечали «устарело»,
 *  потому что `navMatches` сверяет с базой. Цель перехода по-прежнему считается от подрезанного шага. */
export const finaleFrom = (g: { game_id: string; round_number: number; question_index?: number | null; melody?: GameState['melody'] }) =>
  ({ game_id: g.game_id, phase: 'finale', round_number: g.round_number, question_index: g.question_index ?? 0,
    finaleEpoch: finaleSettings(g)?.epoch ?? 0 })

/** Подпись кнопки «дальше» на шаге `step` (null — дальше некуда). */
export function nextStepLabel(plan: FinalePlan, step: number): string | null {
  const next = plan.steps[step + 1]
  if (!next) return null
  if (next.kind === 'table') return 'ПОКАЗАТЬ ТАБЛИЦУ →'
  if (next.kind === 'veil') return 'К ЗАКРЫТЫМ РАУНДАМ →'
  if (next.kind === 'reveal') return next.last ? 'РАСКРЫТЬ ПОСЛЕДНЮЮ КОМАНДУ →' : 'РАСКРЫТЬ СЛЕДУЮЩУЮ →'
  return 'ДАЛЬШЕ →'
}

export type AutoPolicy = { kind: 'auto' | 'gated' | 'end'; delayMs: number }
/**
 * Что делать, когда шаг отыграл: гонка (фаза A) идёт к «завесе» сама всегда; остальные шаги — по тапу ведущего или (флаг) через 15 с;
 * после таблицы дальше нет. Гонка без закрытых раундов ведёт к таблице как обычный шаг (тап/15 с).
 */
export function autoPolicy(plan: FinalePlan, step: number, auto: boolean): AutoPolicy {
  const cur = plan.steps[step], next = plan.steps[step + 1]
  if (!cur || !next) return { kind: 'end', delayMs: 0 }
  if (cur.kind === 'race' && next.kind === 'veil') return { kind: 'auto', delayMs: FIN_RACE_GAP_MS }
  return auto ? { kind: 'auto', delayMs: FIN_AUTO_GAP_MS } : { kind: 'gated', delayMs: 0 }
}

/** Сколько ждать до автоперехода: от `since` (по часам базы) до `since + delay`. Не меньше нуля. */
export const autoRemainingMs = (since: number, delayMs: number, now: number): number => Math.max(0, since + delayMs - now)

// ───────────────────────── кадры шагов ─────────────────────────
const clone = (f: Frame): Frame => ({ ...f, rows: Object.fromEntries(Object.entries(f.rows).map(([k, v]) => [k, { ...v }])), pips: f.pips.map(p => ({ ...p })) })

function pipsFor(plan: FinalePlan, open: number, closedState: (j: number) => PipState): Frame['pips'] {
  return plan.scoredIdx.map(idx => {
    const label = `Р${plan.rounds[idx].num}`
    const oi = plan.openRounds.indexOf(idx)
    if (oi >= 0) return { label, state: oi < open ? 'done' : oi === open ? 'cur' : 'todo' } as const
    return { label, state: closedState(plan.closedRounds.indexOf(idx)) }
  })
}

export function zeroFrame(plan: FinalePlan): Frame {
  const rows: Record<string, RowFrame> = {}
  plan.teamIds.forEach((id, i) => { rows[id] = { slot: i, frac: 0, score: 0, rank: null, delta: null, tone: 'idle', drum: false } })
  return {
    at: 0, rows, label: '', vig: false, flash: false, table: false,
    pips: pipsFor(plan, -1, () => (plan.hasReveal ? 'secret' : 'todo')),
  }
}

const cache = new WeakMap<FinalePlan, Timeline[]>()

/** Кадры шага: стартовое состояние берётся из конца предыдущего шага (`startFrame`), потому что перезагрузка проектора посреди финала должна показать то же самое. */
export function stepTimeline(plan: FinalePlan, step: number): Timeline {
  let list = cache.get(plan)
  if (!list) { list = []; cache.set(plan, list) }
  const s = Math.min(Math.max(0, step), plan.steps.length - 1)
  return (list[s] ??= buildTimeline(plan, s))
}

/** Состояние, с которого начинается шаг. */
export function startFrame(plan: FinalePlan, step: number): Frame {
  if (step <= 0) return zeroFrame(plan)
  const prev = stepTimeline(plan, step - 1)
  return prev.frames.length ? prev.frames[prev.frames.length - 1] : startFrame(plan, step - 1)
}

function buildTimeline(plan: FinalePlan, step: number): Timeline {
  const st = plan.steps[step]
  let cur = clone(startFrame(plan, step))
  const frames: Frame[] = []
  let key = step * 1000
  const emit = (at: number, mut: (f: Frame) => void) => {
    cur = clone(cur); cur.at = at; mut(cur); frames.push(cur)
  }
  const fr = (v: number) => Math.max(0, Math.min(1, v / plan.maxScore))
  const winners = new Set(plan.finalOrder.filter(id => plan.place.get(id) === 1))
  // подпись «Победитель игры» — только там, где шапка уже есть (гонка без закрытых раундов): в раскрытии шапки нет, и появление подписи сдвинуло бы полосы
  const markWinners = (f: Frame) => {
    for (const id of plan.teamIds) f.rows[id].tone = winners.has(id) ? 'win' : 'dim'
    f.vig = false; f.flash = true
    if (st.kind === 'race') f.label = winners.size > 1 ? 'Победители игры' : 'Победитель игры'
  }

  if (st.kind === 'race') {
    let T = FIN_T.lead
    const K = plan.openRounds.length
    for (let k = 1; k <= K; k++) {
      const ridx = plan.openRounds[k - 1]
      const info = plan.rounds[ridx]
      const { order, place } = openStandings(plan, k)
      emit(T, f => {
        f.label = `Раунд ${info.num} · ${info.title}`
        f.pips = pipsFor(plan, k - 1, () => (plan.hasReveal ? 'secret' : 'todo'))
        for (const id of plan.teamIds) f.rows[id].delta = deltaFrame(plan.openParts.get(id)?.[k - 1] ?? 0, ++key)
      })
      emit(T + FIN_T.popToGrow, f => {
        for (const id of plan.teamIds) { const r = f.rows[id]; const v = plan.cum.get(id)?.[k - 1] ?? 0; r.frac = fr(v); r.score = v }
      })
      emit(T + FIN_T.reorder, f => {
        f.pips = pipsFor(plan, k, () => (plan.hasReveal ? 'secret' : 'todo'))
        order.forEach((id, i) => { f.rows[id].slot = i })
        for (const id of plan.teamIds) { f.rows[id].rank = place.get(id) ?? null; f.rows[id].delta = null }
      })
      T += FIN_T.reorder + FIN_T.move + FIN_T.roundEnd
    }
    if (!plan.hasReveal) {
      emit(T, markWinners)
      T += FIN_T.winnerHold
    }
    return { frames, durationMs: T }
  }

  if (st.kind === 'veil') {
    emit(300, f => {
      f.label = ''; f.vig = true
      for (const id of plan.teamIds) { const r = f.rows[id]; r.score = null; r.rank = null; r.tone = 'veil'; r.delta = null }
    })
    return { frames, durationMs: FIN_T.veil }
  }

  if (st.kind === 'reveal') {
    const k = st.index + 1
    const id = st.teamId
    const open = plan.open.get(id) ?? 0
    const tot = plan.total.get(id) ?? 0
    const layout = revealLayout(plan, k)
    const places = revealedPlaces(plan, k)
    const applyLayout = (f: Frame) => {
      layout.forEach((slot, tid) => { f.rows[tid].slot = slot })
      places.forEach((p, tid) => { f.rows[tid].rank = p })
    }
    if (!st.last) {
      emit(0, f => { f.label = ''; f.rows[id].tone = 'hot'; f.rows[id].score = open })
      emit(FIN_T.revealPop, f => { f.rows[id].delta = deltaFrame(plan.closedSum.get(id) ?? 0, ++key) })
      emit(FIN_T.revealGrow, f => { f.rows[id].frac = fr(tot); f.rows[id].score = tot })
      emit(FIN_T.revealMove, f => { f.rows[id].tone = 'idle'; f.rows[id].delta = null; applyLayout(f) })
      return { frames, durationMs: FIN_T.revealMove + FIN_T.move + FIN_T.revealEnd }
    }
    // последняя команда: затемнение, закрытые раунды по одному, барабанная дробь, вспышка
    const parts = plan.closedParts.get(id) ?? []
    emit(0, f => {
      f.label = ''; f.vig = true
      f.rows[id].tone = 'hot'; f.rows[id].score = open
    })
    let t = FIN_T.suspense, run = open
    parts.forEach((p, j) => {
      const ridx = plan.closedRounds[j]
      emit(t, f => { f.rows[id].drum = true; f.pips = pipsFor(plan, plan.openRounds.length, jj => (jj < j ? 'done' : jj === j ? 'cur' : 'secret')) })
      run += p
      const snap = run
      emit(t + FIN_T.drum, f => {
        f.rows[id].drum = false
        f.rows[id].delta = deltaFrame(p, ++key, `Р${plan.rounds[ridx].num}`)
        f.rows[id].frac = fr(snap); f.rows[id].score = snap
      })
      t += FIN_T.drum + FIN_T.partHold
    })
    emit(t + FIN_T.moveWait, f => {
      f.rows[id].tone = 'idle'; f.rows[id].delta = null
      f.pips = pipsFor(plan, plan.openRounds.length, () => 'done')
      applyLayout(f)
    })
    t += FIN_T.moveWait + FIN_T.move + FIN_T.roundEnd
    emit(t, markWinners)
    return { frames, durationMs: t + FIN_T.flashHold }
  }

  // таблица
  emit(0, f => { f.table = true; f.flash = false; f.vig = false; f.label = 'Разбивка по раундам'; f.pips = [] })
  return { frames, durationMs: FIN_T.table }
}

// ───────────────────────── сборка из игры ─────────────────────────
/** Один расчёт на снимок игры. Пульт и проектор берут из него и места
 * для награждения, и порядок раскрытия, включая разделённые места. */
export function finaleSnapshot(pack: LoadedPack, teams: Team[], answers: Answer[], mode: FinaleMode) {
  const totals = computeTotals(pack, teams, answers)
  const roundScores = computeRoundScores(pack, teams, answers)
  const rows = rankTeams(teams, totals, answers, roundScores)
  const places = [...new Set(rows.map(r => r.place))].filter(p => p <= 3).sort((a, b) => b - a)
  const scored = pack.rounds.map((r, i) => ({ r, i })).filter(x => !x.r.off_scoreboard)
  const plan = mode === 'secret' ? buildFinalePlan({
    teamIds: sortTeamsForLobby(teams).map(t => t.id),
    ranked: rows.map(r => ({ id: r.team.id, total: r.total, place: r.place })),
    rounds: pack.rounds.map((r, i) => ({
      scored: !r.off_scoreboard,
      board: !!(r.settings as { show_scoreboard_after?: boolean } | undefined)?.show_scoreboard_after,
      num: displayRoundNumber(pack, i),
      title: r.title_lines.join(' ').replace(/\s+/g, ' ').trim(),
    })),
    roundScores,
  }) : null
  return { totals, roundScores, rows, places, scored, plan }
}

/** Отпечаток плана: поллинг базы каждый раз пересобирает план, а проигрыш шага должен перезапускаться только если ИЗМЕНИЛИСЬ данные. */
export function finalePlanSignature(p: FinalePlan): string {
  return JSON.stringify([
    p.teamIds, p.finalOrder, [...p.total], [...p.place], p.openRounds, p.closedRounds,
    [...p.openParts], [...p.closedParts], p.rounds.map(r => [r.scored, r.board, r.num, r.title]),
  ])
}

/** Старый таймер пишет шаги только в режиме «шоу». Здесь bookFin означает применение плана раскрытия в любой теме.
 *  Онлайн-игра пишет reveal=false («шоу»), и без этого условия таймер «шоу» за 3 с прокручивал финал «Книги» вслепую (ревью 10.84). */
export const legacyShowTickAllowed = (o: { bookFin: boolean; bar: boolean; step: number; winnerStep: number; cinematicDone: boolean }): boolean =>
  !o.bookFin && !o.bar && o.step <= o.winnerStep && o.cinematicDone

/** «Гонка идёт» — ОДНА формула для проектора и админки: шаг гонки, за ним завеса (сама), и гонка ещё не доиграла. */
export const raceRunning = (plan: FinalePlan, step: number, raceDone: boolean): boolean =>
  plan.steps[step]?.kind === 'race' && plan.steps[step + 1]?.kind === 'veil' && !raceDone

/** Пауза перед повтором записи шага после сетевой ошибки (попытка 1, 2, …); null — попытки кончились. */
export const finaleRetryDelayMs = (attempt: number, maxAttempts = 6): number | null => (attempt >= maxAttempts ? null : Math.min(8000, 1000 * 2 ** (attempt - 1)))
