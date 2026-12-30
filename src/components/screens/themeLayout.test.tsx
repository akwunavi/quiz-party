// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { THEME_KEYS, type Question } from '../../types/quiz'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import { sceneAreaCss, themeHasLayoutArea } from '../../lib/layoutArea'
import { answerLayoutUnsupportedReason, layoutUnsupportedReason } from '../../lib/layoutRects'
import { AnswerScreen, TheatreAnswerStage } from './AnswerScreen'
import { QuestionScreen } from './QuestionScreen'

// Единственная старая тема без ручной компоновки имеет отдельную сцену.
// Все новые ключи проверяем на реальных компонентах проектора.
const themes = THEME_KEYS.filter(key => key !== 'enchanted_forest')
afterEach(() => vi.unstubAllGlobals())

function fixture(theme: LoadedPack['theme']) {
  Object.defineProperty(document, 'fonts', { configurable: true, value: new EventTarget() })
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} unobserve() {} })
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
  const rects = (x: number) => ({ v: 2, imgs: [], images: [], text: { x, y: 0.2, w: 0.4, h: 0.3 } })
  const q: Question = {
    round_id: 'r', position: 0, hidden: false, status: 'ready', is_final_question: false, answer_note: null,
    id: 'one', question_text: 'Сколько сторон у квадрата?', media: { question: [] },
    answer: { mode: 'free_text', correct: '4', display: 'Четыре' },
    service: { layout: { question: rects(0.1), answer: rects(0.5) } },
  }
  const round: LoadedRound = { pack_id: 'p', rules_audio: null, off_scoreboard: false,
    answers_reveal: 'after_round', status: 'ready', meta_line_override: null, id: 'r', position: 0, mechanic: 'standard', title_lines: ['Вопросы'], settings: {},
    rules: [], timer_seconds: 30, questions: [q] }
  const pack: LoadedPack = { id: 'p', name: 'Проба', theme, settings: {}, rounds: [round],
    status: 'ready', created_at: '', updated_at: '' }
  return { pack, round, q }
}

it.each(themes)('%s · обычный вопрос и ответ показывают разные сохранённые рамки', theme => {
  const { pack, round, q } = fixture(theme)
  expect(themeHasLayoutArea(theme)).toBe(true)
  expect(sceneAreaCss(theme)).not.toBeNull()
  expect(layoutUnsupportedReason(theme, round.mechanic, q)).toBeNull()
  expect(answerLayoutUnsupportedReason(theme, round.mechanic, q)).toBeNull()
  const el = document.createElement('div')
  document.body.append(el)
  const root = createRoot(el)
  const left = () => el.querySelector<HTMLElement>('[data-lay="text"]')?.style.left
  try {
    flushSync(() => root.render(<QuestionScreen pack={pack} round={round} roundIdx={0} q={q}
      qIndex={0} qCount={1} timeLow={false} reveal={false} timerRunning={false} />))
    expect(left()).toBe('10%')
    flushSync(() => root.render(<AnswerScreen pack={pack} round={round} roundIdx={0} q={q}
      step={0} total={1} paper={false} rows={[]} teamOf={() => undefined} checked
      revealLive={false} shownOf={() => null} actions={null} final />))
    expect(left()).toBe('50%')
  } finally { root.unmount(); el.remove() }
})

it.each(['classic', 'potter', 'new_year'] as const)('%s · при смене сетки сохраняются рамка и подписи вариантов', theme => {
  const { pack, round, q } = fixture(theme)
  const el = document.createElement('div')
  document.body.append(el)
  const root = createRoot(el)
  const files = ['https://example.test/one.webp', 'https://example.test/two.jpg']
  const draw = (question: Question) => flushSync(() =>
    root.render(<QuestionScreen pack={pack} round={round} roundIdx={0} q={question}
      qIndex={0} qCount={1} timeLow reveal={false} timerRunning={false} />))
  const frame = theme === 'classic' ? '.cyber-frame' : theme === 'potter' ? '.mg-frame' : '.q-frame.low'
  const base = { ...q, service: {}, media: { question: files, scale: 75 } }
  try {
    draw(base)
    expect(el.querySelectorAll(`.q-split > ${frame} > .q-text`)).toHaveLength(1)
    expect(el.querySelectorAll('.q-split > .q-media-grid.split-pair img')).toHaveLength(2)
    draw({ ...base, answer: { mode: 'choice', display: 'Б', correct_choice: 'Б',
      choices: [{ key: 'А', text: '' }, { key: 'Б', text: 'Второй' }] } })
    expect(el.querySelector('.q-split')).toBeNull()
    expect(el.querySelectorAll(`${frame} > .q-text`)).toHaveLength(1)
    expect(Array.from(el.querySelectorAll('.ia-key'), node => node.textContent)).toEqual(['А', 'Б'])
    expect(el.querySelectorAll('.ia-text')).toHaveLength(1)
    expect(el.querySelector('.ia-text')?.textContent).toBe('Второй')
    expect(el.querySelectorAll('.cf-scan')).toHaveLength(theme === 'classic' ? 1 : 0)
    expect(el.querySelectorAll('.icicles')).toHaveLength(theme === 'new_year' ? 1 : 0)
    draw({ ...base, media: { question: files, hidden: true } })
    expect(el.querySelector('.q-media-grid, .img-answers')).toBeNull()
  } finally { root.unmount(); el.remove() }
})

it('«Театр» · до раскрытия и на бланках ответы команд не попадают в разметку', () => {
  const { round, q } = fixture('theatre')
  const rows = [{ id: 'a', team_id: 't', game_id: 'g', question_ref: 'q-one', round_number: 0,
    answer_text: 'Наш ответ', stake: null, is_correct: null, updated_at: '' }]
  const teamOf = vi.fn(() => ({ id: 't', name: 'Команда', color: '#333' }))
  const shownOf = vi.fn(() => false)
  const el = document.createElement('div')
  document.body.append(el)
  const root = createRoot(el)
  const draw = (shown: boolean, checked: boolean, paper = false) => flushSync(() =>
    root.render(<TheatreAnswerStage q={{ ...q, service: {} }} round={round} step={0} total={2}
      title="Особая тема" shown={shown} paper={paper} checked={checked} rows={rows}
      teamOf={teamOf} shownOf={shownOf} />))
  try {
    draw(false, false)
    expect(el.querySelector('.th-act')?.textContent).toBe('Особая тема')
    expect(el.querySelector('.th-ticket')?.textContent).toBe('Вопрос 1 из 2')
    expect(el.textContent).not.toContain('Наш ответ')
    expect(el.textContent).not.toContain('Четыре')
    draw(true, true, true)
    expect(el.textContent).toContain('Четыре')
    expect(el.textContent).not.toContain('Наш ответ')
    expect(teamOf).not.toHaveBeenCalled()
    draw(true, false)
    expect(el.querySelector('.th-question-cast')?.textContent).toContain('Наш ответ')
    expect(shownOf).not.toHaveBeenCalled()
    draw(true, true)
    expect(el.querySelector('.th-question-cast td[data-correct="false"]')?.textContent).toBe('✗')
  } finally { root.unmount(); el.remove() }
})
