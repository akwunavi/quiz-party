// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { TeamsPanel, PaperScores } from '../PaperScores'
import type { LoadedPack } from '../../../lib/packLoader'
import type { Team, GameState } from '../../../types/quiz'

const register = vi.hoisted(() => vi.fn())
vi.mock('../../../lib/gameActions', () => ({ registerTeam: register }))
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

it('повтор после обрыва сохраняет id только для той же команды и игры', async () => {
  const { el, render } = mount()
  register.mockRejectedValue(new Error('offline'))
  const send = async (name: string) => {
    const input = el.querySelector('input')!
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, name)
      input.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await act(async () => { el.querySelector('button')!.click() })
  }
  await render(<TeamsPanel gameId="one" teams={[]} />)
  await send('А')
  expect(el.textContent).toContain('Регистрация не подтверждена')
  await send('А')
  await send('Б')
  await render(<TeamsPanel gameId="two" teams={[]} />)
  await send('Б')
  const ids = register.mock.calls.map(row => row[4])
  expect(ids).toHaveLength(4)
  expect(ids[0]).toBe(ids[1])
  expect(new Set(ids).size).toBe(3)
})

it('пропускает вводный раунд и не предлагает ввод без зачётных раундов', async () => {
  const { el, render } = mount()
  const pack = { rounds: [{ id: 'r0', off_scoreboard: true }, { id: 'r1', off_scoreboard: false }] } as LoadedPack
  const props = { gameState: { game_id: 'p', round_number: 0 } as GameState, teams: [{ id: 'a', name: 'Тест' } as Team] }
  await render(<PaperScores {...props} pack={pack} />)
  expect(el.querySelector('.adm-round.active')?.textContent).toBe('Р1')
  await render(<PaperScores {...props} pack={{ ...pack, rounds: pack.rounds.slice(0, 1) }} />)
  expect(el.querySelector('input')).toBeNull()
})
