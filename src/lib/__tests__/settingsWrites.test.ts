import { expect, it, vi } from 'vitest'
import { setPackSettings } from '../editorApi'

const io = vi.hoisted(() => ({ read: vi.fn(), save: vi.fn() }))
vi.mock('../supabase', () => ({ supabase: {
  auth: { getUser: async () => ({ data: { user: null } }) },
  from: () => ({
    select() { return this }, eq() { return this }, single: io.read,
    update(row: unknown) {
      return { eq() { return this }, select() { return this }, maybeSingle: () => io.save(row) }
    },
  }),
} }))

it('параллельная музыка и конфликт не стирают настройки', async () => {
  let settings = { play_mode: 'paper' }
  io.read.mockImplementation(async () => ({ data: { settings, updated_at: 'v' } }))
  io.save.mockResolvedValueOnce({ data: null }).mockImplementation(async row => {
    settings = row.settings
    return { data: { id: 'p' } }
  })
  await Promise.all([setPackSettings('p', { bg_music: 'a' }), setPackSettings('p', { lobby_music: 'b' })])
  expect(settings).toEqual({ play_mode: 'paper', bg_music: 'a', lobby_music: 'b' })
  expect(io.read).toHaveBeenCalledTimes(3)
})

it('не сообщает успех при нуле записанных строк', async () => {
  io.read.mockResolvedValue({ data: { settings: {}, updated_at: 'v' } })
  io.save.mockResolvedValue({ data: null })
  await expect(setPackSettings('p', { show_intro: true })).rejects.toThrow(/не подтверждена/)
})
