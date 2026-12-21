import type { Answer, Team } from '../types/quiz'
import type { LoadedPack } from './roundMeta'
import { rankTeams } from './ranking'
import { computeRoundScores, computeTotals } from './totals'

/** Общее основание табло, сверки ведущего и финала. Номер колонки
 * может отличаться от индекса раунда в пакете и в массиве очков. */
export function standings(pack: LoadedPack, teams: Team[], answers: Answer[]) {
  const totals = computeTotals(pack, teams, answers)
  const roundScores = computeRoundScores(pack, teams, answers)
  const rows = rankTeams(teams, totals, answers, roundScores)
  const scored = pack.rounds.map((r, i) => ({ r, i })).filter(x => !x.r.off_scoreboard)
  return { totals, roundScores, rows, scored }
}

/** Начальные позиции для анимации. Сохраняем правила разбора ничьих
 * и прежний порядок операций с дробными баллами. */
export function previousOrder(teams: Team[], answers: Answer[], round: number, board: ReturnType<typeof standings>) {
  const totals = new Map<string, number>()
  const rounds = new Map<string, number[]>()
  for (const { team, total } of board.rows) {
    const scores = board.roundScores.get(team.id) ?? []
    totals.set(team.id, total - (scores[round] ?? 0))
    rounds.set(team.id, scores.slice(0, round))
  }
  return rankTeams(teams, totals, answers, rounds).map(r => r.team.id)
}
