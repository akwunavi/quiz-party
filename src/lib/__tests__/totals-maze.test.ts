import { describe, it, expect } from 'vitest'
import { computeTotals, computeRoundScores } from '../totals'
import { isServiceRef } from '../devSeedCheck'
import { rng } from '../anagram'
import { mazeSettingsOf, newMaze, mazeOpenTurn, mazeChoose, mazeStartListen, mazeListenDone, mazeVerdict, mazeScores, mazeResRef, mazeMoveRef } from '../maze'
import { mazeDoors } from '../mazeGen'
import type { LoadedPack } from '../packLoader'
import type { Answer, MazeState, Team } from '../../types/quiz'

const pack = (mech = 'maze') => ({
  rounds: [
    { id: 'r0', mechanic: 'standard', off_scoreboard: false, settings: {}, questions: [] },
    { id: 'r1', mechanic: mech, off_scoreboard: false, settings: {}, questions: [] },
  ],
}) as unknown as LoadedPack
const teams = ['t1', 't2', 't3'].map(id => ({ id, name: id, color: '#fff' })) as unknown as Team[]
let n = 0
const row = (team: string, ref: string, stake: number | null, round = 1, extra: Partial<Answer> = {}): Answer =>
  ({ id: `a${n++}`, team_id: team, game_id: 'g', question_ref: ref, round_number: round, answer_text: '', stake, is_correct: null, updated_at: '', ...extra } as Answer)
const res = (team: string, stake: number | null, round = 1) => row(team, mazeResRef(round), stake, round)
const total = (p: LoadedPack, a: Answer[], t = 't1') => computeTotals(p, teams, a).get(t)
const per = (p: LoadedPack, a: Answer[], t = 't1') => computeRoundScores(p, teams, a).get(t)![1]

describe('подсчёт «Лабиринта»: строка-итог q-maze-res-<раунд>', () => {
  it('stake строки-итога — очки раунда, в обеих функциях', () => {
    const a = [res('t1', 6.5), res('t2', 2.5)]
    expect(total(pack(), a, 't1')).toBe(6.5); expect(per(pack(), a, 't1')).toBe(6.5)
    expect(total(pack(), a, 't2')).toBe(2.5); expect(per(pack(), a, 't2')).toBe(2.5)
    expect(total(pack(), a, 't3')).toBe(0); expect(per(pack(), a, 't3')).toBe(0)
  })
  it('зажим 0…100: телефон не накрутит; мусор — 0', () => {
    expect(total(pack(), [res('t1', 500)])).toBe(100); expect(per(pack(), [res('t1', 500)])).toBe(100)
    expect(total(pack(), [res('t1', -7)])).toBe(0); expect(per(pack(), [res('t1', -7)])).toBe(0)
    expect(total(pack(), [res('t1', null)])).toBe(0)
  })
  it('строки ходов q-maze-<раунд>-<ход> в подсчёт не идут, даже с is_correct и stake', () => {
    const a = [row('t1', mazeMoveRef(1, 0), 50, 1, { is_correct: true }), row('t1', `${mazeMoveRef(1, 0)}-door`, 9, 1)]
    expect(total(pack(), a)).toBe(0); expect(per(pack(), a)).toBe(0)
  })
  it('итог чужого раунда не влияет; q-paper заменяет счёт раунда; q-adjust добавляется', () => {
    expect(total(pack(), [res('t1', 5, 0)])).toBe(0)
    const a = [res('t1', 6.5), row('t1', 'q-paper-1', 3, 1)]
    expect(total(pack(), a)).toBe(3); expect(per(pack(), a)).toBe(3)
    const b = [res('t1', 6.5), row('t1', 'q-adjust-1', -1, 1)]
    expect(total(pack(), b)).toBe(5.5)
  })
  it('служебная строка: isServiceRef знает q-maze-res-, но не строки ходов', () => {
    expect(isServiceRef('q-maze-res-1')).toBe(true)
    expect(isServiceRef('q-maze-1-4')).toBe(false)
  })
  it('в другой механике строка-итог не считается', () => {
    expect(total(pack('standard'), [res('t1', 6.5)])).toBe(0)
  })
})

// ── независимая сверка «правилами словами» на 1000 партий ────────────────
// Правила: за каждый верный ответ (тупики тоже) 0,5; места: вышедшие раньше — выше (меньше своих ходов, при равенстве — кто
// раньше стоит в очереди); не вышедшие — после них, по пройденным развилкам (больше — выше), при равенстве — раньше в очереди;
// за места 5/3/2, дальше 0. Здесь НЕ используются maze.ts:mazePlaces/mazeScores — только сырые ходы.
function expectedByWords(d: MazeState): Record<string, number> {
  const teamsIn = d.order
  const moves = (t: string) => d.moves.filter(m => m.team === t)
  const key = (t: string) => {
    const exited = d.exits?.[t] != null
    const forwards = moves(t).filter(m => m.outcome === 'forward').length
    // меньше — лучше: вышедшие впереди невышедших
    return [exited ? 0 : 1, exited ? moves(t).length : -forwards, teamsIn.indexOf(t)]
  }
  const ranked: string[] = []
  const left = [...teamsIn]
  while (left.length) {
    let best = 0
    for (let i = 1; i < left.length; i++) {
      const a = key(left[i]), b = key(left[best])
      if (a[0] < b[0] || (a[0] === b[0] && (a[1] < b[1] || (a[1] === b[1] && a[2] < b[2])))) best = i
    }
    ranked.push(left.splice(best, 1)[0])
  }
  const table = [5, 3, 2]
  const out: Record<string, number> = {}
  ranked.forEach((t, i) => { out[t] = (table[i] ?? 0) + 0.5 * moves(t).filter(m => m.ok).length })
  return out
}

describe('независимая формула: 1000 случайных партий', () => {
  it('computeTotals и computeRoundScores по строкам-итогам совпадают с расчётом по ходам', () => {
    const r = rng(99)
    for (let g = 0; g < 1000; g++) {
      const k = 2 + Math.floor(r() * 2)
      const ids = ['t1', 't2', 't3'].slice(0, k)
      const N = 3 + Math.floor(r() * 5)
      const cfg = mazeSettingsOf({ pathLen: N })
      let d = newMaze({ round: 1, game: 'g' }, ids, Object.fromEntries(ids.map(t => [t, Math.floor(r() * 9)])), r)
      for (let guard = 0; guard < 3000; guard++) {
        const o = mazeOpenTurn(d, 500)!
        if (o.stage === 'done') { d = o; break }
        const team = o.cur!.team
        const ds = mazeDoors(o.seed, o.teamSeeds[team], o.cur!.fork).filter(x => !d.moves.some(m => m.team === team && m.fork === o.cur!.fork && m.outcome === 'dead' && m.door === x.digit))
        let s = mazeChoose(o, team, ds[Math.floor(r() * ds.length)].digit, 500, r, 'p')!
        s = mazeListenDone(mazeStartListen(s, 0, 15)!, 'dl')!
        d = mazeVerdict(s, team, r() < 0.65, 'auto', 'n', cfg)!
      }
      expect(d.stage).toBe('done')
      const sc = mazeScores(d, cfg)
      const answers = ids.map(t => res(t, sc[t].pts))
      const want = expectedByWords(d)
      const totals = computeTotals(pack(), teams.filter(t => ids.includes(t.id)), answers)
      const rounds = computeRoundScores(pack(), teams.filter(t => ids.includes(t.id)), answers)
      for (const t of ids) {
        expect(totals.get(t)).toBeCloseTo(want[t], 9)
        expect(rounds.get(t)![1]).toBeCloseTo(want[t], 9)
        expect(rounds.get(t)![0]).toBe(0)
      }
    }
  })
})

describe('зажим очков раунда — одна функция (10.141)', () => {
  it('карточки и итоги (mazeScores) зажимают те же 0…100, что и подсчёт', () => {
    const d = newMaze({ round: 1, game: 'g' }, ['t1', 't2'], {}, rng(3))
    const sc = mazeScores({ ...d, moves: [], order: ['t1', 't2'], exits: { t1: 0 } }, { perCorrect: 500, placePoints: [900, 0] })
    expect(sc.t1.pts).toBeLessThanOrEqual(100)
    expect(total(pack(), [res('t1', sc.t1.pts)], 't1')).toBe(sc.t1.pts)
    expect(total(pack(), [res('t1', 250)], 't1')).toBe(100)
  })
})
