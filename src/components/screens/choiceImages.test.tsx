import { expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { stagedAnswerBody } from './AnswerBody'
import type { Question } from '../../types/quiz'

const pics = ['https://example.org/a.JPG', 'https://example.org/b.webp']
const choices = [{ key: 'А', text: '' }, { key: 'Б', text: 'Второй' }]
const rect = { x: 0, y: 0, w: 0.4, h: 0.5 }
function render(question: string[], tileRects?: typeof rect[]) {
  const q = { id: 'media', media: { question }, answer: { mode: 'choice', choices, correct_choice: 'Б' } } as Question
  return renderToStaticMarkup(stagedAnswerBody(q, { theme: 'potter', tileRects, final: true }))
}

it('сохраняет порядок изображений, подписи и подсветку среди звука и видео', () => {
  const html = render(['x.MP3', pics[0], 'y.webm', pics[1], 'z.WAV', 'v.Mp4'])
  expect(html).toContain('class="choice-imgs"')
  expect(html).toContain('class="choice-img dimmed"')
  expect(html).toContain('class="choice-img correct"')
  expect(html).toContain(`src="${pics[0]}" alt=""/><span class="key">А</span>`)
  expect(html).toContain(`src="${pics[1]}" alt=""/><span class="key">Б — Второй</span>`)
  expect(html).not.toContain('mg-check')
})

it('заполняет рамки только при полном совпадении их количества', () => {
  const html = render(pics, [rect, { ...rect, x: 0.5 }])
  expect(html.match(/width:100%;height:100%/g)).toHaveLength(2)
  expect(html).toContain('data-lay-i="1"')
  expect(html).not.toContain('choice-imgs')
  expect(render(pics, [rect])).toBe(render(pics))
})

it('при несовпадении числа картинок с числом вариантов возвращается к тексту', () => {
  for (const files of [[], pics.slice(0, 1), [...pics, pics[0]]]) {
    const html = render(files)
    expect(html).toContain('choice-plate correct')
    expect(html).toContain('mg-check')
    expect(html).not.toContain('choice-img')
  }
})
