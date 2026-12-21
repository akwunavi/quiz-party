import type { LoadedRound } from './roundMeta'

export const COUNTING_SECONDS = 5 * 60

export function breakSeconds(round: LoadedRound) {
  const settings = round.settings as { break_after_minutes?: number }
  return (settings.break_after_minutes ?? 10) * 60
}

// На перерыве и подсчёте округляем до ближайшей секунды. Вопросы округляются вверх.
export function intermissionSecondsLeft(remainingMs: number) {
  return Math.max(0, Math.round(remainingMs / 1000))
}
