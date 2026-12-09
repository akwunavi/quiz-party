// ═══ «Дуэль мелодий»: кто с кем играет (10.125, HANDOFF §3hd). Чистая логика; жребий приходит снаружи (`rng`) ═══
// Решения ведущего:
//  • 2 команды — одна пара; 3 — одна тройка (торг по кругу); 4+ — пары;
//  • первый круг: по баллам на НАЧАЛО раунда сверху вниз — 1–2, 3–4, …;
//  • следующие круги: по очкам в дуэлях раунда (победитель с победителем, проигравший с проигравшим),
//    без повтора соперника, если можно (перебор разбиений — команд мало);
//  • нечётное число команд (5, 7…) — последние три в списке образуют тройку;
//  • порядок торга в матче — от наименьших баллов на начало раунда, ничья — жребий.
import type { DuelMatch } from '../types/quiz'

/** Места по убыванию баллов; ничья — порядок во входном списке (устойчиво). */
export function rankByScore(teams: string[], score: Record<string, number>): string[] {
  return teams.map((t, i) => ({ t, i })).sort((a, b) => (score[b.t] ?? 0) - (score[a.t] ?? 0) || a.i - b.i).map(x => x.t)
}

/** Порядок торга: наименьшие баллы первыми; ничьи перемешивает `rng` (жребий). */
export function biddingOrder(teams: string[], startScores: Record<string, number>, rng: () => number): string[] {
  const groups = new Map<number, string[]>()
  for (const t of teams) {
    const s = startScores[t] ?? 0
    groups.set(s, [...(groups.get(s) ?? []), t])
  }
  return [...groups.keys()].sort((a, b) => a - b).flatMap(s => {
    const g = [...groups.get(s)!]
    for (let i = g.length - 1; i > 0; i--) {      // Фишер–Йейтс
      const j = Math.min(i, Math.floor(rng() * (i + 1)));
      [g[i], g[j]] = [g[j], g[i]]
    }
    return g
  })
}

const pairKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`)

/** Все, кто уже играл друг с другом (пары и тройки) — множество ключей пар. */
export function metPairs(history: DuelMatch[][]): Set<string> {
  const met = new Set<string>()
  for (const circle of history) for (const m of circle) {
    for (let i = 0; i < m.teams.length; i++) for (let j = i + 1; j < m.teams.length; j++) met.add(pairKey(m.teams[i], m.teams[j]))
  }
  return met
}

const BRUTE_MAX = 10

/** Разбиение отсортированного списка на пары с наименьшим числом повторов; при равенстве — ближайшее к «соседям по списку». */
function bestPairing(sorted: string[], met: Set<string>): string[][] {
  // перебор растёт как (n−1)!!: на 12+ командах он «вешает» вкладку проектора — выше порога жадно (ближайший не игравший, иначе ближайший)
  if (sorted.length > BRUTE_MAX) {
    const rest = [...sorted]
    const out: string[][] = []
    while (rest.length > 1) {
      const a = rest.shift() as string
      let k = rest.findIndex(b => !met.has(pairKey(a, b)))
      if (k < 0) k = 0
      out.push([a, rest.splice(k, 1)[0]])
    }
    return out
  }
  let best: string[][] = []
  let bestRepeats = Infinity
  let bestSpread = Infinity
  const rec = (rest: string[], acc: string[][], repeats: number, spread: number) => {
    if (repeats > bestRepeats) return
    if (rest.length === 0) {
      if (repeats < bestRepeats || spread < bestSpread) { best = acc; bestRepeats = repeats; bestSpread = spread }
      return
    }
    const [a, ...tail] = rest
    for (let k = 0; k < tail.length; k++) {
      const b = tail[k]
      rec(tail.filter((_, i) => i !== k), [...acc, [a, b]], repeats + (met.has(pairKey(a, b)) ? 1 : 0), spread + k)
    }
  }
  rec(sorted, [], 0, 0)
  return best
}

/** Матчи ОДНОГО круга. `ranked` — команды от сильной к слабой (первый круг — по баллам на начало раунда,
 *  дальше — по очкам в дуэлях). Порядок торга внутри матча — `biddingOrder`. */
export function planCircle(
  ranked: string[], history: DuelMatch[][], startScores: Record<string, number>, rng: () => number,
): DuelMatch[] {
  const n = ranked.length
  if (n < 2) return []
  const groups: string[][] = []
  let pool = ranked
  if (n % 2 === 1) {                       // тройка — последние трое
    groups.push(ranked.slice(n - 3))
    pool = ranked.slice(0, n - 3)
  }
  const pairs = history.length === 0
    ? Array.from({ length: pool.length / 2 }, (_, i) => [pool[2 * i], pool[2 * i + 1]])
    : bestPairing(pool, metPairs(history))
  // порядок матчей по силе: пары сверху, тройка (слабейшие) последней
  return [...pairs, ...groups].map(g => ({ teams: biddingOrder(g, startScores, rng) }))
}

/** Сколько матчей (треков) нужно на `circles` кругов при `n` командах. */
export function duelTrackCount(n: number, circles: number): number {
  if (n < 2) return 0
  return Math.max(1, Math.floor(circles)) * (n % 2 === 1 ? (n - 3) / 2 + 1 : n / 2)
}
