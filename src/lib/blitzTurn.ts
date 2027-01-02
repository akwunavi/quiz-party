import type { GameState } from '../types/quiz'
import { blitzResults } from './blitz'
import { saveBlitz, saveBlitzResults } from './blitzApi'
import { afterBlitzFinished, blitzShownIds } from './blitzPool'
import { type BlitzState, toResults } from './blitzState'

// Один путь для пульта и проектора. После подтверждения доски возвращаем
// несыгранные вопросы независимо от результата отдельной записи очков.
export async function saveBlitzTurn(
  gs: GameState, roundId: string, previous: BlitzState | null, next: BlitzState, penalty: number,
) {
  await saveBlitz(gs.game_id, gs.round_number, next, gs.pause_ms)
  if (!next.finished || previous?.finished) return
  const shown = blitzShownIds(previous, next)
  void afterBlitzFinished(roundId, shown).catch(err =>
    console.warn('банк блица: не обновился —', err instanceof Error ? err.message : err))
  await saveBlitzResults(gs.game_id, gs.round_number, blitzResults(toResults(next), penalty))
}
