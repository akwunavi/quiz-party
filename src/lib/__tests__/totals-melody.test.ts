import { describe, it, expect } from 'vitest'
import { computeTotals } from '../totals'
import type { LoadedPack } from '../packLoader'
import type { Answer, Team } from '../../types/quiz'

const pack = {
  rounds: [{ id: 'r1', mechanic: 'melody', off_scoreboard: false, settings: {}, questions: [] }],
} as unknown as LoadedPack
const team = { id: 't1', name: 'Команда', color: '#fff' } as unknown as Team

const mel = (key: string, correct: boolean | null, stake: number | null): Answer =>
  ({ id: key, team_id: 't1', game_id: 'g', question_ref: `q-mel-${key}`,
     round_number: 0, answer_text: 'ответ', stake, is_correct: correct,
     updated_at: '' } as Answer)
const bid = (key: string, sec: number): Answer =>
  ({ id: key + '-bid', team_id: 't1', game_id: 'g', question_ref: `q-mel-${key}-bid`,
     round_number: 0, answer_text: String(sec), stake: null, is_correct: null,
     updated_at: '' } as Answer)

describe('подсчёт в музыкальном раунде', () => {
  it('оценённые треки дают баллы из ставки', () => {
    const answers = [bid('0-0', 4), mel('0-0', true, 2), bid('0-1', 8), mel('0-1', true, 1)]
    expect(computeTotals(pack, [team], answers).get('t1')).toBe(3)
  })

  it('ставки (-bid) сами по себе баллов НЕ дают', () => {
    expect(computeTotals(pack, [team], [bid('0-0', 4), bid('0-1', 6)]).get('t1')).toBe(0)
  })

  it('неверный ответ не приносит баллов', () => {
    expect(computeTotals(pack, [team], [mel('0-0', false, 0)]).get('t1')).toBe(0)
  })

  it('НЕОЦЕНЁННЫЙ ответ даёт 0 — это и есть «баллы не засчитались»', () => {
    // ведущий не нажал «верно/неверно»: is_correct = null
    expect(computeTotals(pack, [team], [mel('0-0', null, null)]).get('t1')).toBe(0)
  })

  it('половинка за перехват (0.5) тоже считается', () => {
    expect(computeTotals(pack, [team], [mel('0-2', true, 0.5)]).get('t1')).toBe(0.5)
  })
})

describe('балл спасается ставкой, если stake не проставлен', () => {
  it('ВЕРНО без stake и с заявкой 4 сек — 2 балла, а не ноль', () => {
    // случай Ивана: в базе is_correct = true, но stake пустой
    const answers = [bid('0-0', 4), mel('0-0', true, null)]
    expect(computeTotals(pack, [team], answers).get('t1')).toBe(2)
  })

  it('ВЕРНО без stake и с заявкой 8 сек — 1 балл', () => {
    expect(computeTotals(pack, [team], [bid('0-1', 8), mel('0-1', true, null)]).get('t1')).toBe(1)
  })

  it('ВЕРНО без stake и без заявки — 1 балл (минимум за верный ответ)', () => {
    expect(computeTotals(pack, [team], [mel('0-2', true, null)]).get('t1')).toBe(1)
  })

  it('проставленный stake ВСЕГДА важнее расчёта по заявке', () => {
    // перехват дал 0.5 — эту оценку ведущего трогать нельзя
    expect(computeTotals(pack, [team], [bid('0-3', 3), mel('0-3', true, 0.5)]).get('t1')).toBe(0.5)
  })
})

describe('10.91: старые игры с ставками 3/5/7/9 и новые 2/4/6/8/10 считаются по одним правилам', () => {
  it('без stake очки из секунд заявки: 3 и 5 → 2 балла, 7 и 9 → 1; новые 2/4 → 2, 6/8/10 → 1', () => {
    const rows = (sec: number) => computeTotals(pack, [team], [{ ...mel('0-0', true, null), }, bid('0-0', sec)]).get('t1')
    // totals берёт баллы из stake; пустой stake — из `bidSeconds` заявки (scoreMelody), заявка читается из -bid
    for (const [sec, want] of [[3, 2], [5, 2], [7, 1], [9, 1], [2, 2], [4, 2], [6, 1], [8, 1], [10, 1]] as const) expect(rows(sec), `${sec} с`).toBe(want)
  })
  it('готовые очки в stake (урезанная топ-ставка = 1, звезда ×2 = 2) суммируются как есть', () => {
    expect(computeTotals(pack, [team], [bid('0-0', 2), mel('0-0', true, 1), bid('0-1', 4), mel('0-1', true, 4)]).get('t1')).toBe(5)
  })
})

