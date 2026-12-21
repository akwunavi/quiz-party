import { expect, it } from 'vitest'
import type { Answer, Team } from '../../types/quiz'
import type { LoadedPack } from '../roundMeta'
import { previousOrder, standings } from '../standings'

const pack = { rounds: [0, 1, 2].map(i => ({
  id: String(i), mechanic: 'standard', off_scoreboard: i === 1, questions: [], settings: {},
})) } as unknown as LoadedPack
const teams = ['А', 'Б', 'В'].map(id => ({ id, name: id })) as Team[]

it.each(['adjust', 'paper'])('прежние позиции и разделённое первое место (%s)', key => {
  const answers = teams.flatMap((t, i) => [[3, 0, 4], [4, 0, 3], [2, 50, 1]][i].map((stake, round) => ({
    team_id: t.id, question_ref: `q-${key}-${round}`, round_number: round, answer_text: '', stake,
  } as Answer)))
  const board = standings(pack, teams, answers)
  expect(board.scored.map(x => x.i)).toEqual([0, 2])
  expect(previousOrder(teams, answers, 2, board)).toEqual(['Б', 'А', 'В'])
  expect(board.rows.map(r => [r.team.id, r.total, r.place, r.shared])).toEqual([
    ['А', 7, 1, true], ['Б', 7, 1, true], ['В', 3, 2, false],
  ])
})

it('пустое табло не создаёт строк', () => {
  const board = standings(pack, [], [])
  expect(board.rows).toEqual([])
  expect(previousOrder([], [], 0, board)).toEqual([])
})
