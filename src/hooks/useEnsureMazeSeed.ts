import { useEffect, useRef, useState } from 'react'
import { ensureMazeSeedFresh, mazeScopeOf } from '../lib/mazeActions'
import { mazeOf } from '../lib/maze'
import type { LoadedPack } from '../lib/packLoader'
import type { GameState, Team } from '../types/quiz'

/** Состояние лабиринта раунда создаётся ОДИН раз (CAS: проектор и пульт могут прийти одновременно — вторая запись видит готовое).
 *  Баллы на начало раунда читаются свежо (`ensureMazeSeedFresh`). Хук безусловный (React #310): условия внутри эффекта. */
export function useEnsureMazeSeed(o: { pack: LoadedPack; gameState: GameState; teams: Team[]; enabled: boolean }) {
  const { pack, gameState, teams, enabled } = o
  const busy = useRef('')
  const [tick, setTick] = useState(0)
  const have = !!mazeOf(gameState.melody, mazeScopeOf(gameState))
  const ids = teams.map(t => t.id).sort().join('|')
  const key = `${gameState.game_id}|${gameState.round_number}|${ids}`
  const gsRef = useRef(gameState); gsRef.current = gameState
  useEffect(() => {
    if (!enabled || have || teams.length < 2 || busy.current === key) return
    busy.current = key
    void (async () => {
      try {
        const st = await ensureMazeSeedFresh(gsRef.current, pack, teams)
        if (st === 'conflict') throw new Error('конфликт записи')
      } catch (e) {
        // сбой сети/конфликт: без повтора экран остался бы без лабиринта навсегда — пробуем снова через 3 с, пока состояния нет
        console.warn('лабиринт: создание состояния:', e instanceof Error ? e.message : e)
        window.setTimeout(() => setTick(n => n + 1), 3000)
      } finally { window.setTimeout(() => { if (busy.current === key) busy.current = '' }, 2500) }
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, have, key, tick])
}
