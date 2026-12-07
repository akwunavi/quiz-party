// ═══ Автопроверка мелодии: чистые решения «что судить сейчас» (10.114) ═══
import { describe, it, expect } from 'vitest'
import type { Answer, MelodyState } from '../../types/quiz'
import { planAutoJudge, currentJudge, autoMissOf, withJudge, missWaitMs, bidSecFromAnswers } from '../melodyJudgeFlow'

const A = 'a', B = 'b'
const track = { correct: 'Pink Floyd — Money' }
const ans = (over: Partial<Answer> = {}): Answer => ({
  id: 'x', team_id: A, game_id: 'g', question_ref: 'q-mel-0-0', round_number: 1,
  answer_text: 'pink floyd money', stake: null, is_correct: null, updated_at: 't', ...over })
const m = (over: Partial<MelodyState> = {}): MelodyState => ({ key: '0-0', stage: 'answering', order: [A, B], turn: 0, ...over })
const plan = (o: { m?: MelodyState; ans?: Answer; enabled?: boolean } = {}) =>
  planAutoJudge({ enabled: o.enabled ?? true, m: o.m ?? m(), ans: 'ans' in o ? o.ans : ans(), track })

describe('planAutoJudge', () => {
  it('ответ текущей команды без оценки → вердикт', () => { expect(plan()?.verdict).toBe('ok') })
  it('выключено / нет трека / не та стадия → нечего судить', () => {
    expect(plan({ enabled: false })).toBeNull()
    expect(plan({ m: m({ stage: 'bids' }) })).toBeNull()
    expect(plan({ m: m({ stage: 'reveal' }) })).toBeNull()
    expect(planAutoJudge({ enabled: true, m: m(), ans: ans(), track: undefined })).toBeNull()
  })
  it('нет ответа, пустой ответ, чужая команда, уже оценён ведущим → null', () => {
    expect(plan({ ans: undefined })).toBeNull()
    expect(plan({ ans: ans({ answer_text: '   ' }) })).toBeNull()
    expect(plan({ ans: ans({ team_id: B }) })).toBeNull()
    expect(plan({ ans: ans({ is_correct: false }) })).toBeNull()
  })
  it('вердикт по этой паре трек/ход/команда уже есть — второй раз не судим', () => {
    const j = { key: '0-0', turn: 0, team: A, text: 'x', verdict: 'maybe' as const, reason: 'part' as const, at: 't' }
    expect(plan({ m: m({ judge: j }) })).toBeNull()
    // вердикт прошлого хода другой команды не мешает судить текущую
    expect(plan({ m: m({ stage: 'passed', turn: 1, judge: j }), ans: ans({ team_id: B }) })?.verdict).toBe('ok')
  })
  it('ответ пришёл позже окна на 2+ секунды (серверный accepted_at) — не судим; в пределах 2 с и без accepted_at — судим', () => {
    const dl = '2026-12-06T12:00:30.000Z'
    expect(plan({ m: m({ deadline: dl }), ans: ans({ accepted_at: '2026-12-06T12:00:33.500Z' }) })).toBeNull()
    expect(plan({ m: m({ deadline: dl }), ans: ans({ accepted_at: '2026-12-06T12:00:31.500Z' }) })?.verdict).toBe('ok')
    expect(plan({ m: m({ deadline: dl }), ans: ans() })?.verdict).toBe('ok')
  })
  it('«Гурченко» без вариантов — сомнительно; чужое название — промах', () => {
    const t = { correct: 'Людмила Гурченко' }
    expect(planAutoJudge({ enabled: true, m: m(), ans: ans({ answer_text: 'Гурченко' }), track: t })?.verdict).toBe('maybe')
    expect(planAutoJudge({ enabled: true, m: m(), ans: ans({ answer_text: 'Мадонна' }), track: t })?.verdict).toBe('miss')
  })
})

describe('вердикт в мешке', () => {
  const e = { key: '0-0', turn: 0, team: A, text: 'x', verdict: 'miss' as const, reason: 'near' as const, at: 't', by: 'auto' as const }
  it('currentJudge — только для текущей пары; autoMissOf — только промах автомата (не решение ведущего)', () => {
    const w = withJudge(m(), e)
    expect(currentJudge(w)).toMatchObject({ team: A }); expect(autoMissOf(w)).not.toBeNull()
    expect(currentJudge({ ...w, turn: 1 })).toBeNull()
    expect(autoMissOf(withJudge(m(), { ...e, by: 'host' }))).toBeNull()
    expect(autoMissOf(withJudge(m(), { ...e, verdict: 'maybe' }))).toBeNull()
  })
  it('журнал: одна строка на команду в треке, свежая заменяет', () => {
    const w = withJudge(withJudge(m(), e), { ...e, verdict: 'ok', by: 'host' })
    expect(w.jlog!['0-0']).toEqual([{ team: A, text: 'x', verdict: 'ok', by: 'host' }])
    expect(withJudge(w, { ...e, team: B }).jlog!['0-0']).toHaveLength(2)
  })
  it('missWaitMs: отсчёт от серверного времени вердикта, не больше полного срока и не меньше нуля', () => {
    const t0 = Date.parse('2026-12-06T12:00:00.000Z')
    expect(missWaitMs('2026-12-06T12:00:00.000Z', t0 + 1000, 3000)).toBe(2000)
    expect(missWaitMs('2026-12-06T12:00:00.000Z', t0 + 9000, 3000)).toBe(0)
    expect(missWaitMs('2026-12-06T12:00:10.000Z', t0, 3000)).toBe(3000)   // часы разъехались — не ждём дольше срока
    expect(missWaitMs('мусор', t0, 3000)).toBe(3000)
  })
  it('bidSecFromAnswers: ставка команды по ключу трека, нет — 0', () => {
    const bid = ans({ question_ref: 'q-mel-0-0-bid', answer_text: '6' })
    expect(bidSecFromAnswers([bid], '0-0', A)).toBe(6)
    expect(bidSecFromAnswers([bid], '0-1', A)).toBe(0)
  })
})

describe('вердикт и раунд/игра (10.118)', () => {
  const j = { key: '0-0', turn: 0, team: A, text: 'x', verdict: 'miss' as const, reason: 'near' as const, at: '2026-01-01T00:00:00Z', by: 'auto' as const, round: 1, game: 'g1' }
  it('вердикт прошлого раунда с тем же ключом трека — чужой', async () => {
    const { judgeScopeOf } = await import('../melodyJudgeFlow')
    const mm = m({ judge: j })
    expect(currentJudge(mm, judgeScopeOf({ round_number: 1, game_id: 'g1' }))).not.toBeNull()
    expect(currentJudge(mm, judgeScopeOf({ round_number: 2, game_id: 'g1' }))).toBeNull()
    expect(currentJudge(mm, judgeScopeOf({ round_number: 1, game_id: 'g2' }))).toBeNull()
    expect(autoMissOf(mm, { round: 2, game: 'g1' })).toBeNull()
    expect(currentJudge(m({ judge: { ...j, round: undefined, game: undefined } }), { round: 1, game: 'g1' })).toBeNull()
  })
  it('planAutoJudge в новом раунде судит заново, а не считает «уже есть вердикт»', () => {
    const mm = m({ judge: j })
    const base = { enabled: true, m: mm, ans: ans(), track, parts: 'all' as const }
    expect(planAutoJudge({ ...base, scope: { round: 1, game: 'g1' } })).toBeNull()
    expect(planAutoJudge({ ...base, scope: { round: 2, game: 'g1' } })).not.toBeNull()
  })
  it('новый розыгрыш трека и аварийное «закрыть» стирают вердикт', async () => {
    const { melodySpin, melodyPick, melodyClose } = await import('../melody')
    expect(melodySpin(m({ judge: j }), '0-0', 3, 5, 30).judge).toBeUndefined()
    expect(melodyPick(m({ judge: j }), '0-0', 30).judge).toBeUndefined()
    expect(melodyClose(m({ judge: j })).judge).toBeUndefined()
  })
})
