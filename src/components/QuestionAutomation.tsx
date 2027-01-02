import { useEffect } from 'react'
import { gotoQuestion, revealAnswer } from '../lib/gameActions'
import { quietStale } from '../lib/navGuard'
import { serverNow } from '../lib/serverClock'
import type { GameState } from '../types/quiz'

/** Обе команды отсчитываются от одного серверного старта. Раскрытие
 * ответа не должно переносить автопереход на следующий вопрос. */
export function QuestionAutomation({ state, seconds, reveal, advance }: {
  state: GameState; seconds: number; reveal: boolean; advance: number
}) {
  const { game_id, pack_id, phase, round_number, question_index, timer_started_at, pause_ms } = state
  const canReveal = reveal && !state.reveal
  useEffect(() => {
    if (!timer_started_at || !canReveal) return
    const delay = Date.parse(timer_started_at) + seconds * 1000 - serverNow()
    if (!Number.isFinite(delay)) return
    const from = { game_id, pack_id, phase, round_number, question_index, timer_started_at, pause_ms }
    const timer = setTimeout(() => void revealAnswer(from).catch(quietStale), Math.max(0, delay))
    return () => clearTimeout(timer)
  }, [game_id, pack_id, phase, round_number, question_index, timer_started_at, pause_ms, seconds, canReveal])

  useEffect(() => {
    if (!timer_started_at || !(advance > 0)) return
    const delay = Date.parse(timer_started_at) + (seconds + advance) * 1000 - serverNow()
    if (!Number.isFinite(delay)) return
    const from = { game_id, pack_id, phase, round_number, question_index, timer_started_at, pause_ms }
    // При возврате на просроченный вопрос оставляем прежние полсекунды.
    const timer = setTimeout(() => void gotoQuestion(question_index + 1, from).catch(quietStale), Math.max(500, delay))
    return () => clearTimeout(timer)
  }, [game_id, pack_id, phase, round_number, question_index, timer_started_at, pause_ms, seconds, advance])
  return null
}
