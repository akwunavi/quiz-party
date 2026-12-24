import { beforeEach, expect, it, vi } from 'vitest'
import { duplicatePack } from '../editorApi'

const io = vi.hoisted(() => ({
  rounds: vi.fn(), questions: vi.fn(), insert: vi.fn(), written: vi.fn(),
}))
vi.mock('../editorRows', () => ({ editorRounds: io.rounds, editorQuestions: io.questions }))
vi.mock('../supabase', () => ({ supabase: {
  auth: { getUser: async () => ({ data: { user: null } }) },
  from(table: string) {
    return {
      select() { return this },
      eq() { return this },
      async single() {
        return { data: { name: 'Игра', theme: 'classic', settings: { play_mode: 'paper' }, is_private: true } }
      },
      insert(rows: unknown) {
        io.insert(table, rows)
        return { select: () => table === 'pack_questions' ? io.written(rows) : {
          single: async () => ({ data: { id: 'new-' + table } }),
        } }
      },
    }
  },
} }))

beforeEach(() => {
  vi.clearAllMocks()
  io.rounds.mockResolvedValue([{ id: 'r' }])
  io.questions.mockResolvedValue(Array.from({ length: 51 }, (_, n) => ({ id: 'q' + n, round_id: 'r', position: n })))
  io.written.mockImplementation((rows: unknown[]) => ({ data: rows }))
})

it('копия сохраняет видимость, оформление и режим игры, вопросы получают новый раунд', async () => {
  const copy = await duplicatePack('old')
  expect(copy.id).toBe('new-packs')
  expect(io.insert).toHaveBeenNthCalledWith(1, 'packs', {
    name: 'Игра (копия)', is_private: true, settings: { play_mode: 'paper' }, theme: 'classic', status: 'draft',
  })
  expect(io.written).toHaveBeenCalledTimes(2)
  expect(io.written.mock.calls[0][0]).toHaveLength(50)
  expect(io.written.mock.calls[1][0]).toEqual([{ position: 50, round_id: 'new-pack_rounds' }])
})

it('не создаёт черновик при ошибке чтения', async () => {
  io.questions.mockRejectedValueOnce(new Error('offline'))
  await expect(duplicatePack('old')).rejects.toThrow('offline')
  expect(io.insert).not.toHaveBeenCalled()
})

it('не подтверждает копирование, если база вернула меньше записей', async () => {
  io.written.mockReturnValueOnce({ data: [] })
  await expect(duplicatePack('old')).rejects.toThrow(/частично/)
  expect(io.written).toHaveBeenCalledTimes(1)
})
