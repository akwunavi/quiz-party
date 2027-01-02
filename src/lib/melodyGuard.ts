import type { GameState } from '../types/quiz'
import { getRoomId } from './room'
import type { SessionGuard } from './sessionBag'

/** Проверяем заново внутри каждой попытки CAS, в том числе после пропущенной
 * паузы. У старого проектора на экране могут быть та же плитка и тот же ход. */
export function melodyGuard(base: GameState): SessionGuard {
  const room = getRoomId()
  return s => getRoomId() === room && s.id === base.id &&
    s.game_id === base.game_id && s.pack_id === base.pack_id && s.round_number === base.round_number &&
    s.question_index === base.question_index && s.phase === base.phase && !s.paused_at &&
    (s.pause_ms ?? 0) === (base.pause_ms ?? 0)
}
