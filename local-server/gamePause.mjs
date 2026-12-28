// Для проверки игровых окон. accepted_at, updated_at и серверные часы идут и на паузе.
export const gameTimeMs = session => session.paused_at == null ? Date.now() : Date.parse(session.paused_at)

export function pausePatch(gs, now) {
  if (!Number.isFinite(now) || gs.paused_at === undefined || gs.state_rev == null)
    throw Error('Обновите подключение к игре')
  if (gs.paused_at === null) return { paused_at: new Date(now).toISOString() }
  const pausedAt = Date.parse(gs.paused_at)
  const elapsed = Math.max(0, now - pausedAt)
  if (!Number.isFinite(elapsed)) throw Error('Не удалось сверить часы')

  // Сдвигаем только часы игры. Сценарий забега, арена, уже принятые ставки
  // и служебные отметки времени остаются в исходном виде.
  const shift = value => {
    // В старой сессии встречаются неполные отметки времени. Нельзя
    // из-за одной записи заблокировать выход всей игры из паузы.
    const date = new Date(Date.parse(value) + elapsed)
    return Number.isFinite(date.getTime()) ? date.toISOString() : value
  }
  const timer = gs.timer_started_at && shift(gs.timer_started_at)
  const m = structuredClone(gs.melody ?? {})
  if (m.deadline) m.deadline = shift(m.deadline)
  // Начавшийся аукцион привязан к реальным меткам принятых ставок.
  if (m.bidOpensAt && Date.parse(m.bidOpensAt) > pausedAt) m.bidOpensAt = shift(m.bidOpensAt)
  if (m.rv?.startedAt) m.rv.startedAt = shift(m.rv.startedAt)
  const current = state => state && (state.game == null || state.game === gs.game_id)
    && (state.round == null || state.round === gs.round_number)
  if (current(m.race)) {
    if (m.race.startedAt) m.race.startedAt = shift(m.race.startedAt)
    if (m.race.preparingAt) m.race.preparingAt = shift(m.race.preparingAt)
  }
  if (current(m.duel) && m.duel.deadline) m.duel.deadline = shift(m.duel.deadline)
  if (current(m.maze) && m.maze.cur) {
    for (const k of ['deadline', 'pauseUntil', 'previewUntil', 'nextAt']) {
      if (m.maze.cur[k]) m.maze.cur[k] = shift(m.maze.cur[k])
    }
  }
  for (const state of [m.duel, m.maze]) {
    const clip = state?.snippet
    if (current(state) && clip?.status === 'playing' && Number.isFinite(clip.until) && clip.until > 0) {
      clip.until += elapsed
    }
  }
  const hold = m.remoteTiming?.hold
  if (hold && timer && Date.parse(hold.started) === Date.parse(gs.timer_started_at)) hold.started = timer
  const w = m.wagers?.[gs.round_number]
  if (w && w.game === gs.game_id && Number.isFinite(w.deadline) && w.deadline > 0) w.deadline += elapsed
  if (m.spy && m.spy.game === gs.game_id && m.spy.round === gs.round_number) {
    for (const k of ['start', 'deadline']) {
      if (Number.isFinite(m.spy[k]) && m.spy[k] > 0) m.spy[k] += elapsed
    }
  }
  return { paused_at: null, pause_ms: (gs.pause_ms ?? 0) + elapsed, timer_started_at: timer, melody: m }
}
