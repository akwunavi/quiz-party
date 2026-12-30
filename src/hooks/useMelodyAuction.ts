import { useEffect, useLayoutEffect, useRef, type MutableRefObject } from 'react'
import { melodyKeys, guardMelody } from '../lib/melody'
import { updateMelody } from '../lib/melodyActions'
import { applyAuction, resolveTopLimits, type AuctionCtx } from '../lib/melodyAuction'
import { melodyGuard } from '../lib/melodyGuard'
import { room } from '../lib/transport'
import type { Answer, GameState, MelodySettings, Team } from '../types/quiz'

type AuctionProps = {
  gameState: GameState
  settings: MelodySettings
  teams: Team[]
  bids: Answer[]
  paper: boolean
  preview: boolean
  expired: boolean
  wake?: number
  skipped: MutableRefObject<Set<string>>
}

function auctionContext({ settings, paper, gameState }: AuctionProps, roster: Team[], bids: Answer[]): AuctionCtx {
  const allKeys = melodyKeys(settings.themes ?? [])
  const { n2, n4 } = paper ? { n2: 0, n4: 0 } : resolveTopLimits(settings, allKeys.length, roster.length)
  return {
    bids, teamIds: roster.map(t => t.id), round: gameState.round_number, game: gameState.game_id,
    topN: Math.max(n2, n4), topN2: n2, topN4: n4,
    voidTies: !paper && !!settings.voidTies, bidSec: settings.bidSec ?? 10, allKeys,
  }
}

/** Пересборка учитывает опоздавшие ставки до запуска отрывка ведущим.
 * Обычный опрос с теми же данными не должен отменять долгий запрос. */
export function useMelodyAuction(props: AuctionProps) {
  const latest = useRef(props)
  useLayoutEffect(() => { latest.current = props }, [props])
  const { gameState, settings, teams, bids, paper, preview, expired, wake, skipped } = props
  const { key, stage, deadline } = gameState.melody ?? {}
  const rebuild = stage === 'bids'
  const orderKey = rebuild ? JSON.stringify(gameState.melody?.order ?? []) : ''
  const rosterKey = rebuild ? JSON.stringify(teams.map(t => t.id)) : ''
  const bidsKey = rebuild ? JSON.stringify(bids.map(b => [b.team_id, b.answer_text, b.accepted_at ?? b.updated_at])) : ''
  const rules = JSON.stringify([paper, settings.topLimit, settings.topLimit2, settings.topLimit4,
    settings.voidTies, settings.bidSec, settings.themes?.map(t => t.tracks.length)])

  useEffect(() => {
    if (preview || (!rebuild && (!expired || stage !== 'bidding'))) return
    const input = latest.current
    const base = input.gameState
    if (rebuild && (!input.teams.length || !input.bids.length ||
      applyAuction(base.melody ?? {}, auctionContext(input, input.teams, input.bids), 'rebuild') === null)) return
    let cancelled = false
    let retry: number
    const same = melodyGuard(base)
    const close = async () => {
      if (document.hidden) { skipped.current.add('expired'); return }
      try {
        const [roster, rows] = await Promise.all([
          room.listTeams(base.game_id), room.listAnswers(base.game_id, base.round_number),
        ])
        const current = latest.current.gameState
        if (cancelled || !same(current) || current.melody?.key !== key ||
          current.melody?.stage !== stage || current.melody?.deadline !== deadline) return
        if (document.hidden) { skipped.current.add('expired'); return }
        const ctx = auctionContext(input, roster, rows.filter(a => a.question_ref === 'q-mel-' + key + '-bid'))
        await updateMelody(current, guardMelody(
          { key, stage: rebuild ? 'bids' : 'bidding' },
          cur => cur.deadline === deadline ? applyAuction(cur, ctx, rebuild ? 'rebuild' : 'close') : null,
        ), fresh => !cancelled && same(fresh))
      } catch {
        if (!cancelled) retry = window.setTimeout(close, 1200)
      }
    }
    void close()
    return () => { cancelled = true; clearTimeout(retry) }
  }, [preview, rebuild, expired, stage, key, deadline, rules, wake, skipped, rosterKey, bidsKey, orderKey,
    gameState.id, gameState.game_id, gameState.pack_id, gameState.round_number,
    gameState.phase, gameState.question_index, gameState.pause_ms])
}
