// ═══ «Книга»: промежуточные результаты, финал, «вспоминаем игру» — ЧИСТАЯ раскладка без DOM и без игровой логики ═══
// Места, суммы и прирост уже посчитаны (rankTeams/computeTotals/computeRoundScores) — здесь только решение, КАК это показать:
// кто на пьедестале, кто в списке, сколько колонок, какого размера. Порядок и места не меняются (28.11.2026, HANDOFF §3fj).
import type { RankRow } from '../../lib/ranking'

/** Округление для показа: плавающий хвост суммы (0.1 + 0.2) не должен попасть на экран. */
export function fmtPts(n: number): string {
  if (!Number.isFinite(n)) return '0'
  const r = Math.round(n * 100) / 100
  return String(Object.is(r, -0) ? 0 : r)
}

export type DeltaKind = 'up' | 'dn' | 'zero'
export interface DeltaView { text: string; kind: DeltaKind }

/** Метка прироста за последний сыгранный раунд: +зелёная / −красная (настоящий минус U+2212) / 0 серая. null — раунд не идёт в зачёт, метки нет. */
export function deltaView(d: number | null | undefined): DeltaView | null {
  if (d == null || !Number.isFinite(d)) return null
  const r = Math.round(d * 100) / 100
  if (r === 0) return { text: '0', kind: 'zero' }
  return r > 0 ? { text: `+${fmtPts(r)}`, kind: 'up' } : { text: `−${fmtPts(-r)}`, kind: 'dn' }
}

/** «очко / очка / очков»: целое — по правилам русского, дробное — родительный единственного («15.5 очка»). */
export function pointsWord(n: number): string {
  const r = Math.round(n * 100) / 100
  if (!Number.isInteger(r)) return 'очка'
  const a = Math.abs(r), t = a % 100, u = a % 10
  if (t >= 11 && t <= 14) return 'очков'
  if (u === 1) return 'очко'
  if (u >= 2 && u <= 4) return 'очка'
  return 'очков'
}

/** Размер оформления по числу команд: l — до 5, m — до 10, s — больше. Ведёт кегль пьедестала/ленты и видимость подписей. */
export type ResultsSize = 'l' | 'm' | 's'
export const resultsSize = (n: number): ResultsSize => n <= 5 ? 'l' : n <= 10 ? 'm' : 's'

export interface ListPlan { cols: 1 | 2; perCol: number }
/** Список «остальных»: до 4 строк — одна колонка по центру, больше — две колонки, нумерация идёт сверху вниз по левой, затем по правой. */
export function listPlan(count: number): ListPlan {
  const cols = count > 4 ? 2 : 1
  return { cols, perCol: Math.max(1, Math.ceil(count / cols)) }
}

export interface InterimPlan {
  /** первые три строки рейтинга (порядок — как в rankTeams); медаль — по МЕСТУ (ничья = одинаковая медаль) */
  podium: RankRow[]
  rest: RankRow[]
  /** порядок в ряду пьедестала: серебро — лидер — бронза; нет третьего — пара по центру */
  podiumOrder: RankRow[]
  size: ResultsSize
  list: ListPlan
}

export function interimPlan(rows: RankRow[]): InterimPlan {
  const podium = rows.slice(0, 3), rest = rows.slice(3)
  const podiumOrder = podium.length === 3 ? [podium[1], podium[0], podium[2]] : podium.length === 2 ? [podium[1], podium[0]] : podium
  return { podium, rest, podiumOrder, size: resultsSize(rows.length), list: listPlan(rest.length) }
}

export interface FinalPlan {
  /** победители (место 1) на кожаной ленте: не больше двух лент, остальные при многократной ничьей уходят в список */
  champs: RankRow[]
  /** 2–3 места строками с медалью и печатью (не больше четырёх) */
  medals: RankRow[]
  rest: RankRow[]
  size: ResultsSize
  list: ListPlan
}

export const MAX_RIBBONS = 2
export const MAX_MEDAL_ROWS = 4

export function finalPlan(rows: RankRow[]): FinalPlan {
  const first = rows.filter(r => r.place === 1)
  const champs = first.slice(0, MAX_RIBBONS)
  const medals = rows.filter(r => r.place > 1 && r.place <= 3).slice(0, MAX_MEDAL_ROWS)
  const shown = new Set([...champs, ...medals])
  const rest = rows.filter(r => !shown.has(r))
  return { champs, medals, rest, size: resultsSize(rows.length), list: listPlan(rest.length) }
}
