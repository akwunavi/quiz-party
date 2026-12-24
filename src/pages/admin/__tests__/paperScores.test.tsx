// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { PaperScores } from '../PaperScores'
import type { LoadedPack } from '../../../lib/packLoader'
import type { Team, GameState } from '../../../types/quiz'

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
