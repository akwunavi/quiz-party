import { useEffect, useRef, useState } from 'react'
import { room } from '../lib/transport'
import { duelScopeOf, ensureDuelSeed } from '../lib/duelActions'
import { duelOf, duelSettingsOf } from '../lib/duel'
import { computeRoundScores } from '../lib/totals'
import type { LoadedPack } from '../lib/packLoader'
import type { GameState, Team } from '../types/quiz'

/** Баллы команд на НАЧАЛО раунда — сумма прошлых раундов из свежего чтения всех ответов игры (не из опроса экрана: пустой
 *  первый опрос дал бы нули и испортил бы очерёдность торга). Раунды вне табло не считаются. */
export async function startScoresOf(pack: LoadedPack, teams: Team[], gameId: string, roundNumber: number): Promise<Record<string, number>> {
  const answers = await room.listAnswers(gameId)
  const per = computeRoundScores(pack, teams, answers)
  const out: Record<string, number> = {}
  for (const t of teams) {
    const rows = per.get(t.id) ?? []
    out[t.id] = rows.reduce((s, v, ri) => s + (ri < roundNumber && !pack.rounds[ri]?.off_scoreboard ? v : 0), 0)
  }
  return out
}

/** Состояние дуэли раунда создаётся ОДИН раз (CAS: проектор и пульт могут прийти одновременно — вторая запись видит готовое).
 *  Хук безусловный (React #310): условия внутри эффекта. */
export function useEnsureDuelSeed(o: { pack: LoadedPack; gameState: GameState; teams: Team[]; enabled: boolean }) {
  const { pack, gameState, teams, enabled } = o
  const busy = useRef('')
  const [tick, setTick] = useState(0)
  const have = !!duelOf(gameState.melody, duelScopeOf(gameState))
  const ids = teams.map(t => t.id).sort().join('|')
  const key = `${gameState.game_id}|${gameState.round_number}|${ids}`
  const gsRef = useRef(gameState); gsRef.current = gameState
  useEffect(() => {
    if (!enabled || have || teams.length < 2 || busy.current === key) return
    busy.current = key
    const circles = duelSettingsOf(pack.rounds[gameState.round_number]?.settings).circles
    void (async () => {
      try {
        const start = await startScoresOf(pack, teams, gameState.game_id, gameState.round_number)
        const st = await ensureDuelSeed(gsRef.current, teams.map(t => t.id), start, circles)
        if (st === 'conflict') throw new Error('конфликт записи')
      } catch (e) {
        // сбой сети/конфликт: без повтора экран остался бы без дуэли навсегда (10.132) — пробуем снова через 3 с, пока состояния нет
        console.warn('дуэль: создание состояния:', e instanceof Error ? e.message : e)
        window.setTimeout(() => setTick(n => n + 1), 3000)
      } finally { window.setTimeout(() => { if (busy.current === key) busy.current = '' }, 2500) }
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, have, key, tick])
}
