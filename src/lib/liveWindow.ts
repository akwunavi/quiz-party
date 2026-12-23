// Запас на опрос комнаты и задержку доставки до 3,2 с в репетиции с пятью командами.
// Время на обсуждение считается только с общего старта.
export const BID_LEAD_MS = 5000

export function bidSchedule(now: number, seconds: number, paper: boolean) {
  const start = now + (paper ? 0 : BID_LEAD_MS)
  return {
    stage: 'bidding' as const,
    bidOpensAt: paper ? undefined : new Date(start).toISOString(),
    deadline: new Date(start + seconds * 1000).toISOString(),
  }
}

// Старые сессии и предпросмотр могут не иметь одной или обеих границ.
export function windowState(now: number, start: number, end: number) {
  if (end && now >= end) return 'closed'
  if (start && now < start) return 'waiting'
  return 'open'
}
