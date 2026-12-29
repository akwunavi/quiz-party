import { expect, it } from 'vitest'
import type { GameState } from '../../types/quiz'
import { pausePatch } from '../gamePause'

const iso = (ms: number) => new Date(ms).toISOString()
const state = { game_id:'g', state_rev:4, round_number:0, paused_at:null,
  timer_started_at:iso(1000), melody:{ deadline:iso(9000), bidOpensAt:iso(5000),
    rv:{startedAt:iso(2000)}, remoteTiming:{hold:{started:iso(1000)}},
    wagers:{0:{game:'g',deadline:11000}}, spy:{game:'g',round:0,start:400,ends:[1000],deadline:0} }
} as unknown as GameState

it('сдвигает отсчёты на длину паузы, сохраняя интервалы и исходный снимок', () => {
  const freeze = pausePatch(state, 3000)
  expect(freeze).toEqual({paused_at:iso(3000)})
  const result = pausePatch({...state,...freeze}, 23000)
  expect(result).toMatchObject({paused_at:null,timer_started_at:iso(21000),
    melody:{deadline:iso(29000),bidOpensAt:iso(25000),rv:{startedAt:iso(22000)},
      remoteTiming:{hold:{started:iso(21000)}}, wagers:{0:{deadline:31000}},
      spy:{start:20400,ends:[1000],deadline:0}}})
  expect(state.melody?.deadline).toBe(iso(9000))
})
it('требует серверной поддержки, версии состояния и корректных часов', () => {
  for (const diff of [{paused_at:undefined},{state_rev:undefined},{paused_at:'broken'}])
    expect(() => pausePatch({...state,...diff},4000)).toThrow()
})

it('останавливает только игровые часы и не открывает истёкший приём', async () => {
  const { syncPlayerClock, playerNow } = await import('../playerClock')
  const { serverNow } = await import('../serverClock')
  try {
    syncPlayerClock(iso(3000))
    expect(playerNow()).toBe(3000)
    expect(serverNow()).toBeGreaterThan(3000)
    const result = pausePatch({...state, paused_at:iso(10000)}, 15000)
    expect(Date.parse(result.melody!.deadline!)).toBeLessThan(15000)
  } finally {
    syncPlayerClock()
  }
  expect(playerNow()).toBeGreaterThan(3000)
})
it('не меняет время открытия уже начавшегося аукциона', () => {
  const result = pausePatch({...state, paused_at:iso(6000)}, 26000)
  expect(result.melody?.bidOpensAt).toBe(iso(5000))
  expect(result.melody?.deadline).toBe(iso(29000))
})

it('возобновляет игру при корректировке часов назад и повреждённой метке из старого раунда', () => {
  const snapshot = {...state, paused_at:iso(5000), melody:{...state.melody, deadline:'broken'}}
  expect(pausePatch(snapshot,4000)).toMatchObject({paused_at:null, pause_ms:0, timer_started_at:iso(1000)})
  expect(pausePatch(snapshot,8000)).toMatchObject({paused_at:null, pause_ms:3000,
    timer_started_at:iso(4000), melody:{deadline:'broken'}})
})
