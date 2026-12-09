import { describe, it, expect } from 'vitest'
import { computeTotals, computeRoundScores } from '../totals'
import { duelPointsFor, scoreDuel } from '../scoring'
import type { LoadedPack } from '../packLoader'
import type { Answer, Team } from '../../types/quiz'

const pack = (mech = 'melody_duel') => ({
  rounds: [
    { id: 'r0', mechanic: 'standard', off_scoreboard: false, settings: {}, questions: [] },
    { id: 'r1', mechanic: mech, off_scoreboard: false, settings: {}, questions: [] },
  ],
}) as unknown as LoadedPack
const teams = ['t1', 't2', 't3'].map(id => ({ id, name: id, color: '#fff' })) as unknown as Team[]
let n = 0
const row = (team: string, track: number, correct: boolean | null, stake: number | null, round = 1): Answer =>
  ({ id: `a${n++}`, team_id: team, game_id: 'g', question_ref: `q-duel-${round}-${track}`, round_number: round,
     answer_text: 'любой текст', stake, is_correct: correct, updated_at: '' } as Answer)
const total = (p: LoadedPack, a: Answer[], t = 't1') => computeTotals(p, teams, a).get(t)
const per = (p: LoadedPack, a: Answer[], t = 't1') => computeRoundScores(p, teams, a).get(t)![1]

describe('scoreDuel / duelPointsFor', () => {
  it('зажим stake до 1–2', () => {
    expect(duelPointsFor(2)).toBe(2)
    expect(duelPointsFor(1)).toBe(1)
    expect(duelPointsFor(5)).toBe(2)
    expect(duelPointsFor(0)).toBe(1)
    expect(duelPointsFor(-3)).toBe(1)
    expect(duelPointsFor(null)).toBe(1)
    expect(duelPointsFor(undefined)).toBe(1)
    expect(duelPointsFor(NaN)).toBe(1)
  })
  it('верные — по зажатой ставке, неверные и пустые — 0', () => {
    expect(scoreDuel([
      { questionIndex: 0, isCorrect: true, stake: 2 }, { questionIndex: 1, isCorrect: true, stake: 1 },
      { questionIndex: 2, isCorrect: false, stake: 2 }, { questionIndex: 3, isCorrect: null, stake: 2 },
    ])).toBe(3)
    expect(scoreDuel([])).toBe(0)
  })
})

describe('подсчёт «Дуэль мелодий»', () => {
  it('первая верно — 2, вторая верно — 1, неверная ничего не отнимает', () => {
    const a = [row('t1', 0, true, 2), row('t2', 0, false, 0), row('t1', 1, false, 0), row('t2', 1, true, 1)]
    expect(total(pack(), a, 't1')).toBe(2)
    expect(total(pack(), a, 't2')).toBe(1)
    expect(total(pack(), a, 't3')).toBe(0)
  })
  it('нет отката на autocheck: is_correct пустой = 0, даже если текст совпал бы', () => {
    expect(total(pack(), [row('t1', 0, null, 2)])).toBe(0)
  })
  it('другой раунд и чужие ключи не засчитываются', () => {
    const a = [row('t1', 0, true, 2, 0), { ...row('t1', 0, true, 2), question_ref: 'q-mel-0-0' }]
    expect(total(pack(), a)).toBe(0)
  })
  it('ручная коррекция складывается поверх', () => {
    const adj = { ...row('t1', 0, null, 3), question_ref: 'q-adjust-1' }
    expect(total(pack(), [row('t1', 0, true, 2), adj])).toBe(5)
  })
  it('ставка вне 1–2 в базе зажимается', () => {
    expect(total(pack(), [row('t1', 0, true, 10)])).toBe(2)
    expect(total(pack(), [row('t1', 0, true, null)])).toBe(1)
  })
  it('computeRoundScores сходится с computeTotals (раунд 1 — единственный с очками)', () => {
    const a = [row('t1', 0, true, 2), row('t1', 1, true, 1), row('t1', 2, false, 0)]
    expect(per(pack(), a)).toBe(3)
    expect(computeRoundScores(pack(), teams, a).get('t1')!.reduce((s, x) => s + x, 0)).toBe(total(pack(), a))
  })
  it('q-paper перебивает посчитанное, как у остальных механик', () => {
    const paper = { ...row('t1', 0, null, 7), question_ref: 'q-paper-1' }
    expect(total(pack(), [row('t1', 0, true, 2), paper])).toBe(7)
    expect(per(pack(), [row('t1', 0, true, 2), paper])).toBe(7)
  })
  it('независимая формула: 1000 случайных наборов строк = сумма «по словам правил»', () => {
    let s = 7
    const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296)
    for (let i = 0; i < 1000; i++) {
      const rows: Answer[] = []
      let expected = 0
      for (let k = 0; k < 6; k++) {
        const correct = [true, false, null][Math.floor(rnd() * 3)]
        const stake = [null, 0, 1, 2, 3, 9][Math.floor(rnd() * 6)]
        rows.push(row('t1', k, correct, stake))
        // правила словами: верный ответ приносит 1 или 2 очка (не меньше 1 и не больше 2), остальное — ноль
        if (correct === true) expected += stake === 2 || (stake != null && stake > 2) ? 2 : 1
      }
      expect(total(pack(), rows)).toBe(expected)
      expect(per(pack(), rows)).toBe(expected)
    }
  })
})

describe('мутационная проверка: обе функции действительно знают механику', () => {
  const a = [row('t1', 0, true, 2)]
  it('с механикой melody_duel очки есть в ОБЕИХ функциях', () => {
    expect(total(pack(), a)).toBe(2)
    expect(per(pack(), a)).toBe(2)
  })
  it('с другой механикой (как будто ветку убрали) — те же строки дают 0: тест краснеет при удалении ветки', () => {
    expect(total(pack('standard'), a)).toBe(0)
    expect(per(pack('standard'), a)).toBe(0)
  })
})

describe('paper (этап 7): ответ вслух и бумажные баллы', () => {
  const voice = (team: string, track: number, pts: number) => ({ ...row(team, track, true, pts), answer_text: '(вслух)' })
  const paperRow = (team: string, pts: number): Answer =>
    ({ id: `p${n++}`, team_id: team, game_id: 'g', question_ref: 'q-paper-1', round_number: 1, answer_text: String(pts), stake: pts, is_correct: true, updated_at: '' } as Answer)
  it('строки «(вслух)» считаются как обычные: 2 первой, 1 второй — в обеих функциях', () => {
    const a = [voice('t1', 0, 2), voice('t2', 1, 1)]
    expect(total(pack(), a, 't1')).toBe(2); expect(per(pack(), a, 't1')).toBe(2)
    expect(total(pack(), a, 't2')).toBe(1); expect(per(pack(), a, 't2')).toBe(1)
  })
  it('бумажные баллы заменяют счёт раунда ТОЛЬКО у той команды, у которой введены (так задумано — пульт предупреждает)', () => {
    const a = [voice('t1', 0, 2), voice('t2', 0, 1), paperRow('t1', 5)]
    expect(total(pack(), a, 't1')).toBe(5)
    expect(total(pack(), a, 't2')).toBe(1)
  })
})
