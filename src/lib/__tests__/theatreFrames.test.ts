import { describe, expect, it } from 'vitest'
import { theatreFrames } from '../theatreFrames'
import { layoutUnsupportedReason, answerLayoutUnsupportedReason, screenLayout, withScreenLayout } from '../layoutRects'

describe('Театр', () => {
  const q = { answer: { mode: 'order' }, media: {} }
  it('порядок в ставках доступен для обоих экранов, специальные сцены остаются автоматическими', () => {
    for (const reason of [layoutUnsupportedReason, answerLayoutUnsupportedReason]) {
      expect(reason('theatre', 'stakes_free', q)).toBeNull()
      expect(reason('theatre', 'crossword', q)).toBeTruthy()
      expect(reason('theatre', 'four_pics', q)).toBeTruthy()
      expect(reason('enchanted_forest', 'standard', q)).toBeTruthy()
    }
  })
  it('рамки ответа не теряются при сбросе вопроса', () => {
    const question = theatreFrames(false, [], true, false, 4)
    const answer = theatreFrames(true, [], true, true, 4)
    const service = withScreenLayout(withScreenLayout({}, 'question', question), 'answer', answer)
    expect(screenLayout(service, 'question', [], 'theatre', 4)?.tiles).toEqual(question.tiles)
    const reset = withScreenLayout(service, 'question', null)
    expect(screenLayout(reset, 'question', [], 'theatre', 4)).toBeNull()
    expect(screenLayout(reset, 'answer', [], 'theatre', 4)?.tiles).toEqual(answer.tiles)
  })
  it('фотографии, плитки и команды не пересекаются', () => {
    for (const answer of [true,false]) for (const count of [0,2,4,6,9]) {
      const r = theatreFrames(answer, ['a','b'], true, true, count)
      const boxes = [r.text,r.recall,r.teams,r.note,...r.images,...(r.tiles ?? [])].filter(x=>!!x)
      for (const [i,a] of boxes.entries()) {
        expect(a.x+a.w).toBeLessThanOrEqual(1)
        expect(a.y+a.h).toBeLessThanOrEqual(1)
        for (const b of boxes.slice(0,i)) {
          expect(a.x+a.w <= b.x || b.x+b.w <= a.x || a.y+a.h <= b.y || b.y+b.h <= a.y).toBe(true)
        }
      }
    }
  })
})
