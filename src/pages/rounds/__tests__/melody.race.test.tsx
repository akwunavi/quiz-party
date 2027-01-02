// @vitest-environment jsdom
import { act, type ComponentProps, type ReactNode } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { MelodyState } from '../../../types/quiz'
import { MelodyBoard } from '../MelodyRound'
import { MelodyControls } from '../../admin/MelodyControls'
import { _resetSharedAudioForTests } from '../../../lib/sharedAudio'

type Change = (m: MelodyState) => MelodyState | null
const io = vi.hoisted(() => ({ click: vi.fn(), update: vi.fn(), play: vi.fn(), list: vi.fn(), preload: vi.fn(), loadAll: vi.fn(() => () => {}) }))
vi.mock('../../../lib/sessionBag', () => ({ updateBoardAudio: async () => { throw new TypeError('offline') } }))
vi.mock('../../../lib/transport', () => ({ room: { listTeams: async () => [{ id: 'a' }, { id: 'b' }], listAnswers: io.list } }))
vi.mock('../../../lib/melodyActions', () => ({ updateMelody: io.update, melodyClick: io.click }))
vi.mock('../../../lib/audioSource', () => ({
  onStopAll: vi.fn(), createAudio: () => new Audio(), playAudio: io.play,
  preloadAudio: io.preload, preloadAudioAll: io.loadAll, SUPERSEDED: 'superseded',
}))
vi.mock('../../../lib/loudAnalysis', () => ({ watchTracks: () => () => {}, loudStartFor: () => null }))
vi.mock('../../../lib/media', () => ({ mediaUrl: String }))
vi.mock('../../../hooks/useTeams', () => ({ useTeams: () => [{ id: 'a', name: 'Альфа' }, { id: 'b', name: 'Бета' }] }))
vi.mock('../../../hooks/useAnswers', () => ({ useAnswers: () => [
  { team_id: 'a', question_ref: 'q-mel-0-0-bid', answer_text: '4', updated_at: '2020-01-01' },
] }))
vi.mock('../../../hooks/useEnsureMelodyStars', () => ({ useEnsureMelodyStars: () => {} }))
vi.mock('../../../hooks/useMelodyAutoJudge', () => ({ useMelodyAutoJudge: () => {} }))

vi.mock('../../../forest/stage1/common', () => ({ useEntrance: () => ({ root: { current: null } }) }))
vi.mock('../../../forest/stage2/Melody', () => ({
  MEL_STAGE: new Set(['snippet']),
  MelodyScene: ({ children, panel, onPick, n }: { children: ReactNode; panel: ReactNode; onPick?: unknown; n: number }) =>
    <div data-forest data-clock={n} data-active={!!onPick}>{panel}{children}</div>,
  MelPanel: ({ view }: { view: string }) => <span>{view}</span>,
}))

function props(melody: MelodyState) {
  return {
    pack: { theme: 'classic', settings: {} },
    round: { title_lines: ['Музыка'], settings: { themes: [{ name: 'Кино', tracks: [{ audio: 'a', correct: 'Первый' }, { audio: 'b', correct: 'Второй' }] }] } },
    gameState: { game_id: 'g', phase: 'question', round_number: 0, melody },
  } as unknown as ComponentProps<typeof MelodyBoard>
}
beforeEach(() => {
  vi.clearAllMocks()
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  _resetSharedAudioForTests()
  io.list.mockResolvedValue([{ team_id:'a', question_ref:'q-mel-0-0-bid', answer_text:'4', updated_at:'2020-01-01' }])
  io.play.mockResolvedValue({ ok: true })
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
it('чинит очередь, если другой проектор сменил только порядок при прежних ставках', async () => {
  const view = mount()
  const show = (m: MelodyState) => view.render(<MelodyBoard {...props(m)} />)
  const start: MelodyState = { stage: 'bids', key: '0-0', order: ['a'], turn: 0 }
  await show(start)
  const change = io.update.mock.calls.map(([, fn]) => fn as Change).find(fn => fn(start)?.order?.length === 2)!
  const correct = change(start)!
  await show(correct)
  io.list.mockClear()
  io.update.mockClear()
  await show({ ...correct, order: [...correct.order!] })
  expect(io.list).not.toHaveBeenCalled()
  const stale = { ...correct, order: [...correct.order!].reverse() }
  await show(stale)
  expect(io.list).toHaveBeenCalledTimes(1)
  expect(io.update.mock.calls.some(([, fn]) => (fn as Change)(stale)?.order?.[0] === correct.order![0])).toBe(true)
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
  // 0028: принятый ответ остаётся у ведущего на проверке, срок не стирается.
  expect(writes()).toHaveLength(0)
  expect(io.play).not.toHaveBeenCalled()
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
  expect(current({ ...p.gameState, pause_ms:8500 })).toBe(false)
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

it('срок отрывка не продлевается от повторного playing и прихода дедлайна с сервера', async () => {
  vi.useFakeTimers()
  const view = mount()
  const m: MelodyState = { key: '0-0', stage: 'snippet', snippetSec: 4 }
  await view.render(<MelodyBoard {...props(m)} />)
  const audio: HTMLAudioElement = io.play.mock.calls[0][0]
  await act(async () => { audio.dispatchEvent(new Event('playing')) })
  const playing = io.update.mock.calls[0][1](m)
  await act(async () => { await vi.advanceTimersByTimeAsync(1500) })
  await view.render(<MelodyBoard {...props(playing)} />)
  await act(async () => { audio.dispatchEvent(new Event('playing')) })
  expect(io.play).toHaveBeenCalledTimes(1)
  expect(io.update).toHaveBeenCalledTimes(1)
  await act(async () => { await vi.advanceTimersByTimeAsync(2500) })
  expect(io.update.mock.calls[1][1](playing)).toMatchObject({ stage: 'answering' })
})

it.each([false, true])('после паузы трек второй команды продолжается с прежней позиции, экран паузы был виден = %s', async sawPause => {
  const view = mount()
  const m: MelodyState = { key: '0-0', stage: 'passed', turn: 1, order: ['a', 'b'] }
  const p = props(m)
  await view.render(<MelodyBoard {...p} />)
  const audio: HTMLAudioElement = io.play.mock.calls[0][0]
  await act(async () => { audio.dispatchEvent(new Event('playing')); audio.currentTime = 8.5 })
  if (sawPause) await view.render(null)
  const continued = { ...p.gameState, pause_ms: sawPause ? 5000 : 100 }
  await view.render(<MelodyBoard {...p} gameState={continued} />)
  await view.render(<MelodyBoard {...p} gameState={{ ...continued }} />)
  expect(io.play).toHaveBeenCalledTimes(2)
  expect(io.play.mock.calls[1][2]).toBe(8.5)
  await act(async () => { audio.dispatchEvent(new Event('ended')) })
  expect(io.update).toHaveBeenCalledTimes(1)
  const [, change, current] = io.update.mock.calls[0]
  expect(change(m).deadline).toBeTruthy()
  expect(change({ ...m, answerClosed: true })).toBeNull()
  expect(change({ ...m, deadline: 'set' })).toBeNull()
  expect(current(p.gameState)).toBe(false)
})

it('после закрытия ведущим не перезапускает ни трек второй команды, ни приём', async () => {
  vi.useFakeTimers()
  const view = mount()
  const m: MelodyState = { key: '0-0', stage: 'passed', turn: 1, order: ['a', 'b'], answerClosed: true }
  await view.render(<MelodyBoard {...props(m)} />)
  await act(async () => { await vi.advanceTimersByTimeAsync(12000) })
  expect(io.play).not.toHaveBeenCalled()
  expect(io.update).not.toHaveBeenCalled()
})

it('продолжает остаток первой секунды, сохраняя исходную точку для ставок', async () => {
  vi.useFakeTimers({ toFake: ['Date', 'performance', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] })
  const view = mount()
  const m: MelodyState = { key: '0-0', stage: 'listen', startSec: 12, deadline: new Date(Date.now()+8000).toISOString() }
  await view.render(<MelodyBoard {...props(m)} />)
  await act(async () => { await vi.advanceTimersByTimeAsync(3000) })
  const audio: HTMLAudioElement = io.play.mock.calls[0][0]
  await act(async () => { audio.dispatchEvent(new Event('playing')); await vi.advanceTimersByTimeAsync(400) })
  await view.render(null)
  await act(async () => { await vi.advanceTimersByTimeAsync(5000) })
  const p = props({ ...m, deadline: new Date(Date.parse(m.deadline!) + 5000).toISOString() })
  await view.render(<MelodyBoard {...p} gameState={{ ...p.gameState, pause_ms: 5000 }} />)
  await act(async () => { await vi.advanceTimersByTimeAsync(1) })
  expect(io.play.mock.calls[1][2]).toBeCloseTo(12.4)
  await act(async () => { audio.dispatchEvent(new Event('playing')); await vi.advanceTimersByTimeAsync(599) })
  expect(io.update).not.toHaveBeenCalled()
  await act(async () => { await vi.advanceTimersByTimeAsync(1) })
  expect(io.update.mock.calls[0][1](p.gameState.melody)).toMatchObject({ stage: 'bidding', startSec: 12 })
})

it('при обрыве во время проверки листа ждёт сеть, затем передаёт ход только по тому же сроку', async () => {
  vi.useFakeTimers()
  const view = mount()
  io.list.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce([])
  const m: MelodyState = { key: '0-0', stage: 'answering', turn: 0, order: ['a', 'b'],
    deadline: new Date(Date.now() - 10).toISOString() }
  await view.render(<MelodyBoard {...props(m)} />)
  expect(io.update).not.toHaveBeenCalled()
  await act(async () => { await vi.advanceTimersByTimeAsync(1200) })
  expect(io.update).toHaveBeenCalledTimes(1)
  const change = io.update.mock.calls[0][1]
  expect(change(m)).toMatchObject({ stage: 'passed', turn: 1 })
  expect(change({ ...m, deadline: 'shifted' })).toBeNull()
  expect(change({ ...m, answerClosed: true })).toBeNull()
})

it.each(['listen', 'passed'] as const)('опрос и буферизация не запускают второй трек (%s)', async stage => {
  vi.useFakeTimers()
  const view = mount()
  const m: MelodyState = { key: '0-0', stage, order: ['a', 'b'], turn: stage === 'passed' ? 1 : 0,
    startSec: 8, deadline: stage === 'listen' ? new Date(Date.now() + 8000).toISOString() : undefined }
  const poll = (rev: number) => {
    const p = props({ ...m, order: ['a', 'b'] })
    return view.render(<MelodyBoard {...p} gameState={{ ...p.gameState, state_rev: rev }} />)
  }
  await poll(1)
  await act(async () => { await vi.advanceTimersByTimeAsync(1500) })
  await poll(2)
  await act(async () => { await vi.advanceTimersByTimeAsync(1500) })
  const audio: HTMLAudioElement = io.play.mock.calls[0][0]
  await act(async () => { audio.dispatchEvent(new Event('playing')) })
  await poll(3)
  await act(async () => { audio.dispatchEvent(new Event('waiting')) })
  await poll(4)
  await act(async () => { audio.dispatchEvent(new Event('playing')) })
  expect(io.play).toHaveBeenCalledTimes(1)
  expect(io.loadAll).toHaveBeenCalledTimes(1)
  expect(io.update).not.toHaveBeenCalled()
  await act(async () => {
    if (stage === 'passed') audio.dispatchEvent(new Event('ended'))
    await vi.advanceTimersByTimeAsync(1100)
  })
  expect(io.update).toHaveBeenCalledTimes(1)
  expect(io.update.mock.calls[0][1](m)).toMatchObject({
    stage: stage === 'listen' ? 'bidding' : 'passed', deadline: expect.any(String),
  })
})

it('с той же плиткой подгружает новый файл, старый опрос не гасит ставку', async () => {
  vi.useFakeTimers()
  const view = mount()
  const next = props({ key: '0-0', stage: 'spinning', deadline: new Date(Date.now() + 4000).toISOString() })
  const render = (audio: string) => {
    const settings = { themes: [{ name: 'Кино', tracks: [{ audio, correct: 'Ответ' }] }] }
    return view.render(<MelodyBoard {...next} round={{ ...next.round, settings }} />)
  }
  await render('a')
  await render('c')
  await render('c')
  expect(io.preload.mock.calls.map(args => args[0])).toEqual(['a', 'c'])
  expect(io.loadAll).toHaveBeenCalledTimes(2)
  expect(io.play).not.toHaveBeenCalled()
})

it('запоздавшая проверка не отдаёт ход другой команде после смены игрока', async () => {
  const view = mount()
  let release!: (rows: unknown[]) => void
  io.list.mockImplementationOnce(() => new Promise(resolve => { release = resolve }))
  const m: MelodyState = { stage: 'answering', key: '0-0', order: ['a', 'b'],
    deadline: new Date(Date.now() - 1000).toISOString() }
  await view.render(<MelodyBoard {...props(m)} />)
  await view.render(<MelodyBoard {...props({ ...m, order: ['b', 'a'], deadline: undefined })} />)
  await act(async () => { release([]) })
  expect(io.update).not.toHaveBeenCalled()
})

it('при долгом чтении ставок повторный опрос не отменяет закрытие и не пишет поверх нового трека', async () => {
  const view = mount()
  let release!: (rows: unknown[]) => void
  io.list.mockImplementationOnce(() => new Promise(resolve => { release = resolve }))
  const m: MelodyState = { stage: 'bidding', key: '0-0', deadline: new Date(Date.now() - 500).toISOString() }
  const p = props(m)
  await view.render(<MelodyBoard {...p} />)
  await view.render(<MelodyBoard {...props({ ...m })} gameState={{ ...p.gameState, state_rev: 9 }} />)
  expect(io.list).toHaveBeenCalledTimes(1)
  await act(async () => { release([]) })
  expect(io.update).toHaveBeenCalledTimes(1)
  const [base, change] = io.update.mock.calls[0]
  expect(base.state_rev).toBe(9)
  expect(change(m)).toMatchObject({ stage: 'bids' })
  expect(change({ ...m, key: '0-1' })).toBeNull()
})

it('лесной предпросмотр показывает длительность отрывка без действий ведущего и звука', async () => {
  const view = mount()
  const b = props({ key: '0-0', stage: 'snippet', snippetSec: 4, deadline: new Date(Date.now() + 10000).toISOString() })
  await view.render(<MelodyBoard {...b} pack={{ ...b.pack, theme: 'enchanted_forest' }} preview={{ teams: [], answers: [] }} />)
  const scene = view.el.querySelector<HTMLElement>('[data-forest]')!
  expect(scene.textContent).toBe('snippet')
  expect(scene.dataset.clock).toBe('4')
  expect(scene.dataset.active).toBe('false')
  expect(scene.querySelector('button')).toBeNull()
  await view.render(null)
  expect(io.play).not.toHaveBeenCalled()
  expect(io.preload).not.toHaveBeenCalled()
  expect(io.update).not.toHaveBeenCalled()
  expect(io.click).not.toHaveBeenCalled()
})
