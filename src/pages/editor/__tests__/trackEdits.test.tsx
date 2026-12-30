// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { Question } from '../../../types/quiz'
import { useTrackEdits } from '../useTrackEdits'

const save = vi.hoisted(() => vi.fn())
vi.mock('../../../lib/questionSave', () => ({ saveQuestionDraft: save }))

it('второе поле опирается на подтверждённый ответ того же трека', async () => {
  const view = mount()
  const reload = vi.fn()
  let api!: ReturnType<typeof useTrackEdits>
  const source = { id: 'one', round_id: 'r', answer: { mode: 'free_text', correct: 'А', display: 'А' } } as Question
  function Editor() {
    api = useTrackEdits('p', reload)
    return <span>{api.error}</span>
  }
  await view.render(<Editor />)
  save.mockResolvedValue('saved')
  await act(async () => {
    api.patchQ(source, { answer: { mode: 'free_text', correct: 'Б', display: 'Б' } })
    api.patchQ(source, base => ({
      answer: { ...base.answer, accept: ['В'] } as Question['answer'],
    }))
  })
  expect(save).toHaveBeenCalledTimes(2)
  expect(save.mock.calls[1][1]).toEqual(save.mock.calls[0][2])
  expect(save.mock.calls[1][2].answer).toMatchObject({ correct: 'Б', accept: ['В'] })
  expect(reload).toHaveBeenCalledTimes(1)
  save.mockResolvedValueOnce('conflict')
  await act(async () => {
    api.patchQ(source, { question_text: 'Новый текст' })
    api.patchQ(source, { question_text: 'Ещё правка' })
  })
  expect(save).toHaveBeenCalledTimes(3)
  expect(view.el.textContent).toContain('Не удалось подтвердить')
  expect(reload).toHaveBeenCalledTimes(1)
})
