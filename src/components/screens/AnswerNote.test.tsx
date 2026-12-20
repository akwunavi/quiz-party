import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'
import { AnswerNote } from './AnswerNote'

vi.mock('../../hooks/useFitText', () => ({ useFitText: () => ({ current: null }) }))

it.each([[90, ''], [91, ' n-m'], [201, ' n-l'], [361, ' n-xl']] as const)(
  'пояснение на %i символов сохраняет класс длины в обеих раскладках', (n, size) => {
    const text = 'я'.repeat(n)
    const plain = renderToStaticMarkup(<AnswerNote text={text} isBook={false} />)
    expect(plain).toBe(`<div class="answer-note${size}">${text}</div>`)
    const book = renderToStaticMarkup(<AnswerNote text={text} isBook />)
    expect(book).toContain('ПОЯСНЕНИЕ')
    expect(book).toContain(`class="answer-note bk-note ${size.trim()}">${text}</p>`)
  },
)
