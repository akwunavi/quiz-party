import { expect, it, vi } from 'vitest'
import type { Answer, Team } from '../../types/quiz'
import type { AnswerUpsert } from '../transport/types'
import type { LoadedPack } from '../roundMeta'
import { eveningReport } from '../eveningReport'
import { saveBlitzResults } from '../blitzApi'
import { room } from '../transport'

vi.mock('../transport', () => ({ room: { upsertAnswers: vi.fn() } }))

it('два блица с теми же командами сохраняют оба итога и историю в статистике', async () => {
  // Уникальность answers в обоих транспортах — по команде и ключу, без раунда.
  const table = new Map<string, Answer>()
  vi.mocked(room.upsertAnswers).mockImplementation(async (rows: AnswerUpsert[]) => {
    for (const row of rows) {
      const id = row.team_id + '|' + row.question_ref
      table.set(id, { ...row, id, stake: row.stake ?? null, is_correct: null })
    }
  })
  const a = { teamId: 'A', place: 1, score: 10 }
  const b = { teamId: 'B', place: 2, score: 7 }
  await saveBlitzResults('g', 0, [a, b])
  await saveBlitzResults('g', 1, [{ ...a, teamId: 'B' }, { ...b, teamId: 'A' }])
  await saveBlitzResults('g', 0, [a])
  expect([...table.keys()]).toEqual(['A|q-blitz-0', 'B|q-blitz-0', 'B|q-blitz-1', 'A|q-blitz-1'])

  const pack = { rounds: [0, 1].map(i => ({
    mechanic: 'blitz', title_lines: ['Блиц ' + i], questions: [], settings: {}, off_scoreboard: false,
  })) } as unknown as LoadedPack
  const teams = ['A', 'B'].map(id => ({ id, name: id, game_id: 'g' }) as Team)
  const report = eveningReport(pack, { answers: [...table.values()], teams, shownAt: new Map() }, 'g')
  const history = (id: string) => report.teams.find(t => t.team.id === id)?.history
    .map(h => [h.score, h.total])
  expect(history('A')).toEqual([[10, 10], [7, 17]])
  expect(history('B')).toEqual([[7, 7], [10, 17]])
  expect(report.teams.map(t => t.graded)).toEqual([0, 0])
})
