import { serverNow } from './serverClock'

// One player route per browser tab. Keep the network clock and write timestamps live.
let frozen: number | undefined
export function syncPlayerClock(pausedAt?: string | null) {
  const ms = pausedAt ? Date.parse(pausedAt) : NaN
  frozen = Number.isFinite(ms) ? ms : undefined
}
export const playerNow = () => frozen ?? serverNow()
export const playerClockPaused = () => frozen != null
