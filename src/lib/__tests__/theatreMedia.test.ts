import { describe, expect, it } from 'vitest'
import { theatreAnswerImages } from '../answerImages'
import { layoutUnsupportedReason, answerLayoutUnsupportedReason, validateRects } from '../layoutRects'

describe('Theatre manual media', () => {
  const answer = { mode: 'choice', choices: ['А', 'Б'] }
  const question = ['a.jpg', 'b.jpg']
  it('keeps reference photos separate from text options', () => {
    expect(theatreAnswerImages({ answer, media: { question: ['one.jpg'] } }, 'standard')).toEqual(['one.jpg'])
    expect(theatreAnswerImages({ answer, media: { question } }, 'standard')).toEqual([])
  })
  it('prefers the reveal illustration even with photo options or order', () => {
    for (const mode of ['choice', 'order']) {
      expect(theatreAnswerImages({ answer: { ...answer, mode }, media: { question, answer: ['reveal.webp'] } }, 'standard')).toEqual(['reveal.webp'])
    }
  })
  it('keeps both rebus pictures', () => {
    expect(theatreAnswerImages({ answer, media: { question, answer: ['other.png'] } }, 'rebus')).toEqual(question)
  })
  it('keeps the automatic player and both match columns', () => {
    for (const reason of [layoutUnsupportedReason, answerLayoutUnsupportedReason]) {
      expect(reason('theatre', 'standard', { answer, media: { question: ['movie.mp4'] } })).toBeTruthy()
      expect(reason('theatre', 'standard', { answer: { mode: 'match' }, media: {} })).toBeTruthy()
    }
  })
  it('discards incomplete Theatre tile sets', () => {
    const rect = { x: 0, y: 0, w: .4, h: .3 }
    expect(validateRects({ v: 2, imgs: [], images: [], text: rect, tiles: [rect] }, [], 'theatre', 2)).toBeNull()
  })
})
