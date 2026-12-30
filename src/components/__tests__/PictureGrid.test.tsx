// @vitest-environment jsdom
import { act, type ComponentProps } from 'react'
import { expect, it, vi } from 'vitest'
import type { Question } from '../../types/quiz'
import { mount } from './mount'
import { PictureGrid } from '../PictureGrid'
import { FitAnswer } from '../FitAnswer'

vi.mock('../../lib/imgAlpha', () => ({ hasAlpha: (img: HTMLImageElement) => img.src.endsWith('.webp') }))

const photos = Array.from({ length: 6 }, (_, i) => `https://example.test/${i}.webp`)
const q = {
  media: { scale: 75 },
  answer: { mode: 'match', left: ['1'], right: ['А'], correct_pairs: ['1А'], display: '1А' },
} as Question

const variants: Array<[NonNullable<ComponentProps<typeof PictureGrid>['layout']>, number, string]> = [
  ['question', 1, 'n1'],
  ['question', 4, 'n4 eq-row'],
  ['question', 6, 'n4 eq-row wrap2'],
  ['rebus', 2, 'n2 rebus eq-row'],
  ['split', 2, 'n2 eq-row split-pair'],
  ['answer-own', 1, 'answer-media n1 is-own'],
  ['answer-recall', 5, 'answer-media n4 eq-row wrap2 is-recall'],
  ['attempt', 1, 'n1 eq-row'],
  ['attempt', 3, 'n3 eq-row'],
  ['attempt', 4, 'rv-2x2'],
  ['attempt-review', 4, 'rv-pics n4 eq-row'],
]
it.each(variants)('рисунки %s, количество %d сохраняют раскладку, порядок и масштаб', async (layout, count, classes) => {
  const { el, render } = mount()
  const files = photos.slice(0, count)
  await render(<PictureGrid q={q} files={files} layout={layout} />)
  const grid = el.firstElementChild as HTMLElement
  expect(grid.className).toBe('q-media-grid ' + classes)
  expect(grid.style.getPropertyValue('--ms')).toBe(layout.startsWith('answer-') ? '' : '0.75')
  expect(grid.children).toHaveLength(count)
  const images = grid.querySelectorAll<HTMLImageElement>(':scope > figure.q-img > img')
  expect(Array.from(images, img => img.src)).toEqual(files)
  expect(grid.querySelector('figcaption')).toBeNull()
})

it('слева текст, справа одна иллюстрация к паре с номером без растяжения', async () => {
  const { el, render } = mount()
  await render(<PictureGrid q={q} files={[photos[0]]} layout="split" />)
  expect(el.querySelector('.q-media-grid.n1 > figure > figcaption')?.textContent).toBe('1')
  expect(el.querySelector('figure')?.hasAttribute('style')).toBe(false)
})

it('обычная картинка и вариант с буквой одинаково учитывают пропорции и прозрачность', async () => {
  const { el, render } = mount()
  await render(<><PictureGrid q={q} files={[photos[0]]} /><FitAnswer src={photos[0]} badge="А" /></>)
  const boxes = Array.from(el.querySelectorAll<HTMLElement>('.q-img, .img-answer'))
  expect(boxes).toHaveLength(2)
  for (const box of boxes) {
    expect(box.style.flexGrow).toBe('1.5')
    const img = box.querySelector('img')!
    Object.defineProperties(img, { naturalWidth: { value: 800 }, naturalHeight: { value: 400 } })
    await act(async () => { img.dispatchEvent(new Event('load')) })
    expect(box.style.flexGrow).toBe('2')
    expect(box.hasAttribute('data-alpha')).toBe(true)
  }
  expect(boxes[0].style.getPropertyValue('--ar')).toBe('2')
  expect(boxes[1].querySelector('.ia-key')?.textContent).toBe('А')
})

it('новый файл не наследует размеры и прозрачность старого, после ошибки можно вернуть картинку', async () => {
  const { el, render } = mount()
  const show = (src: string) => render(<><PictureGrid q={q} files={[src]} /><FitAnswer src={src} badge="А" /></>)
  const boxes = () => Array.from(el.querySelectorAll<HTMLElement>('.q-img, .img-answer'))
  const check = (ar: number, alpha: boolean) => {
    expect(boxes()).toHaveLength(2)
    for (const box of boxes()) {
      expect(box.style.flexGrow).toBe(String(ar))
      expect(box.hasAttribute('data-alpha')).toBe(alpha)
    }
    expect(boxes()[0].style.getPropertyValue('--ar')).toBe(String(ar))
  }
  const fire = (event: 'load' | 'error', width = 0) => act(async () => {
    for (const img of el.querySelectorAll('img')) {
      Object.defineProperties(img, {
        naturalWidth: { configurable: true, value: width },
        naturalHeight: { configurable: true, value: width ? 200 : 0 },
      })
      img.dispatchEvent(new Event(event))
    }
  })
  await show(photos[0])
  await fire('load', 800)
  check(4, true)
  await show('https://example.test/other.jpg')
  check(1.5, false)
  await fire('error')
  check(1.5, false)
  await fire('load', 100)
  check(0.5, false)
  await fire('error')
  check(1.5, false)
  await show(photos[0])
  await fire('load', 800)
  check(4, true)
})
