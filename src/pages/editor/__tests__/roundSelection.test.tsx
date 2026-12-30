// @vitest-environment jsdom
import { act, type ComponentProps } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { LoadedRound } from '../../../lib/packLoader'
import { RoundScreen } from '../RoundScreen'

const create = vi.hoisted(() => vi.fn())
vi.mock('../../../lib/supabase', () => ({ supabase: {} }))
vi.mock('../../../lib/editorApi', () => ({ createQuestion: create, defaultModeFor: () => 'free_text' }))
vi.mock('../AiReview', () => ({ AiRoundReview: () => null }))
vi.mock('../QuestionForm', () => ({
  MediaSlot: () => null,
  QuestionForm: ({ round, qIdx }: { round: LoadedRound; qIdx: number }) => <output>{round.questions[qIdx].id}</output>,
}))
vi.mock('../QuestionPreview', () => ({
  QuestionPreview: ({ round, qIndex }: { round: LoadedRound; qIndex: number }) =>
    <output>{round.questions[qIndex].id}</output>,
}))

function screen(...ids: string[]) {
  const questions = ids.map(id => ({
    id, hidden: id === 'hidden', question_text: id, answer: { mode: 'free_text', correct: id }, media: {},
  }))
  const props = {
    pack: { id: 'p', settings: {}, rounds: [{
      id: 'r', mechanic: 'standard', rules: [], questions, title_lines: ['Вопросы'], settings: {}, timer_seconds: 30,
    }] },
    user: { role: 'owner' }, roundIdx: 0, onBack: vi.fn(), onChanged: vi.fn(),
  } as unknown as ComponentProps<typeof RoundScreen>
  return <RoundScreen {...props} />
}

it('поздний ответ на создание не заменяет открытую форму, двойное нажатие пишет один раз', async () => {
  const { render, el } = mount()
  let done!: () => void
  create.mockImplementationOnce(() => new Promise(resolve => { done = () => resolve({ id: 'new' }) }))
  await render(screen('first'))
  const add = el.querySelector<HTMLButtonElement>('[aria-label="Добавить вопрос"]')!
  act(() => { add.click(); add.click() })
  expect(create).toHaveBeenCalledTimes(1)
  act(() => el.querySelector<HTMLButtonElement>('.ed-q-open')!.click())
  await act(async () => { done() })
  await render(screen('new', 'first'))
  expect(el.querySelector('output')?.textContent).toBe('first')
})

it('просмотр раунда начинает с видимого вопроса и не переключается после перестановки', async () => {
  const { render, el } = mount()
  await render(screen('hidden', 'first', 'second'))
  act(() => el.querySelector<HTMLButtonElement>('.ed-hd-eye')!.click())
  expect(el.querySelector('output')?.textContent).toBe('first')
  await render(screen('first', 'second', 'hidden'))
  expect(el.querySelector('output')?.textContent).toBe('first')
  await render(screen('second', 'hidden'))
  expect(el.querySelector('output')).toBeNull()
})
