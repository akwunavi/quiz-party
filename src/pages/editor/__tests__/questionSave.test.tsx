// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { LoadedPack, LoadedRound } from '../../../lib/packLoader'
import type { Question } from '../../../types/quiz'
import { QuestionForm } from '../QuestionForm'

const io = vi.hoisted(() => ({ rpc: vi.fn(), log: vi.fn(), upload: vi.fn() }))
vi.mock('../../../lib/supabase', () => ({ supabase: { rpc: io.rpc } }))
vi.mock('../../../lib/editorApi', () => ({ log: io.log }))
vi.mock('../../../lib/mediaUpload', () => ({ uploadMedia: io.upload }))
vi.mock('../../../lib/media', () => ({ mediaUrl: String, normalizeMediaLink: (url: string) => url }))
vi.mock('../AiReview', () => ({ AiQuestionReview: () => null }))

const original: Question = {
  id: 'q', round_id: 'r', position: 0, question_text: 'Вопрос',
  answer: { mode: 'free_text', correct: 'Ответ', display: 'Ответ' },
  media: {}, service: { layout: { question: {} } }, answer_note: null, is_final_question: false,
  status: 'ready', hidden: false, played_at: null,
}
const pack = { id: 'p', theme: 'classic' } as LoadedPack
beforeEach(() => {
  vi.resetAllMocks()
  io.log.mockResolvedValue(undefined)
  io.rpc.mockResolvedValue({ data: 'saved' })
})

async function open() {
  const view = mount()
  const back = vi.fn(), changed = vi.fn(), protect = vi.fn()
  const render = (row = original) => {
    const round = { id: 'r', mechanic: 'standard', questions: [row], title_lines: ['Вопросы'] } as LoadedRound
    return view.render(<QuestionForm pack={pack} round={round} qIdx={0}
      onChanged={changed} onBack={back} onProtect={protect} />)
  }
  await render()
  const area = view.el.querySelector('textarea')!
  const button = view.el.querySelector<HTMLButtonElement>('.qm-foot .save')!
  const save = () => act(async () => { button.click() })
  const type = (value: string) => act(async () => {
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(area, value)
    area.dispatchEvent(new Event('input', { bubbles: true }))
  })
  return { ...view, render, area, button, type, save, back, changed, protect }
}

it('чужая правка при обновлении пакета не подменяет исходный снимок и свой текст', async () => {
  const v = await open()
  await v.type('Моя правка')
  await v.render({ ...original, question_text: 'Чужая правка' })
  io.rpc.mockResolvedValueOnce({ data: 'conflict' })
  await v.save()
  expect(io.rpc).toHaveBeenCalledWith('save_editor_question', expect.objectContaining({
    p_pack_id: 'p', p_round_id: 'r', p_question_id: 'q',
    p_expected: expect.objectContaining({ question_text: 'Вопрос' }),
    p_draft: expect.objectContaining({ question_text: 'Моя правка', service: {} }),
  }))
  const fields = io.rpc.mock.calls[0][1].p_draft
  expect(fields).not.toHaveProperty('played_at')
  expect(fields).not.toHaveProperty('position')
  expect(v.area.value).toBe('Моя правка')
  expect(v.el.querySelector('[role=alert]')?.textContent).toContain('изменён')
  expect(v.protect).toHaveBeenLastCalledWith(true)
  expect(v.back).not.toHaveBeenCalled()
  expect(io.log).not.toHaveBeenCalled()
})

it('двойное нажатие и набор текста во время сохранения не закрывают новую правку', async () => {
  let finish!: () => void
  io.rpc.mockImplementationOnce(() => new Promise(resolve => { finish = () => resolve({ data: 'saved' }) }))
  const v = await open()
  await v.type('Первая')
  await act(async () => { v.button.click(); v.button.click() })
  expect(io.rpc).toHaveBeenCalledTimes(1)
  await v.type('Вторая')
  await act(async () => { finish() })
  expect(v.area.value).toBe('Вторая')
  expect(v.back).not.toHaveBeenCalled()
  await v.save()
  expect(io.rpc.mock.calls[1][1].p_expected.question_text).toBe('Первая')
  expect(io.rpc.mock.calls[1][1].p_draft.question_text).toBe('Вторая')
  expect(v.back).toHaveBeenCalledTimes(1)
})

it('после потери подтверждения повтор узнаёт уже записанное и не дублирует запись в журнале', async () => {
  io.rpc.mockRejectedValueOnce(Error('offline')).mockResolvedValueOnce({ data: 'unchanged' })
  const v = await open()
  await v.type('Сохранить')
  await v.save()
  expect(v.back).not.toHaveBeenCalled()
  expect(v.area.value).toBe('Сохранить')
  await v.save()
  expect(io.rpc.mock.calls[0][1]).toEqual(io.rpc.mock.calls[1][1])
  expect(io.log).not.toHaveBeenCalled()
  expect(v.back).toHaveBeenCalledTimes(1)
})

it('если подтверждение потеряно и автор продолжил работу, второй допустимый снимок его собственный', async () => {
  io.rpc.mockRejectedValueOnce(Error('offline')).mockResolvedValueOnce({ data: 'conflict' })
  const v = await open()
  await v.type('Первая')
  await v.save()
  await v.type('Вторая')
  await v.save()
  expect(io.rpc.mock.calls[2][1].p_expected).toEqual(io.rpc.mock.calls[0][1].p_draft)
  expect(io.rpc.mock.calls[2][1].p_draft.question_text).toBe('Вторая')
  expect(v.back).toHaveBeenCalledTimes(1)
})

it('без RPC не отправляет запасной PATCH и не теряет черновик', async () => {
  io.rpc.mockResolvedValueOnce({ error: { code: 'PGRST202' } })
  const v = await open()
  await v.type('Правка')
  await v.save()
  expect(v.el.querySelector('[role=alert]')?.textContent).toContain('сервера')
  expect(v.area.value).toBe('Правка')
  expect(v.back).not.toHaveBeenCalled()
  expect(v.button.disabled).toBe(false)
})

it('медиа вопроса и ответа могут загрузиться в обратном порядке', async () => {
  const v = await open()
  const files = v.el.querySelectorAll<HTMLInputElement>('input[type=file]')
  let finish!: () => void
  io.upload.mockImplementationOnce(() => new Promise(resolve => { finish = () => resolve('q.png') }))
    .mockResolvedValueOnce('a.png')
  const pick = (el: HTMLInputElement, name: string) => act(async () => {
    Object.defineProperty(el, 'files', { value: [new File(['test'], name)] })
    el.dispatchEvent(new Event('change', { bubbles: true }))
  })
  await pick(files[0], 'q.png')
  await pick(files[files.length - 1], 'a.png')
  expect(v.button.disabled).toBe(true)
  await act(async () => { finish() })
  expect(v.button.disabled).toBe(false)
  await v.save()
  expect(io.rpc.mock.calls[0][1].p_draft.media).toEqual({ question: ['q.png'], answer: ['a.png'] })
})

it('нельзя занять одно место файлом и ссылкой, пока проверяется адрес', async () => {
  let finish!: () => void
  vi.stubGlobal('fetch', vi.fn(() => new Promise(resolve => { finish = () => resolve({ status: 200 }) })))
  const v = await open()
  const slot = v.el.querySelector('.media-slot')!
  act(() => slot.querySelector<HTMLButtonElement>('.media-link-toggle')!.click())
  const address = slot.querySelector<HTMLInputElement>('.media-link input')!
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(address, 'https://example.org/photo.png')
    address.dispatchEvent(new Event('input', { bubbles: true }))
  })
  act(() => slot.querySelector<HTMLButtonElement>('.media-link button')!.click())
  expect(address.disabled).toBe(true)
  expect(slot.querySelector<HTMLInputElement>('input[type=file]')!.disabled).toBe(true)
  expect(v.button.disabled).toBe(true)
  await act(async () => { finish() })
  expect(v.button.disabled).toBe(false)
  await v.save()
  expect(io.rpc.mock.calls[0][1].p_draft.media.question).toEqual(['https://example.org/photo.png'])
})
