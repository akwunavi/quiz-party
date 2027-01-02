import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { RoundBase } from '../../types/quiz'
import { createQuestion, createRound, duplicatePack, swapQuestions, swapRounds } from '../editorApi'

const { rpc, from } = vi.hoisted(() => ({ rpc: vi.fn(), from: vi.fn() }))
vi.mock('../supabase', () => ({
  supabase: { rpc, from, auth: { getUser: async () => ({ data: { user: null } }) } },
}))

const a = { id: 'a', position: 0, pack_id: 'p' } as RoundBase
const b = { id: 'b', position: 4, pack_id: 'p' } as RoundBase
describe('Порядок раундов и вопросов', () => {
  beforeEach(() => { vi.clearAllMocks() })

  it('при отказе копирования не дозаписывает пакет отдельными запросами', async () => {
    rpc.mockResolvedValueOnce({ data: null }).mockResolvedValueOnce({ data: { id: 'copy', is_private: true } })
    await expect(duplicatePack('p')).rejects.toThrow()
    await expect(duplicatePack('p')).resolves.toMatchObject({ id: 'copy', is_private: true })
    expect(rpc).toHaveBeenCalledWith('duplicate_editor_pack', { p_pack_id: 'p' })
    expect(from).not.toHaveBeenCalled()
  })

  it('передаёт оба ожидаемых номера в одну транзакцию', async () => {
    rpc.mockResolvedValueOnce({ data: 'saved' }).mockResolvedValueOnce({ data: 'unchanged' })
    await swapRounds(a, b)
    await swapQuestions(a, b, 'r')
    expect(rpc.mock.calls).toEqual(['round', 'question'].map(kind => [
      'swap_editor_positions', { p_kind: kind, p_parent_id: kind === 'round' ? 'p' : 'r',
        p_first: 'a', p_second: 'b', p_first_position: 0, p_second_position: 4 },
    ]))
    expect(from).not.toHaveBeenCalled()
  })

  it('отказывает до записи при смешивании пакетов или раундов', async () => {
    await expect(swapRounds(a, { ...b, pack_id: 'other' })).rejects.toThrow()
    await expect(swapQuestions({ ...a, round_id: 'other' }, b, 'r')).rejects.toThrow()
    expect(rpc).not.toHaveBeenCalled()
  })

  it('не откатывает вслепую при конфликте, обрыве связи или неизвестном ответе', async () => {
    rpc.mockResolvedValueOnce({ data: 'conflict' }).mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce({ data: null })
    await expect(swapRounds(a, b)).rejects.toThrow()
    await expect(swapQuestions(a, b, 'r')).rejects.toThrow('offline')
    await expect(swapRounds(a, b)).rejects.toThrow()
    expect(rpc).toHaveBeenCalledTimes(3)
    expect(from).not.toHaveBeenCalled()
  })

  it('при ошибке чтения последнего номера не добавляет строку в начало', async () => {
    const query = { select: vi.fn().mockReturnThis(), eq: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(), limit: vi.fn().mockReturnThis(),
      maybeSingle: async () => ({ error: new Error('offline') }), insert: vi.fn() }
    from.mockReturnValue(query)
    await expect(createQuestion('r')).rejects.toThrow('offline')
    await expect(createRound('p', 0, 'standard', 'Тест')).rejects.toThrow('offline')
    expect(query.insert).not.toHaveBeenCalled()
  })
})
