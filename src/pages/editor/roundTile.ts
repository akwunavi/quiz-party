import { wagerSeconds } from '../../lib/wager'
// ═══ Плитка раунда на экране пакета (10.117): что на ней написано и как плитки идут по колонкам ═══
// Чистая логика без DOM и сети. Данные — только то, что уже загружено вместе с пакетом (`loadPack`):
// раунд, его вопросы и настройки. Ничего не придумываем: нет данных — нет и подписи.
import type { LoadedPack, LoadedRound } from '../../lib/roundMeta'
import { estimateRoundMinutes } from '../../lib/duration'
import { DUEL_ROUND_DEFAULTS, duelSettingsView } from '../../lib/duelEditor'
import { MAZE_ROUND_DEFAULTS, mazeSettingsView } from '../../lib/mazeEditor'

export interface RoundTileInfo {
  title: string
  /** подписи ряда «механика · время · число»: каждая — в одну строку, иконка слева */
  meta: { key: 'mech' | 'time' | 'count' | 'themes'; text: string }[]
  /** ключевые настройки, ТОЛЬКО если отличаются от обычных */
  chips: { text: string; tone?: 'warm' | 'warn' }[]
}

const REVEAL_SHORT = { after_question: 'ответы сразу', after_round: 'ответы в конце', never: 'ответы скрыты' } as const

/** «1 тема / 2 темы / 5 тем» */
export function ruPlural(n: number, one: string, few: string, many: string): string {
  const m = n % 100
  if (m >= 11 && m <= 14) return `${n} ${many}`
  const d = n % 10
  return `${n} ${d === 1 ? one : d >= 2 && d <= 4 ? few : many}`
}

type Raw = Record<string, unknown>

/** Сколько у раунда «единиц контента»: вопросов / треков / плиток. null — у механики их нет (скачки). */
export function roundCounts(r: LoadedRound): { n: number | null; themes: number | null; unit: [string, string, string] } {
  const s = (r.settings ?? {}) as Raw
  if (r.mechanic === 'melody') {
    const th = (s.themes as { tracks?: unknown[] }[] | undefined) ?? []
    return { n: th.reduce((a, t) => a + (t.tracks?.length ?? 0), 0), themes: th.length, unit: ['трек', 'трека', 'треков'] }
  }
  if (r.mechanic === 'jeopardy') {
    const th = (s.themes as { tiles?: unknown[] }[] | undefined) ?? []
    return { n: th.reduce((a, t) => a + (t.tiles?.length ?? 0), 0), themes: th.length, unit: ['плитка', 'плитки', 'плиток'] }
  }
  if (r.mechanic === 'wager') return { n:r.questions.filter(q=>!q.hidden).length, themes:null, unit:['тема','темы','тем'] }
  if (r.mechanic === 'spy') return { n: r.questions.filter(q => !q.hidden).length, themes: null, unit: ['исполнитель', 'исполнителя', 'исполнителей'] }
  if (r.mechanic === 'melody_duel' || r.mechanic === 'maze') return { n: r.questions.filter(q => !q.hidden).length, themes: null, unit: ['трек', 'трека', 'треков'] }
  if (r.mechanic === 'race') return { n: null, themes: null, unit: ['вопрос', 'вопроса', 'вопросов'] }
  return { n: r.questions.filter(q => !q.hidden).length, themes: null, unit: ['вопрос', 'вопроса', 'вопросов'] }
}

/** Таймер по умолчанию у механики (то, с чем раунд создаётся в `createRound`). */
function defaultTimer(r: LoadedRound): number { return r.mechanic === 'sprint' ? 120 : 30 }

export function roundTileInfo(pack: LoadedPack, r: LoadedRound, mechName: string, problemsN = 0): RoundTileInfo {
  const s = (r.settings ?? {}) as Raw
  const c = roundCounts(r)
  const mins = estimateRoundMinutes(r)
  const meta: RoundTileInfo['meta'] = [{ key: 'mech', text: mechName }]
  if (mins > 0) meta.push({ key: 'time', text: `≈ ${mins} мин` })
  if (c.themes !== null) meta.push({ key: 'themes', text: ruPlural(c.themes, 'тема', 'темы', 'тем') })
  if (c.n !== null) meta.push({ key: 'count', text: ruPlural(c.n, c.unit[0], c.unit[1], c.unit[2]) })

  const chips: RoundTileInfo['chips'] = []
  if (r.off_scoreboard) chips.push({ text: 'разогрев', tone: 'warm' })
  if (problemsN > 0) chips.push({ text: `⚠ проблем: ${problemsN}`, tone: 'warn' })
  // таймер на вопрос — только у механик, где он есть, и только не по умолчанию
  if (r.mechanic === 'wager' && wagerSeconds(r.settings) !== 60) chips.push({ text: `ответ ${wagerSeconds(r.settings)} с` })
  const hasTimer = !['wager', 'spy', 'blitz', 'four_pics', 'melody', 'melody_duel', 'maze', 'race', 'crossword', 'anagram'].includes(r.mechanic)
  if (hasTimer && r.timer_seconds && r.timer_seconds !== defaultTimer(r)) chips.push({ text: `таймер ${r.timer_seconds} с` })
  // показ ответов: сравниваем с настройкой пакета (а у «Скрэмбла» «обычно» — сразу после вопроса)
  const packReveal = (pack.settings?.answers_reveal ?? 'after_round')
  const usual = r.mechanic === 'anagram' ? 'after_question' : packReveal
  if (r.answers_reveal && r.answers_reveal !== usual && r.mechanic !== 'race') chips.push({ text: REVEAL_SHORT[r.answers_reveal] })
  if (r.mechanic === 'melody') {
    if (s.autoJudge) chips.push({ text: 'автопроверка' })
    const stars = Number(s.starCount ?? 0)
    if (stars > 0) chips.push({ text: `★ ${stars} × ${s.starMult ?? 2}` })
    if (s.topLimit !== undefined || s.topLimit2 !== undefined || s.topLimit4 !== undefined) chips.push({ text: 'топ-ставки' })
    if (s.voidTies) chips.push({ text: 'гашение ставок' })
    if (s.bidSec !== undefined && s.bidSec !== 10) chips.push({ text: `ставка ${s.bidSec} с` })
    if (s.answerSec !== undefined && s.answerSec !== 30) chips.push({ text: `ответ ${s.answerSec} с` })
  }
  if (r.mechanic === 'melody_duel') {
    const d = duelSettingsView(s)
    if (d.autoJudge) chips.push({ text: 'автопроверка' })
    if (d.circles > 1) chips.push({ text: ruPlural(d.circles, 'круг', 'круга', 'кругов') })
    if (d.bidMode === 'phones') chips.push({ text: 'торг с телефонов' })
    if (d.answerSec !== DUEL_ROUND_DEFAULTS.answerSec) chips.push({ text: `ответ ${d.answerSec} с` })
  }
  if (r.mechanic === 'maze') {
    const m = mazeSettingsView(s)
    if (m.autoJudge) chips.push({ text: 'автопроверка' })
    chips.push({ text: ruPlural(m.pathLen, 'мелодия на пути', 'мелодии на пути', 'мелодий на пути') })
    if (m.chooseMode === 'phones') chips.push({ text: 'выбор с телефонов' })
    if (m.answerSec !== MAZE_ROUND_DEFAULTS.answerSec) chips.push({ text: `ответ ${m.answerSec} с` })
  }
  if (r.mechanic === 'stakes_unique' && s.penalizeMissingStakes) chips.push({ text: 'штраф за ставки' })
  if (r.mechanic === 'blitz' && s.teamSeconds !== undefined && s.teamSeconds !== 60) chips.push({ text: `${s.teamSeconds} с на команду` })
  if (r.mechanic === 'anagram' && s.mode === 'race') chips.push({ text: 'гонка' })
  return { title: r.title_lines.join(' ').trim() || '(без названия)', meta, chips }
}

/** Колонок в списке раундов по ширине окна (те же пороги, что в CSS `.ed-rounds`). */
export function roundCols(width: number): number {
  return width <= 720 ? 1 : width < 1280 ? 2 : 3
}

/** Строк в колонке: раунды идут СВЕРХУ ВНИЗ по колонкам, поэтому строк — ⌈n ÷ колонок⌉. */
export function roundRows(n: number, cols: number): number {
  return Math.max(1, Math.ceil(n / Math.max(1, cols)))
}

/** Где плитка №i (с нуля) стоит на сетке при колоночном порядке: колонка и строка. */
export function tileCell(i: number, n: number, cols: number): { col: number; row: number } {
  const rows = roundRows(n, cols)
  return { col: Math.floor(i / rows), row: i % rows }
}

// ═══ Перетаскивание плиток (10.122): чистая математика без DOM ═══
export interface Box { left: number; top: number; right: number; bottom: number }

/** Удержание пальцем до начала перетаскивания, мс (раньше — это обычная прокрутка), и сдвиг, при котором жест считается прокруткой/рывком. */
export const DRAG_HOLD_MS = 250
export const DRAG_MOVE_PX = 6

/** Плитка, над которой сейчас указатель (координаты и коробки — в ОДНОЙ системе). Мимо всех плиток (зазоры, поле) — ближайшая по центру. */
export function dropIndex(boxes: Box[], x: number, y: number): number {
  if (boxes.length === 0) return -1
  const inside = boxes.findIndex(b => x >= b.left && x <= b.right && y >= b.top && y <= b.bottom)
  if (inside >= 0) return inside
  let best = 0, bd = Infinity
  boxes.forEach((b, i) => {
    const dx = x - (b.left + b.right) / 2, dy = y - (b.top + b.bottom) / 2
    const d = dx * dx + dy * dy
    if (d < bd) { bd = d; best = i }
  })
  return best
}

/** Где рисовать линию вставки у плитки-цели: перетащили ВЫШЕ по порядку — перед ней, НИЖЕ — после неё. null — на своё же место. */
export function dropSide(from: number, to: number): 'before' | 'after' | null {
  return to === from ? null : to < from ? 'before' : 'after'
}

/**
 * Перенос раунда `from` на место `to` как цепочка перестановок СОСЕДНИХ (так же пишут кнопки ↑↓ — `swapRounds`):
 * каждая пара `[a, b]` — индексы в массиве на момент ЭТОГО шага (после предыдущих перестановок; переносимый раунд идёт по цепочке). Пример: 0→2 даёт [0,1],[1,2].
 */
export function swapChain(from: number, to: number): [number, number][] {
  const out: [number, number][] = []
  if (from < to) for (let i = from; i < to; i++) out.push([i, i + 1])
  else for (let i = from; i > to; i--) out.push([i, i - 1])
  return out
}

/** Скорость автопрокрутки (px за кадр, − вверх, + вниз) у края окна: от 0 на границе зоны до `max` у самого края. */
export function autoScrollStep(y: number, viewH: number, edge = 70, max = 18): number {
  if (y < edge) return -Math.ceil(max * Math.min(1, (edge - y) / edge))
  if (y > viewH - edge) return Math.ceil(max * Math.min(1, (y - (viewH - edge)) / edge))
  return 0
}

/** Жест ещё «нажатие» или уже сдвиг: `moved` — расстояние от точки нажатия. */
export function movedPastSlop(dx: number, dy: number, slop = DRAG_MOVE_PX): boolean {
  return dx * dx + dy * dy > slop * slop
}
