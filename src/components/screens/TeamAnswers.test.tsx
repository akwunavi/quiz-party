import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'
import type { Answer } from '../../types/quiz'
import { TeamAnswers } from './TeamAnswers'

vi.mock('../../hooks/useFitText', () => ({ useFitText: () => ({ current: null }) }))

const first: Answer = {
  id: '1', team_id: 'b', game_id: 'g', question_ref: 'q-1', round_number: 0,
  answer_text: 'Париж', stake: 3, is_correct: false, updated_at: '',
}
const rows = [first, { ...first, id: '2', team_id: 'a', answer_text: 'Рим', stake: 0, is_correct: true }]
const teamOf = (id: string) => ({ id, name: id === 'b' ? 'Киты' : 'Аисты', color: '#123456' })

it.each([false, true])('скрытие, задержка и вердикты в порядке поступления (Книга %s)', isBook => {
  const shownOf = vi.fn((a: Answer) => a.is_correct)
  const props = { rows, isBook, teamOf, shownOf }
  const hidden = renderToStaticMarkup(<TeamAnswers {...props} revealed={false} checked />)
  expect(hidden).toContain('ОТВЕТИЛИ: 2')
  expect(hidden.match(/• • •/g)).toHaveLength(2)
  expect(hidden).not.toMatch(/Париж|Рим|✓|✗/)
  expect(hidden).toContain(' · 3')
  expect(hidden).not.toContain(' · 0')
  const waiting = renderToStaticMarkup(<TeamAnswers {...props} checked={false} />)
  expect(waiting).toMatch(/Париж.*Рим/)
  expect(waiting).not.toMatch(/✓|✗/)
  expect(shownOf).not.toHaveBeenCalled()
  const done = renderToStaticMarkup(<TeamAnswers {...props} checked />)
  expect(done).toMatch(/ОТВЕТЫ КОМАНД.*Париж.*✗.*Рим.*✓/)
  expect(shownOf).toHaveBeenCalledTimes(2)
})

it('в «3 попытках» номер фазы не становится ставкой', () => {
  const html = renderToStaticMarkup(<TeamAnswers rows={rows} isBook={false} teamOf={teamOf}
    shownOf={() => null} checked showStake={false} />)
  expect(html).toContain('Париж')
  expect(html).not.toMatch(/ · 3|✓|✗/)
})

it('пустая колонка до раскрытия', () => {
  const html = renderToStaticMarkup(<TeamAnswers rows={[]} isBook={false} teamOf={teamOf}
    shownOf={() => null} revealed={false} checked={false} />)
  expect(html).toMatch(/data-n="0".*ОТВЕТИЛИ: 0.*нет ответов/)
})
