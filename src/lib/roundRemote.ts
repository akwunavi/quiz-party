import type { GameState } from '../types/quiz'

export function sameRoundScreen(a: GameState, b: GameState) {
  return a.game_id === b.game_id && a.pack_id === b.pack_id
    && a.phase === b.phase && a.round_number === b.round_number
}

/** Пока опрос догоняет действие пульта, используем более свежую ревизию
 * этого раунда. Навигацией между раундами управляет родительский экран. */
export function roundSnapshot(base: GameState, candidate: GameState | null) {
  return candidate && sameRoundScreen(base, candidate)
    && typeof candidate.state_rev === 'number' && candidate.state_rev > (base.state_rev ?? -1)
    ? candidate : base
}

const CONFIRM_MS = 6000

/** Одноразовое подтверждение. Первое нажатие показывает подсказку.
 * После другой команды или смены хода ведущий подтверждает решение заново. */
export function createRoundConfirmation() {
  let pending: { state: GameState; key: string; at: number } | null = null
  return {
    confirm(state: GameState, key: string) {
      const now = performance.now()
      const accepted = pending !== null && sameRoundScreen(pending.state, state)
        && pending.key === key && now - pending.at <= CONFIRM_MS
      pending = accepted ? null : { state, key, at: now }
      return accepted
    },
    reset() { pending = null },
  }
}
