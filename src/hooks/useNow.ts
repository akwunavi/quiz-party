import { useEffect, useState } from 'react'
import { playerNow } from '../lib/playerClock'

/** Частота обновления экрана. После задержки вкладки берём актуальное
 * серверное время, чтобы пропущенные тики не удлиняли отсчёт. */
export function useNow(ms: number): number {
  const [now, setNow] = useState(playerNow)
  useEffect(() => {
    const timer = setInterval(() => setNow(playerNow()), ms)
    return () => clearInterval(timer)
  }, [ms])
  return now
}
