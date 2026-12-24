import type { Answer, Team } from '../types/quiz'
import type { LoadedPack } from './roundMeta'
import { rankTeams } from './ranking'
import { computeRoundScores, computeTotals } from './totals'

/** Общее основание табло, сверки ведущего и финала. Номер колонки
 * может отличаться от индекса раунда в пакете и в массиве очков. */
export function standings(pack: LoadedPack, teams: Team[], answers: Answer[]) {
  const totals = computeTotals(pack, teams, answers)
  const roundScores = computeRoundScores(pack, teams, answers)
  const scored = pack.rounds.map((r, i) => ({ r, i })).filter(x => !x.r.off_scoreboard)
  const rows = rankScored(teams, totals, answers, roundScores, scored.map(x => x.i))
  return { totals, roundScores, rows, scored }
}

// Разбивка сохраняет исходные индексы. Только для сортировки исключаем
// внезачётные очки и ошибки, чтобы они не меняли порядок при равной сумме.
function rankScored(teams: Team[], totals: Map<string, number>, answers: Answer[],
  scores: Map<string, number[]>, indices: number[]) {
  const included = new Set(indices)
  const per = new Map<string, number[]>()
  for (const [id, values] of scores) per.set(id, indices.map(i => values[i] ?? 0))
  return rankTeams(teams, totals, answers.filter(a => included.has(a.round_number)), per)
}

/** Начальные позиции до текущего раунда, в том числе при возврате назад. */
export function previousOrder(teams: Team[], answers: Answer[], round: number, board: ReturnType<typeof standings>) {
  const totals = new Map<string, number>()
  const indices = board.scored.map(x => x.i).filter(i => i < round)
  for (const { team } of board.rows) {
    const scores = board.roundScores.get(team.id) ?? []
    totals.set(team.id, indices.reduce((sum, i) => sum + (scores[i] ?? 0), 0))
  }
  return rankScored(teams, totals, answers, board.roundScores, indices).map(r => r.team.id)
}
