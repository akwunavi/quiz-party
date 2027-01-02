// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { LoadedPack, LoadedRound } from '../../../lib/roundMeta'
import type { GameState } from '../../../types/quiz'
import { RemoteTiming } from '../../RemoteTiming'

vi.mock('../../../lib/sessionBag', () => ({ updateMelodyBag: vi.fn() }))

it('настройка времени показывает номер с табло, а выбирает раунд по позиции пакета', async () => {
  const { el, render } = mount()
  const rounds = ['Разогрев', 'Кино', 'Музыка'].map((name, i) => ({
    id: 'r' + i, pack_id: 'p', title_lines: [name], mechanic: 'standard', off_scoreboard: i === 0,
    timer_seconds: 30 + i * 10, settings: {},
  } as LoadedRound))
  const pack = { id: 'p', rounds } as LoadedPack
  const game = { game_id: 'g', pack_id: 'p', round_number: 1, state_rev: 1 } as GameState
  await render(<RemoteTiming pack={pack} round={rounds[1]} gameState={game} onClose={vi.fn()} />)
  const select = el.querySelector('select')!
  expect(Array.from(select.options, o => o.text)).toEqual(['0. Разогрев', 'Сейчас · 1. Кино', '2. Музыка'])
  expect(select.value).toBe('1')
  await act(async () => {
    select.value = '2'
    select.dispatchEvent(new Event('change', { bubbles: true }))
  })
  expect(el.querySelector<HTMLInputElement>('#time-timer_seconds')?.value).toBe('50')
})
