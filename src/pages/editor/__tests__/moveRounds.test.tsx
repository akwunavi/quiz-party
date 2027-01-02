// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { swapRounds } from '../../../lib/editorApi'
import { MoveConflict, MoveUnavailable, moveQuestions, moveRounds } from '../../../lib/moveRounds'
import type { LoadedPack } from '../../../lib/roundMeta'
import { RoundTiles } from '../RoundTiles'

const rpc = vi.hoisted(() => vi.fn())
vi.mock('../../../lib/supabase', () => ({ supabase: { rpc } }))
vi.mock('../../../lib/editorApi', () => ({ swapRounds: vi.fn() }))

const items = [{ id: 'a', position: 1 }, { id: 'b', position: 4 }, { id: 'c', position: 9 }]
const pack = { id: 'p', rounds: items.map(r => ({
  ...r, pack_id: 'p', mechanic: 'standard', title_lines: [r.id], questions: [], settings: {}, timer_seconds: 30,
})) } as unknown as LoadedPack
const view = (reload: () => void) => <RoundTiles pack={pack} locked={false} problems={null}
  mechShort={{}} onOpen={vi.fn()} onChanged={reload} />

beforeEach(() => {
  vi.resetAllMocks()
  rpc.mockResolvedValue({ data: 'saved', error: null })
})

it('видимые треки передаются с исходными позициями, повтор подтверждается', async () => {
  rpc.mockResolvedValue({ data: 'unchanged', error: null })
  await moveQuestions('r', items, 2, 0)
  expect(rpc).toHaveBeenCalledTimes(1)
  expect(rpc).toHaveBeenCalledWith('move_editor_items', {
    p_kind: 'question', p_parent_id: 'r', p_ids: ['a','b','c'], p_positions: [1,4,9], p_from: 2, p_to: 0,
  })
})

it('на месте и при неверных индексах ничего не пишет', async () => {
  await moveRounds('p', items, 1, 1)
  await expect(moveRounds('p', items, 0, 3)).rejects.toBeInstanceOf(MoveConflict)
  await expect(moveQuestions('r', items, -1, 0)).rejects.toBeInstanceOf(MoveConflict)
  expect(rpc).not.toHaveBeenCalled()
})

it('конфликт, старый сервер и пустой ответ не дают ложного подтверждения', async () => {
  rpc.mockResolvedValueOnce({ data: 'conflict' })
    .mockResolvedValueOnce({ error: { code: 'PGRST202' } }).mockResolvedValueOnce({ data: null })
  await expect(moveRounds('p', items, 0, 2)).rejects.toBeInstanceOf(MoveConflict)
  await expect(moveQuestions('r', items, 0, 2)).rejects.toBeInstanceOf(MoveUnavailable)
  await expect(moveRounds('p', items, 0, 2)).rejects.toThrow('не подтверждено')
  expect(rpc).toHaveBeenCalledTimes(3)
  expect(swapRounds).not.toHaveBeenCalled()
})

it('при обрыве после нажатия стрелки перечитывает порядок и показывает ошибку', async () => {
  const { render, el } = mount()
  const reload = vi.fn()
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => { cb(0); return 1 })
  vi.mocked(swapRounds).mockRejectedValueOnce(new Error('offline'))
  await render(view(reload))
  const down = el.querySelector<HTMLButtonElement>('[aria-label^="Раунд ниже"]')!
  await act(async () => { down.click(); down.click() })
  expect(swapRounds).toHaveBeenCalledTimes(1)
  expect(reload).toHaveBeenCalledTimes(1)
  expect(el.querySelector('[role=alert]')?.textContent).toContain('Не удалось')
  expect(rpc).not.toHaveBeenCalled()
})

it('перетаскивание через несколько раундов вызывает одну RPC даже при конфликте', async () => {
  const { render, el } = mount()
  const reload = vi.fn()
  rpc.mockResolvedValue({ data: 'conflict' })
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => window.setTimeout(() => cb(0), 0))
  vi.stubGlobal('cancelAnimationFrame', (id: number) => window.clearTimeout(id))
  await render(view(reload))
  const rows = el.querySelectorAll<HTMLElement>('.ed-round-row')
  rows.forEach((row, i) => {
    row.getBoundingClientRect = () => ({ left: 0, right: 100, top: 100 * i, bottom: 100 * i + 90 } as DOMRect)
  })
  const pointer = (type: string, clientY: number) => Object.assign(
    new MouseEvent(type, { bubbles: true, clientX: 50, clientY }), { pointerType: 'mouse', pointerId: 7 })
  await act(async () => {
    rows[0].dispatchEvent(pointer('pointerdown', 40))
    window.dispatchEvent(pointer('pointermove', 240))
    window.dispatchEvent(pointer('pointerup', 240))
    await new Promise(resolve => window.setTimeout(resolve, 70))
  })
  expect(rpc).toHaveBeenCalledTimes(1)
  expect(rpc).toHaveBeenCalledWith('move_editor_items', {
    p_kind: 'round', p_parent_id: 'p', p_ids: ['a','b','c'], p_positions: [1,4,9], p_from: 0, p_to: 2,
  })
  expect(swapRounds).not.toHaveBeenCalled()
  expect(reload).toHaveBeenCalledTimes(1)
  expect(el.querySelector('[role=alert]')?.textContent).toContain('изменился')
})
