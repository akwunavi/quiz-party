import type { GameState } from '../src/types/quiz'
export function pausePatch(gs: GameState, now: number): Partial<GameState>
export function gameTimeMs(session: Pick<GameState, 'paused_at'>): number
