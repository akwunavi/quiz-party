import { describe, it, expect } from 'vitest'
import {
  autoPolicy, autoRemainingMs, buildFinalePlan, clampStep, denseRanks, FIN_AUTO_GAP_MS, finaleSnapshot, nextStepLabel,
  openStandings, revealLayout, startFrame, stepTimeline, type DeltaFrame, type FinaleInput, type FinalePlan,
} from '../finalePlan'
import type { LoadedPack } from '../roundMeta'
import type { Answer, Team } from '../../types/quiz'

/** Независимая «ручная» сборка входа: очки команд по раундам → суммы и места (плотная нумерация), порядок при равенстве — по порядку в списке. */
function input(scores: number[][], opts: { board?: number[]; off?: number[] } = {}): FinaleInput {
  const board = new Set(opts.board ?? []), off = new Set(opts.off ?? [])
  const nr = scores[0]?.length ?? 0
  const ids = scores.map((_, i) => `t${i}`)
  const tot = scores.map(r => r.reduce((a, b, ri) => a + (off.has(ri) ? 0 : b), 0))
  const order = ids.map((_, i) => i).sort((a, b) => tot[b] - tot[a] || a - b)
  let place = 0, prev: number | null = null
  const ranked = order.map(i => { if (prev === null || tot[i] !== prev) place++; prev = tot[i]; return { id: ids[i], total: tot[i], place } })
  const rounds = Array.from({ length: nr }, (_, i) => ({ scored: !off.has(i), board: board.has(i), num: String(i + 1), title: `Раунд ${i + 1}` }))
  return { teamIds: ids, ranked, rounds, roundScores: new Map(ids.map((id, i) => [id, scores[i]])) }
}

/** метка «+N» живёт в нескольких кадрах подряд — считаем по ключу появления */
const uniqByKey = (ds: (DeltaFrame | null | undefined)[]): DeltaFrame[] => {
  const seen = new Set<number>(), out: DeltaFrame[] = []
  for (const d of ds) if (d && !seen.has(d.key)) { seen.add(d.key); out.push(d) }
  return out
}

// 4 команды × 9 раундов; табло после 6-го (индекс 5): 6 открытых + 3 закрытых
const S9 = [
  [5, 8, 6, 6, 7, 9, 1, 1, 1],   // t0: открыто 41, закрыто 3  → 44
  [6, 5, 9, 4, 7, 5, 2, 2, 2],   // t1: открыто 36, закрыто 6  → 42
  [8, 7, 3, 8, 6, 3, 0, 0, 0],   // t2: открыто 35, закрыто 0  → 35
  [9, 4, 7, 5, 4, 3, 7, 4, 9],   // t3: открыто 32, закрыто 20 → 52  (последний по открытому, но победитель)
]

describe('finalePlan: открытые и закрытые раунды', () => {
  it('«последнее табло» делит раунды: 6 открытых + 3 закрытых', () => {
    const p = buildFinalePlan(input(S9, { board: [2, 5] }))
    expect(p.openRounds).toEqual([0, 1, 2, 3, 4, 5])
    expect(p.closedRounds).toEqual([6, 7, 8])
    expect(p.hasReveal).toBe(true)
  })
  it('раунды вне зачёта не считаются ни открытыми, ни закрытыми', () => {
    const p = buildFinalePlan(input(S9, { board: [5], off: [0, 7] }))
    expect(p.openRounds).toEqual([1, 2, 3, 4, 5])
    expect(p.closedRounds).toEqual([6, 8])
  })
  it('нет ни одного табло: все раунды открытые, раскрытия нет — гонка и таблица', () => {
    const p = buildFinalePlan(input(S9))
    expect(p.openRounds).toHaveLength(9)
    expect(p.closedRounds).toEqual([])
    expect(p.hasReveal).toBe(false)
    expect(p.steps.map(s => s.kind)).toEqual(['race', 'table'])
  })
  it('табло после последнего раунда: закрытых нет', () => {
    const p = buildFinalePlan(input(S9, { board: [8] }))
    expect(p.closedRounds).toEqual([])
    expect(p.steps.map(s => s.kind)).toEqual(['race', 'table'])
  })
  it('табло в раунде вне зачёта в конце: закрытых нет', () => {
    const p = buildFinalePlan(input(S9, { board: [8], off: [7, 8] }))
    expect(p.closedRounds).toEqual([])
  })
  it('закрытых раундов 0 → фазы B нет (нет завесы и раскрытий)', () => {
    const p = buildFinalePlan(input(S9, { board: [4], off: [5, 6, 7, 8] }))
    expect(p.closedRounds).toEqual([])
    expect(p.steps.some(s => s.kind === 'veil' || s.kind === 'reveal')).toBe(false)
  })
  it('сумма закрытых = итог − открытый счёт; открытый счёт — сумма открытых раундов', () => {
    const p = buildFinalePlan(input(S9, { board: [5] }))
    for (const id of p.teamIds) {
      expect((p.open.get(id) ?? 0) + (p.closedSum.get(id) ?? 0)).toBeCloseTo(p.total.get(id) ?? 0)
    }
    expect(p.open.get('t0')).toBe(41)
    expect(p.closedSum.get('t3')).toBe(20)
  })
  it('расхождение сумм (ручная корректировка) относится на последний закрытый раунд — итог не разъезжается', () => {
    const inp = input(S9, { board: [5] }); inp.ranked[0] = { ...inp.ranked[0], total: inp.ranked[0].total + 2.5 }
    const p = buildFinalePlan(inp)
    const id = inp.ranked[0].id
    expect(p.open.get(id)! + p.closedSum.get(id)!).toBeCloseTo(p.total.get(id)!)
  })
})

describe('finalePlan: порядок раскрытия', () => {
  const p = buildFinalePlan(input(S9, { board: [5] }))
  it('от последнего места по ОТКРЫТОМУ счёту к первому', () => {
    expect(p.openOrder).toEqual(['t0', 't1', 't2', 't3'])
    expect(p.revealOrder).toEqual(['t3', 't2', 't1', 't0'])
  })
  it('лидер открытого счёта раскрывается последним и не обязан победить', () => {
    expect(p.revealOrder[p.revealOrder.length - 1]).toBe('t0')
    expect(p.finalOrder[0]).toBe('t3')   // победитель — тот, кого раскрыли ПЕРВЫМ
    expect(p.place.get('t3')).toBe(1)
    const steps = p.steps.filter(s => s.kind === 'reveal')
    expect(steps.map(s => s.kind === 'reveal' && s.last)).toEqual([false, false, false, true])
  })
  it('шаги: гонка → завеса → N раскрытий → таблица', () => {
    expect(p.steps.map(s => s.kind)).toEqual(['race', 'veil', 'reveal', 'reveal', 'reveal', 'reveal', 'table'])
  })
  it('равный открытый счёт: порядок стабилен и совпадает с rankTeams (кто сильнее в последних раундах — выше)', () => {
    const t = input([[3, 4, 1], [4, 3, 1], [3, 4, 1]], { board: [1] })   // открыто: 7 / 7 / 7
    const a = buildFinalePlan(t), b = buildFinalePlan(t)
    expect(a.openOrder).toEqual(b.openOrder)
    // у t1 в последнем открытом раунде меньше (3 < 4): он ниже t0 и t2
    expect(a.openOrder[2]).toBe('t1')
    // t0 и t2 равны во всём: порядок как в итоговом рейтинге
    expect(a.openOrder.indexOf('t0')).toBeLessThan(a.openOrder.indexOf('t2'))
  })
  it('общая ничья по всем раундам не ломает план', () => {
    const p2 = buildFinalePlan(input([[1, 1, 1], [1, 1, 1], [1, 1, 1]], { board: [1] }))
    expect(new Set(p2.revealOrder).size).toBe(3)
    expect(p2.steps).toHaveLength(6)
  })
})

describe('finalePlan: слоты без наложений', () => {
  const perm = (slots: number[], n: number) => [...slots].sort((a, b) => a - b).join() === Array.from({ length: n }, (_, i) => i).join()
  for (const n of [1, 2, 3, 4, 5, 6, 7, 10]) {
    it(`${n} команд: в каждом кадре каждого шага слоты — перестановка 0…N-1, шагов N+3`, () => {
      const scores = Array.from({ length: n }, (_, i) => Array.from({ length: 8 }, (_, r) => ((i * 7 + r * 3) % 9) + (r > 5 ? i % 3 : 0)))
      const p = buildFinalePlan(input(scores, { board: [5] }))
      expect(p.steps).toHaveLength(n + 3)
      for (let s = 0; s < p.steps.length; s++) {
        const tl = stepTimeline(p, s)
        let prevAt = -1
        for (const f of [startFrame(p, s), ...tl.frames]) {
          expect(perm(Object.values(f.rows).map(r => r.slot), n)).toBe(true)
        }
        for (const f of tl.frames) { expect(f.at).toBeGreaterThanOrEqual(prevAt); prevAt = f.at; expect(f.at).toBeLessThanOrEqual(tl.durationMs) }
      }
    })
  }
  it('после последнего раскрытия строки стоят в итоговом порядке, места — из rankTeams', () => {
    const p = buildFinalePlan(input(S9, { board: [5] }))
    const last = stepTimeline(p, p.steps.length - 2).frames.at(-1)!
    p.finalOrder.forEach((id, i) => { expect(last.rows[id].slot).toBe(i); expect(last.rows[id].rank).toBe(p.place.get(id)); expect(last.rows[id].score).toBe(p.total.get(id)) })
    expect(last.flash).toBe(true)
    expect(last.rows['t3'].tone).toBe('win')
    expect(last.rows['t0'].tone).toBe('dim')
  })
  it('раскрытые — сверху (по итоговому рейтингу среди себя), нераскрытые — ниже в порядке открытого счёта', () => {
    const p = buildFinalePlan(input(S9, { board: [5] }))
    const L = revealLayout(p, 2)   // раскрыты t3 (52) и t2 (35)
    expect(L.get('t3')).toBe(0); expect(L.get('t2')).toBe(1)
    expect(L.get('t0')).toBe(2); expect(L.get('t1')).toBe(3)
  })
  it('гонка: места растут по плотной нумерации, при равенстве делят место', () => {
    const p = buildFinalePlan(input([[5, 1], [5, 1], [2, 1]], { board: [1] }))
    const st = openStandings(p, 1)
    expect(st.place.get('t0')).toBe(1); expect(st.place.get('t1')).toBe(1); expect(st.place.get('t2')).toBe(2)
  })
})

describe('finalePlan: лидер — закрытые раунды по одному', () => {
  it('у последней команды каждый закрытый раунд — отдельная «дробь» и отдельный +N, сумма сходится с итогом', () => {
    const p = buildFinalePlan(input(S9, { board: [5] }))
    const tl = stepTimeline(p, p.steps.length - 2)
    const deltas = uniqByKey(tl.frames.map(f => f.rows['t0'].delta))
    expect(deltas.map(d => d.text)).toEqual(['+1', '+1', '+1'])
    expect(tl.frames.filter(f => f.rows['t0'].drum)).toHaveLength(3)
    const scores = tl.frames.map(f => f.rows['t0'].score)
    expect(scores).toContain(42); expect(scores).toContain(43); expect(scores.at(-1)).toBe(44)
  })
  it('у остальных команд закрытые раунды — одним «+N» на сумму', () => {
    const p = buildFinalePlan(input(S9, { board: [5] }))
    const tl = stepTimeline(p, 2)   // t3: 20
    expect(uniqByKey(tl.frames.map(f => f.rows['t3'].delta)).map(d => d.text)).toEqual(['+20'])
  })
  it('дробные очки и минус показываются без хвоста', () => {
    const p = buildFinalePlan(input([[1, 2.5, 3], [1, 0.1 + 0.2, -1]], { board: [0] }))
    const t = uniqByKey(stepTimeline(p, 2).frames.map(f => f.rows['t1']?.delta)).map(d => d.text)
    expect(t.length).toBeGreaterThan(0)
    expect(t.join('')).not.toMatch(/\d{5}/)
  })
})

describe('finalePlan: управление', () => {
  const p = buildFinalePlan(input(S9, { board: [5] }))
  it('гонка к завесе идёт сама, остальное — по тапу или через 15 с', () => {
    expect(autoPolicy(p, 0, false).kind).toBe('auto')
    expect(autoPolicy(p, 1, false).kind).toBe('gated')
    expect(autoPolicy(p, 2, true)).toEqual({ kind: 'auto', delayMs: FIN_AUTO_GAP_MS })
    expect(autoPolicy(p, p.steps.length - 1, true).kind).toBe('end')
  })
  it('гонка без закрытых раундов к таблице по умолчанию ждёт тапа', () => {
    const q = buildFinalePlan(input(S9))
    expect(autoPolicy(q, 0, false).kind).toBe('gated')
    expect(autoPolicy(q, 0, true).delayMs).toBe(FIN_AUTO_GAP_MS)
  })
  it('шаг из базы приводится к допустимому (99 → таблица, мусор → 0)', () => {
    expect(clampStep(p, 99)).toBe(p.steps.length - 1)
    expect(clampStep(p, -3)).toBe(0)
    expect(clampStep(p, NaN)).toBe(0)
    expect(clampStep(p, undefined)).toBe(0)
  })
  it('подписи кнопки «дальше»', () => {
    expect(nextStepLabel(p, 0)).toContain('ЗАКРЫТ')
    expect(nextStepLabel(p, 1)).toContain('СЛЕДУЮЩУЮ')
    expect(nextStepLabel(p, p.steps.length - 3)).toContain('ПОСЛЕДНЮЮ')
    expect(nextStepLabel(p, p.steps.length - 2)).toContain('ТАБЛИЦУ')
    expect(nextStepLabel(p, p.steps.length - 1)).toBeNull()
  })
  it('оставшееся время считается от конца шага по переданным (серверным) часам', () => {
    expect(autoRemainingMs(1000, 15000, 4000)).toBe(12000)
    expect(autoRemainingMs(1000, 15000, 99999)).toBe(0)
  })
  it('плотные места', () => {
    const m = denseRanks(['a', 'b', 'c', 'd'], id => ({ a: 10, b: 10, c: 5, d: 0 } as Record<string, number>)[id])
    expect([m.get('a'), m.get('b'), m.get('c'), m.get('d')]).toEqual([1, 1, 2, 3])
  })
})

describe('finalePlan: подписи над полосами (10.86)', () => {
  const p = buildFinalePlan(input(S9, { board: [2, 5] }))
  it('в завесе и раскрытии подписи пустые, шапки нет; в гонке — «Раунд N · …»', () => {
    p.steps.forEach((st, i) => {
      const frames = stepTimeline(p, i).frames
      if (st.kind === 'race') expect(frames.some(f => /^Раунд \d/.test(f.label))).toBe(true)
      if (st.kind === 'veil' || st.kind === 'reveal') for (const f of frames) expect(f.label).toBe('')
    })
  })
  it('поле kicker из кадров убрано', () => {
    for (let i = 0; i < p.steps.length; i++) for (const f of stepTimeline(p, i).frames) expect('kicker' in f).toBe(false)
  })
  it('подпись «Победитель игры» не появляется в раскрытии: иначе шапка выросла бы посреди шага и сдвинула полосы', () => {
    const last = p.steps.length - 2
    expect(p.steps[last].kind).toBe('reveal')
    const fr = stepTimeline(p, last).frames
    expect(fr[fr.length - 1].flash).toBe(true)
    expect(fr[fr.length - 1].label).toBe('')
  })
})

describe('finalePlan: таблица разбивки', () => {
  it('подсвечен победитель каждого раунда (максимум в колонке), колонки — только зачётные раунды, итог — из рейтинга', () => {
    const p = buildFinalePlan(input(S9, { board: [5], off: [8] }))
    expect(p.table.cols).toHaveLength(8)
    p.table.cols.forEach((_, ci) => {
      const mx = Math.max(0, ...p.table.rows.map(r => r.parts[ci]))
      for (const r of p.table.rows) expect(r.best[ci]).toBe(mx > 0 && Math.abs(r.parts[ci] - mx) < 1e-9)
    })
    expect(p.table.rows.some(r => r.best.some(Boolean))).toBe(true)
    expect(p.table.rows[0].id).toBe(p.finalOrder[0])
  })
})

describe('finaleSnapshot: суммы берутся из подсчёта, а не пересчитываются', () => {
  const mkRound = (i: number, board = false, off = false) => ({
    id: `r${i}`, pack_id: 'p', position: i, mechanic: 'standard', title_lines: [`Р ${i}`], rules: [], rules_audio: null, timer_seconds: 30,
    settings: board ? { show_scoreboard_after: true } : {}, off_scoreboard: off, answers_reveal: 'after_round', meta_line_override: null, status: 'ready', questions: [],
  })
  const pack = { rounds: [mkRound(0), mkRound(1, true), mkRound(2), mkRound(3, false, true), mkRound(4)] } as unknown as LoadedPack
  const teams = [{ id: 'a', name: 'А' }, { id: 'b', name: 'Б' }] as Team[]
  const paper = (t: string, r: number, v: number) => ({ team_id: t, question_ref: `q-paper-${r}`, round_number: r, answer_text: '', stake: v }) as unknown as Answer
  const answers = [paper('a', 0, 3), paper('a', 1, 4), paper('a', 2, 1), paper('a', 4, 2), paper('b', 0, 2), paper('b', 1, 2), paper('b', 2, 9), paper('b', 4, 1), paper('a', 3, 50)]
  it('ничья не создаёт лишний шаг награждения, все сценарии видят те же места', () => {
    const tied = answers.map(a => a.team_id === 'a' && a.round_number === 2 ? paper('a', 2, 5) : a)
    for (const mode of ['secret', 'show', 'bar'] as const) {
      const result = finaleSnapshot(pack, teams, tied, mode)
      expect(result.places).toEqual([1])
      expect(result.rows.map(r => [r.total, r.place, r.shared])).toEqual([[14, 1, true], [14, 1, true]])
      expect(result.scored.map(x => x.i)).toEqual([0, 1, 2, 4])
      if (mode === 'secret') expect(result.plan?.finalOrder).toEqual(result.rows.map(r => r.team.id))
      else expect(result.plan).toBeNull()
    }
  })
  it('при пустом списке нет медалей, при четырёх разных местах награждаем с третьего', () => {
    expect(finaleSnapshot(pack, [], [], 'bar').places).toEqual([])
    const four = ['a', 'b', 'c', 'd'].map(id => ({ id, name: id })) as Team[]
    expect(finaleSnapshot(pack, four, four.map((t, i) => paper(t.id, 0, i)), 'bar').places).toEqual([3, 2, 1])
  })
  it('раунд вне зачёта (50 очков) не попадает ни в открытый счёт, ни в итог', () => {
    const p: FinalePlan = finaleSnapshot(pack, teams, answers, 'secret').plan!
    expect(p.openRounds).toEqual([0, 1]); expect(p.closedRounds).toEqual([2, 4])
    expect(p.total.get('a')).toBe(10); expect(p.total.get('b')).toBe(14)
    expect(p.open.get('a')).toBe(7); expect(p.closedSum.get('a')).toBe(3)
    expect(p.finalOrder).toEqual(['b', 'a'])
    expect(p.revealOrder).toEqual(['b', 'a'])   // b по открытому (4) — последний
  })
})
