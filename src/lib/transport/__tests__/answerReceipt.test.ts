import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { supabaseTransport } from '../supabaseTransport'
import { localTransport } from '../localTransport'

const api = vi.hoisted(() => ({
  upsert: vi.fn().mockReturnThis(), select: vi.fn().mockReturnThis(), abortSignal: vi.fn(),
}))
vi.mock('../../supabase', () => ({ supabase: { from: () => api } }))
const row = { team_id: 'a', game_id: 'g', round_number: 0, question_ref: 'q-1', answer_text: 'Рим', updated_at: 'now' }
beforeEach(() => { api.upsert.mockReturnThis(); api.select.mockReturnThis() })
afterEach(() => { vi.restoreAllMocks(); vi.clearAllMocks() })

describe('подтверждение ответа игрока', () => {
  it('требует запись, которую вернул upsert по команде и вопросу', async () => {
    api.abortSignal.mockResolvedValueOnce({ data: [{ ...row, stake: 3 }] })
    await expect(supabaseTransport.submitAnswer(row)).resolves.toBe(true)
    expect(api.upsert).toHaveBeenCalledWith([row], { onConflict: 'team_id,question_ref' })
    expect(api.select).toHaveBeenCalledOnce()
  })
  it('без записи, с другой командой или фазой не подтверждает', async () => {
    for (const data of [[], null, [{ ...row, team_id: 'b' }], [{ ...row, stake: 1 }]]) {
      api.abortSignal.mockResolvedValueOnce({ data })
      await expect(supabaseTransport.submitAnswer({ ...row, stake: 2 })).resolves.toBe(false)
    }
  })
  it('сохраняет ошибку закрытого спринта', async () => {
    api.abortSignal.mockResolvedValueOnce({ error: { code: 'QS001', message: 'closed' } })
    await expect(supabaseTransport.submitAnswer(row)).rejects.toMatchObject({ name: 'SprintClosed' })
  })
  it('локальный сервер не подтверждает сохранение одним статусом HTTP', async () => {
    const post = vi.spyOn(localTransport, 'upsertAnswers').mockResolvedValue()
    expect(await localTransport.submitAnswer(row)).toBe(false)
    expect(post).toHaveBeenCalledWith([row])
  })
})
