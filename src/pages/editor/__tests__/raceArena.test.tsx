// @vitest-environment jsdom
import { act, type ComponentProps } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { LoadedRound } from '../../../lib/packLoader'
import type { RaceSettings } from '../../../types/quiz'
import { RoundScreen } from '../RoundScreen'

const update = vi.hoisted(() => vi.fn())
vi.mock('../../../lib/supabase', () => ({ supabase: {} }))
vi.mock('../../../lib/editorApi', () => ({ updateRound: update }))
vi.mock('../EditorApp', () => ({ MECH_SHORT: { race: 'Скачки' } }))
vi.mock('../QuestionForm', () => ({ MediaSlot: () => null }))
vi.mock('../QuestionPreview', () => ({
  QuestionPreview: ({ round }: { round: LoadedRound }) => <output>{(round.settings as RaceSettings).arenaId}</output>,
}))

const settings = { dogs: ['А', 'Б', 'В', 'Г', 'Д'], race_music: 'song', courseSec: 60, betSec: 25 }
async function open(locked = false) {
  update.mockReset()
  const view = mount()
  const props = {
    pack: { id: 'p', settings: {}, rounds: [{ id: 'r', mechanic: 'race', rules: [], questions: [], title_lines: ['Скачки'], settings }] },
    user: { role: locked ? 'editor' : 'owner' }, roundIdx: 0, onBack: vi.fn(), onChanged: vi.fn(),
  } as unknown as ComponentProps<typeof RoundScreen>
  await view.render(<RoundScreen {...props} />)
  const arena = view.el.querySelector<HTMLSelectElement>('[aria-label="Арена"]')!
  const choose = (value: string) => act(async () => {
    arena.value = value
    arena.dispatchEvent(new Event('change', { bubbles: true }))
  })
  return { ...view, arena, choose }
}

it('смена арены сразу видна в просмотре, последняя запись сохраняет остальные настройки', async () => {
  const { el, arena, choose } = await open()
  expect(arena.value).toBe('night')
  let finish!: () => void
  update.mockImplementationOnce(() => new Promise<void>(resolve => { finish = resolve }))
  await choose('winter')
  expect(update).toHaveBeenCalledWith('r', { settings: { ...settings, arenaId: 'winter' } })
  await act(async () => { el.querySelector<HTMLButtonElement>('button[aria-label="Просмотр"]')!.click() })
  expect(el.querySelector('output')?.textContent).toBe('winter')
  await choose('night')
  expect(update).toHaveBeenCalledTimes(1)
  await act(async () => { finish() })
  expect(update).toHaveBeenLastCalledWith('r', { settings: { ...settings, arenaId: 'night' } })
})

it('чужой пакет доступен только для просмотра', async () => {
  const { arena } = await open(true)
  expect(arena.disabled).toBe(true)
  expect(update).not.toHaveBeenCalled()
})

it('ошибка записи видна редактору, выбор возвращается к сохранённому', async () => {
  const { el, arena, choose } = await open()
  update.mockRejectedValueOnce(Error())
  await choose('winter')
  expect(arena.value).toBe('night')
  expect(el.querySelector('[role="alert"]')?.textContent).toContain('Не удалось сохранить')
})
