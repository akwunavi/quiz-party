import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { GameState } from '../../types/quiz'
import { initBlitz, finishNoQuestions, toResults } from '../blitzState'
import { blitzResults } from '../blitz'
import { confirmBlitzResults } from '../blitzFinal'
import { saveBlitzTurn } from '../blitzTurn'
import { StaleNavError } from '../navGuard'

const room = vi.hoisted(() => ({
  writeBlitz: vi.fn(), pool: vi.fn(), readSession: vi.fn(), readBlitz: vi.fn(), listAnswers: vi.fn(), upsertAnswers: vi.fn(),
}))
vi.mock('../blitzPool', () => ({ blitzShownIds: () => ['visible'], afterBlitzFinished: room.pool }))
vi.mock('../room', () => ({ getRoomId: () => 'r' }))
vi.mock('../transport', () => ({ room }))

const gs: GameState = {
  id: 1, game_id: 'g', pack_id: 'p', phase: 'question', round_number: 3, question_index: 0,
  state_rev: 11, pause_ms: 0, timer_started_at: null, reveal: false,
  updated_at: '', completed_rounds: [],
}
const board = initBlitz(['a', 'b', 'c', 'd', 'e'], 60)
board.correct = { a: 10, b: 3, c: 1, d: 2, e: 4 }
const done = finishNoQuestions(board)
const saved = blitzResults(toResults(done), 0).map(r => ({
  game_id: 'g', round_number: 3, team_id: r.teamId, question_ref: 'q-blitz-3',
  stake: r.score, answer_text: 'место ' + r.place,
}))

describe('Проверка итогов блица до перехода с доски', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    room.readSession.mockResolvedValue(gs)
    room.readBlitz.mockResolvedValue(done)
    room.listAnswers.mockResolvedValue(saved)
  })

  it('возвращает несыгранные вопросы только после подтверждения доски, даже при сбое записи очков', async () => {
    room.writeBlitz.mockRejectedValueOnce(new Error('board offline'))
    room.pool.mockResolvedValue(undefined)
    room.upsertAnswers.mockRejectedValueOnce(new Error('scores offline'))
    await expect(saveBlitzTurn(gs, 'r3', board, done, 0)).rejects.toThrow('board offline')
    expect(room.pool).not.toHaveBeenCalled()
    await expect(saveBlitzTurn(gs, 'r3', board, done, 0)).rejects.toThrow('scores offline')
    expect(room.pool).toHaveBeenCalledWith('r3', ['visible'])
    expect(room.pool).toHaveBeenCalledTimes(1)
    expect(room.upsertAnswers).toHaveBeenCalledTimes(1)
  })

  it('после обрыва связи повторно пишет только пропущенный результат и проверяет его', async () => {
    const partial = [ ...saved.slice(1), { ...saved[0], round_number: 2 } ]
    room.listAnswers.mockResolvedValueOnce(partial).mockResolvedValueOnce(partial)
    room.upsertAnswers.mockRejectedValueOnce(new Error('offline'))
    await expect(confirmBlitzResults(gs, 0)).rejects.toThrow('offline')
    await confirmBlitzResults(gs, 0)
    await confirmBlitzResults(gs, 0)
    expect(room.upsertAnswers).toHaveBeenCalledTimes(2)
    expect(room.upsertAnswers).toHaveBeenLastCalledWith([expect.objectContaining(saved[0])])
    expect(room.listAnswers).toHaveBeenCalledTimes(4)
  })

  it('не чинит прошлый итог поверх хода с другого пульта', async () => {
    room.readBlitz.mockResolvedValueOnce(done).mockResolvedValue(board)
    room.listAnswers.mockResolvedValue([])
    await expect(confirmBlitzResults(gs, 0)).rejects.toBeInstanceOf(StaleNavError)
    expect(room.upsertAnswers).not.toHaveBeenCalled()
  })

  it('не считает успешным ответ сервера без записанных очков', async () => {
    room.listAnswers.mockResolvedValue([])
    await expect(confirmBlitzResults(gs, 0)).rejects.toThrow('не подтверждены')
    expect(room.upsertAnswers.mock.calls[0][0]).toHaveLength(5)
  })

  it('не дописывает баллы при смене игры, паузе или незавершённом блице', async () => {
    room.readSession.mockResolvedValueOnce({ ...gs, game_id: 'new' })
      .mockResolvedValueOnce(gs).mockResolvedValueOnce({ ...gs, state_rev: 12, paused_at: 'paused' })
    room.listAnswers.mockResolvedValue([])
    await expect(confirmBlitzResults(gs, 0)).rejects.toBeInstanceOf(StaleNavError)
    await expect(confirmBlitzResults(gs, 0)).rejects.toBeInstanceOf(StaleNavError)
    room.readBlitz.mockResolvedValue(board)
    await expect(confirmBlitzResults(gs, 0)).rejects.toBeInstanceOf(StaleNavError)
    expect(room.upsertAnswers).not.toHaveBeenCalled()
  })
})
