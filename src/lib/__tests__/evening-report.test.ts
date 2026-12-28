import { expect, it } from 'vitest'
import type { Answer, Team } from '../../types/quiz'
import type { LoadedPack } from '../roundMeta'
import type { RatingRow } from '../ratings'
import { eveningReport, scoreText } from '../eveningReport'
import { buildReport } from '../questionReport'

const pack = { rounds: ['a','b','c'].map((id, i) => ({
  title_lines: [id], settings: {}, mechanic: 'standard', off_scoreboard: i === 1,
  questions: [{ id, answer: { mode: 'free_text', correct: 'да' } }],
})) } as unknown as LoadedPack
const teams = ['A','B','C'].map(id => ({ id, name: id, game_id: 'g' }) as Team)
const answer = (team_id: string, round_number: number, ref: string, stake: number, is_correct: boolean | null = null) =>
  ({ team_id, round_number, game_id: 'g', question_ref: 'q-' + ref, answer_text: 'нет', stake, is_correct }) as Answer
const data = { teams, shownAt: new Map<string, string>() }

it('учитывает бумагу и поправки, пропускает внезачётный раунд, сохраняет общие места', () => {
  const report = eveningReport(pack, { ...data, answers: [
    answer('A',0,'paper-0',2), answer('B',0,'paper-0',2), answer('C',1,'paper-1',20),
    answer('C',2,'paper-2',4), answer('C',2,'adjust-2',-1),
    { ...answer('B',2,'paper-2',100), game_id: 'other' },
  ] }, 'g')
  expect(report.teams.map(t => [t.team.id,t.place,t.total,t.graded])).toEqual([
    ['C',1,3,0],['A',2,2,0],['B',2,2,0],
  ])
  expect(report.teams[0].history.map(h => [h.place,h.gap])).toEqual([[2,2],[1,0]])
  expect(report.teams[0].facts[0]).toContain('Подъём')
})

it('не объявляет единственный правильный ответ до завершения проверки', () => {
  const answers = [answer('A',0,'a',0,true), answer('B',0,'a',0,false), answer('C',0,'a',0)]
  const report = () => eveningReport(pack, { ...data, answers }, 'g')
  expect(report().teams[0].facts).toEqual([])
  answers[2].is_correct = false
  expect(report().teams[0].facts).toEqual(['Верно только у вас · 1'])
  expect(eveningReport(pack, { ...data, answers, teams: [] }, 'g').missing).toBe(true)
  expect(eveningReport(pack, { ...data, answers }, 'other').teams).toEqual([])
})

it('выделяет разброс голосов, низкую оценку и повторяющиеся ошибки', () => {
  const ratings = [2,3,9].map(rating => ({ question_ref: 'q-a', rating }) as RatingRow)
  const answers = [answer('A',0,'a',0,false), answer('B',0,'a',0,false)]
  answers[0].answer_text = ' НЕТ '
  const [row] = buildReport(pack, { ...data, answers, ratings })
  expect(row.flags).toHaveLength(3)
  expect(row.frequent).toEqual(['нет',2])
  expect(row.votes).toBe(3)
})

it('подписывает баллы на карточке', () => {
  expect([1, 2, 5, 11, 21, 2.5].map(scoreText)).toEqual([
    '1 балл', '2 балла', '5 баллов', '11 баллов', '21 балл', '2,5 балла',
  ])
})
