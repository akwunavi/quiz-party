import { expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { StagedChoices } from './AnswerBody'
import type { Question } from '../../types/quiz'

// SSR проверяет структуру рамок. Реальный кегль измеряется в браузере.
vi.mock('../../hooks/useFitText', () => ({ useFitText: () => ({ current: null }) }))

const choices = ['А', 'Б', 'В', 'Г'].map((key, i) => ({ key, text: key.repeat([34, 35, 61, 111][i]) }))
const q = { id: 'choices', answer: { mode: 'choice', choices, correct_choice: 'Б' } } as Question

it('до раскрытия видны два неверных варианта, остальные сохраняют свои места', () => {
  const html = renderToStaticMarkup(<StagedChoices q={q} choices={choices} theme="potter" />)
  expect(html.match(/class="choice-plate/g)).toHaveLength(4)
  expect(html.match(/hidden-yet/g)).toHaveLength(2)
  expect(html).toContain('class="choice-plate pl-l hidden-yet"')
  expect(html).not.toContain('mg-check')
})

it('в редакторе правильный вариант отмечен сразу, размер определяется длиной текста', () => {
  const html = renderToStaticMarkup(<StagedChoices q={q} choices={choices} theme="potter" final />)
  expect(html.match(/class="choice-plate[^"]*"/g)).toEqual([
    'class="choice-plate dimmed"', 'class="choice-plate pl-l correct"',
    'class="choice-plate pl-xl dimmed"', 'class="choice-plate pl-xxl dimmed"',
  ])
  expect(html.match(/class="mg-check"/g)).toHaveLength(1)
  expect(html.match(/animation-delay:0.25s/g)).toHaveLength(1)
})

it('для ручных рамок сохраняет индексы редактора и отдельный контейнер замера', () => {
  const tiles = choices.map((_, i) => ({ x: 0.1, y: i * 0.2, w: 0.8, h: 0.15 }))
  const html = renderToStaticMarkup(<StagedChoices q={q} choices={choices} tileRects={tiles} final />)
  expect(html.match(/data-lay-i="\d"/g)).toEqual(choices.map((_, i) => `data-lay-i="${i}"`))
  expect(html.match(/class="lay-tile-tx"/g)).toHaveLength(4)
  expect(html).toContain('class="choice-plate lay-plate correct"')
  expect(html).not.toContain('mg-check')
})

it('в Книге подбирается размер только для длинных автоматических вариантов', () => {
  const html = renderToStaticMarkup(<StagedChoices q={q} choices={choices} theme="ny_book" final />)
  expect(html.match(/class="scroll-text"/g)).toHaveLength(3)
  const tiles = choices.map(() => ({ x: 0, y: 0, w: .4, h: .1 }))
  const manual = renderToStaticMarkup(<StagedChoices q={q} choices={choices} theme="ny_book" tileRects={tiles} final />)
  expect(manual).not.toContain('scroll-text')
  expect(manual.match(/class="lay-tile-tx"/g)).toHaveLength(4)
})
