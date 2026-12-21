// ═══ «Лабиринт»: запись (10.135, этап 2) ═══
// Ожидания — словами правил: сначала CAS, потом patchAnswer/upsert; повтор и два экрана → одна запись; пульт другого раунда/игры
// ничего не пишет; итоги `q-maze-res-<раунд>` уходят ДО навигации (сбой upsert → навигации нет); смена очков в `done` переписывает итоги;
// выбор с телефона после отмены не применяется снова (`voided`). Хранилище — независимая эмуляция CAS со своим счётчиком версий.
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { rng } from '../anagram'
import type { Answer, GameState, MazeState } from '../../types/quiz'
import type { AnswerUpsert, CasResult, SessionPatch } from '../transport/types'
import {
  mazeChoose, mazeEnd, mazeForwards, mazeListenDone, mazeOf, mazeOpenTurn, mazeStartListen, mazeVerdict, mazeSettingsOf, newMaze, mazeScores,
} from '../maze'
import { mazeDoors } from '../mazeGen'
import { withMazeJudge } from '../mazeJudgeFlow'

vi.mock('../room', () => ({ getRoomId: () => 'room1' }))
vi.mock('../duelPool', () => ({}))
const hoisted = vi.hoisted(() => ({
  events: [] as string[], fail: false, startScores: { 'team-a': 5, 'team-b': 1 } as Record<string, number>,
  scoreboard: vi.fn(), brk: vi.fn(), finale: vi.fn(), slide: vi.fn(), round: vi.fn(), after: vi.fn(),
}))
const events = hoisted.events
vi.mock('../gameActions', () => ({
  showScoreboard: async (from: unknown) => {
    if (hoisted.fail) { const { StaleNavError } = await import('../navGuard'); throw new StaleNavError() }
    hoisted.events.push('nav'); hoisted.scoreboard(from)
  },
  startBreak: (f: unknown) => { hoisted.events.push('nav'); hoisted.brk(f) },
  finishGame: (...a: unknown[]) => { hoisted.events.push('nav'); hoisted.finale(...a) },
  showSlide: (...a: unknown[]) => hoisted.slide(...a), gotoRound: (...a: unknown[]) => { hoisted.events.push('nav'); hoisted.round(...a) },
  slideBeforeFinale: () => null, slideForRound: () => null,
}))
vi.mock('../mazePool', () => ({ afterMazeFinished: (...a: unknown[]) => { hoisted.events.push('bank'); return hoisted.after(...a) } }))
vi.mock('../startScores', () => ({ startScoresOf: async () => hoisted.startScores }))

const BASE: GameState = {
  id: 1, game_id: 'g1', pack_id: 'p1', phase: 'question', round_number: 1,
  question_index: 0, timer_started_at: null, reveal: false, completed_rounds: [],
  updated_at: 't0', melody: {}, state_rev: 0,
}
const answerPatches: { id: string; patch: Record<string, unknown> }[] = []
const upserts: AnswerUpsert[] = []
let beforeCas: (() => void) | null = null
let listed: Answer[] = []
let listFails = false
let upsertFails = false

function makeRoom() {
  let session: GameState = { ...BASE }
  const apply = (patch: SessionPatch) => {
    const before = JSON.stringify({ ...session, state_rev: undefined, updated_at: undefined })
    session = { ...session, ...patch } as GameState
    const after = JSON.stringify({ ...session, state_rev: undefined, updated_at: undefined })
    if (after !== before && typeof session.state_rev === 'number') session.state_rev += 1
  }
  return {
    get: () => session, set: (s: GameState) => { session = s },
    async readSession() { return JSON.parse(JSON.stringify(session)) as GameState },
    async patchSession(_r: string | null, patch: SessionPatch) { events.push('blind'); apply(patch) },
    async casSession(_r: string | null, rev: number, patch: SessionPatch): Promise<CasResult> {
      if (beforeCas) { const f = beforeCas; beforeCas = null; f() }
      if (session.state_rev !== rev) return { ok: false, current: JSON.parse(JSON.stringify(session)) }
      events.push('cas'); apply(patch)
      return { ok: true, stateRev: session.state_rev as number }
    },
    async patchAnswer(id: string, patch: Record<string, unknown>) { events.push('patchAnswer'); answerPatches.push({ id, patch }) },
    async listAnswers() { if (listFails) throw new Error('сеть'); return listed },
    async upsertAnswers(rows: AnswerUpsert[]) {
      if (upsertFails) throw new Error('сеть упала')
      events.push('upsert'); upserts.push(...rows)
    },
  }
}
const fake = makeRoom()
vi.mock('../transport', () => ({ get room() { return fake } }))

const A = 'team-a', B = 'team-b'
const scope = { round: 1, game: 'g1' }
const r5 = () => 0.5
const ok = <T,>(v: T | null): T => { expect(v).not.toBeNull(); return v as T }
const gsWith = (d: MazeState, over: Partial<GameState> = {}): GameState => ({ ...BASE, melody: { maze: d }, ...over })
const ctxOf = (settings: Record<string, unknown> = {}) => ({ settings: { pathLen: 3, ...settings }, tracks: 10, rng: r5 })
const ctx = ctxOf()
const cfg = mazeSettingsOf({ pathLen: 3 })
const mazeNow = () => ok(mazeOf(fake.get().melody, scope))
const row = (team: string, turn = 0, over: Partial<Answer> = {}): Answer => ({
  id: `ans-${team}-${turn}`, team_id: team, game_id: 'g1', question_ref: `q-maze-1-${turn}`, round_number: 1,
  answer_text: 'Пинк Флойд', stake: null, is_correct: null, updated_at: 't0', ...over,
})
const OK = { verdict: 'ok' as const, reason: 'exact' as const }
const MAYBE = { verdict: 'maybe' as const, reason: 'part' as const }
const MISS = { verdict: 'miss' as const, reason: 'near' as const }

const seeded = () => newMaze(scope, [A, B], { [A]: 5, [B]: 1 }, rng(7))     // очередь: B (слабее), A
const forwardDigit = (d: MazeState, t: string) => mazeDoors(d.seed, d.teamSeeds[t], mazeForwards(d, t)).find(x => x.kind === 'forward')!.digit
const deadDigit = (d: MazeState, t: string) => mazeDoors(d.seed, d.teamSeeds[t], mazeForwards(d, t)).find(x => x.kind === 'dead')!.digit
const atChoose = (d = seeded()) => ok(mazeOpenTurn(d, 10))
const atPause = (digit?: number, d = atChoose()) => ok(mazeChoose(d, d.cur!.team, digit ?? forwardDigit(d, d.cur!.team), 10, r5, '2099-01-01T00:00:00.000Z'))
const atListen = (d = atPause()) => ok(mazeStartListen(d, 12, 20))
const atAnswering = (d = atListen()) => ok(mazeListenDone(d, '2099-01-01T00:00:00.000Z'))
/** сыгранный ход: выбор, вердикт `okv`; состояние на стадии `verdict` */
const played = (d: MazeState, digit: number, okv: boolean) =>
  ok(mazeVerdict(atAnswering(atListen(atPause(digit, d))), d.cur!.team, okv, 'auto', 'n', cfg))

beforeEach(() => {
  events.length = 0; answerPatches.length = 0; upserts.length = 0; beforeCas = null; listed = []; listFails = false; upsertFails = false; hoisted.fail = false
  hoisted.scoreboard.mockClear(); hoisted.brk.mockClear(); hoisted.finale.mockClear(); hoisted.slide.mockClear(); hoisted.round.mockClear(); hoisted.after.mockReset()
  hoisted.startScores = { [A]: 5, [B]: 1 }
  fake.set({ ...BASE })
})

describe('ensureMazeSeed', () => {
  it('создаёт состояние один раз; два экрана одновременно → одна запись', async () => {
    const { ensureMazeSeed } = await import('../mazeActions')
    const gs = fake.get()
    const r = await Promise.all([ensureMazeSeed(gs, [A, B], { [A]: 5, [B]: 1 }, rng(1)), ensureMazeSeed(gs, [A, B], { [A]: 5, [B]: 1 }, rng(2))])
    expect(r.filter(x => x === 'written')).toHaveLength(1)
    expect(events.filter(e => e === 'cas')).toHaveLength(1)
    const d = mazeNow()
    expect(d.stage).toBe('idle'); expect(d.order).toEqual([B, A])
  })
  it('повтор на готовом состоянии не пишет; меньше двух команд — не сеет; прошлая игра не считается своей', async () => {
    const { ensureMazeSeed } = await import('../mazeActions')
    await ensureMazeSeed(fake.get(), [A, B], {}, rng(1))
    expect(await ensureMazeSeed(fake.get(), [A, B], {}, rng(1))).toBe('skipped')
    fake.set({ ...BASE }); events.length = 0
    expect(await ensureMazeSeed(fake.get(), [A], {}, rng(1))).toBe('skipped')
    expect(events).toEqual([])
    fake.set({ ...BASE, melody: { maze: newMaze({ round: 1, game: 'old' }, [A, B], {}, rng(3)) } })
    expect(await ensureMazeSeed(fake.get(), [A, B], {}, rng(1))).toBe('written')
    expect(fake.get().melody!.maze!.game).toBe('g1')
  })
  it('жребий берётся внутри условия: проигравшая запись не тратит rng', async () => {
    const { ensureMazeSeed } = await import('../mazeActions')
    await ensureMazeSeed(fake.get(), [A, B], {}, rng(1))
    const spy = vi.fn(() => 0.3)
    await ensureMazeSeed(fake.get(), [A, B], {}, spy)
    expect(spy).not.toHaveBeenCalled()
  })
  it('ensureMazeSeedFresh: баллы на начало раунда — из свежего чтения (startScoresOf), очередь по ним', async () => {
    const { ensureMazeSeedFresh } = await import('../mazeActions')
    hoisted.startScores = { [A]: 1, [B]: 9 }
    expect(await ensureMazeSeedFresh(fake.get(), {} as never, [{ id: A }, { id: B }] as never, rng(1))).toBe('written')
    expect(mazeNow().startScores).toEqual({ [A]: 1, [B]: 9 }); expect(mazeNow().order).toEqual([A, B])
  })
})

describe('updateMaze/mazeClick: защита раунда и «откуда жали»', () => {
  it('пульт другого раунда → skipped, мешок не тронут', async () => {
    const { updateMaze } = await import('../mazeActions')
    const d = atChoose()
    const stale = gsWith(d)
    fake.set({ ...BASE, round_number: 2, state_rev: 7, melody: { maze: d } })
    const r = await updateMaze(stale, x => mazeEnd(x))
    expect(r.status).toBe('skipped'); expect(events).toEqual([])
    expect(fake.get().melody!.maze!.stage).toBe('choose')
  })
  it('лабиринта нет → skipped; кнопка бросает «устарела»', async () => {
    const { updateMaze, mazeClick } = await import('../mazeActions')
    expect((await updateMaze(fake.get(), d => d)).status).toBe('skipped')
    await expect(mazeClick(fake.get(), d => d)).rejects.toThrow(/устарела/)
  })
  it('замороженный пульт (стадия уже ушла) ничего не пишет', async () => {
    const { chooseDoor } = await import('../mazeActions')
    const d = atChoose(); fake.set(gsWith(d)); const stale = fake.get()
    await chooseDoor(stale, B, forwardDigit(d, B), ctx)
    events.length = 0
    await expect(chooseDoor(stale, B, forwardDigit(d, B), ctx)).rejects.toThrow(/устарела/)
    expect(events).toEqual([])
  })
})

describe('показ карты (preview, решение 12в)', () => {
  it('openMazeTurn: первый ход команды → preview с дедлайном по серверным часам; previewSec 0 → сразу выбор', async () => {
    const { openMazeTurn } = await import('../mazeActions')
    fake.set(gsWith(seeded()))
    const t0 = Date.now()
    await openMazeTurn(fake.get(), ctxOf({ previewSec: 20 }))
    const d = mazeNow()
    expect(d.stage).toBe('preview'); expect(d.cur).toMatchObject({ team: B, turn: 0 })
    const until = Date.parse(d.cur!.previewUntil!)
    expect(until).toBeGreaterThanOrEqual(t0 + 19000); expect(until).toBeLessThan(t0 + 22000)
    fake.set(gsWith(seeded()))
    await openMazeTurn(fake.get(), ctxOf({ previewSec: 0 }))
    expect(mazeNow().stage).toBe('choose')
  })
  it('показ один раз на команду: у кого уже есть ход — сразу выбор; следующая команда получает свой показ', async () => {
    const { openMazeTurn } = await import('../mazeActions')
    const d = played(atChoose(), forwardDigit(atChoose(), B), true)    // B сходила, ход ушёл к A
    fake.set(gsWith(d))
    await openMazeTurn(fake.get(), ctxOf({ previewSec: 20 }))
    expect(mazeNow().stage).toBe('preview'); expect(mazeNow().cur!.team).toBe(A)
  })
  it('таймер: раньше previewUntil не пускает (skipped), после — пускает; «Пропустить» — сразу; повтор — устарела', async () => {
    const { finishMazePreview, skipMazePreview } = await import('../mazeActions')
    const pv = ok(mazeOpenTurn(seeded(), 10, new Date(Date.now() + 60000).toISOString()))
    fake.set(gsWith(pv))
    expect((await finishMazePreview(fake.get())).status).toBe('skipped')
    expect(events).toEqual([])
    const late = ok(mazeOpenTurn(seeded(), 10, new Date(Date.now() - 1000).toISOString()))
    fake.set(gsWith(late))
    expect((await finishMazePreview(fake.get())).status).toBe('written')
    expect(mazeNow().stage).toBe('choose')
    const edge = ok(mazeOpenTurn(seeded(), 10, new Date(Date.now() + 100).toISOString()))   // таймер на пару мс раньше из-за поправки часов
    fake.set(gsWith(edge))
    expect((await finishMazePreview(fake.get())).status).toBe('written')
    fake.set(gsWith(late)); await finishMazePreview(fake.get())
    expect((await finishMazePreview(fake.get())).status).toBe('skipped')      // повтор: уже choose
    fake.set(gsWith(pv)); const stale = fake.get()
    await skipMazePreview(stale)
    expect(mazeNow().stage).toBe('choose')
    await expect(skipMazePreview(stale)).rejects.toThrow(/устарела/)
  })
})

describe('выбор двери', () => {
  it('chooseDoor: пауза от pauseSec по серверным часам, трек — жребий; повтор и чужая цифра не пишут', async () => {
    const { chooseDoor } = await import('../mazeActions')
    const d = atChoose(); fake.set(gsWith(d))
    const t0 = Date.now()
    await chooseDoor(fake.get(), B, forwardDigit(d, B), ctxOf({ pauseSec: 5 }))
    const n = mazeNow()
    expect(n.stage).toBe('pause'); expect(n.cur!.door).toBe(forwardDigit(d, B)); expect(n.cur!.track).toBe(5)
    expect(Date.parse(n.cur!.pauseUntil!)).toBeGreaterThanOrEqual(t0 + 4900)
    events.length = 0
    fake.set(gsWith(d))
    await expect(chooseDoor(fake.get(), A, 1, ctx)).rejects.toThrow(/устарела/)      // не её ход
    expect(events).toEqual([])
  })
  it('проектор и пульт выбирают дверь одновременно → одна запись', async () => {
    const { chooseDoor } = await import('../mazeActions')
    const d = atChoose(); fake.set(gsWith(d)); const gs = fake.get()
    const r = await Promise.allSettled([chooseDoor(gs, B, forwardDigit(d, B), ctx), chooseDoor(gs, B, forwardDigit(d, B), ctx)])
    expect(r.filter(x => x.status === 'fulfilled')).toHaveLength(1)
    expect(events.filter(e => e === 'cas')).toHaveLength(1)
  })
  it('закрытая (тупик) дверь не выбирается', async () => {
    const { chooseDoor } = await import('../mazeActions')
    const d0 = atChoose(); const dead = deadDigit(d0, B)
    const d1 = played(d0, dead, true)                                    // тупик: ход сгорел, дверь закрыта
    expect(d1.moves[0].outcome).toBe('dead')
    const d2 = ok(mazeOpenTurn({ ...d1, stage: 'verdict' }, 10))         // A
    const d3 = played(d2, forwardDigit(d2, A), false)
    fake.set(gsWith(ok(mazeOpenTurn(d3, 10)))); events.length = 0        // снова B на той же развилке
    await expect(chooseDoor(fake.get(), B, dead, ctx)).rejects.toThrow(/устарела/)
    expect(events).toEqual([])
  })
})

describe('foldPhoneDoor / mazeUndoChoiceAction', () => {
  const phoneRow = (team: string, text: string, at = '2099-01-01T00:00:00Z'): Answer => ({
    id: `door-${team}`, team_id: team, game_id: 'g1', question_ref: 'q-maze-1-0-door', round_number: 1, answer_text: text,
    stake: null, is_correct: null, updated_at: at,
  })
  const phones = ctxOf({ chooseMode: 'phones' })
  it('строка телефона превращается в выбор; режим «вслух» её игнорирует; чужая цифра — нет', async () => {
    const { foldPhoneDoor } = await import('../mazeActions')
    const d = atChoose(); fake.set(gsWith(d))
    const dg = forwardDigit(d, B)
    listed = [phoneRow(B, String(dg))]
    expect((await foldPhoneDoor(fake.get(), listed, ctx)).status).toBe('skipped')      // режим voice
    expect(events).toEqual([])
    listed = [phoneRow(A, '1')]
    expect((await foldPhoneDoor(fake.get(), listed, phones)).status).toBe('skipped')   // строка не той команды
    listed = [phoneRow(B, '9')]
    expect((await foldPhoneDoor(fake.get(), listed, phones)).status).toBe('skipped')   // такой двери нет
    listed = [phoneRow(B, String(dg))]
    expect((await foldPhoneDoor(fake.get(), [], phones)).status).toBe('written')       // строки перечитаны заново
    expect(mazeNow().stage).toBe('pause'); expect(mazeNow().cur!.door).toBe(dg)
    expect((await foldPhoneDoor(fake.get(), listed, phones)).status).toBe('skipped')   // повтор
  })
  it('сбой чтения строк → берётся опрос экрана', async () => {
    const { foldPhoneDoor } = await import('../mazeActions')
    const d = atChoose(); fake.set(gsWith(d)); listFails = true
    expect((await foldPhoneDoor(fake.get(), [phoneRow(B, String(forwardDigit(d, B)))], phones)).status).toBe('written')
  })
  it('отмена выбора: pause → choose, строка телефона погашается ПОСЛЕ записи, устаревший опрос выбор не возвращает (voided)', async () => {
    const { foldPhoneDoor, mazeUndoChoiceAction } = await import('../mazeActions')
    const d = atChoose(); fake.set(gsWith(d))
    const dg = forwardDigit(d, B)
    const prow = phoneRow(B, String(dg), '2020-01-01T00:00:00Z')
    listed = [prow]
    await foldPhoneDoor(fake.get(), [prow], phones)
    events.length = 0
    await mazeUndoChoiceAction(fake.get(), [prow])
    expect(events).toEqual(['cas', 'patchAnswer'])
    expect(answerPatches[0]).toEqual({ id: prow.id, patch: { answer_text: '' } })
    expect(mazeNow().stage).toBe('choose'); expect(mazeNow().voided).toHaveLength(1)
    events.length = 0
    expect((await foldPhoneDoor(fake.get(), [prow], phones)).status).toBe('skipped')     // старая строка — отменена
    expect(events).toEqual([])
    const fresh = phoneRow(B, String(dg), '2099-01-01T00:00:00Z')                        // команда нажала снова — новее отмены
    listed = [fresh]
    expect((await foldPhoneDoor(fake.get(), [prow], phones)).status).toBe('written')
  })
  it('отмена гасит СВЕЖУЮ строку телефона (перечитана), а не ту, что была в снимке', async () => {
    const { foldPhoneDoor, mazeUndoChoiceAction } = await import('../mazeActions')
    const d = atChoose(); fake.set(gsWith(d))
    const dg = forwardDigit(d, B)
    const prow = phoneRow(B, String(dg), '2020-01-01T00:00:00Z')
    listed = [prow]
    await foldPhoneDoor(fake.get(), [prow], phones)
    events.length = 0
    listed = [{ ...prow, id: 'fresh-id' }]
    await mazeUndoChoiceAction(fake.get(), [])
    expect(answerPatches[0]).toEqual({ id: 'fresh-id', patch: { answer_text: '' } })
  })
  it('устаревшая отмена бросает и ничего не гасит', async () => {
    const { mazeUndoChoiceAction } = await import('../mazeActions')
    fake.set(gsWith(atChoose()))
    await expect(mazeUndoChoiceAction(fake.get(), [])).rejects.toThrow(/устарела/)
    expect(events).toEqual([])
  })
})

describe('отрывок', () => {
  it('startMazeListen пишет точку старта один раз; повтор — skipped', async () => {
    const { startMazeListen } = await import('../mazeActions')
    fake.set(gsWith(atPause()))
    expect((await startMazeListen(fake.get(), 12, 20)).status).toBe('written')
    expect(mazeNow().cur).toMatchObject({ startSec: 12, listenSec: 20 })
    expect((await startMazeListen(fake.get(), 40, 25)).status).toBe('skipped')
  })
  it('mazeListenDoneAt: из listen — дедлайн; из pause — точка старта И дедлайн ОДНОЙ записью; дубль — skipped', async () => {
    const { mazeListenDoneAt } = await import('../mazeActions')
    fake.set(gsWith(atListen()))
    expect((await mazeListenDoneAt(fake.get(), 'DL')).status).toBe('written')
    expect(mazeNow().stage).toBe('answering'); expect(mazeNow().cur!.deadline).toBe('DL')
    expect((await mazeListenDoneAt(fake.get(), 'DL')).status).toBe('skipped')
    fake.set(gsWith(atPause())); events.length = 0
    expect((await mazeListenDoneAt(fake.get(), 'DL2', { startSec: 7, listenSec: 18 })).status).toBe('written')
    expect(events).toEqual(['cas'])
    expect(mazeNow().cur).toMatchObject({ startSec: 7, listenSec: 18, deadline: 'DL2' })
  })
  it('снимок экрана ещё `pause`, а в базе уже `listen` (проектор сам написал начало отрывка) — конец отрывка проходит, не skipped', async () => {
    const { mazeListenDoneAt } = await import('../mazeActions')
    const snap = gsWith(atPause())
    fake.set(gsWith(atListen(), { state_rev: 1 }))                // в базе версия новее снимка — запись идёт по свежему
    const r = await mazeListenDoneAt(snap, 'DL', { startSec: 99, listenSec: 99 })
    expect(r.status).toBe('written')
    expect(mazeNow().stage).toBe('answering'); expect(mazeNow().cur).toMatchObject({ startSec: 12, listenSec: 20, deadline: 'DL' })
  })
  it('другой ход/команда по-прежнему отсекается, даже если стадия отрывка совпала', async () => {
    const { mazeListenDoneAt } = await import('../mazeActions')
    const old = atPause()
    const next = { ...atListen(), turn: (old.turn ?? 0) + 1 }
    fake.set(gsWith(next, { state_rev: 1 }))
    expect((await mazeListenDoneAt(gsWith(old), 'DL')).status).toBe('skipped')
  })
  it('если запись о начале уже есть, точка старта остаётся прежней', async () => {
    const { mazeListenDoneAt } = await import('../mazeActions')
    fake.set(gsWith(atListen()))
    await mazeListenDoneAt(fake.get(), 'DL', { startSec: 99, listenSec: 99 })
    expect(mazeNow().cur).toMatchObject({ startSec: 12, listenSec: 20 })
  })
})

describe('вердикт: сначала CAS, потом строка ответа', () => {
  it('gradeMaze ✓: порядок cas → patchAnswer, в строке нет stake; исход forward', async () => {
    const { gradeMaze } = await import('../mazeActions')
    fake.set(gsWith(atAnswering()))
    await gradeMaze(fake.get(), row(B, 0), B, true, ctx)
    expect(events).toEqual(['cas', 'patchAnswer'])
    expect(answerPatches[0].patch).toEqual({ is_correct: true })
    const d = mazeNow()
    expect(d.stage).toBe('verdict'); expect(d.moves[0]).toMatchObject({ team: B, ok: true, outcome: 'forward', by: 'host' })
    expect(Date.parse(d.cur!.nextAt!)).toBeGreaterThan(Date.now())
  })
  it('устаревшая кнопка → ошибка и НИ ОДНОЙ записи ответа (мутация «запись раньше CAS» ловится здесь)', async () => {
    const { gradeMaze } = await import('../mazeActions')
    const d = atAnswering(); fake.set(gsWith(d)); const stale = fake.get()
    await gradeMaze(stale, row(B, 0), B, true, ctx)
    events.length = 0; answerPatches.length = 0
    await expect(gradeMaze(stale, row(B, 0), B, false, ctx)).rejects.toThrow(/устарела/)
    expect(events).toEqual([]); expect(answerPatches).toEqual([])
  })
  it('CAS проиграна гонке (кто-то увёл ход) → patchAnswer не вызывается', async () => {
    const { gradeMaze } = await import('../mazeActions')
    fake.set(gsWith(atAnswering())); const gs = fake.get()
    beforeCas = () => { fake.set({ ...fake.get(), state_rev: 9, melody: { maze: ok(mazeEnd(atAnswering())) } }) }
    await expect(gradeMaze(gs, row(B, 0), B, true, ctx)).rejects.toThrow(/устарела/)
    expect(answerPatches).toEqual([]); expect(upserts).toEqual([])
  })
  it('✓ вслух без строки: создаётся строка «(вслух)» после CAS; ✗ вслух строки не создаёт', async () => {
    const { gradeMaze } = await import('../mazeActions')
    fake.set(gsWith(atAnswering()))
    await gradeMaze(fake.get(), undefined, B, true, ctx)
    expect(events).toEqual(['cas', 'upsert'])
    expect(upserts[0]).toMatchObject({ team_id: B, question_ref: 'q-maze-1-0', answer_text: '(вслух)', is_correct: true })
    expect(upserts[0].stake).toBeUndefined()
    fake.set(gsWith(atAnswering())); events.length = 0; upserts.length = 0
    await gradeMaze(fake.get(), undefined, B, false, ctx)
    expect(events).toEqual(['cas']); expect(upserts).toEqual([])
  })
  it('✓ вслух: строка с телефона дошла за время решения — её текст не затирается, только вердикт', async () => {
    const { gradeMaze } = await import('../mazeActions')
    fake.set(gsWith(atAnswering())); listed = [row(B, 0)]
    await gradeMaze(fake.get(), undefined, B, true, ctx)
    expect(upserts).toEqual([]); expect(answerPatches[0]).toEqual({ id: 'ans-team-b-0', patch: { is_correct: true } })
  })
  it('тупик: верно, но дверь-тупик → dead, трек выбыл, команда остаётся на развилке; промах — трек вернулся', async () => {
    const { gradeMaze } = await import('../mazeActions')
    const d = atChoose()
    fake.set(gsWith(atAnswering(atListen(atPause(deadDigit(d, B), d)))))
    await gradeMaze(fake.get(), row(B, 0), B, true, ctx)
    let n = mazeNow(); expect(n.moves[0].outcome).toBe('dead'); expect(n.guessed).toEqual([5]); expect(mazeForwards(n, B)).toBe(0)
    fake.set(gsWith(atAnswering(atListen(atPause(forwardDigit(d, B), d)))))
    await gradeMaze(fake.get(), row(B, 0), B, false, ctx)
    n = mazeNow(); expect(n.moves[0].outcome).toBe('miss'); expect(n.guessed).toEqual([])
  })
  it('проектор (автопроверка) и пульт (✓) одновременно → один вердикт и одна строка', async () => {
    const { gradeMaze, autoJudgeMaze } = await import('../mazeActions')
    fake.set(gsWith(atAnswering())); const gs = fake.get()
    const r = await Promise.allSettled([autoJudgeMaze(gs, row(B, 0), OK, ctx), gradeMaze(gs, row(B, 0), B, true, ctx)])
    expect(events.filter(e => e === 'cas')).toHaveLength(1)
    expect(events.filter(e => e === 'patchAnswer')).toHaveLength(1)
    expect(r.filter(x => x.status === 'rejected')).toHaveLength(1)
    expect(mazeNow().moves).toHaveLength(1)
  })
})

describe('autoJudgeMaze / passMaze', () => {
  it('ok: вердикт ОДНОЙ записью (by auto), потом patchAnswer; повтор и второй экран → skipped', async () => {
    const { autoJudgeMaze } = await import('../mazeActions')
    fake.set(gsWith(atAnswering()))
    expect(await autoJudgeMaze(fake.get(), row(B, 0), OK, ctx)).toBe('written')
    expect(events).toEqual(['cas', 'patchAnswer'])
    expect(mazeNow().moves[0]).toMatchObject({ ok: true, by: 'auto' })
    expect(await autoJudgeMaze(fake.get(), row(B, 0), OK, ctx)).toBe('skipped')
    expect(events).toEqual(['cas', 'patchAnswer'])
  })
  it('maybe/miss: только журнал вердикта, строка ответа не трогается, ход не переходит', async () => {
    const { autoJudgeMaze } = await import('../mazeActions')
    fake.set(gsWith(atAnswering()))
    expect(await autoJudgeMaze(fake.get(), row(B, 0), MAYBE, ctx)).toBe('written')
    expect(events).toEqual(['cas']); expect(mazeNow().stage).toBe('answering')
    expect(mazeNow().cur!.judge).toMatchObject({ verdict: 'maybe', by: 'auto', round: 1, game: 'g1', turn: 0 })
  })
  it('чужая строка (другая команда/другой ход) не судится', async () => {
    const { autoJudgeMaze } = await import('../mazeActions')
    fake.set(gsWith(atAnswering()))
    expect(await autoJudgeMaze(fake.get(), row(A, 0), OK, ctx)).toBe('skipped')
    expect(await autoJudgeMaze(fake.get(), row(B, 3), OK, ctx)).toBe('skipped')
    expect(events).toEqual([])
  })
  it('passMaze: ход команды → ✗ (miss); onlyIfJudge работает только после вердикта автомата и не перебивает ведущего', async () => {
    const { passMaze, autoJudgeMaze } = await import('../mazeActions')
    fake.set(gsWith(atAnswering()))
    const base = fake.get()
    expect(await passMaze(base, undefined, ctx, { onlyIfJudge: { track: 5, turn: 0, team: B } })).toBe('skipped')   // автомат не судил
    await autoJudgeMaze(fake.get(), row(B, 0), MISS, ctx)
    expect(await passMaze(fake.get(), row(B, 0), ctx, { onlyIfJudge: { track: 5, turn: 0, team: B } })).toBe('written')
    expect(mazeNow().moves[0]).toMatchObject({ ok: false, outcome: 'miss' }); expect(mazeNow().guessed).toEqual([])
    // ведущий перебил (by host) → автопередача ничего не делает
    const d = ok(withMazeJudge(atAnswering(), { team: B, text: 'x', verdict: 'miss', reason: 'near', at: 't', by: 'host', round: 1, game: 'g1' }, scope))
    fake.set(gsWith(d))
    expect(await passMaze(fake.get(), undefined, ctx, { onlyIfJudge: { track: 5, turn: 0, team: B } })).toBe('skipped')
    await expect(passMaze(fake.get(), undefined, { ...ctx, settings: {} })).resolves.toBe('written')          // обычный «Пас» — всегда
  })
  it('passMaze вне хода — ошибка «устарела»', async () => {
    const { passMaze } = await import('../mazeActions')
    fake.set(gsWith(seeded()))
    await expect(passMaze(fake.get(), undefined, ctx)).rejects.toThrow(/устарела/)
  })
})

describe('«всё-таки верно»', () => {
  it('ход на стадии verdict (промах): исход пересчитан в forward, строка верна, позиция +1', async () => {
    const { overrideMazeMiss } = await import('../mazeActions')
    const d0 = atChoose()
    fake.set(gsWith(played(d0, forwardDigit(d0, B), false)))
    expect(mazeNow().moves[0].outcome).toBe('miss')
    const r = await overrideMazeMiss(fake.get(), row(B, 0), [], ctx)
    expect(r).toBe('done'); expect(events).toEqual(['cas', 'patchAnswer'])
    expect(mazeNow().moves[0]).toMatchObject({ ok: true, outcome: 'forward', by: 'host' }); expect(mazeNow().guessed).toEqual([5])
  })
  it('автомат успел раньше пульта (снимок устарел) — работает по свежему состоянию', async () => {
    const { overrideMazeMiss } = await import('../mazeActions')
    const d = atAnswering(); fake.set(gsWith(d)); const stale = fake.get()
    const { autoJudgeMaze } = await import('../mazeActions')
    await autoJudgeMaze(stale, row(B, 0), MISS, ctx)
    const { passMaze } = await import('../mazeActions')
    await passMaze(fake.get(), row(B, 0), ctx, { onlyIfJudge: { track: 5, turn: 0, team: B } })
    events.length = 0
    expect(await overrideMazeMiss(stale, row(B, 0), [], ctx)).toBe('done')
    expect(mazeNow().moves[0].ok).toBe(true)
  })
  it('ход давно ушёл: позиция НЕ переписывается, строка отмечена верной, кнопка пульта говорит об этом', async () => {
    const { overrideMazeMiss, overrideMazeMissClick, MAZE_LATE } = await import('../mazeActions')
    const d0 = atChoose()
    const d1 = played(d0, forwardDigit(d0, B), false)
    const d2 = ok(mazeOpenTurn(d1, 10))                                   // уже ход A
    fake.set(gsWith(d2)); const before = JSON.stringify(fake.get().melody)
    expect(await overrideMazeMiss(fake.get(), row(B, 0), [], ctx)).toBe('late')
    expect(events).toEqual(['patchAnswer']); expect(JSON.stringify(fake.get().melody)).toBe(before)
    await expect(overrideMazeMissClick(fake.get(), row(B, 0), [], ctx)).rejects.toThrow(MAZE_LATE)
  })
  it('ответ вслух (строки нет) на живом ходе: «✓» создаёт строку после CAS; на ушедшем ходе — ошибка', async () => {
    const { overrideMazeMiss } = await import('../mazeActions')
    fake.set(gsWith(atAnswering()))
    expect(await overrideMazeMiss(fake.get(), { team_id: B, question_ref: 'q-maze-1-0' }, [], ctx)).toBe('done')
    expect(events).toEqual(['cas', 'upsert'])
    fake.set(gsWith(seeded())); events.length = 0
    await expect(overrideMazeMiss(fake.get(), { team_id: B, question_ref: 'q-maze-1-0' }, [], ctx)).rejects.toThrow(/устарела/)
    await expect(overrideMazeMiss(fake.get(), { team_id: B, question_ref: 'q-maze-0-0' }, [], ctx)).rejects.toThrow(/устарела/)   // чужой раунд
  })
})

describe('итоги раунда (q-maze-res-N)', () => {
  /** лабиринт, где B вышла (pathLen 3) → done */
  function finished(): MazeState {
    let d = seeded()
    for (let i = 0; i < 3; i++) {
      d = ok(mazeOpenTurn(d, 10)); d = played(d, forwardDigit(d, B), true)       // ход B
      d = ok(mazeOpenTurn(d, 10)); d = played(d, forwardDigit(d, A), false)      // ход A — промах
    }
    return ok(mazeOpenTurn(d, 10))                                              // круг доигран → done
  }
  it('writeMazeResults: по строке на команду одним upsert, stake = mazeScores, answer_text — JSON сверки', async () => {
    const { writeMazeResults } = await import('../mazeActions')
    const d = finished(); fake.set(gsWith(d))
    await writeMazeResults(fake.get(), d, { settings: { pathLen: 3 } })
    expect(upserts).toHaveLength(2); expect(events).toEqual(['upsert'])
    const sc = mazeScores(d, cfg)
    const b = upserts.find(u => u.team_id === B)!
    expect(b).toMatchObject({ question_ref: 'q-maze-res-1', round_number: 1, game_id: 'g1', stake: sc[B].pts })
    expect(JSON.parse(b.answer_text)).toEqual({ place: 1, correct: 3, moves: 3, exitTurn: 4 })
    expect(sc[B].pts).toBe(5 + 3 * 0.5)
  })
  it('healMazeResults: строк нет → пишет; совпали → нет; очки разошлись (сменили настройки) → переписывает; не done → нет', async () => {
    const { healMazeResults, writeMazeResults } = await import('../mazeActions')
    const d = finished(); fake.set(gsWith(d))
    expect(await healMazeResults(fake.get(), [], { settings: { pathLen: 3 } })).toBe(true)
    const rows = upserts.map(u => ({ ...row(u.team_id), question_ref: u.question_ref, stake: u.stake ?? null }))
    listed = rows; upserts.length = 0
    expect(await healMazeResults(fake.get(), rows, { settings: { pathLen: 3 } })).toBe(false)
    expect(await healMazeResults(fake.get(), rows, { settings: { pathLen: 3, placePoints: [9, 3, 2] } })).toBe(true)
    expect(upserts.find(u => u.team_id === B)!.stake).toBe(9 + 1.5)
    void writeMazeResults
    fake.set(gsWith(atChoose())); upserts.length = 0
    expect(await healMazeResults(fake.get(), [], { settings: { pathLen: 3 } })).toBe(false)
    expect(upserts).toEqual([])
  })
  it('setMazeOver в done: после CAS итоги ПЕРЕПИСЫВАЮТСЯ по новым очкам; не в done — итогов нет', async () => {
    const { setMazeOver } = await import('../mazeActions')
    fake.set(gsWith(finished()))
    const r = await setMazeOver(fake.get(), { placePoints: [10, 4, 2] }, { settings: { pathLen: 3 } })
    expect(r.status).toBe('written')
    expect(events).toEqual(['cas', 'upsert'])
    expect(upserts.find(u => u.team_id === B)!.stake).toBe(10 + 1.5)
    expect(upserts.find(u => u.team_id === A)!.stake).toBe(4)
    expect(mazeNow().over!.placePoints).toEqual([10, 4, 2])
    events.length = 0; upserts.length = 0
    expect((await setMazeOver(fake.get(), { placePoints: [10, 4, 2] }, { settings: { pathLen: 3 } })).status).toBe('skipped')   // ничего не меняется
    expect(events).toEqual([])
    fake.set(gsWith(atChoose())); events.length = 0
    expect((await setMazeOver(fake.get(), { pauseSec: 6, previewSec: 40 }, { settings: {} })).status).toBe('written')
    expect(mazeNow().over).toEqual({ pauseSec: 6, previewSec: 40 }); expect(events).toEqual(['cas'])
  })
  it('setMazeOver: по СТАРОМУ снимку (другая стадия) пишется, в чужом раунде — нет; N зажимается', async () => {
    const { setMazeOver } = await import('../mazeActions')
    fake.set(gsWith(atChoose())); const stale = fake.get()
    fake.set({ ...gsWith(atPause()), state_rev: 5 })
    expect((await setMazeOver(stale, { answerSec: 30 }, { settings: {} })).status).toBe('written')
    expect((await setMazeOver(gsWith(mazeNow(), { round_number: 4 }), { answerSec: 50 }, { settings: {} })).status).toBe('skipped')
    expect(mazeNow().over!.answerSec).toBe(30)
  })
  it('finishMaze: аварийное завершение в любой стадии; повтор — skipped; чужой раунд — skipped', async () => {
    const { finishMaze } = await import('../mazeActions')
    fake.set(gsWith(atAnswering()))
    expect((await finishMaze(fake.get())).status).toBe('written'); expect(mazeNow().stage).toBe('done')
    expect((await finishMaze(fake.get())).status).toBe('skipped')
    expect((await finishMaze(gsWith(mazeNow(), { round_number: 3 }))).status).toBe('skipped')
  })
})

describe('finishMazeRound: итоги ДО навигации', () => {
  const pack = (settings: Record<string, unknown> = { show_scoreboard_after: true }) => ({
    id: 'p1', settings: {}, rounds: [{ id: 'r0', settings }, { id: 'r1', settings: { pathLen: 3, ...settings } }],
  }) as never
  const midGame = () => { let d = seeded(); d = ok(mazeOpenTurn(d, 10)); return played(d, forwardDigit(d, B), true) }
  it('порядок: CAS в done → upsert итогов → навигация «откуда жали» → банк; угаданные треки — из состояния', async () => {
    const { finishMazeRound } = await import('../mazeActions')
    fake.set(gsWith(midGame()))
    await finishMazeRound(fake.get(), pack())
    expect(events).toEqual(['cas', 'upsert', 'nav', 'bank'])
    expect(mazeNow().stage).toBe('done')
    expect(upserts.map(u => u.question_ref)).toEqual(['q-maze-res-1', 'q-maze-res-1'])
    expect(hoisted.after).toHaveBeenCalledWith('r1', [5])
  })
  it('уже done: второй CAS не пишется, итоги пишутся (идемпотентно)', async () => {
    const { finishMazeRound } = await import('../mazeActions')
    fake.set(gsWith(ok(mazeEnd(midGame()))))
    await finishMazeRound(fake.get(), pack())
    expect(events).toEqual(['upsert', 'nav', 'bank'])
  })
  it('сбой записи итогов: читаемая ошибка, навигации и банка НЕТ', async () => {
    const { finishMazeRound } = await import('../mazeActions')
    fake.set(gsWith(midGame())); upsertFails = true
    await expect(finishMazeRound(fake.get(), pack())).rejects.toThrow(/Итоги лабиринта не записались.*не завершён/)
    expect(events).not.toContain('nav'); expect(hoisted.after).not.toHaveBeenCalled()
    upsertFails = false                                           // повторное нажатие проходит
    await finishMazeRound(fake.get(), pack())
    expect(events).toContain('nav')
  })
  it('устаревшая кнопка (StaleNavError) → банк не трогается; итоги уже записаны (идемпотентно)', async () => {
    const { finishMazeRound } = await import('../mazeActions')
    fake.set(gsWith(midGame())); hoisted.fail = true
    await expect(finishMazeRound(fake.get(), pack())).rejects.toThrow(/экран уже ушёл/)
    expect(hoisted.after).not.toHaveBeenCalled()
  })
  it('ошибка банка не ломает игру', async () => {
    const { finishMazeRound } = await import('../mazeActions')
    hoisted.after.mockRejectedValueOnce(new Error('нет прав'))
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    fake.set(gsWith(midGame()))
    await expect(finishMazeRound(fake.get(), pack())).resolves.toBeUndefined()
    expect(warn).toHaveBeenCalled(); warn.mockRestore()
  })
  it('пульт чужого раунда ничего не завершает и не пишет итоги', async () => {
    const { finishMazeRound } = await import('../mazeActions')
    const d = midGame(); fake.set({ ...gsWith(d), round_number: 2, state_rev: 4 })
    await finishMazeRound(gsWith(d), pack()).catch(() => {})
    expect(events.filter(e => e === 'cas' || e === 'upsert')).toEqual([])
  })
})

// ── этап 7: paper (HANDOFF §3he) ──
describe('paper: всё вслух, строк ответа нет', () => {
  const paperCtx = { ...ctxOf({ chooseMode: 'phones', autoJudge: true }), paper: true }
  it('настройки раунда «с телефонов» и «автопроверка» на бумаге не действуют', () => {
    const c = mazeSettingsOf({ chooseMode: 'phones', autoJudge: true }, { chooseMode: 'phones' }, true)
    expect(c.chooseMode).toBe('voice'); expect(c.autoJudge).toBe(false)
  })
  it('выбор двери вслух на пульте (chooseDoor) работает и в paper', async () => {
    const { chooseDoor } = await import('../mazeActions')
    const d = atChoose(); fake.set(gsWith(d))
    await chooseDoor(fake.get(), B, forwardDigit(d, B), paperCtx)
    expect(mazeNow().stage).toBe('pause'); expect(mazeNow().cur?.door).toBe(forwardDigit(d, B))
  })
  it('✓ вслух создаёт «(вслух)» ПОСЛЕ CAS; ✗ вслух — ничего; «всё-таки верно» без строки — строка создаётся после CAS', async () => {
    const { gradeMaze, overrideMazeMiss } = await import('../mazeActions')
    fake.set(gsWith(atAnswering()))
    await gradeMaze(fake.get(), undefined, B, true, paperCtx)
    expect(events).toEqual(['cas', 'upsert']); expect(upserts[0]).toMatchObject({ answer_text: '(вслух)', is_correct: true })
    fake.set(gsWith(atAnswering())); events.length = 0; upserts.length = 0
    await gradeMaze(fake.get(), undefined, B, false, paperCtx)
    expect(events).toEqual(['cas']); expect(upserts).toEqual([])
    expect(mazeNow().moves[0].outcome).toBe('miss')
    events.length = 0
    expect(await overrideMazeMiss(fake.get(), { team_id: B, question_ref: 'q-maze-1-0' }, [], paperCtx)).toBe('done')
    expect(events).toEqual(['cas', 'upsert'])
    expect(upserts[0]).toMatchObject({ team_id: B, question_ref: 'q-maze-1-0', answer_text: '(вслух)', is_correct: true })
    expect(mazeNow().moves[0]).toMatchObject({ ok: true, by: 'host' })
  })
})

describe('восстановление отрывка', () => {
  it('повтор сохраняет отрывок и отклоняет дубли и старое завершение', async () => {
    const { recoverSnippet } = await import('../snippetRecovery')
    const { mazeListenDoneAt } = await import('../mazeActions')
    const d = atListen()
    const snippet = { attempt: 0, startSec: 12, listenSec: 20, status: 'blocked' as const }
    fake.set(gsWith({ ...d, snippet }))
    const old = fake.get()
    await recoverSnippet(old, 'maze', 'retry', 24)
    await expect(recoverSnippet(old, 'maze', 'retry', 24)).rejects.toThrow()
    await expect(recoverSnippet(old, 'maze', 'skip', 24)).rejects.toThrow()
    expect((await mazeListenDoneAt(old, 'OLD')).status).toBe('skipped')
    expect(fake.get().melody?.maze).toMatchObject({ ...d, snippet: { ...snippet, attempt: 1, status: 'pending' } })
  })

  it('запоздалый пропуск не обрывает музыку другого проектора', async () => {
    const { recoverSnippet } = await import('../snippetRecovery')
    const d = atListen()
    const snippet = { attempt: 1, startSec: 12, listenSec: 20, status: 'blocked' as const }
    fake.set(gsWith({ ...d, snippet: { ...snippet, status: 'playing' } }, { state_rev: 2 }))
    await expect(recoverSnippet(gsWith({ ...d, snippet }), 'maze', 'skip', 24)).rejects.toThrow()
    expect(fake.get().melody?.maze?.stage).toBe('listen')
  })

  it('пропуск после отказа открывает ответ один раз и очищает статус', async () => {
    const { recoverSnippet } = await import('../snippetRecovery')
    const d = atListen()
    fake.set(gsWith({ ...d, snippet: { attempt: 0, startSec: 12, listenSec: 20, status: 'missing' } }))
    const old = fake.get()
    await recoverSnippet(old, 'maze', 'skip', 24)
    await expect(recoverSnippet(old, 'maze', 'skip', 24)).rejects.toThrow()
    expect(fake.get().melody?.maze?.stage).toBe('answering')
    expect(fake.get().melody?.maze?.snippet).toBeUndefined()
  })
})
