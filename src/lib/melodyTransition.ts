import { updateMelody } from './melodyActions'
import { getRoomId } from './room'
import type { BagFn } from './sessionBag'
import type { GameState } from '../types/quiz'

// Только автоматический переход. Не повторяем проигрывание, решения ведущего или начисление очков.
export function melodyTransition(base: GameState, change: BagFn) {
  const room = getRoomId()
  const current = (s: GameState) => !cancelled && getRoomId() === room &&
    s.game_id === base.game_id && s.pack_id === base.pack_id && s.round_number === base.round_number &&
    s.phase === base.phase && s.pause_ms === base.pause_ms && !s.paused_at
  let cancelled = false
  let busy = false
  let retry: ReturnType<typeof setTimeout> | undefined
  let delay = 1000
  async function run() {
    if (busy || !current(base)) return
    busy = true
    try {
      await updateMelody(base, change, current)
    } catch {
      busy = false
      if (!current(base)) return
      retry = setTimeout(run, delay)
      delay = Math.min(delay * 2, 4000)
    }
  }
  return { run, cancel() { cancelled = true; clearTimeout(retry) } }
}
