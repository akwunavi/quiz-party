import type { GameState } from '../types/quiz'

// Время старта в шкале без пауз. Только явная правка ±5 сохраняет
// исходный запуск. Повтор вопроса записывает новый старт без такой связи.
export function sprintClock(gs?: GameState | null) {
  if (gs?.phase !== 'question' || gs.pause_ms == null || !gs.timer_started_at) return
  const started = Date.parse(gs.timer_started_at)
  const normalized = started - gs.pause_ms
  if (!Number.isFinite(normalized)) return
  const edit = gs.melody?.sprintShift
  const origin = edit && edit.game === gs.game_id && edit.round === gs.round_number && edit.adjusted === normalized
    ? edit.origin : normalized
  return { origin, started }
}
