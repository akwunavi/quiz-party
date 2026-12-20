import { useEffect, useState } from 'react'
import { loadPack, type LoadedPack } from '../lib/packLoader'
import { useTimedPack } from '../lib/remoteTiming'
import { isLocalMode } from '../lib/transport/mode'
import type { GameState } from '../types/quiz'

/** Проектор и пульт перечитывают пакет при смене раунда (правки между
 * раундами, 8.86). Игрок получает только свою версию без ключей ответа. */
export function useActivePack(game: GameState | null, role: 'host' | 'player') {
  const local = isLocalMode()
  const id = game?.pack_id
  const gameId = game?.game_id
  const round = role === 'host' ? game?.round_number : undefined
  const [snapshot, setSnapshot] = useState<{ role: typeof role; gameId: typeof gameId; pack: LoadedPack } | null>(null)

  useEffect(() => {
    if (!id) { setSnapshot(null); return }
    let stopped = false
    let retry: ReturnType<typeof setTimeout> | undefined
    const read = async () => {
      try {
        const pack = await loadPack(id, role === 'host', false, role === 'player')
        if (!stopped) setSnapshot({ role, gameId, pack })
      } catch {
        // Сервер мог ещё не получить пакет или перезапускаться.
        if (local && !stopped) retry = setTimeout(read, 3000)
      }
    }
    void read()
    return () => { stopped = true; clearTimeout(retry) }
  }, [id, gameId, round, role, local])

  const current = snapshot && snapshot.role === role && snapshot.gameId === gameId && snapshot.pack.id === id ? snapshot.pack : null
  return useTimedPack(current, game)
}
