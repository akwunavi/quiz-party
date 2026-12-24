// @vitest-environment jsdom
import { act, type ComponentProps } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { RatingsBody } from '../RatingsBody'

const query = vi.hoisted(() => vi.fn())
vi.mock('../../../lib/supabase', () => ({ supabase: { from: () => ({ select: () => ({ eq: () => ({
  order() { return this }, range: query,
}) }) }) } }))
function screen(id: string) {
  const props = { pack: { rounds: [
    { title_lines: ['Вводная'], off_scoreboard: true, questions: [] },
    { title_lines: ['Города'], questions: [] },
  ] }, gameState: { game_id: id } } as unknown as ComponentProps<typeof RatingsBody>
  return <RatingsBody {...props} />
}
it('ошибка, повтор и смена игры не смешиваются с пустым ответом', async () => {
  const { render, el } = mount()
  query.mockResolvedValueOnce({ error: Error('offline') }).mockResolvedValueOnce({ count: 2, data: [
    { round_number: 0, question_ref: 'q-0', rating: 7 }, { round_number: 1, question_ref: 'q-1', rating: 9 },
  ] }).mockResolvedValueOnce({ count: 0, data: [] })
  await render(screen('one'))
  expect(el.textContent).toContain('Не удалось загрузить')
  expect(el.textContent).not.toContain('оценок пока нет')
  await act(async () => { el.querySelector('button')!.click() })
  expect(el.textContent).toContain('Вне зачёта Вводная')
  expect(el.textContent).toContain('Р1 Города')
  await render(screen('two'))
  expect(el.textContent).toContain('оценок пока нет')
  expect(el.textContent).not.toContain('Города')
})
