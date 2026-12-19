// Маршрут после раунда — ОДНО место для пульта (`AdminPage.runAfterRound`) и «Дуэли мелодий» (`finishDuelRound`): табло / перерыв /
// слайд перед финалом / финал / следующий раунд (со слайдом перед ним). Раньше дуэль повторяла это руками и пропускала слайды (10.132).
// Все переходы — «откуда жали» (`navFrom`), штраф за ставки пишет общий `nav` в gameActions.
import { afterRoundStep } from './flow'
import { finishGame, gotoRound, showScoreboard, showSlide, slideBeforeFinale, slideForRound, startBreak } from './gameActions'
import { navFrom } from './navGuard'
import type { LoadedPack } from './packLoader'
import type { GameState } from '../types/quiz'

export interface AfterRoundPlan { label: string; run: () => Promise<void> }

/** `resetMelody` — при переходе в СЛЕДУЮЩИЙ раунд обнулить мешок `melody` (у дуэли так принято с этапа 2). */
export function afterRoundPlan(pack: LoadedPack, gs: GameState, o: { phase?: string; resetMelody?: boolean } = {}): AfterRoundPlan {
  const from = navFrom(gs)
  const paper = pack.settings?.play_mode === 'paper'
  const st = afterRoundStep(pack, gs.round_number, o.phase ?? gs.phase)
  if (st.kind === 'scoreboard') return { label: 'показ табло', run: () => showScoreboard(from) }
  if (st.kind === 'break') return { label: 'начало перерыва', run: () => startBreak(from) }
  if (st.kind === 'finale') {
    const sl = slideBeforeFinale(pack.settings?.info_slides)
    return sl == null
      ? { label: 'переход к финалу', run: () => finishGame(gs.pack_id, paper, from) }
      : { label: 'показ слайда', run: () => showSlide(sl, from) }
  }
  return { label: 'переход к раунду', run: () => gotoRound(gs.round_number + 1,
    slideForRound(pack.settings?.info_slides, gs.round_number + 1) ?? undefined, from, o.resetMelody ? { melody: gs.melody?.remoteTiming ? { remoteTiming: gs.melody.remoteTiming } : {} } : undefined) }
}
