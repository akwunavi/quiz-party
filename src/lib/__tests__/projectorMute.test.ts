import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { GameState } from '../../types/quiz'
import type { CasResult, SessionPatch } from '../transport/types'
import { confirmProjectorMute, projectorMuteOf, requestProjectorMute } from '../projectorMute'

vi.mock('../room', () => ({ getRoomId: () => 'room' }))
vi.mock('../uuid', () => ({ uuid: () => `command-${++seq}` }))
vi.mock('../transport', () => ({ get room() { return fake } }))

let seq = 0
const BASE: GameState = {
  id: 1, game_id: 'g1', pack_id: 'pack', phase: 'question', round_number: 1,
  question_index: 0, timer_started_at: null, reveal: false, completed_rounds: [],
  updated_at: 't0', melody: { key: '0-0', stage: 'listen' }, state_rev: 0,
}
let session: GameState

const fake = {
  readSession: async () => session,
  patchSession: vi.fn(),
  casSession: vi.fn(async (_roomId: string | null, revision: number, patch: SessionPatch): Promise<CasResult> => {
    if (revision !== session.state_rev) return { ok: false, current: session }
    session = { ...session, ...patch, state_rev: revision + 1 }
    return { ok: true, stateRev: revision + 1 }
  }),
}

beforeEach(() => {
  session = { ...BASE }
  seq = 0
  vi.clearAllMocks()
})

describe('приглушение медиа проектора через защищённую запись', () => {
  it('сохраняет автопереход, уже записанный после снимка пульта', async () => {
    const base = session
    session = { ...session, state_rev: 1, melody: { ...session.melody, stage: 'bidding', deadline: 'due' } }
    const result = await requestProjectorMute(base, true)
    expect(result.status).toBe('sent')
    expect(session.melody).toMatchObject({
      key: '0-0', stage: 'bidding', deadline: 'due',
      projectorMute: { game: 'g1', round: 1, id: 'command-1', muted: true },
    })
    expect(projectorMuteOf(session)?.applied).toBeUndefined()
  })

  it('подтверждает ровно применённую команду и повторно её не пишет', async () => {
    const result = await requestProjectorMute(session, true)
    if (result.status !== 'sent') throw new Error('Команда не записана')
    expect((await confirmProjectorMute(session, result.command)).status).toBe('written')
    expect(projectorMuteOf(session)?.applied).toBe(result.command.id)
    expect((await confirmProjectorMute(session, result.command)).status).toBe('skipped')
    expect(fake.casSession).toHaveBeenCalledTimes(2)
  })

  it('снимает приглушение отдельной командой без старого подтверждения', async () => {
    const mute = await requestProjectorMute(session, true)
    if (mute.status !== 'sent') throw new Error('Команда не записана')
    const afterMute = session
    await confirmProjectorMute(session, mute.command)
    const release = await requestProjectorMute(session, false)
    expect(release.status).toBe('sent')
    expect(projectorMuteOf(session)).toEqual({ game: 'g1', round: 1, id: 'command-2', muted: false })
    expect((await confirmProjectorMute(afterMute, mute.command)).status).toBe('skipped')
    expect((await requestProjectorMute(afterMute, true)).status).toBe('skipped')
    expect(projectorMuteOf(session)?.id).toBe('command-2')
  })

  it.each([{ round_number: 2 }, { game_id: 'g2' }])('игнорирует команду вне её области %j', async patch => {
    const result = await requestProjectorMute(session, true)
    if (result.status !== 'sent') throw new Error('Команда не записана')
    const old = session
    session = { ...session, ...patch, state_rev: 3 }
    expect(projectorMuteOf(session)).toBeUndefined()
    expect((await requestProjectorMute(old, false)).status).toBe('skipped')
    expect((await confirmProjectorMute(old, result.command)).status).toBe('skipped')
  })

  it('не заменяет мешок на старой базе без CAS', async () => {
    session = { ...session, state_rev: undefined }
    expect((await requestProjectorMute(session, true)).status).toBe('unavailable')
    expect(fake.patchSession).not.toHaveBeenCalled()
    expect(fake.casSession).not.toHaveBeenCalled()
  })
})
