import { renderToStaticMarkup as render } from 'react-dom/server'
import { expect, it } from 'vitest'
import { ModalAnswer, ModalTimer, modalTextSize } from '../screens/RoundModalParts'

it.each([[14, 's'], [15, 'm'], [30, 'm'], [31, 'l'], [60, 'l'], [61, 'xl']] as const)(
  'ступень кегля на границе %i символов', (n, size) => {
    expect(modalTextSize('Я'.repeat(n))).toBe(size)
  },
)

it('раскрывает мелодию и без победителя, отличает ноль от отсутствия победы', () => {
  const missed = render(<ModalAnswer kind="melody" answer="Весна" />)
  expect(missed).toContain('ПРАВИЛЬНЫЙ ОТВЕТ')
  expect(missed).toContain('Весна')
  expect(missed).not.toContain('is-stamp')
  expect(render(<ModalAnswer kind="melody" answer="Весна" points={0} />)).toContain('ВЕРНО ✓ · +0')
  expect(render(<ModalAnswer kind="correct" answer="Весна" />)).toContain('ВЕРНО ✓</div>')
})

it('сохраняет формат секунд и остановку таймера «Своей игры»', () => {
  expect(render(<ModalTimer kind="jeopardy" left={3} total={20} running />)).toBe('<div class="jp-count on">03</div>')
  expect(render(<ModalTimer kind="jeopardy" left={0} total={20} running={false} />)).toBe('<div class="jp-count">00</div>')
  expect(render(<ModalTimer kind="melody" left={3} total={20} running />)).toBe('<div class="mel-count">3</div>')
})

it('в «Книге» доля ограничена, порог предупреждения пять секунд', () => {
  const timer = (left: number, total: number) => render(
    <ModalTimer kind="melody" theme="ny_book" left={left} total={total} running />,
  )
  expect(timer(0, 0)).toContain('is-low is-zero')
  expect(timer(0, 0)).toContain('--f:0')
  expect(timer(5, 10)).toContain('is-low')
  expect(timer(5, 10)).toContain('--f:0.5')
  expect(timer(6, 5)).not.toContain('is-low')
  expect(timer(6, 5)).toContain('--f:1')
})
