import { expect, it } from 'vitest'
import { NIGHT, nightX } from '../night'
import { DOG_ENVELOPE, LANE_RULES } from '../camera'
import { raceFor, stateAt } from '../../engine'

it('все пять силуэтов с увеличением 15% помещаются между разделителями', () => {
  NIGHT.lanes.forEach((y, i) => {
    const top = y - DOG_ENVELOPE.up[i] * NIGHT.scale[i]
    const bottom = y + DOG_ENVELOPE.down[i] * NIGHT.scale[i]
    expect(top).toBeGreaterThan(i ? NIGHT.lanes[i - 1] + 20 : 320)
    expect(bottom + LANE_RULES.minGap).toBeLessThan(y + 20)
  })
})

it('нос пересекает финиш в момент, который вернула модель, при разных кадрах и скоростях', () => {
  for (const D of [20, 42, 120]) {
    const race = raceFor(328, D)
    for (const dog of race.dogs) for (const offset of [-18, 0, 29]) {
      const nose = (dt: number) => nightX(stateAt(dog, dog.crossing + dt).progress, offset) + offset
      expect(nose(-.01)).toBeLessThan(NIGHT.finish)
      expect(nose(0)).toBeCloseTo(NIGHT.finish, 2)
      expect(nose(.01)).toBeGreaterThan(NIGHT.finish)
    }
  }
})
