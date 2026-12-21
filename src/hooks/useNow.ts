import { useEffect, useState } from 'react'
import { serverNow } from '../lib/serverClock'

/** Частота обновления экрана. После задержки вкладки берём актуальное
 * серверное время, чтобы пропущенные тики не удлиняли отсчёт. */
export function useNow(ms: number): number {
  const [now, setNow] = useState(serverNow)
  useEffect(() => {
    const timer = setInterval(() => setNow(serverNow()), ms)
    return () => clearInterval(timer)
  }, [ms])
  return now
}
