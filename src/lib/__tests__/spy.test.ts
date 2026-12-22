import { describe, it, expect } from 'vitest'
import type { Question, GameState, Team, Answer } from '../../types/quiz'
import type { LoadedPack, LoadedRound } from '../roundMeta'
import {
  spyConfig,
  spyKey,
  spyIssues,
  slots,
  spySheet,
  spyScore,
  currentTrack,
  spyState,
  spyResult,
  openSpy,
  votePrefix,
} from '../spy'
import { computeTotals, computeRoundScores } from '../totals'
import { collectUsedPaths } from '../usedPaths'

const q = {
  id: 'a',
  question_text: 'Мира',
  media: { question: ['face.jpg'], answer: slots.map((i) => i + '.mp3') },
  answer_note: JSON.stringify(slots.map((i) => ({ title: 'Трек', artist: i % 2 ? 'Ева' : 'Мира' }))),
} as Question
const round = {
  id: 'r',
  mechanic: 'spy',
  questions: [q, { ...q, id: 'b' }],
  settings: { spyPoints: 2, discussionSec: 40 },
} as LoadedRound
const pack = { rounds: [round] } as LoadedPack
const gs = { game_id: 'g', round_number: 0 } as GameState
const d = spyState(gs, round)
const team = { id: 't' } as Team
function row(i: number, seq: number, text: string, time: number, device = 'ace'): Answer {
  return {
    question_ref: votePrefix(q) + i + '-' + device + '-' + seq,
    team_id: 't',
    round_number: 0,
    game_id: 'g',
    answer_text: text,
    accepted_at: new Date(time).toISOString(),
  } as Answer
}
describe('Шпион', () => {
  it('десятка, портрет и тайминг', () => {
    expect(spyConfig({})).toEqual({ seconds: 60, points: 1 })
    expect(d.seconds).toBe(40)
    expect(spyIssues(q)).toBe('')
    expect(spyIssues({ ...q, media: {} })).toContain('10')
    expect(collectUsedPaths(pack).size).toBe(11)
  })
  it('учитывает ручной вердикт о дуэте', () => {
    const t = { title: 'Песня', artist: 'Мира, Ева' }
    expect(spyKey('Ева', t)).toBe('Да')
    expect(spyKey('Ева', { ...t, manual: false })).toBe('Нет')
    expect(spyKey('Мир', t)).toBe('Нет')
  })
  it('синхронно меняет номер по времени, останавливает отсчёт на паузе и закрывает ровно в срок', () => {
    const p = { ...d, phase: 'play' as const, start: 100, ends: [1000, 1300, 4000] }
    expect(currentTrack(p, 99)).toBe(-1)
    expect(currentTrack(p, 1099)).toBe(0)
    expect(currentTrack(p, 1100)).toBe(1)
    expect(currentTrack({ ...p, phase: 'pause', offset: 1200 }, 6000)).toBe(1)
    expect(openSpy({ ...d, phase: 'talk', deadline: 5000 }, 5000)).toBe(false)
  })
  it('не теряет своевременный выбор при задержке, новой попытке или другом блоке', () => {
    const rows = [
      row(0, 2, 'Нет', 100),
      row(0, 1, 'Да', 130),
      row(0, 3, 'Да', 151),
      row(1, 1, 'Да', 149),
      row(2, 1, 'Да', 90),
    ]
    const sheet = spySheet({ ...d, removed: [2] }, q, rows, ['t'], 150)
    expect(sheet.t.slice(0, 3)).toEqual(['Нет', 'Да', null])
    expect(spySheet(d, round.questions[1], rows, ['t']).t.every((x) => x === null)).toBe(true)
    expect(spySheet(d, q, [...rows, row(0, 1, 'Да', 141, 'b')], ['t'], 150).t[0]).toBe('Да')
    expect(spySheet({ ...d, game: 'new' }, q, rows, ['t']).t[0]).toBeNull()
  })
  it('пропуски, ошибки и снятые треки не дают очков', () => {
    expect(spyScore(q, { ...d, sheet: { t: ['Да', 'Нет', 'Да', 'Да', null] }, removed: [0] }, 't')).toBe(4)
  })
  it('считает блоки однократно на обоих табло, игнорируя историю правок', () => {
    const rows = [
      row(0, 1, 'Да', 1),
      ...round.questions.map((x, i) => ({ ...row(1, 1, 'Нет', 1), question_ref: spyResult(x.id), stake: 7 + i })),
    ]
    expect(computeTotals(pack, [team], rows).get('t')).toBe(15)
    expect(computeRoundScores(pack, [team], rows).get('t')).toEqual([15])
    expect(computeTotals({ ...pack, rounds: [{ ...round, off_scoreboard: true }] }, [team], rows).get('t')).toBe(0)
  })
})
