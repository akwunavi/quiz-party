import { expect, it } from 'vitest'
import type { Answer, Team } from '../../types/quiz'
import type { LoadedPack } from '../roundMeta'
import { computeRoundScores, computeTotals } from '../totals'

const teams = [{ id: 'a' }, { id: 'b' }] as Team[]
const q = (id: string, final = false) => ({
  id, is_final_question: final, answer: { mode: 'free_text', correct: 'да' },
})
const pack = { rounds: [
  { mechanic: 'standard', settings: {}, questions: [q('warm')], off_scoreboard: true },
  { mechanic: 'thematic_x2', settings: {}, questions: [q('old')] },
  { mechanic: 'thematic_x2', settings: {}, questions: [q('new'), q('final', true)] },
  { mechanic: 'standard', settings: {}, questions: [q('last')] },
] } as unknown as LoadedPack
function row(ri: number, ref: string, stake: number | null = null): Answer {
  return { team_id: 'a', question_ref: ref, round_number: ri, stake, is_correct: true, answer_text: 'да' } as Answer
}

it('сохраняет место разминки и её поправку в разбивке, исключает обе из итога', () => {
  const answers = [row(0, 'q-warm'), row(0, 'q-adjust-0', 2), row(3, 'q-last')]
  expect([...computeRoundScores(pack, teams, answers)]).toEqual([['a', [3, 0, 0, 1]], ['b', [0, 0, 0, 0]]])
  expect([...computeTotals(pack, teams, answers)]).toEqual([['a', 1], ['b', 0]])
})

it('старый флаг удваивает только итог раунда без финального вопроса', () => {
  const answers = [row(1, 'q-old'), row(2, 'q-new')]
  expect(computeTotals(pack, teams, answers, { a: true }, 1).get('a')).toBe(3)
  expect(computeTotals(pack, teams, answers, { a: true }, 2).get('a')).toBe(2)
  expect(computeRoundScores(pack, teams, answers).get('a')).toEqual([0, 1, 1, 0])
})

it('бумажный результат заменяет автоматическую оценку, поправка прибавляется один раз', () => {
  const answers = [row(2, 'q-new'), row(2, 'q-final'), row(2, 'q-paper-2', 7), row(2, 'q-adjust-2', -0.5)]
  expect(computeTotals(pack, teams, answers).get('a')).toBe(6.5)
  expect(computeRoundScores(pack, teams, answers).get('a')).toEqual([0, 0, 6.5, 0])
})

it('не меняет порядок сложения дробных баллов при корректировке', () => {
  const answers = [row(1, 'q-paper-1', 0.1), row(2, 'q-paper-2', 0.2), row(1, 'q-adjust-1', 0.3)]
  expect(computeTotals(pack, teams, answers).get('a')).toBe((0.1 + 0.2) + 0.3)
  expect(computeRoundScores(pack, teams, answers).get('a')).toEqual([0, 0.4, 0.2, 0])
})
