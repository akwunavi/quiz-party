import { casEnabled, updateMelodyBag } from './sessionBag'
import { uuid } from './uuid'
import type { GameState, MelodyState } from '../types/quiz'

export type ProjectorMute = NonNullable<MelodyState['projectorMute']>

function commandInScope(command: ProjectorMute | undefined, gs: GameState): ProjectorMute | undefined {
  return command?.game === gs.game_id && command.round === gs.round_number ? command : undefined
}

export function projectorMuteOf(gs: GameState): ProjectorMute | undefined {
  return commandInScope(gs.melody?.projectorMute, gs)
}

function allowsProjectorMute(base: GameState, fresh: GameState): boolean {
  return casEnabled(fresh) && fresh.game_id === base.game_id && fresh.round_number === base.round_number
}

export async function requestProjectorMute(base: GameState, muted: boolean) {
  if (!casEnabled(base)) return { status: 'unavailable' } as const
  const expected = projectorMuteOf(base)?.id
  const command: ProjectorMute = { game: base.game_id, round: base.round_number, id: uuid(), muted }
  const result = await updateMelodyBag(base, cur => {
    if (commandInScope(cur.projectorMute, base)?.id !== expected) return null
    return { ...cur, projectorMute: command }
  }, 3, fresh => allowsProjectorMute(base, fresh))
  return result.status === 'written' ? { status: 'sent', command } as const : result
}

/** Подтвердить только ту команду, которую уже применили на этом проекторе. */
export async function confirmProjectorMute(base: GameState, applied: ProjectorMute) {
  if (!casEnabled(base)) return { status: 'skipped' } as const
  return updateMelodyBag(base, cur => {
    const command = commandInScope(cur.projectorMute, base)
    if (!command || command.id !== applied.id || command.muted !== applied.muted || command.applied === applied.id) return null
    return { ...cur, projectorMute: { ...command, applied: command.id } }
  }, 3, fresh => allowsProjectorMute(base, fresh))
}
