// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { THEME_KEYS, type Question } from '../../types/quiz'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import { sceneAreaCss, themeHasLayoutArea } from '../../lib/layoutArea'
import { answerLayoutUnsupportedReason, layoutUnsupportedReason } from '../../lib/layoutRects'
import { AnswerScreen } from './AnswerScreen'
import { QuestionScreen } from './QuestionScreen'

// Единственная старая тема без ручной компоновки имеет отдельную сцену.
// Все новые ключи проверяем на реальных компонентах проектора.
const themes = THEME_KEYS.filter(key => key !== 'enchanted_forest')
afterEach(() => vi.unstubAllGlobals())

it.each(themes)('%s · обычный вопрос и ответ показывают разные сохранённые рамки', theme => {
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
