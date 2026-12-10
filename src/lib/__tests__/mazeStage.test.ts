// Модель сцены проектора «Лабиринта» (10.136): чья карта, что показано во время модалки вердикта, маяки текущей развилки.
import { describe, it, expect } from 'vitest'
import { rng } from '../anagram'
import { mazeSettingsOf, newMaze, mazeOpenTurn, mazeChoose, mazeStartListen, mazeListenDone, mazeVerdict, mazeForwards, mazeEnd } from '../maze'
import { buildMaze, mazeDoors } from '../mazeGen'
import { mazeBeaconDoors, mazeDisplayMoves, mazeScreen, mazeViewTeam, mazeVisible } from '../mazeView'
import type { MazeState } from '../../types/quiz'

const scope = { round: 3, game: 'g' }
const cfg = mazeSettingsOf({ pathLen: 4 })
const seeded = () => newMaze(scope, ['a', 'b'], { a: 5, b: 1 }, rng(9))
const digitOf = (d: MazeState, team: string, kind: 'forward' | 'dead') =>
  mazeDoors(d.seed, d.teamSeeds[team], mazeForwards(d, team)).find(x => x.kind === kind)!.digit
/** ход до вердикта включительно */
function toVerdict(d0: MazeState, kind: 'forward' | 'dead', ok = true): MazeState {
  let d = mazeOpenTurn(d0, 50)!
  const t = d.cur!.team
  d = mazeChoose(d, t, digitOf(d, t, kind), 50, rng(1), 'p')!
  d = mazeStartListen(d, 1, 10)!; d = mazeListenDone(d, 'dl')!
  return mazeVerdict(d, t, ok, 'auto', 'next', cfg)!
}

describe('mazeViewTeam: чья карта на экране', () => {
  it('до старта — первая в очереди; на ходу — ходящая; после вердикта — та же; в done — победитель', () => {
    const d = seeded()
    expect(mazeViewTeam(d)).toBe(d.order[0])
    const v = toVerdict(d, 'forward')
    expect(mazeViewTeam(v)).toBe(v.cur!.team)
    const ended = mazeEnd(v)!
    expect(ended.stage).toBe('done'); expect(mazeViewTeam(ended)).toBeTruthy()
  })
  it('показ карты (preview): карта ходящей команды', () => {
    const d = mazeOpenTurn(seeded(), 50, '2099-01-01T00:00:00.000Z')!
    expect(d.stage).toBe('preview'); expect(mazeViewTeam(d)).toBe(d.cur!.team)
  })
})

describe('mazeDisplayMoves: карта опаздывает за модалкой вердикта', () => {
  it('пока модалка на экране (hideCurrent), исход текущего хода не нарисован; после — нарисован', () => {
    const v = toVerdict(seeded(), 'forward')
    const t = v.cur!.team
    expect(mazeDisplayMoves(v, t, true)).toHaveLength(0)
    expect(mazeDisplayMoves(v, t, false)).toHaveLength(1)
    const maze = buildMaze(v.seed, v.teamSeeds[t], cfg.pathLen)
    const before = mazeVisible(maze, mazeDisplayMoves(v, t, true)), after = mazeVisible(maze, mazeDisplayMoves(v, t, false))
    expect(after.trail.length).toBeGreaterThan(before.trail.length)
    expect(after.head).not.toEqual(before.head)
  })
  it('не стадия вердикта или чужая команда — ходы как есть', () => {
    const v = toVerdict(seeded(), 'dead')
    const other = v.order.find(x => x !== v.cur!.team)!
    expect(mazeDisplayMoves(v, other, true)).toEqual(v.moves.filter(m => m.team === other))
    expect(mazeDisplayMoves({ ...v, stage: 'choose' }, v.cur!.team, true)).toHaveLength(1)
  })
})

describe('mazeBeaconDoors: маяки текущей развилки', () => {
  const d0 = seeded()
  const t = d0.order[0]
  const maze = buildMaze(d0.seed, d0.teamSeeds[t], cfg.pathLen)
  it('на первой развилке — все двери, цифры из генератора, клетка — первая клетка дороги', () => {
    const b = mazeBeaconDoors(maze, [])!
    expect(b.fork).toBe(0)
    expect(b.doors.map(x => x.digit).sort()).toEqual(maze.forks[0].doors.map(x => x.digit).sort())
    for (const door of b.doors) expect(door.cell).toEqual(maze.forks[0].doors.find(x => x.digit === door.digit)!.cells[0])
    expect(b.doors.every(x => !x.dead)).toBe(true)
  })
  it('тупик после верного ответа закрыт, вперёд — следующая развилка; вышедшая команда — null', () => {
    const v = toVerdict(d0, 'dead')
    const b = mazeBeaconDoors(maze, v.moves.filter(m => m.team === t))!
    expect(b.fork).toBe(0); expect(b.doors.filter(x => x.dead)).toHaveLength(1)
    const mvF = Array.from({ length: cfg.pathLen }, (_, f) => ({ turn: f, team: t, fork: f, door: 1, track: f, ok: true, outcome: 'forward' as const, by: 'auto' as const }))
    expect(mazeBeaconDoors(maze, mvF.slice(0, 1))!.fork).toBe(1)
    expect(mazeBeaconDoors(maze, mvF)).toBeNull()
  })
  it('экран не знает длину пути: ни N, ни пипсов в модели карточек', () => {
    const s = mazeScreen(seeded(), cfg)
    for (const c of s.cards) expect(Object.keys(c).sort()).toEqual(['active', 'exited', 'place', 'pts', 'team'])
  })
})
