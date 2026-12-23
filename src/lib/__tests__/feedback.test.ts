// @vitest-environment jsdom
import { expect, it, vi } from 'vitest'
import { rateQuestion, saveRoundComment } from '../ratings'

const rpc = vi.hoisted(() => vi.fn())
vi.mock('../supabase', () => ({ supabase: { rpc } }))

it('отзыв требует подтверждения устройства и ответа сервера', async () => {
  const args = { teamId: 't', gameId: 'g', roundNumber: 1 }
  const rate = () => rateQuestion({ ...args, questionRef: 'q-123', rating: 7 })
  await expect(rate()).rejects.toThrow('устройства')
  expect(rpc).not.toHaveBeenCalled()
  localStorage.setItem('qp-ticket-g-t', 'device')
  rpc.mockResolvedValueOnce({ data: false }).mockResolvedValueOnce({ data: true })
  await expect(rate()).rejects.toThrow('подтверждения')
  await saveRoundComment({ ...args, comment: '  ' })
  expect(rpc).toHaveBeenLastCalledWith('team_feedback', {
    p_game: 'g', p_team: 't', p_ticket: 'device', p_round: 1, p_ref: 'r1-comment', p_rating: null, p_note: '',
  })
})
