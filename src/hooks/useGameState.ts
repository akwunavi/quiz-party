import { sprintClock } from '../lib/sprintClock'
import { queueSessionCurrent, queueSessionEpoch, syncQueueClock } from '../lib/answerQueue'
import { syncPlayerClock } from '../lib/playerClock'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { room } from '../lib/transport'
import { getRoomId } from '../lib/room'
import { createPollLoop } from '../lib/pollLoop'
import type { GameState } from '../types/quiz'

const POLL_INTERVAL = 2000 // мс — проверенный интервал; Realtime не используем (RKN)
// Бэкофф при повторных неудачах опроса: офлайн-вкладка не должна копить
// висящие запросы поверх друг друга каждые 2 сек (см. HANDOFF, шаг 4).
const BACKOFF_STEPS = [5000, 10000]

function subscribeRoom(notify: () => void) {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}

/** Состояние ИГРЫ ТЕКУЩЕЙ КОМНАТЫ (?room= в адресе). Без комнаты — null. */
export function useGameState(player = false) {
  // Смена флага в той же комнате не сбрасывает игру. При переходе между
  // комнатами не показываем старый экран даже до первого ответа сервера.
  const roomId = useSyncExternalStore(subscribeRoom, getRoomId)
  const [snapshot, setSnapshot] = useState<{ roomId: string; data: GameState | null } | null>(null)
  const gameState = snapshot && snapshot.roomId === roomId ? snapshot.data : null
  const loading = !!roomId && snapshot?.roomId !== roomId

  // Ставки и ответы закрываются по общим часам. Ускоряем получение ближайшей фазы.
  const spy = gameState?.melody?.spy
  const fast = !!gameState?.paused_at || gameState?.phase === 'question' && (
    gameState.melody?.stage === 'spinning' || gameState.melody?.stage === 'listen' ||
    typeof gameState.melody?.rv?.phase === 'number' ||
    !!gameState.melody?.wagers?.[gameState.round_number] ||
    (spy?.game === gameState.game_id && spy.round === gameState.round_number && spy.phase !== 'done'))
  useEffect(() => {
    // Если быстро вернуться A → B → A, старый снимок A уже недействителен.
    setSnapshot(prev => prev?.roomId === roomId ? prev : null)
    if (!roomId) return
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
        if (getRoomId() !== roomId) return
        if (player) {
          if (!queueSessionCurrent(epoch, requestedAt, !!data?.paused_at)) return
          syncPlayerClock(data?.paused_at)
          syncQueueClock(data?.game_id, data?.round_number, data?.pause_ms, sprintClock(data))
        }
        // Локальный транспорт при 204 возвращает прежний объект.
        setSnapshot(prev => prev && prev.roomId === roomId && prev.data === data ? prev : { roomId, data })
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
