// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { LoadedPack } from '../../../lib/roundMeta'
import type { GameState } from '../../../types/quiz'
import { useProjectorMedia } from '../useProjectorMedia'
import { useProjectorLobby } from '../useProjectorLobby'

const io = vi.hoisted(() => ({
  room: 'A', select: vi.fn(async () => []), prime: vi.fn(), release: vi.fn(), arenas: vi.fn(),
}))
vi.mock('../../../lib/room', () => ({ getRoomId: () => io.room }))
vi.mock('../../../lib/packLoader', () => ({ listPacks: io.select }))
vi.mock('../../../hooks/useTeams', () => ({ useTeams: () => [] }))
vi.mock('../../../lib/media', () => ({ primeMedia: io.prime, releaseMedia: io.release, mediaUrl: String }))
vi.mock('../../../lib/usedPaths', () => ({
  collectUsedPaths: ({ rounds }: Pick<LoadedPack, 'rounds'>) => rounds.map(r => r.id),
}))
vi.mock('../../../lib/bulldog/arena/prefetch', () => ({ prefetchArena: io.arenas }))
vi.mock('../../../lib/voicePreload', () => ({ voiceSrc: String }))
vi.mock('../../../lib/reverseAudio', () => ({ prepareReversed: vi.fn() }))
vi.mock('../../../hooks/useVoicePreload', () => ({ useVoicePreload: () => {} }))

const pack = { id: 'quiz', rounds: ['A', 'B', 'C'].map(id => ({ id, questions: [] })) } as unknown as LoadedPack

function View({ round }: { round?: number }) {
  const state = round == null ? null : {
    round_number: round, question_index: 0, game_id: 'g', pack_id: pack.id,
  } as GameState
  const lobby = useProjectorLobby(state)
  useProjectorMedia(state ? pack : null, state)
  return <button onClick={() => lobby.setSelectedId('quiz')}>{lobby.playerUrl} {lobby.selectedId}</button>
}

beforeEach(() => {
  vi.clearAllMocks()
  io.room = 'A'
})

it('ссылка меняется вместе с комнатой при том же пакете, выбор переживает опросы', async () => {
  const { render, el } = mount()
  await render(<View />)
  await act(async () => { el.querySelector('button')!.click() })
  await render(<View round={0} />)
  expect(el.textContent).toContain('#/player?room=A&pack=quiz quiz')
  io.room = 'B'
  await render(<View round={0} />)
  expect(el.textContent).toContain('#/player?room=B&pack=quiz quiz')
  expect(io.select).toHaveBeenCalledOnce()
})

it('прогрев держит текущий и следующий раунд, не освобождает медиа при каждом опросе', async () => {
  const { render } = mount()
  await render(<View />)
  expect(io.prime).not.toHaveBeenCalled()
  await render(<View round={0} />)
  await render(<View round={0} />)
  expect(io.prime).toHaveBeenCalledOnce()
  expect(io.prime).toHaveBeenCalledWith(['A', 'B'])
  expect(io.release).not.toHaveBeenCalled()
  await render(<View round={1} />)
  expect(io.release).toHaveBeenCalledWith(['A', 'B'])
  expect(io.prime).toHaveBeenLastCalledWith(['B', 'C'])
  expect(io.arenas).toHaveBeenLastCalledWith(expect.any(String), pack.rounds.slice(1), undefined, pack.theme)
  await render(null)
  expect(io.release).toHaveBeenCalledTimes(2)
  expect(io.release).toHaveBeenLastCalledWith(['B', 'C'])
})
