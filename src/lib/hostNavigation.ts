import type { GameState, MechanicKey } from '../types/quiz'
import type { LoadedPack, LoadedRound } from './roundMeta'
import { gotoAnswers, gotoQuestion, gotoRound, setPhase, slideForRound, startAnswerTime } from './gameActions'
import { screenFrom } from './navGuard'

// Новый тип раунда должен выбрать маршрут при компиляции. Особые механики
// сохраняют свой пульт. Общие переходы используют снимок того же экрана.
export const routes = {
  standard: 'questions', test_stop: 'questions', rebus: 'questions',
  stakes_unique: 'questions', stakes_free: 'questions', thematic_x2: 'questions',
  crossword: 'questions', sprint: 'sheet', anagram: 'anagram',
  jeopardy: 'board', race: 'board', melody: 'board', blitz: 'board',
  four_pics: 'board', melody_duel: 'board', spy: 'board', maze: 'board', wager: 'board',
} as const satisfies Record<MechanicKey, 'questions' | 'sheet' | 'anagram' | 'board'>

export function interactiveRound(round: LoadedRound, phase: string) {
  return routes[round.mechanic] === 'board' &&
    !(round.mechanic === 'wager' && phase === 'show_answers')
}

export function introDone(pack: LoadedPack, state: GameState) {
  return gotoRound(0, slideForRound(pack.settings?.info_slides, 0) ?? undefined, screenFrom(state))
}

// Стадия интерактивного раунда может смениться без смены номера вопроса.
// Не прерываем новый ход кнопкой со старой панели.
export function backToTitle(state: GameState) {
  return setPhase('round_intro', { ...screenFrom(state), expectedRev: state.state_rev })
}

export function hasRecap(round: LoadedRound) {
  return (round.answers_reveal ?? 'after_round') === 'after_round'
    && !!(round.settings as { recap_before_answers?: boolean })?.recap_before_answers
}

export function afterLastQuestion(round: LoadedRound, state: GameState) {
  const from = screenFrom(state)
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
