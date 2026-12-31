// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { initBlitz, showQuestion, pauseForCheck, SKIP_MARK, type BlitzState } from '../../../lib/blitzState'
import { forgetQueue } from '../../../lib/answerQueue'
import type { LoadedPack, LoadedRound } from '../../../lib/packLoader'
import type { GameState, Team } from '../../../types/quiz'
import { BlitzPlayer } from '../../player/BlitzPlayer'
import { BlitzScreen } from '../BlitzScreen'

const io = vi.hoisted(() => ({
  state: null as BlitzState | null, change: vi.fn(), store: vi.fn(), submitAnswer: vi.fn(), playerSheet: vi.fn(),
  rows: [] as { team_id: string; question_ref: string; answer_text: string }[],
}))
vi.mock('../../../lib/blitzApi', () => ({ useBlitz: () => ({ state: io.state, setState: io.change, ready: true }) }))
vi.mock('../../../lib/blitzTurn', () => ({ saveBlitzTurn: io.store }))
vi.mock('../../../lib/transport', () => ({ room: io }))
vi.mock('../../../lib/autocheck', () => ({ autocheck: (_: unknown, text: string) => text === 'Рим' }))
vi.mock('../../../lib/editorApi', () => ({ markPlayed: vi.fn() }))
vi.mock('../../../lib/media', () => ({ mediaUrl: String }))
vi.mock('../../../lib/audioSource', () => ({ createAudio: vi.fn() }))
vi.mock('../../../hooks/useTeams', () => ({ useTeams: () => [] }))
vi.mock('../../../hooks/useAnswers', () => ({ useAnswers: () => io.rows }))
vi.mock('../../../components/AfterRoundNav', () => ({ AfterRoundNav: () => null, AfterRoundActions: () => null }))
vi.mock('../../../components/screens/ProjectorControls', () => ({ HostActions: () => null }))
vi.mock('../../../components/screens/QuestionScreen', () => ({ displayAnswer: () => 'Рим' }))
vi.mock('../../../forest/config', () => ({ isForestTheme: () => false }))
vi.mock('../../../forest/rounds/ForestRounds', () => ({ ForestBlitz: () => null }))
vi.mock('../../../theatre/speed/Speed', () => ({ TheatreBlitz: () => null }))
vi.mock('../BlitzRound', () => ({ BlitzBoard: () => null, BlitzDice: () => null }))

const gameState = { game_id: 'g', round_number: 1, phase: 'question' } as GameState
const team = { id: 't', name: 'Орлы' } as Team
const round = { id: 'r', settings: {}, questions: [{ id: 'q', question_text: 'Столица Италии?' }] } as unknown as LoadedRound
const pack = { theme: 'classic' } as LoadedPack
function scene(attempts: number, verdict: 'ok' | 'no', late: string) {
  const state = showQuestion(initBlitz(['t', 't2'], 60), 'q', Date.now() - 3000)
  state.current!.attempts = attempts
  io.state = pauseForCheck(state, Date.now(), verdict, verdict === 'ok' ? 'Рим' : 'Париж')
  io.rows = [{ team_id: 't', question_ref: 'q-q', answer_text: late }]
  return <>
    <BlitzPlayer gameState={gameState} round={round} team={team} />
    <BlitzScreen gameState={gameState} round={round} pack={pack} />
  </>
}

beforeEach(() => {
  vi.useFakeTimers()
  localStorage.clear()
  forgetQueue()
  io.change.mockClear()
  io.store.mockReset().mockResolvedValue(undefined)
  io.submitAnswer.mockReset().mockResolvedValue(true)
  io.playerSheet.mockReset().mockResolvedValue({ rows: [], counts: [] })
})

it.each([
  { attempts: 2, verdict: 'no' as const, late: 'Рим' },
  { attempts: 2, verdict: 'no' as const, late: SKIP_MARK },
  { attempts: 0, verdict: 'ok' as const, late: 'Париж' },
])('когда правильный ответ раскрыт, телефон и проектор закрывают приём ($attempts, $verdict, $late)', async ({ attempts, verdict, late }) => {
  const { el, render } = mount()
  await render(scene(attempts, verdict, late))
  expect(el.querySelector('.pl-blitz input, .pl-bz-send, .pl-bz-skip')).toBeNull()
  expect(el.textContent).toContain(verdict === 'ok' ? 'Верно' : 'Неверно')
  expect(io.change).not.toHaveBeenCalled()
  expect(io.store).not.toHaveBeenCalled()
})

it.each([0, 1])('после обычной ошибки (%i) исправление по-прежнему уходит с телефона и принимается проектором', async attempts => {
  const { el, render } = mount()
  await render(scene(attempts, 'no', 'Париж'))
  expect(io.change).not.toHaveBeenCalled()
  expect(el.querySelector('.pl-bz-skip')).not.toBeNull()
  const input = el.querySelector('input')!
  await act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, 'Рим')
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-bz-send')!.click() })
  expect(io.submitAnswer).toHaveBeenCalledWith(expect.objectContaining({ answer_text: 'Рим', question_ref: 'q-q' }))
  await render(scene(attempts, 'no', 'Рим'))
  expect(io.change.mock.calls[0][0].current.verdict).toBe('ok')
  expect(io.store).toHaveBeenCalledOnce()
})

async function missedBlitz() {
  const view = mount()
  io.state = showQuestion(initBlitz(['t', 't2'], 1), 'q', Date.now() - 2000)
  io.submitAnswer.mockResolvedValueOnce(false)
  await view.render(<BlitzPlayer gameState={gameState} round={round} team={team} />)
  const input = view.el.querySelector('input')!
  const type = (text: string) => act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, text)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await type('Рим')
  await act(async () => { view.el.querySelector<HTMLButtonElement>('.pl-bz-send')!.click() })
  const retry = () => view.el.querySelector<HTMLButtonElement>('.pl-retry')
  expect(retry()).not.toBeNull()
  return { ...view, retry, type }
}

it('блиц повторяет только неподтверждённый текст без новой попытки', async () => {
  const { retry, el, type } = await missedBlitz()
  await type('Москва')
  expect(retry()).toBeNull()
  await type('Рим')
  await act(async () => { retry()!.click() })
  expect(io.submitAnswer.mock.calls.map(([r]) => r.answer_text)).toEqual(['Рим', 'Рим'])
  expect(el.querySelector('.qp-checks')?.getAttribute('data-state')).toBe('saved')
  expect(retry()).toBeNull()
  expect(io.state?.current?.attempts).toBe(0)
})

it('блиц перепроверяет срок повтора при нажатии даже между тиками', async () => {
  const { retry } = await missedBlitz()
  vi.setSystemTime(Date.now() + 1000)
  await act(async () => { retry()!.click() })
  expect(io.submitAnswer).toHaveBeenCalledOnce()
  await act(async () => { await vi.advanceTimersByTimeAsync(250) })
  expect(retry()).toBeNull()
})

it('подтверждение в состоянии блица убирает повтор даже после неудачной сверки', async () => {
  const { retry, render } = await missedBlitz()
  io.state = pauseForCheck(io.state!, Date.now(), 'no', 'Рим')
  await render(<BlitzPlayer gameState={gameState} round={round} team={team} />)
  expect(retry()).toBeNull()
  expect(io.submitAnswer).toHaveBeenCalledOnce()
})
