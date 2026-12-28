import { sprintClock } from '../lib/sprintClock'
import { queueSessionCurrent, queueSessionEpoch, syncQueueClock } from '../lib/answerQueue'
import { syncPlayerClock } from '../lib/playerClock'
import { useEffect, useState } from 'react'
import { room } from '../lib/transport'
import { getRoomId } from '../lib/room'
import { createPollLoop } from '../lib/pollLoop'
import type { GameState } from '../types/quiz'

const POLL_INTERVAL = 2000 // мс — проверенный интервал; Realtime не используем (RKN)
// Бэкофф при повторных неудачах опроса: офлайн-вкладка не должна копить
// висящие запросы поверх друг друга каждые 2 сек (см. HANDOFF, шаг 4).
const BACKOFF_STEPS = [5000, 10000]

/** Состояние ИГРЫ ТЕКУЩЕЙ КОМНАТЫ (?room= в адресе). Без комнаты — null. */
export function useGameState(player = false) {
  const [gameState, setGameState] = useState<GameState | null>(null)
  const [loading, setLoading] = useState(true)
  // roomId живёт в адресе; клик «выбрать комнату» меняет адрес БЕЗ перезагрузки,
  // поэтому слушаем hashchange — иначе React не узнаёт о смене комнаты
  const [roomId, setRoomId] = useState<string | null>(getRoomId())
  useEffect(() => {
    const onHash = () => { setLoading(true); setRoomId(getRoomId()) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Ставки и ответы закрываются по общим часам. Ускоряем получение ближайшей фазы.
  const spy = gameState?.melody?.spy
  const fast = !!gameState?.paused_at || gameState?.phase === 'question' && (
    gameState.melody?.stage === 'spinning' || gameState.melody?.stage === 'listen' ||
    typeof gameState.melody?.rv?.phase === 'number' ||
    !!gameState.melody?.wagers?.[gameState.round_number] ||
    (spy?.game === gameState.game_id && spy.round === gameState.round_number && spy.phase !== 'done'))
  useEffect(() => {
    if (!roomId) { setGameState(null); setLoading(false); return }
    // Опросы не накладываются. При пробуждении refresh запустит ещё одно
    // чтение сразу после текущего, даже если его ответ уже устарел.
    let epoch = 0
    let requestedAt = 0
    const loop = createPollLoop(
      () => {
        if (player) {
          epoch = queueSessionEpoch()
          requestedAt = Date.now()
        }
        return room.readSession(roomId)
      },
      data => {
        if (player) {
          if (!queueSessionCurrent(epoch, requestedAt, !!data?.paused_at)) return
          syncPlayerClock(data?.paused_at)
          syncQueueClock(data?.game_id, data?.round_number, data?.pause_ms, sprintClock(data))
        }
        setGameState(data)
        setLoading(false)
      },
      { intervalMs: fast ? 650 : POLL_INTERVAL, backoffStepsMs: BACKOFF_STEPS },
    )
    void loop.poll()
    const refresh = () => { if (!document.hidden) loop.refresh() }
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('online', refresh)
    window.addEventListener('qp-session-refresh', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      loop.stop()
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('online', refresh)
      window.removeEventListener('qp-session-refresh', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }, [roomId, fast, player])
  useEffect(() => () => { if (player) { syncPlayerClock(); syncQueueClock() } }, [player, roomId])

  return { gameState, loading, roomId }
}
