import type { MechanicKey } from '../types/quiz'
import type { LoadedRound } from './roundMeta'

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

export function acceptsRoundAnswers(round: LoadedRound) {
  return routes[round.mechanic] === 'questions'
}
