// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../components/__tests__/mount'
import { Cast, type Entry } from './Cast'
import { Stage } from './Stage'
import { Hanging } from './Hanging'
import type { Question } from '../types/quiz'
import { AnswerTimeStage } from './Common'

vi.mock('./Question', () => ({ Photos: () => null }))
vi.mock('../components/Timer', () => ({ playChime: vi.fn() }))
vi.mock('../lib/serverClock', () => ({ serverNow: () => Date.now() }))

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} })
  const fonts = Object.getOwnPropertyDescriptor(document, 'fonts')
  Object.defineProperty(document, 'fonts', { configurable: true, value: new EventTarget() })
  return () => {
    if (fonts) Object.defineProperty(document, 'fonts', fonts)
    else Reflect.deleteProperty(document, 'fonts')
  }
})

const teams = (count: number): Entry[] => Array.from({ length: count }, (_, i) =>
  ({ name: 'Команда ' + (i + 1), text: '7 / 10', ok: null }))

it.each([0, 5, 16, 300])('таймер %i показывает только число, единица времени доступна для чтения', async seconds => {
  const { el, render } = mount()
  await render(<Stage title="Раунд" label="Вопрос" seconds={seconds} total={300}>Текст</Stage>)
  const timer = el.querySelector('[role=timer]')
  expect(timer?.textContent).toBe(String(seconds))
  expect(timer?.getAttribute('aria-label')).toBe(seconds + ' сек')
  expect(el.querySelectorAll('.th-spill, .th-fillLight')).toHaveLength(2)
})

it.each([0, 1, 5, 12])('один таймер на экране «Отвечайте» и прогресс команд (%i)', async count => {
  const { el, render } = mount()
  await render(<AnswerTimeStage num={1} startedAt={new Date().toISOString()} seconds={52} entries={teams(count)}/>)
  expect(el.querySelectorAll('[role=timer]')).toHaveLength(1)
  expect(el.querySelector('.th-watch')).toBeNull()
  expect(el.textContent?.match(/Отвечайте/g)).toHaveLength(1)
  expect(el.querySelector('[role=timer]')?.textContent).toBe('52')
  expect(el.querySelectorAll('li')).toHaveLength(Math.min(10, count))
  if (count) expect(el.querySelector('li')?.textContent).toContain('7/10')
  else expect(el.querySelector('ul')).toBeNull()
  act(() => { vi.advanceTimersByTime(6000) })
  expect(el.querySelector('[role=timer]')?.textContent).toBe('46')
  if (count > 10) expect(el.querySelector('li')?.textContent).toContain('Команда 11')
})

it.each([1, 5, 15])('таблица не выдаёт предположение за результат проверки (%i)', async count => {
  const { el, render } = mount()
  const entries = teams(count)
  entries[0] = { name: 'Длинное имя команды', text: 'Б', ok: true }
  if (count >= 3) entries[1].ok = false
  await render(<Cast entries={entries}/>)
  expect(el.querySelectorAll('tbody tr')).toHaveLength(Math.min(count, 7))
  expect(el.querySelector('th[scope=row]')?.textContent).toBe(entries[0].name)
  expect(el.querySelector('td')?.textContent).toBe('Б')
  expect(el.querySelector('td[data-correct=true]')?.textContent).toBe('✓')
  if (count >= 3) {
    expect(el.querySelector('td[data-correct=false]')?.textContent).toBe('✗')
    expect(el.querySelector('td[aria-label="Не проверено"]')?.textContent).toBe('')
  }
})

it('не обрезает длинный ответ, смена вердикта не перезапускает перелистывание', async () => {
  const { el, render } = mount()
  const entries = teams(5)
  entries[0].text = 'Неразрывный'.repeat(20)
  await render(<Cast entries={entries}/>)
  expect(el.querySelector('td')?.textContent).toBe(entries[0].text)
  expect(el.querySelector('small')?.textContent).toBe('1 / 2')
  act(() => { vi.advanceTimersByTime(5000) })
  await render(<Cast entries={entries.map(r => ({ ...r, ok: true }))}/>)
  act(() => { vi.advanceTimersByTime(1000) })
  expect(el.querySelector('small')?.textContent).toBe('2 / 2')
  expect(el.querySelectorAll('tbody tr')).toHaveLength(2)
  act(() => { vi.advanceTimersByTime(6000) })
  expect(el.querySelector('td')?.textContent).toBe(entries[0].text)
})

it('вверх уходят три неверные плитки, остаются буква, ответ и авторская заметка', async () => {
  const { el, render } = mount()
  const choices = ['Рим', 'Париж', 'Стамбул', 'Москва'].map((text, i) => ({ key: 'АБВГ'[i], text }))
  const q = { question_text: 'Город на двух континентах', answer_note: 'По обе стороны Босфора',
    answer: { mode: 'choice', choices, correct_choice: 'В', display: 'В — Стамбул' } } as Question
  await render(<Hanging q={q} shown={false} />)
  expect(el.querySelectorAll('[data-motion="drop"]')).toHaveLength(4)
  expect(el.querySelector('.th-footnote')).toBeNull()
  await render(<Hanging q={q} shown />)
  expect(el.querySelectorAll('[data-motion="lift"][aria-hidden="true"]')).toHaveLength(3)
  expect(el.querySelector('[data-motion="lit"]')?.getAttribute('data-key')).toBe('В')
  expect(el.querySelector('.th-footnote')?.textContent).toBe('По обе стороны Босфора')
  expect(el.textContent?.match(/Стамбул/g)).toHaveLength(1)
})
