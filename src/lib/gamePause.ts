import type { GameState } from '../types/quiz'

export function pausePatch(gs: GameState, now: number): Partial<GameState> {
  if (!Number.isFinite(now) || gs.paused_at === undefined || gs.state_rev == null)
    throw Error('Обновите подключение к игре')
  if (gs.paused_at === null) return { paused_at: new Date(now).toISOString() }
  const elapsed = now - Date.parse(gs.paused_at)
  if (!(elapsed >= 0)) throw Error('Не удалось сверить часы')
  const shift = (value: string) => new Date(Date.parse(value) + elapsed).toISOString()
  const timer = gs.timer_started_at && shift(gs.timer_started_at)
  const m = structuredClone(gs.melody ?? {})
  if (m.deadline) m.deadline = shift(m.deadline)
  // Once bidding has opened, moving its start would collapse earlier bids into a tie.
  if (m.bidOpensAt && Date.parse(m.bidOpensAt) > Date.parse(gs.paused_at))
    m.bidOpensAt = shift(m.bidOpensAt)
  if (m.rv?.startedAt) m.rv.startedAt = shift(m.rv.startedAt)
  if (m.duel?.deadline) m.duel.deadline = shift(m.duel.deadline)
  if (m.race?.startedAt) m.race.startedAt = shift(m.race.startedAt)
  if (m.race?.preparingAt) m.race.preparingAt = shift(m.race.preparingAt)
  const cur = m.maze?.cur
  if (cur) for (const k of ['deadline', 'pauseUntil', 'previewUntil', 'nextAt'] as const) {
    const value = cur[k]
    if (value) cur[k] = shift(value)
  }
  const hold = m.remoteTiming?.hold
  if (hold && timer && hold.started === gs.timer_started_at) hold.started = timer
  const w = m.wagers?.[gs.round_number]
  if (w?.deadline && w.game === gs.game_id) w.deadline += elapsed
  if (m.spy?.game === gs.game_id && m.spy.round === gs.round_number) {
    if (m.spy.start) m.spy.start += elapsed
    if (m.spy.deadline) m.spy.deadline += elapsed
  }
  return { paused_at: null, timer_started_at: timer, melody: m }
}
