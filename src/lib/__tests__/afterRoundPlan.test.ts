import { beforeEach, expect, it, vi } from 'vitest'
import type { GameState } from '../../types/quiz'
import type { LoadedPack } from '../roundMeta'
import { afterRoundPlan } from '../afterRound'
import { finishGame, showSlide, startCounting } from '../gameActions'

vi.mock('../gameActions', async () => ({
  ...await import('../slides'),
  finishGame: vi.fn(), startCounting: vi.fn(), showSlide: vi.fn(),
}))
vi.mock('../transport', () => ({ room: {} }))

beforeEach(() => { vi.clearAllMocks() })

function setup(phase: string, play_mode: 'phones' | 'paper', slide = false) {
  const from = { game_id: 'g', round_number: 0, question_index: 3, phase }
  const state = { ...from, pack_id: 'p', reveal: true, timer_started_at: null } as GameState
  const info_slides = slide ? [{ id: 's', title: 'Итоги', body: '', images: [], show_at: 'finale' }] : []
  const pack: LoadedPack = {
    id: 'p', status: 'active', theme: 'classic', name: 'Тест', created_at: '', updated_at: '',
    rounds: [{ settings: {} } as LoadedPack['rounds'][number]], settings: { play_mode, info_slides },
  }
  return { from, plan: afterRoundPlan(pack, state) }
}

it.each(['show_answers', 'scoreboard', 'break'])('на бланках после %s ждём ввода баллов', async phase => {
  const { from, plan } = setup(phase, 'paper')
  expect(plan.button).toBe('К подсчёту →')
  await plan.run()
  expect(startCounting).toHaveBeenCalledWith(phase === 'show_answers'
    ? { ...from, pack_id: 'p', reveal: true, timer_started_at: null } : from)
  expect(finishGame).not.toHaveBeenCalled()
})

it('с телефонов после перерыва открываем итоги', async () => {
  const { from, plan } = setup('break', 'phones')
  await plan.run()
  expect(finishGame).toHaveBeenCalledWith('p', false, from)
  expect(startCounting).not.toHaveBeenCalled()
})

it.each(['phones', 'paper'] as const)('объявление перед итогами сохраняет приоритет для %s', async mode => {
  const { from, plan } = setup('scoreboard', mode, true)
  await plan.run()
  expect(showSlide).toHaveBeenCalledWith(0, from)
  expect(startCounting).not.toHaveBeenCalled()
  expect(finishGame).not.toHaveBeenCalled()
})
