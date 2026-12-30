import { useEffect, useState } from 'react'
import { room } from '../lib/transport'
import { createPollLoop } from '../lib/pollLoop'
import type { Team } from '../types/quiz'
import { serverNow } from '../lib/serverClock'

const POLL_INTERVAL = 2000
const BACKOFF_STEPS = [5000, 10000]

const EMPTY: Team[] = []

export function useTeams(gameId: string | null) {
  const [snapshot, setSnapshot] = useState<{ gameId: string; teams: Team[] } | null>(null)
  useEffect(() => {
    setSnapshot(null)
    if (!gameId) return
    const loop = createPollLoop(
      () => room.listTeams(gameId),
      // Локальный сервер возвращает весь список, включая предыдущую игру.
      teams => setSnapshot({ gameId, teams: teams.filter(t => t.game_id === gameId) }),
      { intervalMs: POLL_INTERVAL, backoffStepsMs: BACKOFF_STEPS },
    )
    void loop.poll()
    return () => loop.stop()
  }, [gameId])
  // Смена игры видна уже во время рендера, до очистки старого опроса.
  return snapshot && snapshot.gameId === gameId ? snapshot.teams : EMPTY
}

/** Живость команды: полила за последние 10 сек. */
export function isAlive(team: Team): boolean {
  if (!team.last_seen_at) return false
  return serverNow() - new Date(team.last_seen_at).getTime() < 10_000
}
