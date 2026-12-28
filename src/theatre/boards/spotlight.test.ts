import { describe, expect, it } from 'vitest'
import { spotlightAim } from './spotlight'

const full = { labels: [1,2,3,4,5] }
const solo = { labels: [1] }
describe('Theatre spotlight', () => {
  it('covers all 25 lenses in the original order', () => {
    const categories = Array(5).fill(full)
    for (let row = 0; row < 5; row++) for (let col = 0; col < 5; col++) {
      const aim = spotlightAim(categories, 5, row + '-' + col)!
      expect(aim.x).toBeCloseTo((col + .5) / 5)
      expect(aim.y).toBeCloseTo((row + .5) / 5)
    }
  })
  it('centres one or two tracks without renumbering', () => {
    const categories = [solo, full, { labels: [1,2] }]
    expect(spotlightAim(categories, 5, '0-0')?.x).toBe(.5)
    expect(spotlightAim(categories, 5, '2-0')?.x).toBe(.4)
    expect(spotlightAim(categories, 5, '2-1')?.x).toBe(.6)
  })
  it('uses the entire width on a longer row', () => {
    expect(spotlightAim([{labels:[1,2,3,4,5,6]}], 6, '0-5')?.x).toBeCloseTo(11/12)
  })
  it('does not light an absent track', () => {
    for (const id of [undefined, '0-2', '1-0', '0-x']) expect(spotlightAim([solo], 5, id)).toBeNull()
  })
})
