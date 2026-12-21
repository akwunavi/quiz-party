import type { GameState } from '../types/quiz'
import type { LoadedPack } from './roundMeta'
import { finishGame, gotoRound, startCounting } from './gameActions'
import { navFrom } from './navGuard'

/** Пульт и проектор должны выйти из объявления одним маршрутом.
 * Индекс слайда не переносим в номер вопроса при возврате к раунду. */
export function infoNavigation(pack: LoadedPack, state: GameState) {
  const slides = pack.settings?.info_slides ?? []
  const index = slides[state.question_index] ? state.question_index : 0
  const slide = slides[index]
  const from = navFrom(state)
  const toRound = () => gotoRound(state.round_number, undefined, from)
  const next = slide?.show_at !== 'finale'
    ? { label: 'возврат к раунду', button: 'К раунду →', run: toRound }
    : pack.settings?.play_mode === 'paper'
      ? { label: 'подсчёт', button: 'К подсчёту →', run: () => startCounting(from) }
      : { label: 'переход к финалу', button: 'К итогам →', run: () => finishGame(state.pack_id, false, from) }
  return { slides, slide, index, from, toRound, next }
}
