// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { PaperScores } from '../PaperScores'
import { ScoreAdjustPanel } from '../ScoreAdjustPanel'
import type { LoadedPack } from '../../../lib/packLoader'
import type { Team, GameState, Answer } from '../../../types/quiz'

const save = vi.hoisted(() => vi.fn())
vi.mock('../../../lib/transport', () => ({ room: { upsertAnswers: save } }))
vi.mock('../../../hooks/useAnswers', () => ({ useAnswers: () => [] }))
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
  expect(save).toHaveBeenCalledWith([expect.objectContaining({ stake: 0 })])
})

const pack = { rounds: [{ id: 'r1', mechanic: 'standard', settings: {} },
  { id: 'r2', mechanic: 'standard', settings: {} }] } as LoadedPack
const team = { id: 'a', name: 'Север' } as Team

async function typeValue(input: HTMLInputElement, value: string) {
  await act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

it.each(['edit', 'round'])('запоздавшая запись баллов не подтверждает другую ячейку или правку · %s', async mode => {
  vi.useFakeTimers()
  let finish!: () => void
  save.mockReset().mockReturnValueOnce(new Promise<void>(resolve => { finish = resolve }))
  const { el, render } = mount()
  await render(<PaperScores pack={pack} gameState={{ game_id: 'g', round_number: 0 } as GameState}
    teams={[team]} />)
  const button = el.querySelector<HTMLButtonElement>('.paper-row button')!
  const input = el.querySelector<HTMLInputElement>('.paper-row input')!
  await typeValue(input, '3')
  await act(async () => { button.click() })
  expect(button.disabled).toBe(true)
  if (mode === 'round') {
    await act(async () => { el.querySelectorAll<HTMLButtonElement>('.paper-rounds button')[1].click() })
  }
  await typeValue(input, mode === 'round' ? '3' : '5,5')
  await act(async () => { finish() })
  expect(button.classList.contains('flash')).toBe(false)
  expect(button.disabled).toBe(false)
  await act(async () => { button.click() })
  expect(save).toHaveBeenLastCalledWith([expect.objectContaining({
    stake: mode === 'round' ? 3 : 5.5, question_ref: mode === 'round' ? 'q-paper-1' : 'q-paper-0',
  })])
  expect(button.classList.contains('flash')).toBe(true)
  await typeValue(input, '7')
  expect(button.classList.contains('flash')).toBe(false)
  await act(async () => { await vi.advanceTimersByTimeAsync(800); button.click() })
  await act(async () => { await vi.advanceTimersByTimeAsync(900) })
  expect(button.classList.contains('flash')).toBe(true)
  await act(async () => { await vi.advanceTimersByTimeAsync(600) })
  expect(button.classList.contains('flash')).toBe(false)
})

it('поправка проходит после загрузки команд и не переезжает на другую при удалении выбранной', async () => {
  save.mockReset()
  const { el, render } = mount()
  const panel = (teams: Team[]) => <ScoreAdjustPanel pack={pack} gameId="g" teams={teams} answers={[]} />
  await render(panel([]))
  await render(panel([team]))
  const button = el.querySelector<HTMLButtonElement>('.adm-adjust-form button')!
  const input = el.querySelector<HTMLInputElement>('input[type=number]')!
  await typeValue(input, '-3')
  await act(async () => { button.click() })
  expect(save).toHaveBeenCalledWith([expect.objectContaining({ team_id: 'a', stake: -3 })])
  await typeValue(input, '2')
  await render(panel([{ id: 'b', name: 'Юг' } as Team]))
  await act(async () => { button.click() })
  expect(save).toHaveBeenCalledTimes(1)
  expect(input.value).toBe('2')
  expect(el.querySelector('[role=status]')?.textContent).toContain('Выбери команду')
})

it('ошибка при отмене поправки остаётся в форме и повтор не стирает черновик', async () => {
  save.mockReset().mockRejectedValueOnce(new Error('offline'))
  const { el, render } = mount()
  const entry = { id: 'x', team_id: 'a', question_ref: 'q-adjust-1', stake: 5 } as Answer
  await render(<ScoreAdjustPanel pack={pack} gameId="g" teams={[team]} answers={[entry]} />)
  const remove = el.querySelector<HTMLButtonElement>('.adm-adjust-row button')!
  const input = el.querySelector<HTMLInputElement>('input[type=number]')!
  await typeValue(input, '2')
  await act(async () => { remove.click() })
  expect(el.querySelector('[role=status]')?.textContent).toContain('offline')
  expect(remove.disabled).toBe(false)
  await act(async () => { remove.click() })
  expect(save).toHaveBeenLastCalledWith([expect.objectContaining({
    team_id: 'a', question_ref: 'q-adjust-1', stake: 0,
  })])
  expect(input.value).toBe('2')
  expect(el.querySelector('[role=status]')).toBeNull()
})
