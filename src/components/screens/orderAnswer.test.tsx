// «Порядок» на экране ответа: в «Книге» строки — те же плитки-свитки .choice-plate, что и варианты; в остальных темах прежние .oi
import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { OrderAnswer } from './AnswerBody'
import type { Question } from '../../types/quiz'

const q = {
  id: 'q1', question_text: 'x', media: {},
  answer: { mode: 'order', choices: [{ key: 'А', text: 'Один' }, { key: 'Б', text: 'Два' }, { key: 'В', text: 'Три' }], correct_order: 'БВА', display: [] },
} as unknown as Question
const rect = (i: number) => ({ x: 0.1, y: 0.1 + i * 0.2, w: 0.5, h: 0.15 })

describe('OrderAnswer', () => {
  it('«Книга»: плитки-свитки в .choices-grid, буква, текст и номер места, порядок — по correct_order', () => {
    const h = renderToStaticMarkup(<OrderAnswer q={q} book />)
    expect(h).toContain('choices-grid')
    expect((h.match(/choice-plate/g) ?? []).length).toBe(3)
    expect(h).not.toContain('class="oi"')
    expect([...h.matchAll(/class="key">(.)</g)].map(m => m[1]).join('')).toBe('БВА')
    expect([...h.matchAll(/class="oi-pos">(\d)</g)].map(m => m[1]).join('')).toBe('123')
  })
  it('«Книга», ручная раскладка: каждая плитка — в своей рамке .lay-tile', () => {
    const h = renderToStaticMarkup(<OrderAnswer q={q} book tileRects={[rect(0), rect(1), rect(2)]} />)
    expect((h.match(/data-lay="tile"/g) ?? []).length).toBe(3)
    expect((h.match(/choice-plate/g) ?? []).length).toBe(3)
  })
  it('другие темы: прежние строки .oi без плиток-свитков', () => {
    const h = renderToStaticMarkup(<OrderAnswer q={q} />)
    expect((h.match(/class="oi"/g) ?? []).length).toBe(3)
    expect(h).not.toContain('choice-plate')
  })
})
