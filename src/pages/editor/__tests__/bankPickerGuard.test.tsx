// @vitest-environment jsdom
import { act, type ComponentProps } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { bankKey } from '../../../lib/editorBank'
import { listBanks, prepareTransfer } from '../../../lib/editorApi'
import { loadPack, type LoadedPack } from '../../../lib/packLoader'
import { BankPicker } from '../BankPicker'

vi.mock('../../../lib/editorApi', () => ({
  listBanks: vi.fn(), prepareTransfer: vi.fn(), createRound: vi.fn(), getOrCreateBank: vi.fn(),
}))
vi.mock('../../../lib/packLoader', () => ({ loadPack: vi.fn() }))

const question = (id: string) => ({
  id, round_id: 'source', question_text: id, media: { question: ['one', 'two'] },
  answer: { mode: 'free_text' as const, correct: id, display: id },
})
const bank = {
  status: 'bank', id: 'library', created_by: 'editor',
  rounds: [{ id: 'source', title_lines: ['Рубрика'], mechanic: 'standard', questions: [question('one'), question('two')] }],
} as unknown as LoadedPack
const view = (questions: ReturnType<typeof question>[] = [], id = 'target') => {
  const props = {
    game: { id: 'game', created_by: 'editor' },
    user: { id: 'editor', role: 'editor' },
    round: { id, title_lines: ['Раунд'], mechanic: 'standard', questions },
    sendId: null, onClose: vi.fn(), onChanged: vi.fn(),
  } as unknown as ComponentProps<typeof BankPicker>
  return <BankPicker {...props} />
}
const options = () => document.querySelectorAll<HTMLInputElement>('.bank-dialog input[type="checkbox"]')
const move = () => document.querySelector<HTMLButtonElement>('.bank-dialog .bank-foot .save')!

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(listBanks).mockResolvedValue([bank])
  vi.mocked(loadPack).mockResolvedValue(bank)
})

it('после обновления прав содержимое приватной библиотеки не показывается', async () => {
  vi.mocked(loadPack).mockResolvedValueOnce({ ...bank, is_private: true })
  await mount().render(view())
  expect(options()).toHaveLength(0)
  expect(document.querySelector('.bank-dialog [role=alert]')).toBeTruthy()
})

it('совпадение после обновления раунда запрещает перенос и позволяет снять выбор', async () => {
  const { render } = mount()
  await render(view())
  act(() => options()[0].click())
  expect(move().disabled).toBe(false)
  await render(view([question('one')]))
  expect(move().disabled).toBe(true)
  act(() => options()[0].click())
  expect(options()[0].checked).toBe(false)
  expect(prepareTransfer).not.toHaveBeenCalled()
})

it('после смены раунда остаток пачки не отправляется и выбор сбрасывается', async () => {
  const { render } = mount()
  let finish!: () => void
  const pending = new Promise<void>(resolve => { finish = resolve })
  const transfer = vi.fn(() => pending)
  vi.mocked(prepareTransfer).mockResolvedValueOnce(transfer)
  await render(view())
  act(() => options()[0].click())
  act(() => options()[1].click())
  await act(async () => { move().click() })
  expect(transfer).toHaveBeenCalledTimes(1)
  await render(view([], 'other'))
  await act(async () => { finish() })
  expect(transfer).toHaveBeenCalledTimes(1)
  expect(move().disabled).toBe(true)
  expect(options()[0].checked).toBe(false)
})

it('порядок полей JSONB не создаёт дубликат, а порядок картинок значим', () => {
  const q = question('one')
  expect(bankKey(q)).toBe(bankKey({ ...q, answer: { correct: 'one', mode: 'free_text', display: 'one' } }))
  expect(bankKey(q)).not.toBe(bankKey({ ...q, media: { question: ['two', 'one'] } }))
})
