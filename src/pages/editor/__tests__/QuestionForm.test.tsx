// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { LoadedPack } from '../../../lib/packLoader'
import { QuestionForm } from '../QuestionForm'

const mocks = vi.hoisted(() => ({ update: vi.fn(), upload: vi.fn() }))
vi.mock('../../../lib/editorApi', () => ({ updateQuestion: mocks.update }))
vi.mock('../../../lib/layoutStore', () => ({ serviceForFormSave: async (_: string, value: unknown) => value }))
vi.mock('../../../lib/mediaUpload', () => ({ uploadMedia: mocks.upload }))
vi.mock('../../../lib/media', () => ({ mediaUrl: (path: string) => path, normalizeMediaLink: (path: string) => path }))
vi.mock('../AiReview', () => ({ AiQuestionReview: () => null }))

const pack = { id: 'p', theme: 'classic', rounds: [{
  id: 'r', title_lines: ['Города'], mechanic: 'standard', settings: {}, timer_seconds: 30,
  questions: [{ id: 'q', hidden: false, played_at: null, question_text: 'Город', answer: { mode: 'free_text', correct: 'Париж', display: 'Париж' },
    media: {}, service: {}, status: 'ready' }],
}] } as unknown as LoadedPack
const back = vi.fn()
let node: HTMLDivElement
let root: ReturnType<typeof createRoot>
beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.resetAllMocks()
  node = document.createElement('div')
  document.body.appendChild(node)
  root = createRoot(node)
})
afterEach(() => {
  act(() => root.unmount())
  node.remove()
  vi.unstubAllGlobals()
})
function open(readOnly = false) {
  act(() => root.render(<QuestionForm pack={pack} round={pack.rounds[0]} qIdx={0}
    onBack={back} onChanged={vi.fn()} readOnly={readOnly} />))
  return node.querySelector<HTMLButtonElement>('.qm-foot .save')!
}

it('сбой записи оставляет текст и позволяет повторить сохранение', async () => {
  const save = open()
  const input = node.querySelector('textarea')!
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(input, 'Столица Франции?')
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
  mocks.update.mockRejectedValueOnce(new Error('offline'))
  await act(async () => { save.click(); save.click() })
  expect(mocks.update).toHaveBeenCalledTimes(1)
  expect(node.textContent).toContain('Сохранение не подтверждено')
  expect(back).not.toHaveBeenCalled()
  expect(input.value).toBe('Столица Франции?')
  await act(async () => { save.click() })
  expect(mocks.update).toHaveBeenLastCalledWith('q', { question_text: 'Столица Франции?', status: 'ready' })
  expect(back).toHaveBeenCalledOnce()
})

it('просмотр не отправляет изменения', async () => {
  const save = open(true)
  expect(save.disabled).toBe(true)
  await act(async () => { save.click() })
  expect(mocks.update).not.toHaveBeenCalled()
})

it('два параллельных файла не стирают друг друга и до завершения нельзя сохранить', async () => {
  const save = open()
  const finish: Array<(path: string) => void> = []
  mocks.upload.mockImplementation(() => new Promise<string>(resolve => finish.push(resolve)))
  const inputs = node.querySelectorAll<HTMLInputElement>('input[type=file]')
  for (const input of [inputs[0], inputs[inputs.length - 1]]) {
    Object.defineProperty(input, 'files', { value: [new File(['test'], 'photo.jpg', { type: 'image/jpeg' })] })
    await act(async () => { input.dispatchEvent(new Event('change', { bubbles: true })) })
  }
  expect(finish).toHaveLength(2)
  await act(async () => { finish[1]('a.jpg') })
  expect(save.disabled).toBe(true)
  await act(async () => { finish[0]('q.jpg') })
  await act(async () => { save.click() })
  expect(mocks.update).toHaveBeenCalledWith('q', expect.objectContaining({
    media: expect.objectContaining({ question: ['q.jpg'], answer: ['a.jpg'] }),
  }))
})
