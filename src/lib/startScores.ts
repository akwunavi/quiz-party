// Баллы команд на НАЧАЛО раунда — общее для «Дуэли мелодий» и «Лабиринта» (вынесено из hooks/useEnsureDuelSeed.ts в 10.135).
import { room } from './transport'
import { computeRoundScores } from './totals'
import type { LoadedPack } from './packLoader'
import type { Team } from '../types/quiz'

/** Баллы команд на НАЧАЛО раунда — сумма прошлых раундов из свежего чтения всех ответов игры (не из опроса экрана: пустой
 *  первый опрос дал бы нули и испортил бы очерёдность торга). Раунды вне табло не считаются. */
export async function startScoresOf(pack: LoadedPack, teams: Team[], gameId: string, roundNumber: number): Promise<Record<string, number>> {
  const answers = await room.listAnswers(gameId)
  const per = computeRoundScores(pack, teams, answers)
  const out: Record<string, number> = {}
  for (const t of teams) {
    const rows = per.get(t.id) ?? []
    out[t.id] = rows.reduce((s, v, ri) => s + (ri < roundNumber && !pack.rounds[ri]?.off_scoreboard ? v : 0), 0)
  }
  return out
}
