// Маршрут после раунда — ОДНО место для пульта (`AdminPage.runAfterRound`) и «Дуэли мелодий» (`finishDuelRound`): табло / перерыв /
// слайд перед финалом / финал / следующий раунд (со слайдом перед ним). Раньше дуэль повторяла это руками и пропускала слайды (10.132).
// Все переходы — «откуда жали» (`navFrom`), штраф за ставки пишет общий `nav` в gameActions.
import { afterRoundStep } from './flow'
import { finishGame, gotoRound, showScoreboard, showSlide, slideBeforeFinale, slideForRound, startBreak, startCounting } from './gameActions'
import { confirmBlitzResults } from './blitzFinal'
import { exactScreen, navFrom, screenFrom } from './navGuard'
import type { LoadedPack } from './packLoader'
import type { GameState } from '../types/quiz'

export interface AfterRoundPlan { label: string; button: string; run: () => Promise<void> }

/** Конец маршрута одинаков с объявлением и без него. На бланках
 * статус пакета меняется только после подтверждения из подсчёта. */
export function finaleEntry(pack: LoadedPack, gs: GameState, from = navFrom(gs)): AfterRoundPlan {
  return pack.settings?.play_mode === 'paper'
    ? { label: 'подсчёт', button: 'К подсчёту →', run: () => startCounting(from) }
    : { label: 'переход к финалу', button: 'К итогам →', run: () => finishGame(gs.pack_id, false, from) }
}

/** `resetMelody` — при переходе в СЛЕДУЮЩИЙ раунд обнулить мешок `melody` (у дуэли так принято с этапа 2). */
export function afterRoundPlan(pack: LoadedPack, gs: GameState, o: { phase?: string; resetMelody?: boolean } = {}): AfterRoundPlan {
  const plan = nextPlan(pack, gs, o)
  const round = pack.rounds[gs.round_number]
  if (gs.phase !== 'question' || round?.mechanic !== 'blitz') return plan
  const penalty = (round.settings as { timeoutPenalty?: number })?.timeoutPenalty ?? 10
  return { ...plan, run: async () => {
    await confirmBlitzResults(gs, penalty)
    await plan.run()
  } }
}

function nextPlan(pack: LoadedPack, gs: GameState, o: { phase?: string; resetMelody?: boolean }): AfterRoundPlan {
  const mechanic = pack.rounds[gs.round_number]?.mechanic
  const strict = gs.phase === 'question' &&
    (mechanic === 'jeopardy' || mechanic === 'four_pics' || mechanic === 'blitz')
  const from = strict ? exactScreen(gs) : gs.phase === 'show_answers' ? screenFrom(gs) : navFrom(gs)
  if (gs.phase === 'question' && pack.rounds[gs.round_number]?.mechanic === 'melody') {
    const { key, stage, turn } = gs.melody ?? {}
    from.clearMelody = { key, stage, turn }
  }
  const st = afterRoundStep(pack, gs.round_number, o.phase ?? gs.phase)
  const button = st.label.charAt(0) + st.label.slice(1).toLowerCase()
  if (st.kind === 'scoreboard') return { label: 'показ табло', button, run: () => showScoreboard(from) }
  if (st.kind === 'break') return { label: 'начало перерыва', button, run: () => startBreak(from) }
  if (st.kind === 'finale') {
    const sl = slideBeforeFinale(pack.settings?.info_slides)
    return sl == null
      ? finaleEntry(pack, gs, from)
      : { label: 'показ слайда', button: 'К объявлению →', run: () => showSlide(sl, from) }
  }
  return { label: 'переход к раунду', button, run: () => gotoRound(gs.round_number + 1,
    slideForRound(pack.settings?.info_slides, gs.round_number + 1) ?? undefined, from, o.resetMelody ? { melody: gs.melody?.remoteTiming ? { remoteTiming: gs.melody.remoteTiming } : {} } : undefined) }
}
