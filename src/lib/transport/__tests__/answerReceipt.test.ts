import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { claimTransfer } from '../teamDevice'
import { supabaseTransport } from '../supabaseTransport'
import { localTransport } from '../localTransport'

const api = vi.hoisted(() => ({ rpc: vi.fn(), abortSignal: vi.fn() }))
vi.mock('../../supabase', () => ({ supabase: { rpc: api.rpc } }))
const row = { team_id: 'a', game_id: 'g', round_number: 0, question_ref: 'q-1', answer_text: 'Рим', updated_at: 'now' }
beforeEach(() => {
  const values = new Map<string,string>([['qp-ticket-g-a', 'ticket']])
  vi.stubGlobal('localStorage', {
    getItem: (key:string) => values.get(key) ?? null,
    setItem: (key:string, value:string) => values.set(key, value),
    removeItem: (key:string) => values.delete(key),
  })
  api.rpc.mockReturnValue(api)
})
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); vi.clearAllMocks() })

describe('подтверждение ответа игрока', () => {
  it('отправляет ключ и сохраняет ранее принятую ставку', async () => {
    api.abortSignal.mockResolvedValueOnce({ data: { ...row, stake: 3 } })
    await expect(supabaseTransport.submitAnswer(row)).resolves.toBe(true)
    expect(api.rpc).toHaveBeenCalledWith('team_submit', {
      g: 'g', t: 'a', k: 'ticket', r: 0, ref: 'q-1', reply: 'Рим', points: null, set_points: false,
    })
  })
  it('при отсутствии ключа не читает и не пишет напрямую', async () => {
    localStorage.removeItem('qp-ticket-g-a')
    await expect(supabaseTransport.submitAnswer(row)).rejects.toMatchObject({ code: 'QT403' })
    await expect(supabaseTransport.playerSheet('g', 0, 'a', true)).rejects.toMatchObject({ code: 'QT403' })
    expect(api.rpc).not.toHaveBeenCalled()
  })
  it('при потере ответа на перенос повторно использует тот же ключ', async () => {
    api.rpc.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce({ data: { id: 'a', game_id: 'g' } })
    await expect(claimTransfer('g','123456abcdef')).rejects.toThrow()
    expect(localStorage.getItem('qp-ticket-g-a')).toBe('ticket')
    await claimTransfer('g','123456abcdef')
    expect(api.rpc.mock.calls[0]).toEqual(api.rpc.mock.calls[1])
    expect(localStorage.getItem('qp-ticket-g-a')).toBe(api.rpc.mock.calls[0][1].k)
  })
  it('без записи, с другой командой или фазой не подтверждает', async () => {
    for (const data of [null, { ...row, team_id: 'b' }, { ...row, stake: 1 }]) {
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
