import { expect, it, vi } from 'vitest'
import { swapQuestions } from '../editorApi'

const io = vi.hoisted(() => ({ write: vi.fn(), read: vi.fn() }))
vi.mock('../supabase', () => ({ supabase: {
  auth: { getUser: async () => ({ data: { user: null } }) },
  from: () => ({
    update: ({ position }: { position: number }) => ({
      eq: (_: string, id: string) => ({
        eq: (_: string, from: number) => ({ select: () => ({ single: () => io.write(id, from, position) }) }),
      }),
    }),
    select: () => ({ in: io.read }),
  }),
} }))

it.each([1, 2, 3])('после потери подтверждения шага %i нет вопроса на временной позиции', async step => {
  const pos: Record<string, number> = { a: 0, b: 1 }
  let n = 0
  io.write.mockImplementation((id, from, to) => {
    if (pos[id] !== from) throw Error('conflict')
    pos[id] = to
    if (++n === step) throw Error('offline')
    return {}
  })
  io.read.mockImplementation(() => ({ data: Object.entries(pos).map(([id, position]) => ({ id, position })) }))
  await expect(swapQuestions({ id: 'a', position: 0 }, { id: 'b', position: 1 })).rejects.toThrow('offline')
  expect(pos).toEqual(step === 1 ? { a: 0, b: 1 } : { a: 1, b: 0 })
})
