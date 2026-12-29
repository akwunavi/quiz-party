import { describe, it, expect } from 'vitest'
import type { GameState, MazeState, DuelState } from '../../types/quiz'
import type { LoadedPack, LoadedRound } from '../roundMeta'
import { applyRemoteTiming, timingPatch, timingValues } from '../remoteTiming'

const a = { id:'a',pack_id:'p',mechanic:'standard',settings:{ pointsPerQuestion: 2 },timer_seconds:45 } as LoadedRound
const b = { ...a,id:'b',mechanic:'maze' } as LoadedRound
const pack = { id:'p', rounds:[a,b] } as LoadedPack
const state = { game_id:'g',pack_id:'p',round_number:0,phase:'question',melody:{ played:['a'] } } as GameState
const draft = { ...timingValues(a,state,0),timer_seconds:60 }

describe('Настройки времени в пульте', () => {
  it('меняют только конкретный раунд этой игры без правок загруженного пакета', () => {
    const melody = timingPatch(state,a,0,{ ...draft,pointsPerQuestion:10 })!
    const live = applyRemoteTiming(pack,{ ...state,melody })
    expect(live.rounds[0].timer_seconds).toBe(60)
    expect(live.rounds[0].settings).toMatchObject({ pointsPerQuestion:2 })
    expect(live.rounds[1]).toBe(b)
    expect(a.timer_seconds).toBe(45)
    expect(melody.played).toEqual(['a'])
    expect(applyRemoteTiming(pack,{ ...state,game_id:'other',melody })).toBe(pack)
  })
  it('сохраняют старое время до следующего запуска даже при повторной правке', () => {
    const gs = { ...state, timer_started_at:'start', melody:timingPatch(state,a,0,draft)! }
    gs.melody = timingPatch(gs,a,0,{ ...draft,timer_seconds:80 })!
    gs.melody = timingPatch(gs,a,0,{ ...draft,timer_seconds:90 })!
    expect(applyRemoteTiming(pack,gs).rounds[0].timer_seconds).toBe(60)
    expect(timingValues(a,gs,0).timer_seconds).toBe(90)
    expect(applyRemoteTiming(pack,{ ...gs,timer_started_at:null }).rounds[0].timer_seconds).toBe(90)
  })
  it('перерыв меняет длительность без добавления этапа и без сдвига начатого отсчёта', () => {
    const round = { ...a,settings:{ pointsPerQuestion:2,break_after_minutes:7 } }
    const gs = { ...state,phase:'break',timer_started_at:'then' }
    const melody = timingPatch(gs,round,0,{ ...draft,break_after_minutes:11 })!
    const source = { ...pack,rounds:[round] }
    expect(applyRemoteTiming(source,{ ...gs,melody }).rounds[0].settings).toMatchObject({ break_after_minutes:7 })
    expect(applyRemoteTiming(source,{ ...state,melody }).rounds[0].settings).toMatchObject({ break_after_minutes:11 })
    expect(applyRemoteTiming(pack,{ ...state,melody }).rounds[0].settings).not.toHaveProperty('break_after_minutes')
  })
  it('проверяют диапазоны, пакет и целые значения', () => {
    expect(timingPatch(state,b,1,{ ...timingValues(b,state,1),listenMin:51,listenMax:30 })).toBeNull()
    expect(timingPatch(state,a,0,{ ...draft,timer_seconds:1 })).toBeNull()
    expect(timingPatch(state,a,0,{ ...draft,timer_seconds:7.5 })).toBeNull()
    expect(timingPatch({ ...state,pack_id:'wrong' },a,0,draft)).toBeNull()
  })
  it('учитывают локальные изменения лабиринта и сохраняют состояние хода', () => {
    const maze = { game:'g',round:1,over:{ answerSec:18,pathLen:11 },cur:{ deadline:'at' } } as MazeState
    const gs = { ...state,melody:{ maze } }
    expect(timingValues(b,gs,1).answerSec).toBe(18)
    const result = timingPatch(gs,b,1,{ ...timingValues(b,gs,1),answerSec:25 })
    expect(result?.maze?.over).toMatchObject({ answerSec:25,pathLen:11 })
    expect(result?.maze?.cur?.deadline).toBe('at')
  })
  it('не меняют торг в процессе дуэли', () => {
    const duel = { game:'g',round:1,stage:'bidding' } as DuelState
    const round: LoadedRound = { ...b,mechanic:'melody_duel' }
    expect(timingPatch({ ...state,melody:{ duel } },round,1,timingValues(round,state,1))).toBeNull()
  })
})

it('сохраняет время текущего вопроса после преобразования даты PostgreSQL', () => {
  const gs = { ...state, timer_started_at:'2026-01-01T10:00:20.000Z' }
  const live = { ...gs, timer_started_at:'2026-01-01T10:00:20+00:00', melody:timingPatch(gs,a,0,draft)! }
  expect(applyRemoteTiming(pack,live).rounds[0].timer_seconds).toBe(45)
  const again = timingPatch(live,a,0,{ ...draft, timer_seconds:30 })!
  expect(applyRemoteTiming(pack,{ ...live, melody:again }).rounds[0].timer_seconds).toBe(45)
})
