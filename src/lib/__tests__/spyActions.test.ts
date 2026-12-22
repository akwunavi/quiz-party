import { beforeEach, expect, it, vi } from 'vitest'
import type { GameState, Question } from '../../types/quiz'
import type { LoadedRound } from '../roundMeta'
import type { AnswerUpsert, SessionPatch } from '../transport/types'
import { spyState, spyResult } from '../spy'
import { closeSpy, saveSpyBlock } from '../spyActions'

const q = {
  id: 'q',
  question_text: 'Мира',
  answer_note: JSON.stringify([{ artist: 'Мира', title: 'Река' }]),
} as Question
const round = { id: 'r', mechanic: 'spy', questions: [q], settings: {} } as LoadedRound
let state: GameState
let saved: AnswerUpsert[]
const teams = vi.fn()
const write = vi.fn()
vi.mock('../room', () => ({ getRoomId: () => 'room' }))
vi.mock('../transport', () => ({
  room: {
    listTeams: () => teams(),
    listAnswers: async () => saved,
    upsertAnswers: (rows: AnswerUpsert[]) => write(rows),
    casSession: async (_id: string, rev: number, patch: SessionPatch) => {
      if (rev !== state.state_rev) return { ok: false, current: state }
      state = { ...state, ...patch, state_rev: rev + 1 }
      return { ok: true, stateRev: rev + 1 }
    },
  },
}))
beforeEach(() => {
  state = { game_id: 'g', phase: 'question', state_rev: 12, round_number: 0, pack_id: 'p' } as GameState
  state.melody = { spy: { ...spyState(state, round), rev: 7, phase: 'review', reveal: 9, sheet: { t: ['Да'] } } }
  saved = []
  teams.mockReset().mockResolvedValue([{ id: 't' }])
  write.mockReset().mockImplementation(async (rows: AnswerUpsert[]) => {
    saved = rows
  })
})
it('старый пульт после перехода не может писать в итоги', async () => {
  const old = state
  state = { ...state, phase: 'scoreboard', state_rev: 13 }
  await expect(saveSpyBlock(old, round)).rejects.toThrow()
  expect(write).not.toHaveBeenCalled()
})
it('не закрывает при пустом списке команд или неполных ответах до срока', async () => {
  state.melody = { spy: { ...spyState(state, round), phase: 'talk', deadline: Date.now() + 60000 } }
  teams.mockResolvedValueOnce([])
  await expect(closeSpy(state, round, q)).rejects.toThrow('Нет команд')
  await expect(closeSpy(state, round, q)).rejects.toThrow('Не все команды')
  expect(state.state_rev).toBe(12)
})
it('молчаливый отказ записи не завершает блок, повтор пишет один результат', async () => {
  write.mockResolvedValueOnce(undefined)
  await expect(saveSpyBlock(state, round)).rejects.toThrow('не подтверждены')
  expect(state.melody?.spy?.phase).toBe('review')
  await saveSpyBlock(state, round)
  await saveSpyBlock(state, round)
  expect(state.melody?.spy?.phase).toBe('done')
  expect(saved).toMatchObject([{ team_id: 't', stake: 1, question_ref: spyResult(q.id) }])
  expect(write).toHaveBeenCalledTimes(2)
})
