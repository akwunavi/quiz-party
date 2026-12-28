import { serverNow } from './serverClock'

// На паузе замирают игровые часы вкладки. Метки записей и сетевые запросы используют serverNow.
let frozen: number | undefined
export function syncPlayerClock(pausedAt?: string | null) {
  const ms = pausedAt ? Date.parse(pausedAt) : NaN
  frozen = Number.isFinite(ms) ? ms : undefined
}
export const playerNow = () => frozen ?? serverNow()
export const playerClockPaused = () => frozen != null
