// Аудит В7: «Своя игра» и «3 попытки» пишут защищённо — на СВЕЖИЙ мешок, а не на устаревший снимок экрана (раньше слепая перезапись стирала race/jp/rv других механик).
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { GameState, MelodyState } from '../../types/quiz'
import type { CasResult, SessionPatch } from '../transport/types'

let session: GameState
const room = {
  markQuestionShown: vi.fn(async () => {}),
  readSession: vi.fn(async () => structuredClone(session)),
  patchSession: vi.fn(async (_r: unknown, p: SessionPatch) => { session = { ...session, ...p } as GameState }),
  casSession: vi.fn(async (_r: unknown, rev: number, p: SessionPatch): Promise<CasResult> => {
    if (session.state_rev !== rev) return { ok: false, current: structuredClone(session) }
    session = { ...session, ...p, state_rev: rev + 1 } as GameState; return { ok: true, stateRev: session.state_rev as number }
  }),
}
vi.mock('../transport', () => ({ room }))
vi.mock('../room', () => ({ getRoomId: () => 'room-1' }))
const { activeJeopardyTile, jeopardyOpened, jeopardyView, openJeopardyTile, closeJeopardyTile, showJeopardyAnswer, replayJeopardyTile } = await import('../jeopardyActions')
const { StaleNavError } = await import('../navGuard')
const { saveReveal, clearReveal } = await import('../revealActions')
const mk = (melody: MelodyState = {}): GameState => ({ id: 1, game_id: 'g', pack_id: 'p', phase: 'question', round_number: 0, question_index: 0, timer_started_at: null, reveal: false, completed_rounds: [], updated_at: '', melody, state_rev: 5 } as unknown as GameState)

describe('«Своя игра» / «3 попытки»: защищённая запись', () => {
  beforeEach(() => { session = mk(); Object.values(room).forEach(f => f.mockClear()) })
  it('открытие плитки с устаревшим снимком НЕ стирает чужие ключи мешка (race, rv)', async () => {
    session = { ...mk({ race: { stage: 'running', seed: 7 }, rv: { phase: 2 } } as unknown as MelodyState), state_rev: 9 }   // в базе версия уже новее снимка (state_rev 5)
    await openJeopardyTile(mk(), 3)                                    // экран держит старый снимок с пустым мешком
    expect(session.melody?.race).toMatchObject({ stage: 'running', seed: 7 }); expect((session.melody as { rv?: unknown }).rv).toEqual({ phase: 2 }); expect(session.melody?.jp?.tile).toBe(3)
  })
  it('двойной клик по той же плитке не открывает её заново (replay не растёт); показ ответа и закрытие — идемпотентны', async () => {
    await openJeopardyTile(mk(), 3); const r1 = session.melody?.jp?.replay; await openJeopardyTile(mk(), 3); expect(session.melody?.jp?.replay).toBe(r1)
    await showJeopardyAnswer(session); const c = room.casSession.mock.calls.length; await showJeopardyAnswer(session); expect(room.casSession.mock.calls.length).toBe(c); expect(session.melody?.jp?.answer).toBe(true)
    await closeJeopardyTile(session, '3', []); expect(session.melody?.jp?.tile).toBe(null); const c2 = room.casSession.mock.calls.length; await closeJeopardyTile(session, '3', ['3']); expect(room.casSession.mock.calls.length).toBe(c2)
  })
  it('«переслушать» прибавляет счётчик на свежем мешке', async () => {
    const first = await openJeopardyTile(mk(), 1)
    const r = session.melody!.jp!.replay!
    session = { ...session, state_rev: 9, melody: { ...session.melody, played: ['1-0'] } }
    await replayJeopardyTile(first)
    expect(session.melody?.jp?.replay).toBe(r + 1)
    expect(session.melody?.played).toEqual(['1-0'])
  })
  it('«3 попытки»: запись rv на свежий мешок не трогает jp/race; повтор того же состояния без записи; clear убирает только rv', async () => {
    session = mk({ jp: { tile: 2, answer: false, replay: 1 }, race: { stage: 'betting' } } as unknown as MelodyState)
    await saveReveal(mk(), { phase: 1 } as never); expect(session.melody?.jp?.tile).toBe(2); expect(session.melody?.race?.stage).toBe('betting'); expect((session.melody as { rv?: unknown }).rv).toEqual({ phase: 1 })
    const c = room.casSession.mock.calls.length; await saveReveal(mk(), { phase: 1 } as never); expect(room.casSession.mock.calls.length).toBe(c)
    await clearReveal(session); expect((session.melody as { rv?: unknown }).rv).toBeUndefined(); expect(session.melody?.jp?.tile).toBe(2)
  })
  it('поздняя команда не перезапускает фазу, размонтирование не сбрасывает текущий вопрос', async () => {
    const first = mk({ rv: { qid: 'q', phase: 1 } })
    session = mk({ rv: { qid: 'q', phase: 2, startedAt: 'original' } })
    await saveReveal(first, { qid: 'q', phase: 2, startedAt: 'late' })
    await clearReveal(session, true)
    const second = session
    session = { ...session, question_index: 1 }
    await saveReveal(second, { qid: 'q', phase: 3 })
    expect(room.casSession).not.toHaveBeenCalled()
    await clearReveal(second, true)
    expect(session.melody?.rv).toBeUndefined()
  })
  it('пауза и запоздавший переход не сбрасывают подсказку или её таймер', async () => {
    const before = { ...mk({ rv: { qid: 'q', phase: 1 } }), pause_ms: 0 }
    session = { ...before, paused_at: '2026-07-01T12:00:00Z' }
    await clearReveal(before, true)
    await saveReveal(before, { qid: 'q', phase: 2 })
    session = { ...before, paused_at: null, pause_ms: 5000 }
    await saveReveal(before, { qid: 'q', phase: 2 })
    expect(room.casSession).not.toHaveBeenCalled()
    expect(session.melody?.rv?.phase).toBe(1)
  })
})

describe('«Своя игра»: один переход на весь показ плитки', () => {
  beforeEach(() => { session = mk(); Object.values(room).forEach(f => f.mockClear()) })

  it('плитка, номер и таймер включаются и выключаются вместе, аналитика пишется один раз', async () => {
    const board = session
    const first = await openJeopardyTile(board, 2, '0-2')
    expect(room.casSession).toHaveBeenCalledTimes(1)
    expect(first).toMatchObject({
      question_index: 2, timer_started_at: expect.any(String), reveal: false,
      melody: { jp: { tile: 2, replay: 1, answer: false } },
    })
    expect(room.markQuestionShown).toHaveBeenCalledWith({
      gameId: 'g', roundNumber: 0, questionRef: 'q-t0-2', shownAt: first.timer_started_at,
    })
    const shown = await showJeopardyAnswer(first)
    await openJeopardyTile(board, 2, '0-2')
    expect(session).toEqual(shown)
    expect(room.markQuestionShown).toHaveBeenCalledTimes(1)
    const closed = await closeJeopardyTile(shown, '0-2')
    expect(room.casSession).toHaveBeenCalledTimes(3)
    expect(closed).toMatchObject({ timer_started_at: null, jeopardy_opened: ['0:0-2'], melody: { jp: { tile: null } } })
    expect(room.patchSession).not.toHaveBeenCalled()
  })

  it('два пульта выбирают разные плитки, только один открывает вопрос и запускает отсчёт', async () => {
    const board = session
    const results = await Promise.allSettled([openJeopardyTile(board, 0), openJeopardyTile(board, 3)])
    expect(results.map(r => r.status).sort()).toEqual(['fulfilled', 'rejected'])
    expect(session.question_index).toBe(session.melody?.jp?.tile)
    expect(session.state_rev).toBe(6)
    expect(room.markQuestionShown).toHaveBeenCalledTimes(1)
    expect(room.patchSession).not.toHaveBeenCalled()
  })

  it('устаревшие кнопки плитки не действуют на следующий трек, даже после конфликта', async () => {
    const first = await openJeopardyTile(session, 0)
    const board = await closeJeopardyTile(first, '0-0')
    const second = await openJeopardyTile(board, 1)
    room.readSession.mockResolvedValueOnce(first)  // конфликт записи вернёт новую плитку
    await expect(showJeopardyAnswer(first)).rejects.toBeInstanceOf(StaleNavError)
    await expect(replayJeopardyTile(first)).rejects.toBeInstanceOf(StaleNavError)
    await expect(closeJeopardyTile(first, '0-0')).rejects.toBeInstanceOf(StaleNavError)
    await expect(replayJeopardyTile(board)).rejects.toBeInstanceOf(StaleNavError)
    expect(session).toEqual(second)
  })

  it('старый клик с доски не открывает плитку заново после её закрытия', async () => {
    const stale = session
    const first = await openJeopardyTile(stale, 0)
    const closed = await closeJeopardyTile(first, '0-0')
    await expect(openJeopardyTile(stale, 0)).rejects.toBeInstanceOf(StaleNavError)
    await expect(openJeopardyTile(closed, 0, '0-0')).rejects.toBeInstanceOf(StaleNavError)
    expect(session).toEqual(closed)
  })

  it('закрытие добавляет отметку к свежему списку и сохраняет параллельную правку', async () => {
    const first = await openJeopardyTile(session, 2)
    session = { ...session, state_rev: 7, jeopardy_opened: ['0-0'], melody: { ...session.melody, played: ['1-0'] } } as GameState
    room.readSession.mockResolvedValueOnce(first)
    await closeJeopardyTile(first, '0-2', [])
    expect(jeopardyOpened(session)).toEqual(['0-0', '0-2'])
    expect(session.melody?.played).toEqual(['1-0'])
  })

  it('одинаковые координаты независимы в разных раундах, старые отметки сохраняются', async () => {
    session = { ...session, jeopardy_opened: ['0-0', '2:0-1'] } as GameState
    expect(jeopardyOpened(session)).toEqual(['0-0'])
    await expect(openJeopardyTile(session, 0, '0-0')).rejects.toBeInstanceOf(StaleNavError)
    const first = await openJeopardyTile(session, 1, '0-1')
    const board = await closeJeopardyTile(first, '0-1')
    expect(jeopardyOpened(board)).toEqual(['0-0', '0-1'])
    session = { ...board, round_number: 1, state_rev: 8, question_index: 0 }
    expect(jeopardyOpened(session)).toEqual([])
    const second = await openJeopardyTile(session, 0, '0-0')
    const closed = await closeJeopardyTile(second, '0-0')
    expect(jeopardyOpened(closed)).toEqual(['0-0'])
    expect(jeopardyOpened({ ...closed, round_number: 2 })).toEqual(['0-1'])
    session = { ...closed, round_number: 0, state_rev: 11 }
    expect(jeopardyOpened(session)).toEqual(['0-0', '0-1'])
    await expect(openJeopardyTile(session, 1, '0-1')).rejects.toBeInstanceOf(StaleNavError)
  })

  it('показ и закрытие с первого прослушивания не прерывают повтор с другого пульта', async () => {
    const first = await openJeopardyTile(session, 0, '0-0')
    const repeated = await replayJeopardyTile(first)
    room.readSession.mockResolvedValueOnce(first)
    await expect(showJeopardyAnswer(first)).rejects.toBeInstanceOf(StaleNavError)
    room.readSession.mockResolvedValueOnce(first)
    await expect(closeJeopardyTile(first, '0-0')).rejects.toBeInstanceOf(StaleNavError)
    expect(session).toEqual(repeated)
    const shown = await showJeopardyAnswer(repeated)
    expect(shown.melody?.jp?.answer).toBe(true)
  })

  it('старые закрытие и повтор не гасят ответ, уже показанный другим ведущим', async () => {
    const first = await openJeopardyTile(session, 0, '0-0')
    const shown = await showJeopardyAnswer(first)
    room.readSession.mockResolvedValueOnce(first)
    await expect(closeJeopardyTile(first, '0-0')).rejects.toBeInstanceOf(StaleNavError)
    await expect(replayJeopardyTile(first)).rejects.toBeInstanceOf(StaleNavError)
    expect(await showJeopardyAnswer(first)).toEqual(shown)
    expect(session).toEqual(shown)
    const replay = await replayJeopardyTile(shown)
    await expect(replayJeopardyTile(first)).rejects.toBeInstanceOf(StaleNavError)
    expect(jeopardyOpened(await closeJeopardyTile(replay, '0-0'))).toEqual(['0-0'])
  })

  it('общая проверка открытой плитки требует совпадения таймера, индекса и доски', async () => {
    const first = await openJeopardyTile(session, 0, '0-0')
    expect(activeJeopardyTile(first)).toBe(0)
    expect(activeJeopardyTile({ ...first, paused_at: 'paused' })).toBe(0)
    expect(activeJeopardyTile({ ...first, phase: 'round_intro' })).toBeNull()
    expect(activeJeopardyTile({ ...first, timer_started_at: null })).toBeNull()
    expect(activeJeopardyTile({ ...first, melody: {} })).toBeNull()
    expect(activeJeopardyTile({ ...first, question_index: 1 })).toBeNull()
  })

  it('игра, пакет, раунд, фаза и пауза проверяются на каждой попытке записи', async () => {
    const board = session
    for (const change of [{ game_id: 'next' }, { pack_id: 'new' }, { phase: 'break' },
      { round_number: 1 }, { paused_at: 'paused' }, { pause_ms: 1000 }]) {
      session = { ...board, ...change, state_rev: 6 }
      room.readSession.mockResolvedValueOnce(board)
      await expect(openJeopardyTile(board, 0)).rejects.toBeInstanceOf(StaleNavError)
      expect(session.state_rev).toBe(6)
    }
    expect(room.markQuestionShown).not.toHaveBeenCalled()
    expect(room.patchSession).not.toHaveBeenCalled()
  })

  it('без миграции 0014 перечитывает сессию перед единственной записью', async () => {
    const board = { ...session, state_rev: undefined }
    session = { ...board, phase: 'scoreboard' }
    await expect(openJeopardyTile(board, 1)).rejects.toBeInstanceOf(StaleNavError)
    expect(room.patchSession).not.toHaveBeenCalled()
    session = board
    await openJeopardyTile(board, 1)
    expect(room.patchSession).toHaveBeenCalledTimes(1)
    expect(room.casSession).not.toHaveBeenCalled()
    expect(session).toMatchObject({ question_index: 1, timer_started_at: expect.any(String), melody: { jp: { tile: 1 } } })
  })

  it('отказ записи не меняет вопрос и не отмечает показ', async () => {
    const board = session
    room.casSession.mockRejectedValueOnce(new Error('offline'))
    await expect(openJeopardyTile(board, 1)).rejects.toThrow('offline')
    expect(session).toEqual(board)
    expect(room.markQuestionShown).not.toHaveBeenCalled()
  })

  it('подтверждённое открытие опережает опрос, но уступает свежему состоянию другого пульта', async () => {
    const board = session
    const first = await openJeopardyTile(board, 0)
    expect(jeopardyView(board, first)).toEqual(first)
    const second = await closeJeopardyTile(first, '0-0')
    expect(jeopardyView(second, first)).toEqual(second)
    expect(jeopardyView({ ...board, game_id: 'other' }, first).game_id).toBe('other')
    expect(jeopardyView({ ...board, paused_at: 'pause' }, first).paused_at).toBe('pause')
  })

  it('одинаковое время в форматах клиента и БД допускается, другой запуск той же плитки защищён', async () => {
    const first = await openJeopardyTile(session, 1)
    session = { ...session, timer_started_at: first.timer_started_at!.replace('Z', '+00:00') }
    await showJeopardyAnswer(first)
    expect(session.melody?.jp?.answer).toBe(true)
    session = { ...session, timer_started_at: '1999-12-31T23:59:59Z' }
    await expect(closeJeopardyTile(first, '0-1')).rejects.toBeInstanceOf(StaleNavError)
    expect(session.melody?.jp?.tile).toBe(1)
  })

  it('возврат к раунду с очищенным таймером не оставляет доску заблокированной старой плиткой', async () => {
    const first = await openJeopardyTile(session, 3)
    session = { ...first, state_rev: 9, timer_started_at: null, question_index: 0 }
    expect(activeJeopardyTile(session)).toBeNull()
    await expect(showJeopardyAnswer(first)).rejects.toBeInstanceOf(StaleNavError)
    await openJeopardyTile(session, 1)
    expect(activeJeopardyTile(session)).toBe(1)
  })

  it('повтор после потери подтверждения не вызывает второй перезапуск, новый клик работает', async () => {
    const first = await openJeopardyTile(session, 1)
    const replay = await replayJeopardyTile(first)
    room.readSession.mockResolvedValueOnce(first)
    expect(await replayJeopardyTile(first)).toEqual(replay)
    expect((await replayJeopardyTile(replay)).melody?.jp?.replay).toBe(3)
  })
})
