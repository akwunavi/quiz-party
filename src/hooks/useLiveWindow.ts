import { useEffect, useReducer } from 'react'
import { windowState } from '../lib/liveWindow'
import { serverNow } from '../lib/serverClock'

/** Обновляем UI на границе без ожидания следующего чтения комнаты.
 * Обработчик нажатия отдельно проверяет время на случай задержки рендера. */
export function useLiveWindow(start: number, end: number) {
  const [, refresh] = useReducer(n => n + 1, 0)
  const state = windowState(serverNow(), start, end)
  useEffect(() => {
    if (!start && !end) return
    let timer: ReturnType<typeof setTimeout>
    const check = () => {
      clearTimeout(timer)
      const now = serverNow()
      const current = windowState(now, start, end)
      if (current !== state) { refresh(); return }
      const next = current === 'waiting' ? start : end
      if (next > now) timer = setTimeout(check, Math.min(500, next - now))
    }
    check()
    document.addEventListener('visibilitychange', check)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [start, end, state])
  return state
}
