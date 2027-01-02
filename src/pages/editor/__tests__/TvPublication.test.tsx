// @vitest-environment jsdom
import { act } from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { LoadedPack } from '../../../lib/packLoader'

const { catalog, prepare, download } = vi.hoisted(() => ({
  catalog: vi.fn(), prepare: vi.fn(), download: vi.fn(),
}))
vi.mock('../../../lib/transport/mode', () => ({ isLocalMode: () => false }))
vi.mock('../../../lib/tvCatalog', () => ({
  tvCatalog: catalog, validRevision: (n: number) => n > 0, validCode: () => false,
}))
vi.mock('../../../lib/tvPublication', () => ({
  suggestedRevision: (_owner: string, _id: string, last: number) => last + 1, requiresClassic: () => false,
  prepareTvEdition: prepare, downloadEdition: download,
}))
vi.mock('../TelevisionArchive', () => ({ TelevisionArchive: () => <div>Архив ТВ</div> }))

afterEach(() => { vi.unstubAllEnvs() })

it('без сервиса каталога можно собрать и скачать .qptv без запросов к каталогу', async () => {
  vi.stubEnv('VITE_TV_CATALOG', undefined)
  const { TvPublication } = await import('../TvPublication')
  const pack = { id: 'pack' } as LoadedPack
  const edition = {
    manifest: { title: 'Игра', revision: 1, game: { rounds: [] }, files: [] },
    warnings: [], file: { size: 1024 },
  }
  prepare.mockResolvedValue(edition)
  const { el, render } = mount()
  const click = async (label: string) => {
    const button = Array.from(el.querySelectorAll('button')).find(b => b.textContent === label)
    expect(button?.disabled).toBe(false)
    await act(async () => { button!.click() })
  }
  await render(<TvPublication pack={pack} ownerId="owner" />)
  await click('Пакет для ТВ')
  expect(el.textContent).not.toMatch(/каталог|Код с пульта|Подключить ТВ|Архив ТВ/i)
  await click('Подготовить пакет')
  expect(el.textContent).not.toContain('Опубликовать на ТВ')
  await click('Скачать .qptv')
  expect(download).toHaveBeenCalledWith('owner', edition)
  expect(el.querySelector<HTMLInputElement>('input[type=number]')?.value).toBe('2')
  await act(async () => { el.querySelector<HTMLInputElement>('input[type=checkbox]')!.click() })
  await click('Подготовить пакет')
  expect(prepare.mock.calls[1][1]).toBe(2)
  expect(prepare.mock.calls[1][5]).toBe(true)
  expect(catalog).not.toHaveBeenCalled()
})
