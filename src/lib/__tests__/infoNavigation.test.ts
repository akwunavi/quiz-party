import { expect, it, vi } from 'vitest'
import type { GameState } from '../../types/quiz'
import type { LoadedPack } from '../roundMeta'
import { finishGame, gotoRound, startCounting } from '../gameActions'
import { infoNavigation } from '../infoNavigation'

vi.mock('../gameActions', () => ({ finishGame: vi.fn(), gotoRound: vi.fn(), startCounting: vi.fn() }))
vi.mock('../transport', () => ({ room: {} }))

const from = { game_id: 'g', phase: 'info', round_number: 3, question_index: 1 }
const state = { ...from, pack_id: 'p' } as GameState

function pack(play_mode: 'phones' | 'paper'): LoadedPack {
  const info_slides = ['finale', 'manual'].map(show_at => ({ id: show_at, show_at, title: show_at, body: '', images: [] }))
  return { id: 'p', name: 'Тест', theme: 'classic', status: 'active', rounds: [],
    created_at: '', updated_at: '', settings: { play_mode, info_slides } }
}

it('ручное объявление возвращает к текущему раунду без повторного входа в слайд', async () => {
  await infoNavigation(pack('phones'), state).next.run()
  expect(gotoRound).toHaveBeenCalledWith(3, undefined, from)
})

it('для бланков перед итогами открывается подсчёт', async () => {
  const nav = infoNavigation(pack('paper'), { ...state, question_index: 0 })
  await nav.next.run()
  expect(startCounting).toHaveBeenCalledWith({ ...from, question_index: 0 })
})

it('для телефонов перед итогами открывается финал', async () => {
  await infoNavigation(pack('phones'), { ...state, question_index: 0 }).next.run()
  expect(finishGame).toHaveBeenCalledWith('p', false, { ...from, question_index: 0 })
})

it('при исчезновении слайда маршрут соответствует первому показанному, защита сверяет исходный индекс', () => {
  const nav = infoNavigation(pack('paper'), { ...state, question_index: 9 })
  expect(nav.index).toBe(0)
  expect(nav.slide.show_at).toBe('finale')
  expect(nav.next.button).toBe('К подсчёту →')
  expect(nav.from.question_index).toBe(9)
})
