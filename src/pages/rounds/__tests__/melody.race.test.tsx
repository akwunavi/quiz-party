// @vitest-environment jsdom
import { act, type ComponentProps } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { MelodyState } from '../../../types/quiz'
import { MelodyBoard } from '../MelodyRound'
import { MelodyControls } from '../../admin/MelodyControls'
import { _resetSharedAudioForTests } from '../../../lib/sharedAudio'

type Change = (m: MelodyState) => MelodyState | null
const io = vi.hoisted(() => ({ click: vi.fn(), update: vi.fn(), play: vi.fn(), list: vi.fn() }))
vi.mock('../../../lib/sessionBag', () => ({ updateBoardAudio: vi.fn().mockRejectedValue(new TypeError('offline')) }))
vi.mock('../../../lib/transport', () => ({ room: { listTeams: async () => [{ id: 'a' }, { id: 'b' }], listAnswers: io.list } }))
vi.mock('../../../lib/melodyActions', () => ({ updateMelody: io.update, melodyClick: io.click }))
vi.mock('../../../lib/audioSource', () => ({
  onStopAll: vi.fn(), createAudio: () => new Audio(), playAudio: io.play,
  preloadAudio: vi.fn(), preloadAudioAll: () => () => {}, SUPERSEDED: 'superseded',
}))
vi.mock('../../../lib/loudAnalysis', () => ({ watchTracks: () => () => {} }))
vi.mock('../../../lib/media', () => ({ mediaUrl: String }))
vi.mock('../../../hooks/useTeams', () => ({ useTeams: () => [{ id: 'a', name: 'Альфа' }, { id: 'b', name: 'Бета' }] }))
vi.mock('../../../hooks/useAnswers', () => ({ useAnswers: () => [
  { team_id: 'a', question_ref: 'q-mel-0-0-bid', answer_text: '4', updated_at: '2020-01-01' },
] }))
vi.mock('../../../hooks/useEnsureMelodyStars', () => ({ useEnsureMelodyStars: () => {} }))
vi.mock('../../../hooks/useMelodyAutoJudge', () => ({ useMelodyAutoJudge: () => {} }))

function props(melody: MelodyState) {
  return {
    pack: { theme: 'classic', settings: {} },
    round: { title_lines: ['Музыка'], settings: { themes: [{ name: 'Кино', tracks: [{ audio: 'a' }, { audio: 'b' }] }] } },
    gameState: { game_id: 'g', phase: 'question', round_number: 0, melody },
  } as unknown as ComponentProps<typeof MelodyBoard>
}
beforeEach(() => {
  vi.clearAllMocks()
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  _resetSharedAudioForTests()
  io.list.mockResolvedValue([{ team_id:'a', question_ref:'q-mel-0-0-bid', answer_text:'4', updated_at:'2020-01-01' }])
  io.click.mockResolvedValue(undefined)
  io.update.mockResolvedValue(undefined)
})
it('запоздалый playing до завершения старого play не запускает отсчёт нового трека', async () => {
  const view = mount()
  let release!: () => void
  io.play.mockImplementationOnce(() => new Promise<void>(r => { release = r })).mockResolvedValue('ok')
  const show = (key: string) => view.render(<MelodyBoard {...props({ key, stage: 'snippet', snippetSec: 4 })} />)
  await show('0-0')
  const audio: HTMLAudioElement = io.play.mock.calls[0][0]
  await show('0-1')
  const deadlines = () => io.update.mock.calls.filter(([, fn]) => fn({ stage: 'snippet', key: '0-1' })?.deadline)
  await act(async () => { audio.dispatchEvent(new Event('playing')) })
  expect(deadlines()).toHaveLength(0)
  await act(async () => { release() })
  expect(io.play).toHaveBeenCalledTimes(2)
  await act(async () => { audio.dispatchEvent(new Event('playing')) })
  expect(deadlines()).toHaveLength(1)
})
it('поздняя пересборка очереди проектора не откатывает клик с пульта или проектора', async () => {
  const view = mount()
  const m: MelodyState = { stage: 'bids', key: '0-0', order: ['a'], turn: 0 }
  const p = props(m)
  await view.render(<><MelodyBoard {...p} /><MelodyControls round={p.round} gameState={p.gameState} onFinish={() => {}} /></>)
  const rebuild = io.update.mock.calls.map(([,fn]) => fn as Change).find(fn => fn(m)?.order?.length === 2)
  expect(rebuild).toBeDefined()
  const buttons = Array.from(document.body.querySelectorAll('button')).filter(b => /играем 4 сек/i.test(b.textContent ?? ''))
  expect(buttons).toHaveLength(2)
  for (const button of buttons) {
    await act(async () => { button.click() })
    const fn: Change = io.click.mock.calls.at(-1)?.[1]
    const next = fn(m)!
    expect(next).toMatchObject({ stage: 'snippet', snippetSec: 4 })
    expect(rebuild!(next)).toBeNull()
  }
  expect(io.click).toHaveBeenCalledTimes(2)
})

it.each(['answering', 'passed'] as const)('не передаёт ход до проверки ответа после паузы (%s)', async stage => {
  const view = mount()
  let resolve!: (rows: unknown[]) => void
  io.list.mockImplementationOnce(() => new Promise(r => { resolve = r }))
  const m: MelodyState = { stage, key:'0-0', order:['a','b'], turn:0, deadline:new Date(Date.now()-1000).toISOString() }
  await view.render(<MelodyBoard {...props(m)} />)
  const writes = () => io.update.mock.calls.map(([,fn]) => fn(m)).filter(Boolean)
  expect(writes()).toHaveLength(0)
  await act(async () => resolve([{ team_id:'a', question_ref:'q-mel-0-0', answer_text:'Рим' }]))
  expect(writes()).toEqual([{ ...m, deadline:undefined }])
})
it('после паузы играет остаток отрывка от нужной позиции', async () => {
  const view = mount()
  io.play.mockResolvedValue('ok')
  await view.render(<MelodyBoard {...props({ key:'0-0', stage:'snippet', startSec:15,
    snippetSec:10, deadline:new Date(Date.now()+2000).toISOString() })} />)
  const [, , offset, , duration] = io.play.mock.calls[0]
  expect(offset).toBeGreaterThanOrEqual(23)
  expect(duration).toBeGreaterThan(0)
  expect(duration).toBeLessThanOrEqual(2)
  expect(offset+duration).toBeCloseTo(25)
})

it('повтор после обрыва не играет отрывок заново и проверяет ход и срок', async () => {
  vi.useFakeTimers()
  const view = mount()
  io.update.mockRejectedValueOnce(new TypeError('offline'))
  const m: MelodyState = { key:'0-0', stage:'snippet', turn:0, deadline:new Date(Date.now()-1000).toISOString() }
  const p = props(m)
  await view.render(<MelodyBoard {...p} />)
  await act(async () => { await vi.advanceTimersByTimeAsync(1100) })
  expect(io.update).toHaveBeenCalledTimes(2)
  const [, change, current] = io.update.mock.calls[1]
  expect(current(p.gameState)).toBe(true)
  expect(current({ ...p.gameState, round_number:1 })).toBe(false)
  expect(current({ ...p.gameState, paused_at:'paused' })).toBe(false)
  expect(change(m)?.stage).toBe('answering')
  expect(change({ ...m, turn:1 })).toBeNull()
  expect(change({ ...m, deadline:'different' })).toBeNull()
  expect(change({ ...m, stage:'answering' })).toBeNull()
  expect(io.play).not.toHaveBeenCalled()
})

it('смена трека отменяет повтор после сбоя', async () => {
  vi.useFakeTimers()
  const view = mount()
  io.update.mockRejectedValueOnce(new TypeError('offline'))
  await view.render(<MelodyBoard {...props({ key:'0-0', stage:'snippet', deadline:new Date(0).toISOString() })} />)
  await act(async () => { await vi.advanceTimersByTimeAsync(100) })
  expect(io.update).toHaveBeenCalledTimes(1)
  await view.render(<MelodyBoard {...props({ key:'0-1', stage:'answering' })} />)
  await act(async () => { await vi.advanceTimersByTimeAsync(5000) })
  expect(io.update).toHaveBeenCalledTimes(1)
})

it.each([
  { autoJudge: true, delay: 2000, turn: 0, expected: 'answering' },
  { autoJudge: true, delay: 2001, turn: 0, expected: 'passed' },
  { autoJudge: true, delay: 2001, turn: 1, expected: 'reveal' },
  { autoJudge: false, delay: 2001, turn: 0, expected: 'answering' },
])('восстановление проектора через 5 с, автопроверка $autoJudge, задержка $delay мс, ход $turn', async ({ autoJudge, delay, turn, expected }) => {
  const view = mount()
  const end = Date.now() - 5000
  const m: MelodyState = { stage: turn === 0 ? 'answering' : 'passed', key: '0-0', order: ['a', 'b'], turn,
    deadline: new Date(end).toISOString() }
  const p = props(m)
  Object.assign(p.round.settings, { autoJudge })
  io.list.mockResolvedValue([{ team_id: turn === 0 ? 'a' : 'b', question_ref: 'q-mel-0-0', answer_text: 'Рим',
    accepted_at: new Date(end + delay).toISOString() }])
  await view.render(<MelodyBoard {...p} />)
  const writes = io.update.mock.calls.map(([, fn]) => fn(m)).filter(Boolean)
  expect(writes).toHaveLength(1)
  expect(writes[0].stage).toBe(expected)
  expect(writes[0].deadline).toBeUndefined()
  if (expected === 'passed') expect(writes[0].turn).toBe(1)
  if (expected === 'reveal') expect(writes[0].wonTeam).toBeUndefined()
})
