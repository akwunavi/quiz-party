// ═══ «Лабиринт»: решения пульта (10.137) ═══
import { describe, it, expect } from 'vitest'
import { rng } from '../anagram'
import type { Answer, MazeState } from '../../types/quiz'
import {
  mazeChoose, mazeListenDone, mazeOpenTurn, mazeSetOver, mazeSettingsOf, mazeStartListen, mazeVerdict, newMaze, mazeForwards, mazeMoveRef, MAZE_LIMITS,
  type MazeCfg,
} from '../maze'
import { buildMaze, forkOf, mazeDoors } from '../mazeGen'
import {
  MAZE_STEPS, fitMazeSetting, mazeAnswerRow, mazeCircle, mazeDoorChoices, mazeLastOutcome, mazeMain, mazeOverrideTarget, mazePatchFor,
  mazeSettingDefs, mazeStep,
} from '../mazeAdmin'

const scope = { round: 2, game: 'g1' }
const T = 50
const cfg = (o: Partial<MazeCfg> = {}): MazeCfg => ({ ...mazeSettingsOf({ pathLen: 4 }), ...o })
const ok = <X,>(v: X | null): X => { expect(v).not.toBeNull(); return v as X }
const seeded = () => newMaze(scope, ['a', 'b'], { a: 5, b: 1 }, rng(11))        // очередь: b, a
const doorKind = (d: MazeState, team: string, kind: 'forward' | 'dead') =>
  mazeDoors(d.seed, d.teamSeeds[team], mazeForwards(d, team)).find(x => x.kind === kind)!.digit
const atChoose = (d = seeded()) => ok(mazeOpenTurn(d, T))
const atPause = (digit?: number, d = atChoose()) => ok(mazeChoose(d, d.cur!.team, digit ?? doorKind(d, d.cur!.team, 'forward'), T, () => 0.5, '2099-01-01T00:00:00.000Z'))
const atAnswering = (d = atPause()) => ok(mazeListenDone(ok(mazeStartListen(d, 3, 20)), '2099-01-01T00:00:20.000Z'))
const atVerdict = (good: boolean, kind: 'forward' | 'dead' = 'forward') => {
  const d = atPause(undefined, atChoose())
  const team = d.cur!.team
  const s = atAnswering(kind === 'dead' ? atPause(doorKind(atChoose(), team, 'dead')) : d)
  return ok(mazeVerdict(s, team, good, 'host', '2099-01-01T00:00:06.000Z', cfg()))
}
const row = (team: string, turn: number, over: Partial<Answer> = {}): Answer => ({
  id: `r-${team}-${turn}`, team_id: team, game_id: 'g1', question_ref: mazeMoveRef(2, turn), round_number: 2, answer_text: 'ответ', stake: null,
  is_correct: null, updated_at: 't', ...over,
})

describe('лента стадий и круг', () => {
  it('пять сегментов, фаза по стадии', () => {
    expect(MAZE_STEPS).toHaveLength(5)
    const m = (stage: MazeState['stage']) => mazeStep({ stage })
    expect(['idle', 'preview', 'choose', 'pause', 'listen', 'answering', 'verdict', 'done'].map(s => m(s as MazeState['stage']))).toEqual([0, 0, 0, 1, 2, 3, 4, 4])
  })
  it('круг = число ходов ходящей команды + 1; на вердикте ход уже сыгран', () => {
    expect(mazeCircle(seeded())).toBe(1)
    expect(mazeCircle(atChoose())).toBe(1)
    expect(mazeCircle(atVerdict(true))).toBe(1)
  })
})

describe('главная кнопка', () => {
  const now = Date.parse('2099-01-01T00:00:00.000Z')
  it('по стадиям: старт, показ карты, ждём выбор/паузу/отрывок/ответ, дальше, завершить', () => {
    expect(mazeMain(seeded(), { nowMs: now })).toMatchObject({ kind: 'start', live: false })
    const pv = ok(mazeOpenTurn(seeded(), T, '2099-01-01T00:00:20.000Z'))
    expect(mazeMain(pv, { nowMs: now })).toMatchObject({ kind: 'skip_preview', live: false, sec: 20, team: 'b' })
    expect(mazeMain(atChoose(), { nowMs: now })).toMatchObject({ kind: 'choosing', live: true })
    expect(mazeMain(atPause(), { nowMs: now })).toMatchObject({ kind: 'pausing', live: true, sec: 0 })
    expect(mazeMain(atPause(), { nowMs: now - 3000 })).toMatchObject({ kind: 'pausing', sec: 3 })
    const l = ok(mazeStartListen(atPause(), 3, 22))
    expect(mazeMain(l, { nowMs: now })).toMatchObject({ kind: 'playing', live: true, sec: 22 })
    expect(mazeMain(atAnswering(), { nowMs: now, answerLeftSec: 9 })).toMatchObject({ kind: 'waiting', live: true, sec: 9 })
    expect(mazeMain(atVerdict(true), { nowMs: now })).toMatchObject({ kind: 'next', live: false })
    expect(mazeMain({ ...atVerdict(true), stage: 'done' }, { nowMs: now })).toMatchObject({ kind: 'finish', live: false })
  })
})

describe('сетка дверей', () => {
  it('число дверей и цифры совпадают с forkOf(buildMaze(...)) на 120 сидов и всех развилках', () => {
    for (let s = 1; s <= 120; s++) {
      const seed = s * 7919, ts = s * 104729
      const m = buildMaze(seed, ts, 6)
      for (let i = 0; i < 6; i++) {
        const want = forkOf(m, i)!.doors.map(x => x.digit).sort((a, b) => a - b)
        const got = mazeDoors(seed, ts, i).map(x => x.digit).sort((a, b) => a - b)
        expect(got).toEqual(want)
      }
    }
  }, 60000)
  it('есть на выборе и на паузе (выбранная помечена); в остальных стадиях — нет; вид двери не выдаётся', () => {
    const c = ok(mazeDoorChoices(atChoose()))
    expect(c.doors.length).toBeGreaterThanOrEqual(2); expect(c.doors.length).toBeLessThanOrEqual(3)
    expect(c.doors.every(x => !x.closed && !x.chosen)).toBe(true)
    expect(Object.keys(c.doors[0]).sort()).toEqual(['chosen', 'closed', 'digit'])
    const fw = doorKind(atChoose(), atChoose().cur!.team, 'forward')
    const p = ok(mazeDoorChoices(atPause(fw)))
    expect(p.doors.filter(x => x.chosen).map(x => x.digit)).toEqual([fw])
    expect(mazeDoorChoices(seeded())).toBeNull()
    expect(mazeDoorChoices(atAnswering())).toBeNull()
  })
  it('дверь-тупик после верного ответа закрыта навсегда (в сетке closed), верная — нет', () => {
    const v = atVerdict(true, 'dead')
    expect(mazeLastOutcome(v)).toBe('dead')
    const team = v.cur!.team
    const back = { ...v, stage: 'choose' as const, cur: { team, turn: 2, fork: v.cur!.fork } }
    const c = ok(mazeDoorChoices(back))
    expect(c.doors.filter(x => x.closed).map(x => x.digit)).toEqual([v.moves[0].door])
    expect(c.doors.some(x => !x.closed)).toBe(true)
  })
})

describe('«всё-таки верно» и ответы', () => {
  it('только на вердикте-промахе этого хода; строка ответа — цель, без строки — команда + ссылка на ход', () => {
    expect(mazeOverrideTarget(atVerdict(true), [], 2)).toBeNull()
    expect(mazeOverrideTarget(atAnswering(), [], 2)).toBeNull()
    expect(mazeOverrideTarget(seeded(), [], 2)).toBeNull()
    const d = atVerdict(false)
    expect(mazeLastOutcome(d)).toBe('miss')
    const t0 = ok(mazeOverrideTarget(d, [], 2))
    expect(t0).toEqual({ team_id: d.cur!.team, question_ref: mazeMoveRef(2, d.cur!.turn) })
    const r = row(d.cur!.team, d.cur!.turn)
    expect(mazeOverrideTarget(d, [row('zzz', 0), r], 2)).toBe(r)
    expect(mazeAnswerRow([r], 2, d.cur!.turn, d.cur!.team)).toBe(r)
    expect(mazeAnswerRow([r], 2, undefined, 'b')).toBeUndefined()
  })
})

describe('настройки: границы и объяснения', () => {
  const d = seeded()
  it('строки настроек и шаги', () => {
    const defs = mazeSettingDefs(cfg())
    expect(defs.map(x => x.key)).toEqual(['pathLen', 'place1', 'place2', 'place3', 'perCorrect', 'pauseSec', 'listenMin', 'listenMax', 'answerSec', 'previewSec'])
    expect(defs.find(x => x.key === 'perCorrect')).toMatchObject({ step: 0.5, value: 0.5 })
    expect(defs.filter(x => x.key.startsWith('place')).map(x => x.value)).toEqual([5, 3, 2])
  })
  it('время на ответ 10–60, пауза 1–10, показ карты 0–60: за границей — ближайшее допустимое и объяснение', () => {
    expect(fitMazeSetting(d, 'answerSec', 5, cfg({ answerSec: 10 }))).toMatchObject({ value: 10 })
    expect(fitMazeSetting(d, 'answerSec', 5, cfg({ answerSec: 10 })).note).toMatch(/от 10 до 60/)
    expect(fitMazeSetting(d, 'answerSec', 65, cfg({ answerSec: 60 })).value).toBe(60)
    expect(fitMazeSetting(d, 'answerSec', 20, cfg()).note).toBeUndefined()
    expect(fitMazeSetting(d, 'pauseSec', 11, cfg({ pauseSec: 10 }))).toMatchObject({ value: 10 })
    expect(fitMazeSetting(d, 'previewSec', -5, cfg({ previewSec: 0 })).value).toBe(0)
    expect(fitMazeSetting(d, 'previewSec', 0, cfg({ previewSec: 5 })).note).toBeUndefined()   // 0 — «без показа», это допустимо
    expect(fitMazeSetting(d, 'perCorrect', 10.5, cfg({ perCorrect: 10 }))).toMatchObject({ value: 10 })
    expect(fitMazeSetting(d, 'place1', -1, cfg()).value).toBe(0)
  })
  it('длина пути: не меньше «развилка лидера + 1» и заморожена после первого выхода — с объяснением', () => {
    expect(fitMazeSetting(d, 'pathLen', 31, cfg({ pathLen: 30 })).value).toBe(30)
    expect(fitMazeSetting(d, 'pathLen', 2, cfg({ pathLen: 3 })).value).toBe(3)
    expect(fitMazeSetting(d, 'pathLen', 12, cfg({ pathLen: 11 }))).toEqual({ value: 12 })
    // лидер на развилке 5 (5 пройдено) → не меньше 6
    const lead = { ...d, moves: Array.from({ length: 5 }, (_, i) => ({ turn: i, team: 'a', fork: i, door: 1, track: i, ok: true, outcome: 'forward' as const, by: 'host' as const })) }
    const r = fitMazeSetting(lead, 'pathLen', 4, cfg({ pathLen: 5 }))
    expect(r.value).toBe(6); expect(r.note).toMatch(/меньше 6 нельзя/)
    const exited = { ...d, exits: { a: 3 } }
    const f = fitMazeSetting(exited, 'pathLen', 9, cfg({ pathLen: 10 }))
    expect(f.value).toBe(10); expect(f.note).toMatch(/уже вышел/)
  })
  it('«от» не больше «до» и наоборот — объяснение вместо молчаливой подгонки', () => {
    const c = cfg({ listenMin: 15, listenMax: 30 })
    expect(fitMazeSetting(d, 'listenMin', 35, c)).toMatchObject({ value: 15 })
    expect(fitMazeSetting(d, 'listenMin', 35, c).note).toMatch(/поднимите «до»/)
    expect(fitMazeSetting(d, 'listenMax', 10, c)).toMatchObject({ value: 30 })
    expect(fitMazeSetting(d, 'listenMax', 10, c).note).toMatch(/опустите «от»/)
    expect(fitMazeSetting(d, 'listenMax', 35, c)).toEqual({ value: 35 })
  })
  it('границы пульта совпадают с mazeSetOver: итоговое значение одно и то же на всём диапазоне', () => {
    const c = cfg()
    for (const k of ['pauseSec', 'answerSec', 'previewSec', 'perCorrect'] as const) {
      const lim = MAZE_LIMITS[k]
      for (let v = lim[0] - 3; v <= lim[1] + 3; v += 0.5) {
        const fit = fitMazeSetting(d, k, v, c).value
        const over = mazeSetOver(d, { [k]: v }, { pathLen: 4 })?.over as Record<string, number> | undefined
        const effective = over?.[k] ?? (c as unknown as Record<string, number>)[k]
        expect(fit, `${k}=${v}`).toBe(effective)
      }
    }
  })
  it('патч места пишет таблицу целиком (до 4 значений), остальное — одним полем', () => {
    expect(mazePatchFor('place2', 4, cfg())).toEqual({ placePoints: [5, 4, 2] })
    expect(mazePatchFor('place3', 1, cfg({ placePoints: [5] }))).toEqual({ placePoints: [5, 0, 1] })
    expect(mazePatchFor('place1', 9, cfg({ placePoints: [5, 3, 2, 1] }))).toEqual({ placePoints: [9, 3, 2, 1] })
    expect(mazePatchFor('answerSec', 25, cfg())).toEqual({ answerSec: 25 })
    const over = ok(mazeSetOver(d, mazePatchFor('place1', 8, cfg()), { pathLen: 4 }))
    expect(mazeSettingsOf({ pathLen: 4 }, over.over).placePoints).toEqual([8, 3, 2])
  })
})
