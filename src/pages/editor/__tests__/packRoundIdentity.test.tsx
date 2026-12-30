// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import type { EditorUser } from '../../../lib/auth'
import type { LoadedPack } from '../../../lib/packLoader'
import { mount } from '../../../components/__tests__/mount'
import { PackScreen } from '../PackScreen'

const read = vi.hoisted(() => vi.fn())
vi.mock('../../../lib/packLoader', () => ({ loadPack: read }))
vi.mock('../../../lib/editorApi', () => ({ listPackPlays: async () => [] }))
vi.mock('../../../lib/mediaUpload', () => ({ packMediaSize: async () => 0 }))
vi.mock('../../../lib/duration', () => ({ estimateRoundMinutes: () => 0 }))
vi.mock('../../../lib/validate', () => ({ validatePack: () => [] }))
vi.mock('../PackSettings', () => ({ PackSettings: () => null }))
vi.mock('../AddRound', () => ({ AddRound: () => null }))
vi.mock('../RoundTiles', () => ({
  RoundTiles: ({ onOpen }: { onOpen: (index: number) => void }) =>
    <button data-open onClick={() => onOpen(0)}>Открыть первый раунд</button>,
}))
vi.mock('../RoundScreen', () => ({
  RoundScreen: ({ pack, roundIdx, onChanged }: { pack: LoadedPack; roundIdx: number; onChanged: () => void }) =>
    <button data-round onClick={onChanged}>{pack.rounds[roundIdx].id}</button>,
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
