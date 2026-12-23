import { useEffect, useState } from 'react'
import { playerNow } from '../../lib/playerClock'
export function useClock() {
  const [now, set] = useState(playerNow)
  useEffect(() => {
    const tick = () => set(playerNow())
    const id = setInterval(tick, 100)
    document.addEventListener('visibilitychange', tick)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [])
  return now
}
