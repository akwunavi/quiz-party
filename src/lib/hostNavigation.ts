import type { GameState } from '../types/quiz'
import type { LoadedPack, LoadedRound } from './roundMeta'
import { gotoAnswers, gotoQuestion, gotoRound, setPhase, slideForRound, startAnswerTime } from './gameActions'
import { exactScreen, forwardFrom, screenFrom } from './navGuard'

export { routes, interactiveRound } from './roundRoute'

export function introDone(pack: LoadedPack, state: GameState) {
  return gotoRound(0, slideForRound(pack.settings?.info_slides, 0) ?? undefined, screenFrom(state))
}

// Стадия интерактивного раунда может смениться без смены номера вопроса.
// Не прерываем новый ход кнопкой со старой панели.
export function backToTitle(state: GameState) {
  return setPhase('round_intro', exactScreen(state))
}

export function hasRecap(round: LoadedRound) {
  return (round.answers_reveal ?? 'after_round') === 'after_round'
    && !!(round.settings as { recap_before_answers?: boolean })?.recap_before_answers
}

export function afterLastQuestion(round: LoadedRound, state: GameState) {
  const from = forwardFrom(state)
  if (hasRecap(round)) return { label: 'повтор вопросов', run: () => setPhase('recap', from) }
  if (round.answers_reveal === 'after_question') {
    return { label: 'переход к разбору ответов', run: () => gotoAnswers(0, false, from) }
  }
  return { label: 'время на ответы', run: () => startAnswerTime(from) }
}

export function backFromAnswerTime(round: LoadedRound, state: GameState) {
  const from = screenFrom(state)
  if (hasRecap(round)) return { label: 'назад к повтору вопросов', run: () => setPhase('recap', from) }
  return { label: 'назад к вопросам', run: () => gotoQuestion(round.questions.length - 1, from) }
}

// Не открываем сбор обычных ответов после завершения спринта или торга.
export function backFromReview(round: LoadedRound, state: GameState) {
  const from = screenFrom(state)
  if (state.question_index > 0) return {
    label: 'предыдущий ответ', run: () => gotoAnswers(state.question_index - 1, true, from),
  }
  if (round.mechanic === 'sprint') return null
  if (round.mechanic === 'wager') return {
    label: 'назад к раунду', run: () => gotoQuestion(0, from),
  }
  if (round.answers_reveal === 'after_question') return null
  if (hasRecap(round)) return { label: 'назад к повтору вопросов', run: () => setPhase('recap', from) }
  return { label: 'назад ко времени ответов', run: () => startAnswerTime(from) }
}
