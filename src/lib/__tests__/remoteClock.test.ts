import { describe, expect, it, vi, beforeEach } from 'vitest'
import type { GameState, MechanicKey } from '../../types/quiz'
import type { LoadedPack, LoadedRound } from '../roundMeta'

const mocks = vi.hoisted(() => ({ readSession: vi.fn(), casSession: vi.fn() }))
vi.mock('../room', () => ({ getRoomId: () => 'room' }))
vi.mock('../transport', () => ({ room: mocks }))
vi.mock('../serverClock', () => ({ serverNow: () => 10_000 }))
import { readClock, shiftClock } from '../remoteClock'
import { sprintClock } from '../sprintClock'
import { applyRemoteTiming } from '../remoteTiming'

function fixture(mechanic: MechanicKey = 'standard', phase = 'question') {
  const gameState: GameState = {
    game_id: 'g', pack_id: 'p', phase, round_number: 0, question_index: 0, id: 1,
    timer_started_at: new Date(0).toISOString(), state_rev: 8, reveal: false,
    updated_at: '', completed_rounds: [],
  }
  const round = { id: 'r', timer_seconds: 30, questions: [{ id: 'q' }], mechanic, settings: {} } as LoadedRound
  const pack = { id: 'p', settings: {}, rounds: [round] } as LoadedPack
  return { pack, round, gameState }
}

describe('Таймер ведущего', () => {
  beforeEach(() => { vi.resetAllMocks() })
  it.each([5, -5] as const)('сдвиг %i с меняет только начало отсчёта', async delta => {
    const props = fixture()
    mocks.readSession.mockResolvedValue(props.gameState)
    mocks.casSession.mockResolvedValue({ ok: true })
    await shiftClock(props, delta)
    expect(mocks.casSession).toHaveBeenCalledWith('room', 8, { timer_started_at: new Date(delta * 1000).toISOString() })
  })
  it.each([{ game_id: 'old' }, { pack_id: 'other' }, { timer_started_at: null }, { reveal: true },
    { round_number: 2 }, { phase: 'break' }, { question_index: 1 }, { state_rev: undefined }, { state_rev: 9 }])(
    'отмена до записи при изменении %o', async change => {
      const props = fixture()
      mocks.readSession.mockResolvedValue({ ...props.gameState, ...change })
      await expect(shiftClock(props, 5)).rejects.toThrow()
      expect(mocks.casSession).not.toHaveBeenCalled()
    })
  it('сдвиг не применяет настройки следующего запуска раньше времени', async () => {
    const props = fixture()
    const hold = { id:'r',started:new Date(0).toISOString(),values:{ timer_seconds:30 } }
    const remoteTiming = { game:'g',rounds:{ r:{ timer_seconds:90 } },hold }
    props.gameState.melody = { remoteTiming, played:['a'] }
    mocks.readSession.mockResolvedValue(props.gameState)
    mocks.casSession.mockResolvedValue({ ok:true })
    await shiftClock(props,5)
    const started = new Date(5000).toISOString()
    expect(mocks.casSession).toHaveBeenCalledWith('room',8,{
      timer_started_at:started,
      melody:{ played:['a'],remoteTiming:{ ...remoteTiming,hold:{ ...hold,started } } },
    })
  })
  it('повторный сдвиг после чтения timestamptz из облака оставляет новую длительность на следующий старт', async () => {
    const props = fixture('sprint')
    props.gameState.pause_ms = 0
    const hold = { id: 'r', started: new Date(0).toISOString(), values: { timer_seconds: 30 } }
    props.gameState.melody = { remoteTiming: { game: 'g', rounds: { r: { timer_seconds: 90 } }, hold } }
    mocks.readSession.mockImplementation(async () => props.gameState)
    mocks.casSession.mockResolvedValue({ ok: true })
    for (const [i, stamp] of ['1970-01-01T00:00:05+00:00', '1970-01-01T00:00:10+00:00'].entries()) {
      await shiftClock(props, 5)
      const patch = mocks.casSession.mock.calls[i][2]
      expect(patch.timer_started_at).toBe(new Date(stamp).toISOString())
      // PostgREST форматирует столбец времени, а строку внутри JSON оставляет как есть.
      props.gameState = { ...props.gameState, ...patch, timer_started_at: stamp, state_rev: 9 + i }
      expect(sprintClock(props.gameState)).toEqual({ origin: 0, started: Date.parse(stamp) })
      expect(applyRemoteTiming(props.pack, props.gameState).rounds[0].timer_seconds).toBe(30)
    }
    const next = { ...props.gameState, timer_started_at: new Date(11_000).toISOString() }
    expect(sprintClock(next)?.origin).toBe(11_000)
    expect(applyRemoteTiming(props.pack, next).rounds[0].timer_seconds).toBe(90)
  })
  it('сдвиг −5 после паузы оставляет прежний запуск только в этом раунде', async () => {
    const props = fixture('sprint')
    const game = { ...props.gameState, timer_started_at: new Date(5000).toISOString(), pause_ms: 3000,
      melody: { sprintShift: { game: 'g', round: 0, origin: -3000, adjusted: 2000 } } }
    mocks.readSession.mockResolvedValue(game)
    mocks.casSession.mockResolvedValue({ ok: true })
    await shiftClock({ ...props, gameState: game }, -5)
    const updated = { ...game, ...mocks.casSession.mock.calls[0][2] }
    expect(sprintClock(updated)).toEqual({ started: 0, origin: -3000 })
    expect(sprintClock({ ...game, round_number: 1 })?.origin).toBe(2000)
    expect(sprintClock({ ...game, game_id: 'g2' })?.origin).toBe(2000)
    expect(sprintClock({ ...game, phase: 'show_answers' })).toBeUndefined()
  })
  it('нет повтора при конфликте между чтением и записью', async () => {
    const props = fixture()
    mocks.readSession.mockResolvedValue(props.gameState)
    mocks.casSession.mockResolvedValue({ ok: false })
    await expect(shiftClock(props, -5)).rejects.toThrow()
    expect(mocks.casSession).toHaveBeenCalledTimes(1)
  })
  it('защищает старт и оставляет время на опрос', () => {
    const props = fixture()
    expect(readClock(props, 4999)?.plus).toBe(false)
    expect(readClock(props, 5000)?.plus).toBe(true)
    expect(readClock(props, 22000)?.minus).toBe(false)
    expect(readClock(props, 27000)?.plus).toBe(false)
    expect(readClock(props, 31000)?.seconds).toBe(0)
  })
  it('отдельный отсчёт перерыва и времени ответов', () => {
    const props = fixture('standard', 'break')
    props.gameState.reveal = true
    expect(readClock(props, 10501)?.seconds).toBe(589)
    expect(readClock(fixture('standard', 'answer_time'), 10501)?.seconds).toBe(50)
  })
  it('свои часы, подсказки и фоновый трек спринта не перематываются', () => {
    const props = fixture('sprint')
    props.pack.settings = { bg_music: 'music.mp3' }
    expect(readClock(props, 10000)?.plus).toBe(false)
    expect(readClock(fixture('anagram'), 10000)?.minus).toBe(false)
    expect(readClock(fixture('blitz'), 10000)).toBeNull()
    expect(readClock(fixture('standard', 'show_answers'), 10000)).toBeNull()
  })
})
