// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { LoadedRound } from '../../../lib/roundMeta'
import type { Wager } from '../../../lib/wager'
import { personal } from '../../../lib/wagerActions'
import type { GameState, Team } from '../../../types/quiz'
import { WagerPhone } from '../WagerPhone'

vi.mock('../../../lib/wagerActions', () => ({ personal: vi.fn() }))
vi.mock('../../../lib/answerQueue', () => ({}))
vi.mock('../../../lib/playerClock', () => ({ playerNow: () => 1000 }))
vi.mock('../../../components/ConnectionDot', () => ({ ConnectionDot: () => null }))
const api = vi.mocked(personal)
beforeEach(() => { api.mockReset() })

const topics = Array.from({ length: 10 }, (_, i) => String(i))
const wager: Wager = {
  game: 'g', round: 1, rev: 8, order: ['red', 'blue'], topics, removed: topics.slice(0, 9),
  phase: 'read', deadline: 0, text: 'Текст вопроса из состояния',
}
const round = { id: 'r', questions: [
  { id: '9', service: { topic: 'Животные' }, question_text: 'Текст вопроса из пакета' },
] } as unknown as LoadedRound

function phone() {
  const { el, render } = mount()
  const input = () => el.querySelector('input')!
  const send = () => el.querySelector<HTMLButtonElement>('.pl-send:last-of-type')!
  const state = () => el.querySelector<HTMLElement>('.qp-checks')?.dataset.state
  const show = (changes: Partial<Wager> = {}, id = 'red') => {
    const gs = { game_id: 'g', round_number: 1, melody: { wagers: { 1: { ...wager, ...changes } } } } as unknown as GameState
    const team = { id, name: id, color: id } as Team
    return render(<WagerPhone gs={gs} round={round} team={team} roundLabel="2" />)
  }
  const type = (text: string) => act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input(), text)
    input().dispatchEvent(new Event('input', { bubbles: true }))
  })
  const click = async () => { await act(async () => { send().click() }) }
  return { el, show, input, type, send, click, state }
}

it('сохраняет одно поле, черновик и подтверждение от озвучки до отсчёта', async () => {
  api.mockResolvedValueOnce({ reply: null, bid: 23 })
  const p = phone()
  await p.show()
  expect(p.el.querySelectorAll('.pl-header')).toHaveLength(1)
  expect(p.el.textContent).not.toContain('Текст вопроса')
  expect(p.el.textContent).not.toContain('2,3')
  expect(p.input().maxLength).toBe(500)
  p.type('Панд')
  expect(p.send().textContent).toBe('Отправить')
  api.mockResolvedValueOnce({ reply: 'Панд' })
  await p.click()
  expect(api).toHaveBeenLastCalledWith(wager, 'red', 'answer', { text: 'Панд' })
  expect(p.state()).toBe('saved')
  const field = p.input()
  p.type('Панда')
  expect(p.state()).toBeUndefined()
  const timed = { ...wager, rev: 9, phase: 'answer' as const, deadline: 51000 }
  await p.show(timed)
  expect(p.input()).toBe(field)
  expect(p.input().value).toBe('Панда')
  expect(p.el.textContent).not.toContain('Текст вопроса')
  expect(p.send().textContent).toBe('Изменить ответ')
  api.mockResolvedValueOnce({ reply: 'Панда' })
  await p.click()
  expect(api).toHaveBeenLastCalledWith(timed, 'red', 'answer', { text: 'Панда' })
  expect(p.el.textContent).not.toContain('Панда')
  expect(p.el.querySelectorAll('.pl-row-bottom .qp-checks[data-state="saved"] svg path')).toHaveLength(2)
  expect(p.send().disabled).toBe(true)
  p.type('Черновик')
  await p.show({ ...timed, deadline: 1000 })
  expect(p.input().readOnly).toBe(true)
  expect(p.input().value).toBe('Панда')
  expect(p.send()).toBeNull()
})

it('до подтверждения показывает одну галку, при обрыве сверяет личную запись и разрешает повтор', async () => {
  let reject!: () => void
  api.mockResolvedValueOnce({ reply: 'Кот' })
    .mockReturnValueOnce(new Promise<never>((_, fail) => { reject = () => fail(Error('Сеть')) }))
    .mockResolvedValueOnce({ reply: 'Кот' })
  const p = phone()
  await p.show()
  p.type('Кит')
  await p.click()
  expect(p.state()).toBe('sending')
  expect(p.el.querySelectorAll('.qp-checks svg path')).toHaveLength(1)
  expect(p.send().disabled).toBe(true)
  await act(async () => { reject() })
  expect(api).toHaveBeenLastCalledWith(wager, 'red', 'mine')
  expect(p.state()).toBe('error')
  expect(p.input().value).toBe('Кит')
  api.mockRejectedValueOnce(Error('Сеть')).mockResolvedValueOnce({ reply: 'Кит' })
  await p.click()
  expect(p.state()).toBe('saved')
  expect(p.input().value).toBe('Кит')
})

it('не отправляет ставку как ответ и не теряет предел или автоматический ноль', async () => {
  api.mockResolvedValueOnce({ cap: 42, bid: null })
  const p = phone()
  await p.show({ phase: 'bid' })
  p.type('4,3')
  expect(p.send().disabled).toBe(true)
  p.type('4,2')
  api.mockResolvedValueOnce({ cap: 42, bid: 42 })
  await p.click()
  expect(api).toHaveBeenLastCalledWith({ ...wager, phase: 'bid' }, 'red', 'bid', { value: 42 })
  expect(p.input().value).toBe('4,2')
  expect(p.state()).toBe('saved')
  api.mockResolvedValueOnce({ cap: 0, bid: 0 })
  await p.show({ phase: 'bid' }, 'blue')
  expect(p.state()).toBe('saved')
  expect(p.input()).toBeNull()
  api.mockResolvedValueOnce({ cap: 0, bid: 0, reply: null })
  await p.show({}, 'blue')
  expect(p.input().value).toBe('')
  expect(p.state()).toBeUndefined()
})

it('не даёт отвечать за чужую команду или после закрытия и не переносит ответы между телефонами', async () => {
  const p = phone()
  await p.show({}, 'outsider')
  expect(api).not.toHaveBeenCalled()
  const extra = { phase: 'answer' as const, extra: 'blue', deadline: 2000 }
  api.mockResolvedValueOnce({ reply: 'Кот' })
  await p.show(extra)
  expect(p.input().readOnly).toBe(true)
  expect(p.send()).toBeNull()
  api.mockRejectedValueOnce(Error('Сеть'))
  await p.show(extra, 'blue')
  expect(p.input()).toBeNull()
  expect(p.send().textContent).toBe('Повторить подключение')
  api.mockResolvedValueOnce({ reply: null })
  await p.click()
  expect(p.input().value).toBe('')
  expect(p.input().readOnly).toBe(false)
  await p.show({ phase: 'checking' }, 'blue')
  expect(p.input()).toBeNull()
})
