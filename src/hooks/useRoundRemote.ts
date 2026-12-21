import { useEffect, useRef, useState } from 'react'
import { runAction } from '../lib/actionStatus'
import { getRoomId } from '../lib/room'
import { createRoundConfirmation, roundSnapshot, sameRoundScreen } from '../lib/roundRemote'
import { serverNow } from '../lib/serverClock'
import { room } from '../lib/transport'
import type { GameState } from '../types/quiz'

export function useRoundRemote(polled: GameState) {
  const [fresh, setFresh] = useState<GameState | null>(null)
  const gameState = roundSnapshot(polled, fresh)
  const gsRef = useRef(gameState)
  gsRef.current = gameState
  const [confirmation] = useState(createRoundConfirmation)
  const [now, setNow] = useState(serverNow)
  useEffect(() => {
    const timer = setInterval(() => setNow(serverNow()), 500)
    return () => clearInterval(timer)
  }, [])

  // Ставки и настройки могут меняться чаще, чем обновляется общий опрос.
  // После отказа тоже читаем состояние: запись могла успеть пройти.
  const go = (label: string, fn: () => Promise<unknown>) => {
    confirmation.reset()
    const id = getRoomId()
    void runAction(label, fn).catch(() => {
      // Ошибку уже показывает общая панель статуса.
    }).finally(async () => {
      if (id !== getRoomId()) return
      const next = await room.readSession(id).catch(() => null)
      if (!next || id !== getRoomId() || !sameRoundScreen(gameState, next)) return
      if (!sameRoundScreen(gameState, gsRef.current)) return
      // Ответы двух быстрых запросов могут прийти в обратном порядке.
      const current = gsRef.current
      setFresh(previous => roundSnapshot(roundSnapshot(current, previous), next))
    })
  }
  return { gameState, gsRef, now, go, confirmed: (key: string) => confirmation.confirm(gameState, key) }
}
