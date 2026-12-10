// ═══ «Лабиринт»: телефон игрока (10.138, HANDOFF §3he, этап 5) ═══
import { describe, it, expect } from 'vitest'
import { rng } from '../anagram'
import type { Answer, MazeState } from '../../types/quiz'
import {
  mazeChoose, mazeDoorRef, mazeForwards, mazeListenDone, mazeMoveRef, mazeOpenTurn, mazeSettingsOf, mazeStartListen, mazeUndoChoice, mazeVerdict, newMaze,
  type MazeCfg,
} from '../maze'
import { buildMaze, forkOf, mazeDoors } from '../mazeGen'
import {
  MAZE_DRAFT_LS, mazeAnswerPending, mazeAutoSubmit, mazeDoorPending, mazeDoorRowValid, mazeDoorSubmitted, mazeDraftKey, mazeLastOutcome, mazeMyAnswer,
  mazeMyDoorRow, mazePhoneDoors, mazePlayerScreen, mazeVoidCount, readMazeDraft, writeMazeDraft, type MazePlayerInput,
} from '../mazePlayer'

const scope = { round: 2, game: 'g1' }
const T = 50
const FUT = '2099-01-01T00:00:00.000Z'
const cfg = (o: Partial<MazeCfg> = {}): MazeCfg => ({ ...mazeSettingsOf({ pathLen: 4 }), ...o })
const ok = <X,>(v: X | null): X => { expect(v).not.toBeNull(); return v as X }
const seeded = () => newMaze(scope, ['a', 'b', 'c'], { a: 5, b: 1, c: 3 }, rng(11))   // очередь: b, c, a
const kindDoor = (d: MazeState, team: string, kind: 'forward' | 'dead') =>
  mazeDoors(d.seed, d.teamSeeds[team], mazeForwards(d, team)).find(x => x.kind === kind)!.digit
const atChoose = () => ok(mazeOpenTurn(seeded(), T))
const atPause = (d = atChoose(), digit?: number) => ok(mazeChoose(d, d.cur!.team, digit ?? kindDoor(d, d.cur!.team, 'forward'), T, () => 0.5, FUT))
const atAnswering = (d = atPause()) => ok(mazeListenDone(ok(mazeStartListen(d, 3, 20)), FUT))
const verdictOf = (good: boolean, kind: 'forward' | 'dead' = 'forward') => {
  const c = atChoose()
  const d = atAnswering(atPause(c, kindDoor(c, c.cur!.team, kind)))
  return ok(mazeVerdict(d, d.cur!.team, good, 'host', FUT, cfg()))
}
const inp = (d: MazeState | null, team: string, o: Partial<MazePlayerInput> = {}): MazePlayerInput =>
  ({ d, team, phones: true, doorSubmitted: false, answerSent: false, left: 10, ...o })
const kind = (d: MazeState | null, team: string, o: Partial<MazePlayerInput> = {}) => mazePlayerScreen(inp(d, team, o)).kind

describe('экран телефона по стадии', () => {
  it('нет состояния и idle — ждём', () => {
    expect(kind(null, 'a')).toBe('wait')
    expect(kind(seeded(), 'a')).toBe('wait')
  })
  it('показ карты: «смотрите на экран» и ходящей, и остальным', () => {
    const d = ok(mazeOpenTurn(seeded(), T, FUT))
    expect(d.stage).toBe('preview')
    for (const t of ['a', 'b', 'c']) expect(kind(d, t)).toBe('preview')
  })
  it('выбор двери: мой ход — сетка (phones) / вслух; чужой — other', () => {
    const d = atChoose()
    const me = d.cur!.team, other = d.order.find(t => t !== me)!
    expect(kind(d, me)).toBe('choose')
    expect(kind(d, me, { doorSubmitted: true })).toBe('choose_sent')
    expect(kind(d, me, { phones: false })).toBe('choose_voice')
    expect(kind(d, other)).toBe('other')
  })
  it('пауза → слушайте (поле открыто) → ответ → принят / время вышло', () => {
    const p = atPause(), me = p.cur!.team
    expect(kind(p, me)).toBe('pause')
    const l = ok(mazeStartListen(p, 3, 20))
    expect(kind(l, me)).toBe('listen')
    expect(kind(l, me, { answerSent: true })).toBe('answer_sent')          // ответ можно отправить, пока играет трек
    const a = atAnswering(p)
    expect(kind(a, me, { left: 9 })).toBe('answer')
    expect(kind(a, me, { left: 9, answerSent: true })).toBe('answer_sent')
    expect(kind(a, me, { left: 0 })).toBe('answer_late')
    expect(kind(a, me, { left: 0, answerSent: true })).toBe('answer_sent')
  })
  it('вердикт: forward — ok, тупик — dead, промах — miss; остальным — other', () => {
    const f = verdictOf(true), me = f.cur!.team
    expect(kind(f, me)).toBe('ok')
    expect(kind(verdictOf(true, 'dead'), me)).toBe('dead')
    expect(kind(verdictOf(false), me)).toBe('miss')
    expect(kind(f, f.order.find(t => t !== me)!)).toBe('other')
    expect(mazeLastOutcome(f)).toBe('forward')
  })
  it('команда вышла — на чужих ходах «exited»; зашедшая после сева — other', () => {
    const d = { ...atChoose(), exits: { a: 0 } }
    expect(kind(d, 'a')).toBe('exited')
    expect(kind(d, 'zzz')).toBe('other')
  })
  it('конец раунда — done у всех', () => {
    const d = { ...atChoose(), stage: 'done' as const, cur: undefined }
    for (const t of ['a', 'b', 'c']) expect(kind(d, t)).toBe('done')
  })
  it('экран не знает ни числа мелодий на пути, ни карты', () => {
    const s = JSON.stringify(mazePlayerScreen(inp(atChoose(), atChoose().cur!.team)))
    expect(s).not.toMatch(/pathLen|fork|maze|forward|dead/i)
  })
})

describe('двери на телефоне', () => {
  it('число и цифры = forkOf(buildMaze) на всех развилках, закрытая дверь серая', () => {
    for (const seed of [3, 77, 4242]) {
      const teamSeed = seed * 31
      const m = buildMaze(seed, teamSeed, 6)
      for (let i = 0; i < 6; i++) {
        const base = { ...seeded(), seed, teamSeeds: { b: teamSeed, a: 1, c: 2 }, stage: 'choose' as const, cur: { team: 'b', turn: 0, fork: i } }
        const doors = ok(mazePhoneDoors(base, 'b'))
        expect(doors.map(x => x.digit)).toEqual(forkOf(m, i)!.doors.map(x => x.digit).sort((p, q) => p - q))
        expect(doors.every(x => !x.closed)).toBe(true)
      }
    }
    const d = atChoose(), me = d.cur!.team
    const dead = kindDoor(d, me, 'dead')
    const closed = { ...d, moves: [{ turn: 0, team: me, fork: 0, door: dead, track: 1, ok: true, outcome: 'dead' as const, by: 'auto' as const }] }
    expect(ok(mazePhoneDoors(closed, me)).find(x => x.digit === dead)!.closed).toBe(true)
  })
  it('чужому, не на выборе/паузе — null', () => {
    const d = atChoose()
    expect(mazePhoneDoors(d, d.order.find(t => t !== d.cur!.team)!)).toBeNull()
    expect(mazePhoneDoors(atAnswering(), atAnswering().cur!.team)).toBeNull()
  })
})

describe('выбор двери не уходит дважды', () => {
  const d = atChoose(), me = d.cur!.team
  const good = String(kindDoor(d, me, 'forward'))
  const base = { d, team: me, rowText: null as string | null, pending: false, localTurn: null as number | null, localAt: 0, nowMs: 1000 }
  it('строка на сервере (после перезагрузки / со второго телефона)', () => {
    expect(mazeDoorSubmitted({ ...base, rowText: good })).toBe(true)
    expect(mazeDoorSubmitted({ ...base, rowText: '' })).toBe(false)
    expect(mazeDoorSubmitted({ ...base, rowText: 'мусор' })).toBe(false)
    expect(mazeDoorSubmitted({ ...base, rowText: '9' })).toBe(false)            // такой двери нет
  })
  it('письмо ещё в очереди', () => { expect(mazeDoorSubmitted({ ...base, pending: true })).toBe(true) })
  it('недавняя отправка на том же ходе — да; на другом ходе и после окна — нет', () => {
    expect(mazeDoorSubmitted({ ...base, localTurn: d.cur!.turn, localAt: 500 })).toBe(true)
    expect(mazeDoorSubmitted({ ...base, localTurn: d.cur!.turn + 1, localAt: 500 })).toBe(false)
    expect(mazeDoorSubmitted({ ...base, localTurn: d.cur!.turn, localAt: 500, nowMs: 500 + 10_001 })).toBe(false)
  })
  it('не мой ход и не стадия выбора — нет', () => {
    expect(mazeDoorSubmitted({ ...base, team: d.order.find(t => t !== me)!, rowText: good })).toBe(false)
    expect(mazeDoorSubmitted({ ...base, d: atPause(), rowText: good })).toBe(false)
  })
  it('ведущий отменил выбор (voided вырос) — кнопки снова живы', () => {
    const paused = atPause(d, Number(good))
    const undone = ok(mazeUndoChoice(paused, '2026-12-10T10:00:00.000Z'))
    expect(undone.stage).toBe('choose')
    expect(mazeVoidCount(undone, me)).toBe(1)
    const o = { ...base, d: undone, localTurn: undone.cur!.turn, localAt: 900, localVoid: 0 }
    expect(mazeDoorSubmitted(o)).toBe(false)                                           // отмена после отправки
    expect(mazeDoorSubmitted({ ...o, localVoid: 1 })).toBe(true)                       // отправила уже после отмены
    expect(mazeDoorRowValid(undone, me, good, '2026-12-10T09:59:00.000Z')).toBe(false) // строка старше отмены
    expect(mazeDoorRowValid(undone, me, good, '2026-12-10T10:00:05.000Z')).toBe(true)  // новая строка
  })
  it('закрытая дверь-тупик строкой не принимается', () => {
    const dead = kindDoor(d, me, 'dead')
    const closed = { ...d, moves: [{ turn: 0, team: me, fork: 0, door: dead, track: 1, ok: true, outcome: 'dead' as const, by: 'auto' as const }] }
    expect(mazeDoorRowValid(closed, me, String(dead))).toBe(false)
  })
})

describe('строки телефона', () => {
  const ids = { team: 't1', game: 'g1', round: 2, turn: 5 }
  it('ключи — функции maze.ts, поля stake нет вообще', () => {
    const door = mazeDoorPending(ids, 3), ans = mazeAnswerPending(ids, 'Ёлочка')
    expect(door.question_ref).toBe(mazeDoorRef(2, 5)); expect(door.answer_text).toBe('3')
    expect(ans.question_ref).toBe(mazeMoveRef(2, 5)); expect(ans.answer_text).toBe('Ёлочка')
    for (const r of [door, ans]) { expect('stake' in r).toBe(false); expect(r.team_id).toBe('t1'); expect(r.round_number).toBe(2) }
  })
  it('мои строки находятся по ходу; чужие и другого хода — нет', () => {
    const rows = [
      { team_id: 't1', question_ref: mazeMoveRef(2, 5), answer_text: ' Ёлочка ' },
      { team_id: 't2', question_ref: mazeMoveRef(2, 5), answer_text: 'ЧУЖОЙ' },
      { team_id: 't1', question_ref: mazeDoorRef(2, 5), answer_text: '2' },
    ] as Pick<Answer, 'team_id' | 'question_ref' | 'answer_text'>[]
    expect(mazeMyAnswer(rows, 't1', 2, 5)).toBe('Ёлочка')
    expect(mazeMyAnswer(rows, 't1', 2, 6)).toBeNull()
    expect(mazeMyAnswer(rows, 't2', 2, 5)).toBe('ЧУЖОЙ')            // фильтр по команде — снаружи (useAnswers читает только свои)
    expect(mazeMyDoorRow(rows, 't1', 2, 5)?.answer_text).toBe('2')
    expect(mazeMyDoorRow(rows, 't1', 2, 4)).toBeUndefined()
  })
})

describe('автоотправка и черновик', () => {
  it('на нуле уходит набранное, один раз', () => {
    expect(mazeAutoSubmit('  Три коня ', 0, false)).toBe('Три коня')
    expect(mazeAutoSubmit('Три коня', 3, false)).toBeNull()
    expect(mazeAutoSubmit('Три коня', 0, true)).toBeNull()
    expect(mazeAutoSubmit('   ', 0, false)).toBeNull()
  })
  it('ключ ВНУТРИ значения: чужой ход/раунд/игра — пусто, не переезжает', () => {
    const store = new Map<string, string>()
    const st = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v) } }
    const k5 = mazeDraftKey('g1', 2, 5, 't1')
    writeMazeDraft(k5, 'Ёлоч', st)
    expect(store.has(MAZE_DRAFT_LS)).toBe(true)
    expect(MAZE_DRAFT_LS.startsWith('qp-answers-')).toBe(true)                  // новую игру подчищает forgetPlayerData
    expect(readMazeDraft(k5, st)).toBe('Ёлоч')
    expect(readMazeDraft(mazeDraftKey('g1', 2, 6, 't1'), st)).toBe('')           // следующий ход
    expect(readMazeDraft(mazeDraftKey('g2', 2, 5, 't1'), st)).toBe('')
    expect(readMazeDraft(mazeDraftKey('g1', 3, 5, 't1'), st)).toBe('')
  })
})
