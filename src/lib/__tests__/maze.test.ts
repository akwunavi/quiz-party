import { describe, it, expect } from 'vitest'
import { rng } from '../anagram'
import {
  mazeOf, mazeSettingsOf, newMaze, mazeOpenTurn, mazeChoose, mazeUndoChoice, mazeStartListen, mazeListenDone, mazeVerdict, mazeEnd,
  mazeSetOver, fitMazePathLen, mazePlaces, mazeScores, mazeGuessedTracks, mazeNextTeam, mazeTrackPool, mazePickListen,
  mazeForwards, mazeClosedDoors, mazeMaxFork, MAZE_LIMITS, type MazeCfg,
  mazePreviewDone, mazeFoldDoor, isMazeVoided, mazeDoorRef, mazeResultRows, mazeResultsStale,
} from '../maze'
import { mazeDoors, buildMaze } from '../mazeGen'
import { mazeVisible, mazeScreen } from '../mazeView'
import type { MazeState } from '../../types/quiz'

const scope = { round: 2, game: 'g1' }
const cfg = (o: Partial<MazeCfg> = {}): MazeCfg => ({ ...mazeSettingsOf({ pathLen: 3 }), ...o })
const seeded = (teams = ['a', 'b', 'c'], scores: Record<string, number> = { a: 5, b: 1, c: 3 }) => newMaze(scope, teams, scores, rng(42))
const T = 100   // треков в раунде

function forwardDigit(d: MazeState, team: string): number {
  return mazeDoors(d.seed, d.teamSeeds[team], mazeForwards(d, team)).find(x => x.kind === 'forward')!.digit
}
function deadDigits(d: MazeState, team: string): number[] {
  return mazeDoors(d.seed, d.teamSeeds[team], mazeForwards(d, team)).filter(x => x.kind === 'dead').map(x => x.digit)
}
/** Один полный ход: выбор двери `digit`, вердикт `ok`. */
function play(d: MazeState, digit: number, ok: boolean, c = cfg(), tracks = T, r = rng(1)): MazeState {
  let s = mazeOpenTurn(d, tracks)!
  const team = s.cur!.team
  s = mazeChoose(s, team, digit, tracks, r, 'p')!
  s = mazeStartListen(s, 3, 20)!
  s = mazeListenDone(s, 'dl')!
  return mazeVerdict(s, team, ok, 'auto', 'n', c)!
}

describe('сев и очередь', () => {
  it('слабейшая по баллам на начало раунда ходит первой, каждая команда со своим сидом', () => {
    const d = seeded()
    expect(d.order).toEqual(['b', 'c', 'a'])
    expect(d.stage).toBe('idle')
    expect(new Set(Object.values(d.teamSeeds)).size).toBe(3)
  })
  it('mazeOf сверяет раунд и игру', () => {
    const d = seeded()
    expect(mazeOf({ maze: d }, scope)).toBe(d)
    expect(mazeOf({ maze: d }, { round: 3, game: 'g1' })).toBeNull()
    expect(mazeOf({ maze: d }, { round: 2, game: 'g2' })).toBeNull()
    expect(mazeOf(undefined, scope)).toBeNull()
  })
})

describe('переходы и идемпотентность', () => {
  it('полный ход: idle → choose → pause → listen → answering → verdict; повторы дают null', () => {
    const d0 = seeded()
    const s1 = mazeOpenTurn(d0, T)!
    expect(s1.stage).toBe('choose'); expect(s1.cur).toMatchObject({ team: 'b', turn: 0, fork: 0 })
    expect(mazeOpenTurn(s1, T)).toBeNull()
    const dg = forwardDigit(s1, 'b')
    expect(mazeChoose(s1, 'a', dg, T, rng(1), 'p')).toBeNull()            // не её ход
    expect(mazeChoose(s1, 'b', 9, T, rng(1), 'p')).toBeNull()             // такой двери нет
    const s2 = mazeChoose(s1, 'b', dg, T, rng(1), 'p')!
    expect(s2.stage).toBe('pause'); expect(s2.cur!.track).toBeGreaterThanOrEqual(0)
    expect(mazeChoose(s2, 'b', dg, T, rng(1), 'p')).toBeNull()
    expect(mazeListenDone(s2, 'x')).toBeNull()
    const s3 = mazeStartListen(s2, 4, 20)!
    expect(mazeStartListen(s3, 4, 20)).toBeNull()
    expect(mazeVerdict(s3, 'b', true, 'auto', 'n', cfg())).toBeNull()      // ещё не answering
    const s4 = mazeListenDone(s3, 'dl')!
    expect(mazeListenDone(s4, 'dl')).toBeNull()
    expect(mazeVerdict(s4, 'a', true, 'auto', 'n', cfg())).toBeNull()      // «откуда жали»: чужая команда
    const s5 = mazeVerdict(s4, 'b', true, 'auto', 'n', cfg())!
    expect(s5.stage).toBe('verdict'); expect(s5.moves).toHaveLength(1)
    expect(mazeVerdict(s5, 'b', true, 'auto', 'n', cfg())).toBeNull()      // повтор того же вердикта
    expect(mazeNextTeam(s5)).toBe('c')
    expect(mazeOpenTurn(s5, T)!.cur).toMatchObject({ team: 'c', turn: 1 })
  })

  it('верно + вперёд: шаг, трек выбыл из пула', () => {
    const d = seeded()
    const s = play(d, forwardDigit(mazeOpenTurn(d, T)!, 'b'), true)
    expect(s.moves[0]).toMatchObject({ outcome: 'forward', ok: true, fork: 0 })
    expect(mazeForwards(s, 'b')).toBe(1)
    expect(mazeGuessedTracks(s)).toEqual([s.moves[0].track])
    expect(mazeTrackPool(s, T)).toHaveLength(T - 1)
  })

  it('тупик: +0,5, позиция та же, трек выбыл, дверь закрыта навсегда, верная не закрывается', () => {
    const d = seeded()
    const opened = mazeOpenTurn(d, T)!
    const dead = deadDigits(opened, 'b')[0]
    const s = play(d, dead, true)
    expect(s.moves[0].outcome).toBe('dead')
    expect(mazeForwards(s, 'b')).toBe(0)
    expect(mazeGuessedTracks(s)).toHaveLength(1)
    expect(mazeScores(s, cfg()).b.pts).toBeGreaterThanOrEqual(0.5)
    expect(mazeClosedDoors(s, 'b', 0)).toEqual([dead])
    // два других хода (c, a), затем снова b: закрытую дверь выбрать нельзя
    let n = play(s, forwardDigit(mazeOpenTurn(s, T)!, 'c'), false)
    n = play(n, forwardDigit(mazeOpenTurn(n, T)!, 'a'), false)
    const again = mazeOpenTurn(n, T)!
    expect(again.cur!.team).toBe('b')
    expect(mazeChoose(again, 'b', dead, T, rng(1), 'p')).toBeNull()
    expect(mazeChoose(again, 'b', forwardDigit(again, 'b'), T, rng(1), 'p')).not.toBeNull()
  })

  it('промах: ничего не закрывается, трек возвращается в пул, ход переходит', () => {
    const d = seeded()
    const o = mazeOpenTurn(d, T)!
    const s = play(d, forwardDigit(o, 'b'), false)
    expect(s.moves[0]).toMatchObject({ ok: false, outcome: 'miss' })
    expect(mazeClosedDoors(s, 'b', 0)).toEqual([])
    expect(mazeGuessedTracks(s)).toEqual([])
    expect(mazeTrackPool(s, T)).toHaveLength(T)
    expect(mazeForwards(s, 'b')).toBe(0)
    expect(mazeNextTeam(s)).toBe('c')
    // та же дверь снова доступна
    let n = play(s, 1, false)
    n = play(n, 1, false)
    expect(mazeChoose(mazeOpenTurn(n, T)!, 'b', forwardDigit(n, 'b'), T, rng(1), 'p')).not.toBeNull()
  })

  it('отмена выбора возвращает на choose', () => {
    const o = mazeOpenTurn(seeded(), T)!
    const p = mazeChoose(o, 'b', 1, T, rng(1), 'p')!
    expect(mazeUndoChoice(o)).toBeNull()
    expect(mazeUndoChoice(p)!.stage).toBe('choose')
    expect(mazeUndoChoice(p)!.cur!.door).toBeUndefined()
  })

  it('пул пуст — раунд завершается', () => {
    const o = mazeOpenTurn(seeded(), 1)!
    const d1 = { ...o, guessed: [0] }
    expect(mazeChoose(d1, 'b', 1, 1, rng(1), 'p')!.stage).toBe('done')
    expect(mazeOpenTurn({ ...seeded(), guessed: [0] }, 1)!.stage).toBe('done')
  })

  it('mazeEnd: в любой стадии, повтор — null', () => {
    const s = mazeEnd(mazeOpenTurn(seeded(), T)!)!
    expect(s.stage).toBe('done'); expect(s.cur).toBeUndefined()
    expect(mazeEnd(s)).toBeNull()
  })

  it('длина отрывка по жребию — в границах', () => {
    const r = rng(5)
    for (let i = 0; i < 500; i++) { const v = mazePickListen({ listenMin: 15, listenMax: 30 }, r); expect(v).toBeGreaterThanOrEqual(15); expect(v).toBeLessThanOrEqual(30) }
    expect(mazePickListen({ listenMin: 20, listenMax: 20 }, () => 0.999)).toBe(20)
  })
})

describe('выход, доигрывание круга, исправление вердикта', () => {
  const runToExit = () => {
    // N = 3, порядок b, c, a. b проходит три развилки подряд (ходы 0,3,6 при чужих промахах)
    let d = seeded()
    const c = cfg({ pathLen: 3 })
    for (let round = 0; round < 3; round++) {
      d = play(d, forwardDigit(mazeOpenTurn(d, T)!, 'b'), true, c)       // b вперёд
      if (round < 2) {
        d = play(d, 1, false, c)                                        // c промах
        d = play(d, 1, false, c)                                        // a промах
      }
    }
    return d
  }
  it('первый выход ставит lastTurn; остальные доигрывают круг, затем done', () => {
    const d = runToExit()
    expect(d.exits).toEqual({ b: 6 })
    expect(d.lastTurn).toBe(8)                                          // после b ещё c и a в этом круге
    const c = cfg({ pathLen: 3 })
    let s = play(d, 1, false, c)                                        // c
    expect(mazeOpenTurn(s, T)!.stage).toBe('choose')                    // a ещё ходит
    s = play(s, 1, false, c)                                            // a
    expect(mazeOpenTurn(s, T)!.stage).toBe('done')                      // круг доигран
    expect(mazePlaces(s)[0]).toBe('b')
  })
  it('вышедшая команда пропускается; вышли все — done сразу', () => {
    const d = runToExit()
    expect(mazeNextTeam(d)).toBe('c')
    const c = cfg({ pathLen: 3 })
    let s = d
    for (const t of ['c', 'a']) s = play(s, forwardDigit(mazeOpenTurn(s, T)!, t), true, c)
    // c и a сделали по 1 шагу, круг кончился
    expect(mazeOpenTurn(s, T)!.stage).toBe('done')
    // все вышли: nextTeam = null
    const all = { ...s, exits: { a: 1, b: 2, c: 3 } }
    expect(mazeNextTeam(all)).toBeNull()
    expect(mazeOpenTurn({ ...all, stage: 'verdict' }, T)!.stage).toBe('done')
  })
  it('выход сам считает N из настроек: N=1 нельзя, но при pathLen 1 на уровне вердикта выход после первого шага', () => {
    const d = seeded()
    const o = mazeOpenTurn(d, T)!
    let s = mazeChoose(o, 'b', forwardDigit(o, 'b'), T, rng(1), 'p')!
    s = mazeListenDone(mazeStartListen(s, 0, 15)!, 'dl')!
    const v = mazeVerdict(s, 'b', true, 'host', 'n', { pathLen: 1 })!
    expect(v.exits).toEqual({ b: 0 }); expect(v.lastTurn).toBe(2)
  })
  it('исправление вердикта на verdict: «всё-таки верно» пересчитывает исход, lastTurn и пул; тот же вердикт — null', () => {
    const d = seeded()
    const o = mazeOpenTurn(d, T)!
    let s = mazeChoose(o, 'b', forwardDigit(o, 'b'), T, rng(1), 'p')!
    s = mazeListenDone(mazeStartListen(s, 0, 15)!, 'dl')!
    const miss = mazeVerdict(s, 'b', false, 'auto', 'n', cfg())!
    expect(mazeVerdict(miss, 'b', false, 'host', 'n', cfg())).toBeNull()
    const fixed = mazeVerdict(miss, 'b', true, 'host', 'n', cfg())!
    expect(fixed.moves).toHaveLength(1); expect(fixed.moves[0]).toMatchObject({ ok: true, outcome: 'forward', by: 'host' })
    expect(mazeGuessedTracks(fixed)).toHaveLength(1)
    const back = mazeVerdict(fixed, 'b', false, 'host', 'n', cfg())!
    expect(back.moves[0].outcome).toBe('miss'); expect(mazeGuessedTracks(back)).toEqual([])
    // исправление выхода откатывает exits/lastTurn
    const ex = mazeVerdict(miss, 'b', true, 'host', 'n', { pathLen: 1 })!
    expect(ex.exits).toEqual({ b: 0 })
    const unex = mazeVerdict(ex, 'b', false, 'host', 'n', { pathLen: 1 })!
    expect(unex.exits).toBeUndefined(); expect(unex.lastTurn).toBeUndefined()
  })
  it('после следующего хода прошлый вердикт не переписывается', () => {
    const d = seeded()
    const s = play(d, 1, false)
    const next = mazeOpenTurn(s, T)!
    expect(mazeVerdict(next, 'b', true, 'host', 'n', cfg())).toBeNull()
  })
})

describe('места и очки', () => {
  it('вышедшие — по меньшему числу ходов, при равенстве раньше по очереди; невышедшие — по развилкам', () => {
    const d: MazeState = { ...seeded(), exits: { a: 9, c: 9 }, moves: [
      ...[0, 1, 2].map(i => ({ turn: i, team: 'a', fork: i, door: 1, track: i, ok: true, outcome: 'forward' as const, by: 'auto' as const })),
      ...[3, 4, 5].map(i => ({ turn: i, team: 'c', fork: i - 3, door: 1, track: i, ok: true, outcome: 'forward' as const, by: 'auto' as const })),
      { turn: 6, team: 'b', fork: 0, door: 1, track: 6, ok: true, outcome: 'forward' as const, by: 'auto' as const },
    ] }
    // order = b, c, a: c и a по 3 хода — раньше по очереди c
    expect(mazePlaces(d)).toEqual(['c', 'a', 'b'])
    const sc = mazeScores(d, { perCorrect: 0.5, placePoints: [5, 3, 2] })
    expect(sc.c).toEqual({ correct: 3, place: 1, pts: 6.5 })
    expect(sc.a).toEqual({ correct: 3, place: 2, pts: 4.5 })
    expect(sc.b).toEqual({ correct: 1, place: 3, pts: 2.5 })
  })
  it('мест больше, чем чисел в таблице, — 0 за место', () => {
    const d = seeded(['a', 'b', 'c'])
    const sc = mazeScores(d, { perCorrect: 0.5, placePoints: [5] })
    expect(Object.values(sc).map(x => x.pts).sort()).toEqual([0, 0, 5])
  })
  it('тупики считаются верными ответами', () => {
    const d = seeded()
    const s = play(d, deadDigits(mazeOpenTurn(d, T)!, 'b')[0], true)
    expect(mazeScores(s, { perCorrect: 0.5, placePoints: [0] }).b.correct).toBe(1)
  })
})

describe('настройки', () => {
  it('значения по умолчанию', () => {
    expect(mazeSettingsOf(undefined)).toEqual({ pathLen: 10, pauseSec: 3, previewSec: 20, answerSec: 15, listenMin: 15, listenMax: 30, perCorrect: 0.5, placePoints: [5, 3, 2], chooseMode: 'voice', autoJudge: false, judgeParts: 'any' })
  })
  it('весь диапазон зажимается в границы; мусор — значение по умолчанию; шаг 0,5', () => {
    const L = MAZE_LIMITS
    for (const k of ['pathLen', 'pauseSec', 'answerSec', 'listenMin', 'listenMax', 'perCorrect'] as const) {
      for (let v = -5; v <= 200; v += 0.25) {
        const x = mazeSettingsOf({ [k]: v })[k]
        expect(x).toBeGreaterThanOrEqual(L[k][0]); if (k !== 'listenMax') expect(x).toBeLessThanOrEqual(L[k][1])
        if (k === 'perCorrect') expect(x * 2).toBe(Math.round(x * 2))
      }
      expect(mazeSettingsOf({ [k]: 'мусор' })[k]).toBe(mazeSettingsOf({})[k])
      expect(mazeSettingsOf({ [k]: null })[k]).toBe(mazeSettingsOf({})[k])
    }
    expect(mazeSettingsOf({ answerSec: 5 }).answerSec).toBe(10)
    expect(mazeSettingsOf({ perCorrect: 0 }).perCorrect).toBe(0)
    expect(mazeSettingsOf({ perCorrect: 0.3 }).perCorrect).toBe(0.5)
    expect(mazeSettingsOf({ listenMin: 40, listenMax: 20 }).listenMax).toBe(40)
    expect(mazeSettingsOf({ placePoints: [9, 7, 5, 3, 1] }).placePoints).toEqual([9, 7, 5, 3])
    expect(mazeSettingsOf({ placePoints: [99, -1] }).placePoints).toEqual([50, 0])
    expect(mazeSettingsOf({ placePoints: 'x' }).placePoints).toEqual([5, 3, 2])
  })
  it('over сильнее настроек раунда; paper — только вслух, без автопроверки', () => {
    expect(mazeSettingsOf({ pathLen: 8, chooseMode: 'phones' }, { pathLen: 12 }).pathLen).toBe(12)
    expect(mazeSettingsOf({ chooseMode: 'phones', autoJudge: true }).chooseMode).toBe('phones')
    const p = mazeSettingsOf({ chooseMode: 'phones', autoJudge: true }, { chooseMode: 'phones' }, true)
    expect(p.chooseMode).toBe('voice'); expect(p.autoJudge).toBe(false)
  })
  it('mazeSetOver: зажим, идемпотентность, любая стадия', () => {
    const d = seeded()
    const s = mazeSetOver(d, { pathLen: 15, answerSec: 99, perCorrect: 1 })!
    expect(s.over).toEqual({ pathLen: 15, answerSec: 60, perCorrect: 1 })
    expect(mazeSetOver(s, { pathLen: 15, answerSec: 99, perCorrect: 1 })).toBeNull()
    expect(mazeSetOver({ ...s, stage: 'done' }, { placePoints: [7, 4] })!.over!.placePoints).toEqual([7, 4])
    expect(mazeSetOver(d, { chooseMode: 'phones' })!.over!.chooseMode).toBe('phones')
  })
  it('смена N посреди раунда: не меньше «развилка лидера + 1», после выхода — заморожено; объяснение', () => {
    let d = seeded()
    const c = cfg({ pathLen: 10 })
    for (let i = 0; i < 3; i++) {
      d = play(d, forwardDigit(mazeOpenTurn(d, T)!, 'b'), true, c)
      d = play(d, 1, false, c); d = play(d, 1, false, c)
    }
    expect(mazeMaxFork(d)).toBe(3)
    const r = fitMazePathLen(d, 3, 10)
    expect(r.value).toBe(4); expect(r.note).toMatch(/4/)
    expect(fitMazePathLen(d, 12, 10)).toEqual({ value: 12 })
    expect(mazeSetOver(d, { pathLen: 3 }, { pathLen: 10 })!.over!.pathLen).toBe(4)
    const ex = { ...d, exits: { b: 5 } }
    expect(fitMazePathLen(ex, 20, 10).value).toBe(10)
    expect(fitMazePathLen(ex, 20, 10).note).toBeTruthy()
  })
  it('смена N не меняет уже пройденную видимую часть лабиринта', () => {
    const d = seeded()
    const m10 = buildMaze(d.seed, d.teamSeeds.b, 10), m14 = buildMaze(d.seed, d.teamSeeds.b, 14)
    const mv = [{ turn: 0, team: 'b', fork: 0, door: forwardDigit(d, 'b'), track: 0, ok: true, outcome: 'forward' as const, by: 'auto' as const }]
    const a = mazeVisible(m10, mv), b = mazeVisible(m14, mv)
    expect(b.head).toEqual(a.head); expect(b.trail).toEqual(a.trail); expect([...b.revealed].sort()).toEqual([...a.revealed].sort())
  })
})

describe('mazeView: туман и карточки', () => {
  const m = buildMaze(11, 22, 5)
  const mv = (fork: number, door: number, outcome: 'forward' | 'dead' | 'miss', turn = fork) =>
    ({ turn, team: 't', fork, door, track: turn, ok: outcome !== 'miss', outcome, by: 'auto' as const })
  const fwd = (i: number) => m.forks[i].doors.find(d => d.kind === 'forward')!.digit
  const dead = (i: number) => m.forks[i].doors.find(d => d.kind === 'dead')!.digit
  it('старт: видны хребет до первой развилки и первые клетки дорог, всё fresh', () => {
    const v = mazeVisible(m, [])
    expect(v.head).toEqual(m.forks[0].cell)
    expect(v.doors.every(d => d.state === 'fresh')).toBe(true)
    expect(v.doors).toHaveLength(m.forks[0].doors.length)
    expect(v.exit).toBeUndefined(); expect(v.exited).toBe(false)
    for (const d of m.forks[0].doors) expect(v.revealed.has(d.cells[0].y * m.w + d.cells[0].x)).toBe(true)
    const deadEnd = m.forks[0].doors.find(d => d.kind === 'dead')!.cells.at(-1)!
    expect(v.revealed.has(deadEnd.y * m.w + deadEnd.x)).toBe(false)
  })
  it('промах ничего не меняет; тупик открывается целиком и помечен dead; пройденная — open', () => {
    expect(mazeVisible(m, [mv(0, fwd(0), 'miss')])).toEqual(mazeVisible(m, []))
    const d0 = dead(0)
    const v = mazeVisible(m, [mv(0, d0, 'dead')])
    expect(v.doors.find(d => d.digit === d0)!.state).toBe('dead')
    expect(v.head).toEqual(m.forks[0].cell)
    const end = m.forks[0].doors.find(d => d.digit === d0)!.cells.at(-1)!
    expect(v.revealed.has(end.y * m.w + end.x)).toBe(true)
    const v2 = mazeVisible(m, [mv(0, d0, 'dead'), mv(0, fwd(0), 'forward', 1)])
    expect(v2.head).toEqual(m.forks[1].cell)
    expect(v2.doors.find(d => d.fork === 0 && d.digit === fwd(0))!.state).toBe('open')
  })
  it('выход виден только когда до него дошли', () => {
    const all = m.forks.map((_, i) => mv(i, fwd(i), 'forward'))
    expect(mazeVisible(m, all.slice(0, 4)).exit).toBeUndefined()
    const v = mazeVisible(m, all)
    expect(v.exit).toEqual(m.exit); expect(v.head).toEqual(m.exit); expect(v.exited).toBe(true)
  })
  it('карточки: очки без мест до конца, с местами — после; N и пипсов в модели нет', () => {
    const c = { perCorrect: 0.5, placePoints: [5, 3, 2] }
    let d = seeded()
    d = play(d, forwardDigit(mazeOpenTurn(d, T)!, 'b'), true)
    const sc = mazeScreen(d, c)
    expect(sc.cards.find(x => x.team === 'b')!.pts).toBe(1.5)
    expect(sc.cards.every(x => x.place === null)).toBe(true)
    expect(JSON.stringify(sc)).not.toMatch(/pathLen|pips|total/)
    const done = mazeScreen({ ...d, stage: 'done' }, c)
    expect(done.finished).toBe(true); expect(done.cards.find(x => x.team === 'b')!.pts).toBe(1 + 0.5 + 5)
  })
  it('модалка и ответ: «•••» до вердикта, текст после «верно», ничего после «неверно»', () => {
    const d = seeded()
    const o = mazeOpenTurn(d, T)!
    expect(mazeScreen(o, cfg()).modal).toBe(false)
    let s = mazeChoose(o, 'b', forwardDigit(o, 'b'), T, rng(1), 'p')!
    expect(mazeScreen(s, cfg())).toMatchObject({ modal: true, answer: 'dots', digit: forwardDigit(o, 'b'), activeTeam: 'b' })
    s = mazeListenDone(mazeStartListen(s, 0, 15)!, 'dl')!
    expect(mazeScreen(mazeVerdict(s, 'b', true, 'auto', 'n', cfg())!, cfg())).toMatchObject({ answer: 'text', outcome: 'forward' })
    expect(mazeScreen(mazeVerdict(s, 'b', false, 'auto', 'n', cfg())!, cfg())).toMatchObject({ answer: 'none', outcome: 'miss' })
  })
})

describe('случайные партии', () => {
  it('500 партий: инварианты (развилки ≤ N, закрытые двери не выбираются, партия кончается)', () => {
    const r = rng(2024)
    for (let g = 0; g < 500; g++) {
      const nTeams = 2 + Math.floor(r() * 2)
      const teams = ['x', 'y', 'z'].slice(0, nTeams)
      const N = 3 + Math.floor(r() * 5)
      const c = cfg({ pathLen: N })
      let d = newMaze(scope, teams, Object.fromEntries(teams.map(t => [t, Math.floor(r() * 5)])), r)
      let guard = 0
      for (; guard < 2000; guard++) {
        const o = mazeOpenTurn(d, 400)!
        if (o.stage === 'done') { d = o; break }
        const team = o.cur!.team
        const doors = mazeDoors(o.seed, o.teamSeeds[team], o.cur!.fork)
        const closed = mazeClosedDoors(o, team, o.cur!.fork)
        for (const k of closed) expect(mazeChoose(o, team, k, 400, r, 'p')).toBeNull()
        const open = doors.filter(x => !closed.includes(x.digit))
        expect(open.some(x => x.kind === 'forward')).toBe(true)         // застрять нельзя
        let s = mazeChoose(o, team, open[Math.floor(r() * open.length)].digit, 400, r, 'p')!
        s = mazeListenDone(mazeStartListen(s, 1, 20)!, 'dl')!
        d = mazeVerdict(s, team, r() < 0.6, 'auto', 'n', c)!
        for (const t of teams) expect(mazeForwards(d, t)).toBeLessThanOrEqual(N)
      }
      expect(d.stage).toBe('done')
      expect(Object.keys(d.exits ?? {}).length).toBeGreaterThan(0)
    }
  })
})

/** Дожать ход со стадии `choose` до вердикта (без выбора двери: она уже выбрана или берётся по forward). */
const finishTurn = (c: MazeState, ok: boolean, digit?: number): MazeState => {
  const team = c.cur!.team
  let s = mazeChoose(c, team, digit ?? forwardDigit(c, team), T, rng(1), 'p')!
  s = mazeListenDone(mazeStartListen(s, 3, 20)!, 'dl')!
  return mazeVerdict(s, team, ok, 'auto', 'n', cfg())!
}
const stepOf = (d: MazeState, ok: boolean) => finishTurn(mazeOpenTurn(d, T)!, ok)

describe('показ карты перед первым ходом (preview, 12в)', () => {
  const UNTIL = '2099-01-01T00:00:00.000Z'
  it('первый ход команды с previewUntil → preview (дедлайн в cur); без previewUntil (previewSec 0) → сразу выбор', () => {
    const d = seeded()
    const p = mazeOpenTurn(d, T, UNTIL)!
    expect(p.stage).toBe('preview'); expect(p.cur).toMatchObject({ team: 'b', turn: 0, fork: 0, previewUntil: UNTIL })
    expect(mazeOpenTurn(d, T)!.stage).toBe('choose')
    expect(mazeOpenTurn(p, T, UNTIL)).toBeNull()                         // из preview открыть ход нельзя
    expect(mazeChoose(p, 'b', forwardDigit(p, 'b'), T, rng(1), 'p')).toBeNull()   // пока идёт показ, дверь не выбирают
  })
  it('preview → choose: по таймеру (с now не раньше дедлайна) и безусловно кнопкой; повтор — null; previewUntil уходит', () => {
    const p = mazeOpenTurn(seeded(), T, UNTIL)!
    expect(mazePreviewDone(p, Date.parse(UNTIL) - 1)).toBeNull()
    const c = mazePreviewDone(p, Date.parse(UNTIL))!
    expect(c.stage).toBe('choose'); expect(c.cur).toEqual({ team: 'b', turn: 0, fork: 0 })
    expect(mazePreviewDone(p)!.stage).toBe('choose')
    expect(mazePreviewDone(c)).toBeNull(); expect(mazePreviewDone(seeded())).toBeNull()
  })
  it('показ один раз на команду; следующая команда получает свой; дальше — никогда, даже после промаха и тупика', () => {
    let d = seeded()
    const p1 = mazeOpenTurn(d, T, UNTIL)!                                // b: показ
    d = finishTurn(mazePreviewDone(p1)!, false)        // b промахнулась (ходов теперь 1)
    const p2 = mazeOpenTurn(d, T, UNTIL)!                                // c: свой показ
    expect(p2.stage).toBe('preview'); expect(p2.cur!.team).toBe('c')
    d = finishTurn(mazePreviewDone(p2)!, true)
    const p3 = mazeOpenTurn(d, T, UNTIL)!                                // a: свой показ
    expect(p3.stage).toBe('preview'); expect(p3.cur!.team).toBe('a')
    d = finishTurn(mazePreviewDone(p3)!, false)
    for (let i = 0; i < 6; i++) {                                         // круги дальше: у всех уже есть ходы
      const o = mazeOpenTurn(d, T, UNTIL)!
      expect(o.stage).toBe('choose')
      d = finishTurn(o, false)
    }
  })
  it('отмена выбора возвращает в choose, а не в preview (показ уже был)', () => {
    const c = mazePreviewDone(mazeOpenTurn(seeded(), T, UNTIL)!)!
    const p = mazeChoose(c, 'b', forwardDigit(c, 'b'), T, rng(1), 'p')!
    expect(mazeUndoChoice(p)!.stage).toBe('choose')
  })
  it('аварийное завершение работает и из preview', () => {
    expect(mazeEnd(mazeOpenTurn(seeded(), T, UNTIL)!)!.stage).toBe('done')
  })
  it('previewSec: по умолчанию 20, 0…60, мусор → 20; на пульте меняется (в том числе 0)', () => {
    expect(mazeSettingsOf({}).previewSec).toBe(20)
    expect(mazeSettingsOf({ previewSec: 0 }).previewSec).toBe(0)
    expect(mazeSettingsOf({ previewSec: 99 }).previewSec).toBe(60)
    expect(mazeSettingsOf({ previewSec: -5 }).previewSec).toBe(0)
    expect(mazeSettingsOf({ previewSec: 'x' }).previewSec).toBe(20)
    expect(MAZE_LIMITS.previewSec).toEqual([0, 60])
    const d = mazeSetOver(seeded(), { previewSec: 0 })!
    expect(d.over).toEqual({ previewSec: 0 }); expect(mazeSettingsOf({}, d.over).previewSec).toBe(0)
    expect(mazeSetOver(d, { previewSec: 0 })).toBeNull()
    expect(mazeSetOver(d, { previewSec: 90 })!.over!.previewSec).toBe(60)
  })
})

describe('выбор двери с телефона (строка -door) и voided', () => {
  const choose = () => mazeOpenTurn(seeded(), T)!
  const rowOf = (team: string, text: string, turn = 0, at = '2099-01-01T00:00:00Z') =>
    ({ team_id: team, question_ref: mazeDoorRef(2, turn), answer_text: text, updated_at: at })
  it('годная строка команды, чей ход, превращается в выбор', () => {
    const c = choose(); const dg = forwardDigit(c, 'b')
    const n = mazeFoldDoor(c, [rowOf('b', String(dg))], 2, T, rng(1), 'p')!
    expect(n.stage).toBe('pause'); expect(n.cur!.door).toBe(dg)
  })
  it('мусор, пустая строка, чужая команда, строка прошлого хода, несуществующая или закрытая цифра, не та стадия — null', () => {
    const c = choose(); const dg = forwardDigit(c, 'b')
    for (const r of [rowOf('b', ''), rowOf('b', 'abc'), rowOf('b', '9'), rowOf('c', String(dg)), rowOf('b', String(dg), 5)])
      expect(mazeFoldDoor(c, [r], 2, T, rng(1), 'p')).toBeNull()
    expect(mazeFoldDoor(c, [rowOf('b', String(dg))], 3, T, rng(1), 'p')).toBeNull()    // другой раунд в ссылке
    expect(mazeFoldDoor(seeded(), [rowOf('b', String(dg))], 2, T, rng(1), 'p')).toBeNull()
    const closed = play(seeded(), deadDigits(choose(), 'b')[0], true)                  // тупик закрыл дверь
    expect(mazeClosedDoors(closed, 'b', 0)).toHaveLength(1)
  })
  it('отмена с `at` запоминает выбор: та же строка (старее отмены) не применяется, новее — применяется', () => {
    const c = choose(); const dg = forwardDigit(c, 'b')
    const p = mazeChoose(c, 'b', dg, T, rng(1), 'p')!
    const u = mazeUndoChoice(p, '2026-12-10T10:00:00.000Z')!
    expect(u.voided).toEqual([{ turn: 0, team: 'b', text: String(dg), at: '2026-12-10T10:00:00.000Z' }])
    expect(isMazeVoided(u, 'b', String(dg), '2026-12-10T09:59:00Z')).toBe(true)
    expect(isMazeVoided(u, 'b', ` ${dg} `, '2026-12-10T09:59:00Z')).toBe(true)
    expect(isMazeVoided(u, 'b', String(dg), '2026-12-10T10:00:05Z')).toBe(false)
    expect(isMazeVoided(u, 'b', String(dg), null)).toBe(true)
    expect(isMazeVoided(u, 'c', String(dg), '2026-12-10T09:59:00Z')).toBe(false)
    expect(mazeFoldDoor(u, [rowOf('b', String(dg), 0, '2026-12-10T09:59:00Z')], 2, T, rng(1), 'p')).toBeNull()
    expect(mazeFoldDoor(u, [rowOf('b', String(dg), 0, '2026-12-10T10:00:05Z')], 2, T, rng(1), 'p')).not.toBeNull()
    expect(mazeUndoChoice(p)!.voided).toBeUndefined()                                  // без `at` журнал не ведётся
  })
  it('журнал отмен ограничен', () => {
    let d = choose()
    for (let i = 0; i < 40; i++) {
      d = mazeChoose(d, 'b', forwardDigit(d, 'b'), T, rng(1), 'p')!
      d = mazeUndoChoice(d, `2026-12-10T10:00:${String(i).padStart(2, '0')}Z`)!
    }
    expect(d.voided!.length).toBeLessThanOrEqual(24)
  })
})

describe('строки-итоги', () => {
  const finishedD = (): MazeState => {
    let d = seeded(['a', 'b'], { a: 0, b: 1 })               // очередь a, b
    for (let i = 0; i < 3; i++) {
      d = stepOf(d, true)
      d = stepOf(d, false)
    }
    return mazeOpenTurn(d, T)!
  }
  it('по строке на команду: stake = очки, answer_text — JSON {place, correct, moves, exitTurn}', () => {
    const d = finishedD(); expect(d.stage).toBe('done')
    const rows = mazeResultRows(d, 2, 'g1', cfg(), 'AT')
    expect(rows.map(r => r.team_id)).toEqual(['a', 'b'])
    expect(rows.every(r => r.question_ref === 'q-maze-res-2' && r.round_number === 2 && r.game_id === 'g1' && r.updated_at === 'AT')).toBe(true)
    expect(rows[0]).toMatchObject({ stake: 5 + 3 * 0.5 })
    expect(JSON.parse(rows[0].answer_text)).toEqual({ place: 1, correct: 3, moves: 3, exitTurn: 4 })
    expect(rows[1]).toMatchObject({ stake: 3 })
    expect(JSON.parse(rows[1].answer_text)).toEqual({ place: 2, correct: 0, moves: 3, exitTurn: null })
  })
  it('mazeResultsStale: нет строк / очки не те → да; совпали → нет; не done → нет; смена настроек делает строки устаревшими', () => {
    const d = finishedD(); const c = cfg()
    const good = mazeResultRows(d, 2, 'g1', c, 'AT').map(r => ({ team_id: r.team_id, question_ref: r.question_ref, stake: r.stake ?? null }))
    expect(mazeResultsStale(d, [], 2, c)).toBe(true)
    expect(mazeResultsStale(d, good, 2, c)).toBe(false)
    expect(mazeResultsStale(d, good.slice(1), 2, c)).toBe(true)
    expect(mazeResultsStale(d, good, 2, cfg({ placePoints: [9, 3, 2] }))).toBe(true)
    expect(mazeResultsStale(d, good, 3, c)).toBe(true)                    // строки другого раунда
    expect(mazeResultsStale(seeded(), [], 2, c)).toBe(false)
  })
})
