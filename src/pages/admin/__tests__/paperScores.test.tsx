// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { PaperScores } from '../PaperScores'
import type { LoadedPack } from '../../../lib/packLoader'
import type { Team, GameState } from '../../../types/quiz'

const save = vi.hoisted(() => vi.fn())
vi.mock('../../../lib/transport', () => ({ room: { upsertAnswers: save } }))
let stored: {team_id:string; question_ref:string; stake:number}[] = []
const refresh = vi.fn()
let refreshing = false
vi.mock('../../../hooks/useAnswers', () => ({ useAnswerSheet: () => ({ rows: stored, refresh, refreshing }) }))
vi.mock('../../../lib/totals', () => ({ computeRoundScores: () => new Map([['a',[7]]]) }))
vi.mock('../../../lib/actionStatus', () => ({ runAction: (_: string, fn: () => void) => fn() }))

it.each(['maze','melody_duel'])('%s: подсказка не обнуляет баллы, явный ноль сохраняется', async mechanic => {
  save.mockClear()
  const { el, render } = mount()
  const pack = { rounds: [{ id: 'r1', mechanic, settings: {} }] } as LoadedPack
  await render(<PaperScores pack={pack} gameState={{ game_id: 'g', round_number: 0 } as GameState}
    teams={[{ id: 'a', name: 'Команда' } as Team]} />)
  const button = el.querySelector<HTMLButtonElement>('.paper-row button')!
  const input = el.querySelector<HTMLInputElement>('.paper-row input')!
  expect(input.placeholder).toBe('7')
  expect(el.textContent).toContain('7 · без оценки: 0')
  expect(button.disabled).toBe(true)
  button.click()
  expect(save).not.toHaveBeenCalled()
  await act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value')!.set!.call(input,'0')
    input.dispatchEvent(new Event('input',{ bubbles: true }))
  })
  await act(async () => { button.click() })
  expect(save).toHaveBeenCalledWith([expect.objectContaining({ stake: 0 })], { expected: null })
})

it('вторая запись той же команды ждёт первую, после сохранения показывается свежая оценка', async () => {
  const { el, render } = mount()
  refresh.mockClear()
  let done!: () => void
  save.mockClear().mockImplementationOnce(() => new Promise<void>(resolve => { done = resolve }))
  const pack = { rounds: [{ id: 'r1', mechanic: 'standard', settings: {} }] } as LoadedPack
  const screen = () => <PaperScores pack={pack} gameState={{ game_id: 'g', round_number: 0 } as GameState}
    teams={[{ id: 'a', name: 'А' } as Team, { id: 'b', name: 'Б' } as Team]} />
  await render(screen())
  const button = el.querySelector<HTMLButtonElement>('.paper-row button')!
  const input = el.querySelector<HTMLInputElement>('.paper-row input')!
  await act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value')!.set!.call(input,'2,5')
    input.dispatchEvent(new Event('input',{ bubbles: true }))
  })
  await act(async () => { button.click() })
  const locked = button.disabled
  await act(async () => { button.click(); done() })
  expect(locked).toBe(true)
  expect(save).toHaveBeenCalledTimes(1)
  expect(input.value.replace(',', '.')).toBe('2.5')
  expect(button.disabled).toBe(true)
  expect(refresh).toHaveBeenCalledTimes(1)
  refreshing = true
  await render(screen())
  expect(input.disabled).toBe(true)
  expect(el.querySelectorAll<HTMLInputElement>('.paper-row input')[1].disabled).toBe(false)
  refreshing = false
  stored = [{team_id:'a', question_ref:'q-paper-0', stake:2.5}]
  await render(screen())
  expect(input.disabled).toBe(false)
  stored = [{...stored[0], stake:4}]
  await render(screen())
  expect(input.value).toBe('4')
})
