// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { Team } from '../../../types/quiz'
import { TransferPhone } from '../TransferPhone'

const issue = vi.hoisted(() => vi.fn())
vi.mock('../../../lib/transport/teamDevice', () => ({ issueTransfer: issue }))

it('ведущий выбирает по ID даже при совпадении имён, код исчезает через две минуты', async () => {
  vi.useFakeTimers()
  const teams = ['first','second','third'].map((id,i) => ({
    id, game_id: i === 2 ? 'other' : 'game', name: 'Команда',
  })) as Team[]
  issue.mockResolvedValue('123456abcdef')
  const { el, render } = mount()
  await render(<TransferPhone game="game" teams={teams} />)
  const select = el.querySelector('select')!
  const button = el.querySelector('button')!
  expect(button.disabled).toBe(true)
  expect(Array.from(select.options, o => o.value)).toEqual(['', 'first', 'second'])
  await act(async () => {
    select.value = 'second'
    select.dispatchEvent(new Event('change', { bubbles: true }))
  })
  await act(async () => { button.click() })
  expect(issue).toHaveBeenCalledWith('game','second')
  expect(el.textContent).toContain('1234 56ab cdef')
  act(() => { vi.advanceTimersByTime(120000) })
  expect(el.textContent).not.toContain('1234 56ab cdef')
})
