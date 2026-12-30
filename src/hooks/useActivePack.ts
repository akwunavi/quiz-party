import { useEffect, useState, useReducer } from 'react'
import { loadPack, type LoadedPack } from '../lib/packLoader'
import { needsProjectorGraphics, prepareGraphics } from '../lib/projectorGraphics'
import { useTimedPack } from '../lib/remoteTiming'
import type { GameState } from '../types/quiz'

/** Проектор и пульт перечитывают пакет при смене раунда (правки между
 * раундами, 8.86). Игрок получает только свою версию без ключей ответа. */
export function useActivePack(game: GameState | null, role: 'host' | 'player') {
  const { pack } = usePackLoad(game, role)
  const warm = role === 'host' && needsProjectorGraphics(pack?.theme,
    pack?.settings?.show_intro, pack?.settings?.show_final_cinematic)
  useEffect(() => {
    if (warm) void prepareGraphics()
  }, [warm, pack?.id])
  return pack
}

export function usePackLoad(game: GameState | null, role: 'host' | 'player') {
  const [attempt, retryNow] = useReducer((n: number) => n + 1, 0)
  const [error, setError] = useState<string>()
  const id = game?.pack_id
  const gameId = game?.game_id
  const round = role === 'host' ? game?.round_number : undefined
  const [snapshot, setSnapshot] = useState<{ role: typeof role; gameId: typeof gameId; pack: LoadedPack } | null>(null)

  useEffect(() => {
    setError(undefined)
    if (!id) { setSnapshot(null); return }
    let stopped = false
    let retry: ReturnType<typeof setTimeout> | undefined
    let failures = 0
    let busy = false
    const read = async () => {
      if (stopped || busy) return
      clearTimeout(retry)
      busy = true
      try {
        const pack = await loadPack(id, role === 'host', false, role === 'player')
        if (!stopped) {
          failures = 0
          setSnapshot({ role, gameId, pack })
          setError(undefined)
        }
      } catch (e) {
        if (stopped) return
        const denied = (e as { code?: string } | null)?.code === '42501'
        setError(denied ? 'Нет доступа к пакету. Обратитесь к ведущему.' : 'Не удалось загрузить игру. Повторяем подключение…')
        if (!denied) retry = setTimeout(read, Math.min(30000, 2000 * 2 ** failures++))
      } finally {
        busy = false
      }
    }
    void read()
    const reconnect = () => { if (failures) void read() }
    window.addEventListener('online', reconnect)
    return () => {
      stopped = true
      clearTimeout(retry)
      window.removeEventListener('online', reconnect)
    }
  }, [id, gameId, round, role, attempt])

  const current = snapshot && snapshot.role === role && snapshot.gameId === gameId && snapshot.pack.id === id ? snapshot.pack : null
  return { pack: useTimedPack(current, game), error, retryNow }
}
