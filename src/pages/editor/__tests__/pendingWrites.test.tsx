// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { LoadedPack } from '../../../lib/packLoader'
import type { EditorUser } from '../../../lib/auth'
import { usePackOptions } from '../usePackOptions'
import { AddRound } from '../AddRound'
import { PackList } from '../PackList'

const ops = vi.hoisted(() => ({ renamePack: vi.fn(), createRound: vi.fn(), createPack: vi.fn(), duplicatePack: vi.fn() }))
vi.mock('../../../lib/editorApi', () => ops)
vi.mock('../../../components/OwnerHealth', () => ({ OwnerHealth: () => null }))

function type(input: HTMLInputElement, value: string) {
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

it('названия записываются по очереди, запоздалый результат не заменяет свежий ввод', async () => {
  const { render } = mount()
  let actions!: ReturnType<typeof usePackOptions>
  function Settings({ name }: { name: string }) {
    actions = usePackOptions({ id: 'p', name } as LoadedPack, false, async () => {})
    return null
  }
  let finish!: () => void
  ops.renamePack.mockImplementationOnce(() => new Promise<void>(resolve => { finish = resolve }))
  await render(<Settings name="Исходный" />)
  act(() => actions.setNameDraft('А'))
  act(() => actions.saveName())
  act(() => actions.setNameDraft('Б'))
  act(() => { actions.saveName(); actions.saveName() })
  act(() => actions.setNameDraft('В'))
  await render(<Settings name="А" />)
  expect(ops.renamePack).toHaveBeenCalledTimes(1)
  await act(async () => { finish(); await actions.renameP.current })
  expect(ops.renamePack.mock.calls).toEqual([['p', 'А'], ['p', 'Б']])
  expect(actions.nameDraft).toBe('В')
})

it('пока записывается раунд, Escape и фон не закрывают окно, повторная отправка игнорируется', async () => {
  const { render, el } = mount()
  const done = vi.fn()
  let finish!: () => void
  ops.createRound.mockImplementationOnce(() => new Promise<void>(resolve => { finish = resolve }))
  await render(<AddRound isBank={false} packId="p" nextPos={1} onDone={done} />)
  type(el.querySelector('input')!, 'Название')
  const submit = el.querySelector<HTMLButtonElement>('.ed-modal-foot button')!
  act(() => { submit.click(); submit.click() })
  act(() => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    el.querySelector('.ed-modal-bd')!.dispatchEvent(new Event('pointerdown', { bubbles: true }))
  })
  expect(ops.createRound).toHaveBeenCalledTimes(1)
  expect(done).not.toHaveBeenCalled()
  await act(async () => { finish() })
  expect(done.mock.calls).toEqual([[true]])
})

it('создание пакета не переключает экран после ухода со списка', async () => {
  const { render, el } = mount()
  const open = vi.fn()
  let finish!: () => void
  ops.createPack.mockImplementationOnce(() => new Promise(resolve => { finish = () => resolve({ id: 'late' }) }))
  await render(<PackList user={{ role: 'editor' } as EditorUser} listState="ready" items={[]}
    onOpen={open} onChanged={vi.fn()} onEditors={vi.fn()} onLogout={vi.fn()} />)
  const click = () => act(() => el.querySelector<HTMLButtonElement>('.ed-newpack .pri')!.click())
  click()
  type(el.querySelector<HTMLInputElement>('[aria-label="Название нового пакета"]')!, 'Пакет')
  click()
  expect(ops.createPack).toHaveBeenCalledTimes(1)
  await render(null)
  await act(async () => { finish() })
  expect(open).not.toHaveBeenCalled()
})

it('при обрыве связи после дублирования перечитывает список и не повторяет запись', async () => {
  const { render, el } = mount()
  const changed = vi.fn()
  const alert = vi.spyOn(window, 'alert').mockImplementation(() => {})
  const pack = { id: 'p', name: 'Пакет', status: 'draft' } as LoadedPack
  try {
    ops.duplicatePack.mockRejectedValueOnce(new Error('private-detail'))
    await render(<PackList user={{ role: 'editor' } as EditorUser} listState="ready"
      items={[{ pack, rounds: 1, plays: 0, bankQuestions: null, bankRubrics: null }]}
      onOpen={vi.fn()} onChanged={changed} onEditors={vi.fn()} onLogout={vi.fn()} />)
    const button = el.querySelector<HTMLButtonElement>('[aria-label="Дублировать пакет"]')!
    await act(async () => { button.click(); button.click() })
    expect(ops.duplicatePack.mock.calls).toEqual([['p']])
    expect(changed).toHaveBeenCalledTimes(1)
    expect(alert).toHaveBeenCalledWith(expect.stringContaining('список пакетов'))
    expect(alert.mock.calls.flat().join(' ')).not.toContain('private-detail')
  } finally { alert.mockRestore() }
})
