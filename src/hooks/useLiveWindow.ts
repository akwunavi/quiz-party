import { useEffect, useReducer } from 'react'
import { windowState } from '../lib/liveWindow'
import { playerClockPaused, playerNow } from '../lib/playerClock'

/** Обновляем UI на границе без ожидания следующего чтения комнаты.
 * Обработчик нажатия отдельно проверяет время на случай задержки рендера. */
export function useLiveWindow(start: number, end: number) {
  const [, refresh] = useReducer(n => n + 1, 0)
  const state = windowState(playerNow(), start, end)
  useEffect(() => {
    if (!start && !end) return
    let timer: ReturnType<typeof setTimeout>
    const check = () => {
      clearTimeout(timer)
      const now = playerNow()
      const current = windowState(now, start, end)
      if (current !== state) { refresh(); return }
      const next = current === 'waiting' ? start : end
      if (!playerClockPaused() && next > now) timer = setTimeout(check, Math.min(500, next - now))
    }
    check()
    document.addEventListener('visibilitychange', check)
    window.addEventListener('pageshow', check)
    window.addEventListener('qp-clock-sync', check)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', check)
      window.removeEventListener('pageshow', check)
      window.removeEventListener('qp-clock-sync', check)
    }
  }, [start, end, state])
  return state
}
