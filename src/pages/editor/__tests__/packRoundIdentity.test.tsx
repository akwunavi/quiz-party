// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import type { EditorUser } from '../../../lib/auth'
import type { LoadedPack } from '../../../lib/packLoader'
import { mount } from '../../../components/__tests__/mount'
import { PackScreen } from '../PackScreen'

const read = vi.hoisted(() => vi.fn())
const status = vi.hoisted(() => vi.fn())
vi.mock('../../../lib/packLoader', () => ({ loadPack: read }))
vi.mock('../../../lib/editorApi', () => ({ listPackPlays: async () => [], setPackStatus: status }))
vi.mock('../../../lib/mediaUpload', () => ({ packMediaSize: async () => 0 }))
vi.mock('../../../lib/duration', () => ({ estimateRoundMinutes: () => 0 }))
vi.mock('../../../lib/validate', () => ({ validatePack: () => [] }))
vi.mock('../PackSettings', () => ({
  PackSettings: ({ check }: { check: { run: () => Promise<void> } }) =>
    <button data-check onClick={() => void check.run()}>Проверить</button>,
}))
vi.mock('../AddRound', () => ({ AddRound: () => null }))
vi.mock('../RoundTiles', () => ({
  RoundTiles: ({ onOpen }: { onOpen: (index: number) => void }) =>
    <button data-open onClick={() => onOpen(0)}>Открыть первый раунд</button>,
}))
vi.mock('../RoundScreen', () => ({
  RoundScreen: ({ pack, roundIdx, onChanged, onDraft, detachedRound }: {
    pack: LoadedPack; roundIdx: number; onChanged: () => void; onDraft: (id: string | null) => void; detachedRound?: boolean
  }) => <>
    <button data-round onClick={onChanged}>{pack.rounds[roundIdx].id}</button>
    <button data-draft onClick={() => { onDraft(detachedRound ? null : pack.rounds[roundIdx].id); onChanged() }}>
      {detachedRound ? 'Копия' : 'Правки'}
    </button>
  </>,
}))

function pack(...ids: string[]) {
  return { id: 'p', name: 'Пакет', status: 'draft', theme: 'classic', rounds: ids.map(id => ({ id })) }
}

it('после чужой перестановки остаёмся в своём раунде, после удаления возвращаемся к списку', async () => {
  read.mockResolvedValueOnce(pack('first', 'second'))
      .mockResolvedValueOnce(pack('second', 'first'))
      .mockResolvedValueOnce(pack('second', 'third'))
  const { el, render } = mount()
  await render(<PackScreen packId="p" user={{ role: 'owner' } as EditorUser} onBack={vi.fn()} />)
  const click = (selector: string) => act(async () => { el.querySelector<HTMLButtonElement>(selector)!.click() })
  await click('[data-open]')
  expect(el.querySelector('[data-round]')?.textContent).toBe('first')
  await click('[data-round]')
  expect(el.querySelector('[data-round]')?.textContent).toBe('first')
  await click('[data-round]')
  expect(el.querySelector('[data-round]')).toBeNull()
  expect(el.querySelector('[data-open]')).not.toBeNull()
})

it('удаление раунда не закрывает форму с незавершёнными изменениями', async () => {
  read.mockResolvedValueOnce(pack('first')).mockResolvedValueOnce(pack()).mockResolvedValueOnce(pack())
  const { el, render } = mount()
  await render(<PackScreen packId="p" user={{ role: 'owner' } as EditorUser} onBack={vi.fn()} />)
  const click = (selector: string) => act(async () => { el.querySelector<HTMLButtonElement>(selector)!.click() })
  await click('[data-open]')
  await click('[data-draft]')
  expect(el.querySelector('[data-draft]')?.textContent).toBe('Копия')
  await click('[data-draft]')
  expect(el.querySelector('[data-open]')).not.toBeNull()
})

it('два запуска одной проверки не записывают статус устаревшего пакета', async () => {
  vi.useFakeTimers()
  read.mockReset().mockResolvedValueOnce(pack()).mockResolvedValueOnce({ ...pack(), status: 'archived' })
  const { el, render } = mount()
  await render(<PackScreen packId="p" user={{ role: 'owner' } as EditorUser} onBack={vi.fn()} />)
  act(() => el.querySelector<HTMLButtonElement>('[aria-label="Настройки"]')!.click())
  const button = el.querySelector<HTMLButtonElement>('[data-check]')!
  act(() => { button.click(); button.click() })
  await act(async () => { await vi.advanceTimersByTimeAsync(400) })
  expect(read).toHaveBeenCalledTimes(2)
  expect(status).not.toHaveBeenCalled()
})
