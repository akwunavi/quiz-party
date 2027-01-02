// @vitest-environment jsdom
import { act } from 'react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { forgetQueue, syncQueueClock } from '../../../lib/answerQueue'
import { syncPlayerClock } from '../../../lib/playerClock'
import type { LoadedRound } from '../../../lib/packLoader'
import type { GameState, Team } from '../../../types/quiz'
import { ClosingNotice } from '../ClosingNotice'
import { MelodyPlayer } from '../MelodyPlayer'
import { RevealPlayer } from '../RevealPlayer'

const io = vi.hoisted(() => ({ submitAnswer: vi.fn(), playerSheet: vi.fn() }))
vi.mock('../../../lib/transport', () => ({ room: io }))
vi.mock('../../../hooks/useAnswers', () => ({ useAnswers: () => [] }))

const team = { id: 't', name: 'Орлы' } as Team
const iso = (ms: number) => new Date(ms).toISOString()
const game = { game_id: 'g', round_number: 1, question_index: 0, phase: 'question' } as GameState
const track = { key: '0-1', turn: 0, order: ['t'], deadline: iso(12000) }

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(40000)
  localStorage.clear()
  forgetQueue()
  io.submitAnswer.mockReset().mockResolvedValue(true)
  io.playerSheet.mockReset()
})

afterEach(() => {
  syncPlayerClock()
  syncQueueClock()
})

function state(melody: GameState['melody'], at: number | null, pause = 0): GameState {
  const paused_at = at == null ? null : iso(at)
  syncPlayerClock(paused_at)
  syncQueueClock('g', 1, pause)
  return { ...game, melody, paused_at, pause_ms: pause }
}

function melody(gs: GameState) {
  return <MelodyPlayer team={team} gameState={gs} roundLabel="1" voidTies={false} autoJudge={false} />
}

async function type(el: HTMLElement, value: string) {
  const input = el.querySelector('input')!
  await act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

it('на паузе не открывает будущие ставки, принимает открытые и сохраняет закрытыми истёкшие', async () => {
  const { render, el } = mount()
  const bid = { ...track, stage: 'bidding' as const, bidOpensAt: iso(10000) }
  const button = () => el.querySelector<HTMLButtonElement>('.mel-keys button')
  await render(melody(state(bid, 9000)))
  expect(el.textContent).toContain('ПРИГОТОВЬТЕСЬ К СТАВКЕ')
  expect(button()).toBeNull()
  await render(melody(state(bid, 11000)))
  await act(async () => { button()!.click() })
  expect(io.submitAnswer).toHaveBeenCalledWith(expect.objectContaining({ question_ref: 'q-mel-0-1-bid' }))
  expect(el.querySelector('.qp-checks')?.getAttribute('data-state')).toBe('saved')
  await render(melody(state(bid, 12000)))
  expect(button()).toBeNull()
  expect(el.textContent).toContain('СТАВКИ ЗАКРЫТЫ')
})

it('сохраняет ввод, отправляет и закрывает форму исполнителя через остаток времени после продолжения', async () => {
  const { render, el } = mount()
  const answer = { ...track, stage: 'answering' as const }
  await render(melody(state(answer, 11000)))
  await type(el, 'Кино')
  await act(async () => { await vi.advanceTimersByTimeAsync(2000) })
  expect(el.querySelector('input')!.value).toBe('Кино')
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-send')!.click() })
  expect(io.submitAnswer).toHaveBeenCalledWith(expect.objectContaining({ question_ref: 'q-mel-0-1', answer_text: 'Кино' }))
  expect(el.querySelector('.qp-checks')?.getAttribute('data-state')).toBe('saved')
  await render(melody(state({ ...answer, deadline: iso(43000) }, null, 31000)))
  expect(el.querySelector('input')!.disabled).toBe(false)
  await act(async () => { await vi.advanceTimersByTimeAsync(1000) })
  expect(el.querySelector('input')!.disabled).toBe(true)
  expect(el.textContent).toContain('ПРИЁМ ЗАКРЫТ')
})

it('явно закрытый ход мелодии не открывается при паузе до дедлайна', async () => {
  const { render, el } = mount()
  await render(melody(state({ ...track, stage: 'answering', answerClosed: true }, 11000)))
  expect(el.querySelector('input')!.disabled).toBe(true)
  expect(io.submitAnswer).not.toHaveBeenCalled()
})

it('«3 попытки» сразу показывают два штриха и блокируют правки только после серверной фазы', async () => {
  const { render, el } = mount()
  const round = { id: 'r', questions: [{ id: 'one' }] } as LoadedRound
  const screen = (phase: 1 | 2 | 3) => <RevealPlayer team={team} round={round} roundLabel="1"
    gameState={state({ rv: { qid: 'one', phase } }, null)} />
  // Обычный опрос формы ещё пуст. Сверка очереди уже видит фазу 2 из БД.
  io.submitAnswer.mockResolvedValueOnce(false)
  io.playerSheet.mockResolvedValueOnce({ rows: [{
    team_id: 't', game_id: 'g', round_number: 1, question_ref: 'q-one', answer_text: 'Рим', stake: 2,
  }], counts: [] })
  await render(screen(1))
  await type(el, 'Рим')
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-send')!.click() })
  expect(io.submitAnswer).toHaveBeenCalledWith(expect.objectContaining({ stake: 1 }))
  expect(el.querySelector('.qp-checks')?.getAttribute('data-state')).toBe('saved')
  expect(el.querySelectorAll('.qp-checks svg path')).toHaveLength(2)
  await render(screen(2))
  expect(el.querySelector('input')?.value).toBe('Рим')
  expect(el.querySelector('.pl-send')?.textContent).toBe('Изменить ответ')
  await render(screen(3))
  expect(el.querySelector('input')).toBeNull()
  expect(el.querySelector('[data-testid="reveal-locked"]')?.textContent).toContain('Рим')
})

it('на последней фазе трёх попыток отправляет ответ по остановленным часам', async () => {
  const { render, el } = mount()
  const round = { id: 'r', questions: [{ id: 'one' }] } as LoadedRound
  const gs = state({ rv: { qid: 'one', phase: 3, startedAt: iso(2000), phaseSec: 10 } }, 11000)
  await render(<RevealPlayer team={team} gameState={gs} round={round} roundLabel="1" />)
  await type(el, 'Рим')
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-send')!.click() })
  expect(io.submitAnswer).toHaveBeenCalledWith(expect.objectContaining({ question_ref: 'q-one', answer_text: 'Рим', stake: 3 }))
  expect(el.querySelector('.qp-checks')?.getAttribute('data-state')).toBe('saved')
})

it('при возобновлении сразу показывает остаток без прибавки паузы даже до следующего тика', async () => {
  const { render, el } = mount()
  syncPlayerClock(iso(10000))
  await render(<ClosingNotice end={25000} answered={false} />)
  expect(el.querySelector('[role=timer]')?.textContent).toBe('Осталось 15 с')
  syncPlayerClock()
  await render(<ClosingNotice end={50000} answered={false} />)
  expect(el.querySelector('[role=timer]')?.textContent).toBe('Осталось 10 с')
})
