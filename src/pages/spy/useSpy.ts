import { useEffect, useState } from 'react'
import { serverNow } from '../../lib/serverClock'
export function useClock() {
  const [now, set] = useState(serverNow)
  useEffect(() => {
    const tick = () => set(serverNow())
    const id = setInterval(tick, 100)
    document.addEventListener('visibilitychange', tick)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [])
  return now
}
