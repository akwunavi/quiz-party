// ═══ «Дуэль мелодий»: запись (10.126, этап 2) ═══
// Ожидания — словами правил: верно первой = 2 очка, второй = 1; порядок «сначала CAS, потом patchAnswer»; повтор и два экрана →
// одна запись; пульт другого раунда/игры ничего не пишет; «всё-таки верно» у первой после очка второй → 'taken'.
// Хранилище — независимая эмуляция CAS (свой счётчик версий), как в melodyJudgeActions.test.ts.
import { describe, it, expect, beforeEach, vi } from 'vitest'
import type { Answer, DuelState, GameState } from '../../types/quiz'
import type { AnswerUpsert, CasResult, SessionPatch } from '../transport/types'
import {
  duelBid, duelMatchOf, duelNext, duelOf, duelOpenBids, duelPass, duelSetStart, duelStartAnswer, duelVerdict, newDuel,
} from '../duel'

vi.mock('../room', () => ({ getRoomId: () => 'room1' }))
vi.mock('../mazePool', () => ({}))
const nav = vi.hoisted(() => ({ scoreboard: vi.fn(), brk: vi.fn(), finale: vi.fn(), slide: vi.fn(), round: vi.fn(), fail: false, slides: undefined as unknown }))
vi.mock('../gameActions', () => ({
  showScoreboard: async (from: unknown) => { if (nav.fail) { const { StaleNavError } = await import('../navGuard'); throw new StaleNavError() } nav.scoreboard(from) },
  startBreak: (f: unknown) => nav.brk(f), finishGame: (...a: unknown[]) => nav.finale(...a),
  showSlide: (...a: unknown[]) => nav.slide(...a), gotoRound: (...a: unknown[]) => nav.round(...a),
  slideBeforeFinale: (s: { before_finale?: boolean; index?: number }[] | undefined) => (s ? 5 : null),
  slideForRound: (s: unknown, r: number) => (s ? 100 + r : null),
}))
const pool = vi.hoisted(() => ({ after: vi.fn() }))
vi.mock('../duelPool', () => ({ afterDuelFinished: (...a: unknown[]) => pool.after(...a) }))

const BASE: GameState = {
  id: 1, game_id: 'g1', pack_id: 'p1', phase: 'question', round_number: 1,
  question_index: 0, timer_started_at: null, reveal: false, completed_rounds: [],
  updated_at: 't0', melody: {}, state_rev: 0,
}
const events: string[] = []
const answerPatches: { id: string; patch: Record<string, unknown> }[] = []
const upserts: AnswerUpsert[] = []
let beforeCas: (() => void) | null = null
let listed: Answer[] = []
let listFails = false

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
    async upsertAnswers(rows: AnswerUpsert[]) { events.push('upsert'); upserts.push(...rows) },
  }
}
const fake = makeRoom()
vi.mock('../transport', () => ({ get room() { return fake } }))

const A = 'team-a', B = 'team-b'
const scope = { round: 1, game: 'g1' }
const rng = () => 0.5
const ok = <T,>(v: T | null): T => { expect(v).not.toBeNull(); return v as T }
const gsWith = (d: DuelState, over: Partial<GameState> = {}): GameState => ({ ...BASE, melody: { duel: d }, ...over })
const row = (team: string, track = 0, over: Partial<Answer> = {}): Answer => ({
  id: `ans-${team}-${track}`, team_id: team, game_id: 'g1', question_ref: `q-duel-1-${track}`, round_number: 1,
  answer_text: 'Пинк Флойд', stake: null, is_correct: null, updated_at: 't0', ...over,
})
const OK = { verdict: 'ok' as const, reason: 'exact' as const }
const MAYBE = { verdict: 'maybe' as const, reason: 'part' as const }
const MISS = { verdict: 'miss' as const, reason: 'near' as const }

/** Матч пары A–B: торг A 5, B пас → играет A (первая), вторая — B. До стадии `answering` первой. */
function answering(teams = [A, B]): DuelState {
  let d = newDuel(scope, teams, {}, 1, rng)
  d = ok(duelNext(d, rng)); d = ok(duelOpenBids(d))
  const [x, y] = duelMatchOf(d)!.teams
  d = ok(duelBid(d, x, 5)); d = ok(duelPass(d, y))
  d = ok(duelSetStart(d, 12))
  return ok(duelStartAnswer(d, 'T'))
}
const firstOf = (d: DuelState) => d.order![0]
const secondOf = (d: DuelState) => d.order![1]
/** первая промахнулась → вторая слушает */
const listen2 = (d: DuelState) => ok(duelVerdict(d, false))
const answering2 = (d: DuelState) => ok(duelStartAnswer(listen2(d), 'T2'))

beforeEach(() => {
  events.length = 0; answerPatches.length = 0; upserts.length = 0; beforeCas = null; listed = []; listFails = false
  nav.scoreboard.mockClear(); nav.brk.mockClear(); nav.finale.mockClear(); nav.slide.mockClear(); nav.round.mockClear(); nav.fail = false; pool.after.mockClear()
  fake.set({ ...BASE })
})

describe('sessionBag/duel: ensureDuelSeed', () => {
  it('создаёт состояние один раз; два экрана одновременно → одна запись', async () => {
    const { ensureDuelSeed } = await import('../duelActions')
    const gs = fake.get()
    const r = await Promise.all([ensureDuelSeed(gs, [A, B], {}, 1, rng), ensureDuelSeed(gs, [A, B], {}, 1, rng)])
    expect(r.filter(x => x === 'written')).toHaveLength(1)
    expect(events.filter(e => e === 'cas')).toHaveLength(1)
    expect(duelOf(fake.get().melody, scope)!.stage).toBe('idle')
  })
  it('повтор на готовом состоянии не пишет; меньше двух команд — не сеет', async () => {
    const { ensureDuelSeed } = await import('../duelActions')
    await ensureDuelSeed(fake.get(), [A, B], {}, 1, rng)
    expect(await ensureDuelSeed(fake.get(), [A, B], {}, 1, rng)).toBe('skipped')
    fake.set({ ...BASE }); events.length = 0
    expect(await ensureDuelSeed(fake.get(), [A], {}, 1, rng)).toBe('skipped')
    expect(events).toEqual([])
  })
  it('запись прошлой игры/раунда не считается своей — сеется заново', async () => {
    const { ensureDuelSeed } = await import('../duelActions')
    const old = { ...newDuel({ round: 1, game: 'old' }, [A, B], {}, 1, rng) }
    fake.set({ ...BASE, melody: { duel: old } })
    expect(await ensureDuelSeed(fake.get(), [A, B], {}, 1, rng)).toBe('written')
    expect(fake.get().melody!.duel!.game).toBe('g1')
  })
})

describe('updateDuel/duelClick: защита раунда и «откуда жали»', () => {
  it('устаревший пульт другого раунда → skipped, мешок не тронут', async () => {
    const { updateDuel } = await import('../duelActions')
    const d = ok(duelNext(newDuel(scope, [A, B], {}, 1, rng), rng))
    const stale = gsWith(d)                                   // пульт думает: раунд 1
    fake.set({ ...BASE, round_number: 2, state_rev: 7, melody: { duel: d } })   // игра уже в раунде 2 (запись раунда 1 всё ещё в мешке)
    const r = await updateDuel(stale, x => duelOpenBids(x))
    expect(r.status).toBe('skipped')
    expect(events).toEqual([])
    expect(fake.get().melody!.duel!.stage).toBe('topic')
  })
  it('дуэли в снимке нет → skipped; кнопка бросает «устарела»', async () => {
    const { updateDuel, duelClick } = await import('../duelActions')
    expect((await updateDuel(fake.get(), d => d)).status).toBe('skipped')
    await expect(duelClick(fake.get(), d => d)).rejects.toThrow(/устарела/)
  })
  it('openNextMatch: idle → тема; повтор той же устаревшей кнопки бросает и не пишет второй раз', async () => {
    const { openNextMatch } = await import('../duelActions')
    const d = newDuel(scope, [A, B], {}, 1, rng)
    fake.set(gsWith(d)); const stale = fake.get()
    await openNextMatch(stale, rng)
    expect(duelOf(fake.get().melody, scope)!.stage).toBe('topic')
    await expect(openNextMatch(stale, rng)).rejects.toThrow(/устарела/)
    expect(events.filter(e => e === 'cas')).toHaveLength(1)
  })
  it('торг: ставка, «Пас», и устаревшая ставка (ход уже ушёл) не проходит', async () => {
    const { duelBidAction, openDuelBids } = await import('../duelActions')
    let d = ok(duelNext(newDuel(scope, [A, B], {}, 1, rng), rng))
    fake.set(gsWith(d)); await openDuelBids(fake.get())
    d = duelOf(fake.get().melody, scope)!
    const [x, y] = duelMatchOf(d)!.teams
    const screen1 = fake.get()                                // оба пульта видят пустой торг
    await duelBidAction(screen1, x, 8)
    await expect(duelBidAction(screen1, x, 8)).rejects.toThrow(/устарела/)
    await expect(duelBidAction(fake.get(), x, 6)).rejects.toThrow(/устарела/)   // ход y, не x
    await duelBidAction(fake.get(), y, null)                  // «Пас» → итог торга
    const after = duelOf(fake.get().melody, scope)!
    expect(after.stage).toBe('listen'); expect(after.win).toEqual({ team: x, sec: 8 })
  })
  it('два пульта жмут «10» ОДНОВРЕМЕННО → одна ставка', async () => {
    const { duelBidAction } = await import('../duelActions')
    let d = ok(duelNext(newDuel(scope, [A, B], {}, 1, rng), rng)); d = ok(duelOpenBids(d))
    fake.set(gsWith(d)); const gs = fake.get(); const x = duelMatchOf(d)!.teams[0]
    const r = await Promise.allSettled([duelBidAction(gs, x, 10), duelBidAction(gs, x, 10)])
    expect(r.filter(v => v.status === 'fulfilled')).toHaveLength(1)
    expect(duelOf(fake.get().melody, scope)!.bids).toEqual([{ team: x, sec: 10 }])
  })
})

describe('startDuelSnippet / duelSnippetDone', () => {
  it('точка старта пишется один раз; приём ответа — один раз, дубль таймера → skipped', async () => {
    const { startDuelSnippet, duelSnippetDone } = await import('../duelActions')
    let d = ok(duelNext(newDuel(scope, [A, B], {}, 1, rng), rng)); d = ok(duelOpenBids(d))
    const [x, y] = duelMatchOf(d)!.teams
    d = ok(duelBid(d, x, 3)); d = ok(duelPass(d, y))
    fake.set(gsWith(d)); const gs = fake.get()
    expect((await startDuelSnippet(gs, 41)).status).toBe('written')
    expect((await startDuelSnippet(fake.get(), 99)).status).toBe('skipped')
    expect(duelOf(fake.get().melody, scope)!.startSec).toBe(41)
    const listen = fake.get()
    expect((await duelSnippetDone(listen, 'T1')).status).toBe('written')
    expect((await duelSnippetDone(listen, 'T1')).status).toBe('skipped')     // второй экран на старом снимке
    expect(duelOf(fake.get().melody, scope)!.stage).toBe('answering')
  })
})

describe('duelSnippetDoneAt (10.127)', () => {
  const listenState = () => {
    let d = ok(duelNext(newDuel(scope, [A, B], {}, 1, rng), rng)); d = ok(duelOpenBids(d))
    const [x, y] = duelMatchOf(d)!.teams
    d = ok(duelBid(d, x, 3)); return ok(duelPass(d, y))
  }

  it('обрыв своего запуска удерживает ход и допускает повтор, старое playing его не возобновляет', async () => {
    const { reportSnippet, recoverSnippet } = await import('../snippetRecovery')
    fake.set(gsWith(listenState()))
    const original = fake.get()
    const clip = { startSec: 11, listenSec: 3, until: Date.now() + 3000 }
    reportSnippet(original, 'duel', 'playing', clip)
    reportSnippet(original, 'duel', 'interrupted', clip)
    await vi.waitFor(() => expect(fake.get().melody?.duel?.snippet?.status).toBe('interrupted'))
    reportSnippet(original, 'duel', 'playing', clip)
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(fake.get().melody?.duel?.snippet?.status).toBe('interrupted')
    await recoverSnippet(fake.get(), 'duel', 'retry', 24)
    expect(fake.get().melody?.duel).toMatchObject({ stage: 'listen', snippet: { status: 'pending', attempt: 1, startSec: 11 } })
  })

  it('обрыв другого запуска не перебивает текущий отрывок', async () => {
    const { reportSnippet } = await import('../snippetRecovery')
    const snippet = { attempt: 0, startSec: 11, listenSec: 3, until: 4000, status: 'playing' as const }
    fake.set(gsWith({ ...listenState(), snippet }))
    reportSnippet(fake.get(), 'duel', 'interrupted', { ...snippet, until: 3999 })
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(fake.get().melody?.duel?.snippet).toEqual(snippet)
  })

  it('повтор сохраняет отрывок и отклоняет дубли и старое завершение', async () => {
    const { recoverSnippet } = await import('../snippetRecovery')
    const { duelSnippetDoneAt } = await import('../duelActions')
    const d = listenState()
    const snippet = { attempt: 0, startSec: 12, listenSec: 20, status: 'blocked' as const }
    fake.set(gsWith({ ...d, snippet }))
    const old = fake.get()
    await recoverSnippet(old, 'duel', 'retry', 24)
    await expect(recoverSnippet(old, 'duel', 'retry', 24)).rejects.toThrow()
    await expect(recoverSnippet(old, 'duel', 'skip', 24)).rejects.toThrow()
    expect((await duelSnippetDoneAt(old, 'OLD')).status).toBe('skipped')
    expect(fake.get().melody?.duel).toMatchObject({ ...d, snippet: { ...snippet, attempt: 1, status: 'pending' } })
  })

  it('запоздалый пропуск не обрывает музыку другого проектора', async () => {
    const { recoverSnippet } = await import('../snippetRecovery')
    const d = listenState()
    const snippet = { attempt: 1, startSec: 12, listenSec: 20, status: 'blocked' as const }
    fake.set(gsWith({ ...d, snippet: { ...snippet, status: 'playing' } }, { state_rev: 2 }))
    await expect(recoverSnippet(gsWith({ ...d, snippet }), 'duel', 'skip', 24)).rejects.toThrow()
    expect(fake.get().melody?.duel?.stage).toBe('listen')
  })

  it('пропуск после отказа открывает ответ один раз и очищает статус', async () => {
    const { recoverSnippet } = await import('../snippetRecovery')
    const d = listenState()
    fake.set(gsWith({ ...d, snippet: { attempt: 0, startSec: 12, listenSec: 20, status: 'missing' } }))
    const old = fake.get()
    await recoverSnippet(old, 'duel', 'skip', 24)
    await expect(recoverSnippet(old, 'duel', 'skip', 24)).rejects.toThrow()
    expect(fake.get().melody?.duel?.stage).toBe('answering')
    expect(fake.get().melody?.duel?.snippet).toBeUndefined()
  })
  it('точка старта и переход к ответу — ОДНОЙ записью; дубль → skipped, точка остаётся первой', async () => {
    const { duelSnippetDoneAt } = await import('../duelActions')
    fake.set(gsWith(listenState())); const gs = fake.get()
    expect((await duelSnippetDoneAt(gs, 'T1', 37)).status).toBe('written')
    expect(events.filter(e => e === 'cas')).toHaveLength(1)
    const d = duelOf(fake.get().melody, scope)!
    expect([d.stage, d.startSec, d.deadline]).toEqual(['answering', 37, 'T1'])
    expect((await duelSnippetDoneAt(gs, 'T2', 99)).status).toBe('skipped')
    expect(duelOf(fake.get().melody, scope)!.startSec).toBe(37)
  })
  it('точка уже выбрана раньше — не перезаписывается; без точки — только переход', async () => {
    const { duelSnippetDoneAt } = await import('../duelActions')
    fake.set(gsWith(ok(duelSetStart(listenState(), 12))))
    await duelSnippetDoneAt(fake.get(), 'T1', 99)
    expect(duelOf(fake.get().melody, scope)!.startSec).toBe(12)
    fake.set(gsWith(listenState()))
    expect((await duelSnippetDoneAt(fake.get(), 'T1')).status).toBe('written')
    expect(duelOf(fake.get().melody, scope)!.startSec).toBeUndefined()
  })
  it('вторая команда (listen2): та же точка, дедлайн ответа записывается', async () => {
    const { duelSnippetDoneAt } = await import('../duelActions')
    const a = answering(); fake.set(gsWith(listen2(a)))
    expect((await duelSnippetDoneAt(fake.get(), 'T9', 5)).status).toBe('written')
    const d = duelOf(fake.get().melody, scope)!
    expect([d.stage, d.startSec, d.deadline]).toEqual(['answering2', 12, 'T9'])
  })
})

describe('autoJudgeDuel', () => {
  it('ok первой: сначала CAS (результат, 2 очка), потом patchAnswer; вердикта в состоянии нет, матч закрыт', async () => {
    const { autoJudgeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const first = firstOf(d)
    expect(await autoJudgeDuel(fake.get(), row(first), OK)).toBe('written')
    expect(events).toEqual(['cas', 'patchAnswer'])
    expect(answerPatches[0]).toEqual({ id: `ans-${first}-0`, patch: { is_correct: true, stake: 2 } })
    const n = duelOf(fake.get().melody, scope)!
    expect(n.stage).toBe('result'); expect(n.pts[first]).toBe(2)
  })
  it('ok второй (ход передан) → 1 очко', async () => {
    const { autoJudgeDuel } = await import('../duelActions')
    const d = answering2(answering()); fake.set(gsWith(d)); const second = secondOf(d)
    await autoJudgeDuel(fake.get(), row(second), OK)
    expect(answerPatches[0].patch).toEqual({ is_correct: true, stake: 1 })
    expect(duelOf(fake.get().melody, scope)!.pts[second]).toBe(1)
  })
  it('повтор и второй экран: второго patchAnswer нет', async () => {
    const { autoJudgeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const stale = fake.get(); const first = firstOf(d)
    await autoJudgeDuel(stale, row(first), OK)
    expect(await autoJudgeDuel(stale, row(first), OK)).toBe('skipped')
    expect(answerPatches).toHaveLength(1); expect(events.filter(e => e === 'cas')).toHaveLength(1)
  })
  it('два экрана ОДНОВРЕМЕННО → одна запись и один patchAnswer', async () => {
    const { autoJudgeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const gs = fake.get(); const first = firstOf(d)
    const r = await Promise.all([autoJudgeDuel(gs, row(first), OK), autoJudgeDuel(gs, row(first), OK)])
    expect(r.filter(x => x === 'written')).toHaveLength(1)
    expect(answerPatches).toHaveLength(1)
  })
  it('проектор судит, пульт одновременно жмёт ✓ → засчитано один раз', async () => {
    const { autoJudgeDuel, gradeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const gs = fake.get(); const first = firstOf(d)
    const r = await Promise.allSettled([autoJudgeDuel(gs, row(first), OK), gradeDuel(gs, row(first), first, true)])
    expect(r.filter(x => x.status === 'rejected')).toHaveLength(1)        // проигравший получил «устарела» либо skipped
    expect(answerPatches).toHaveLength(1)
    expect(duelOf(fake.get().melody, scope)!.pts[first]).toBe(2)
  })
  it('устаревшее состояние (ведущий уже закрыл матч) → ни записи, ни оценки', async () => {
    const { autoJudgeDuel } = await import('../duelActions')
    const d = answering(); const stale = gsWith(d); const first = firstOf(d)
    fake.set({ ...gsWith(ok(duelVerdict(d, true))), state_rev: 5 })
    expect(await autoJudgeDuel(stale, row(first), OK)).toBe('skipped')
    expect(answerPatches).toHaveLength(0); expect(events).toEqual([])
  })
  it('ответ не текущей команды и ответ на другой трек — не судятся', async () => {
    const { autoJudgeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d))
    expect(await autoJudgeDuel(fake.get(), row(secondOf(d)), OK)).toBe('skipped')
    expect(await autoJudgeDuel(fake.get(), row(firstOf(d), 3), OK)).toBe('skipped')
    expect(events).toEqual([])
  })
  it('maybe/miss: только журнал вердикта, строка ответа не тронута; повтор того же — skipped', async () => {
    const { autoJudgeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const first = firstOf(d)
    expect(await autoJudgeDuel(fake.get(), row(first), MAYBE)).toBe('written')
    const n = duelOf(fake.get().melody, scope)!
    expect(n.stage).toBe('answering')
    expect(n.judge).toMatchObject({ team: first, track: 0, turn: 0, verdict: 'maybe', by: 'auto', round: 1, game: 'g1' })
    expect(await autoJudgeDuel(fake.get(), row(first), MISS)).toBe('skipped')     // уже судили этот ход
    expect(answerPatches).toHaveLength(0)
  })
})

describe('gradeDuel / passDuel', () => {
  it('✓ ведущего: CAS, потом patchAnswer; ✗ первой → вторая слушает, строка первой — false/0', async () => {
    const { gradeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const first = firstOf(d)
    await gradeDuel(fake.get(), row(first), first, false)
    expect(events).toEqual(['cas', 'patchAnswer'])
    expect(answerPatches[0].patch).toEqual({ is_correct: false, stake: 0 })
    expect(duelOf(fake.get().melody, scope)!.stage).toBe('listen2')
  })
  it('ответ вслух: строки нет — создаётся ПОСЛЕ CAS (upsert), очки 2', async () => {
    const { gradeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const first = firstOf(d)
    await gradeDuel(fake.get(), undefined, first, true)
    expect(events).toEqual(['cas', 'upsert'])
    expect(upserts[0]).toMatchObject({ team_id: first, game_id: 'g1', question_ref: 'q-duel-1-0', round_number: 1, is_correct: true, stake: 2 })
  })
  it('вторая верно → 1 очко; обе мимо → матч закрыт без очков', async () => {
    const { gradeDuel } = await import('../duelActions')
    const d = answering2(answering()); fake.set(gsWith(d)); const second = secondOf(d)
    await gradeDuel(fake.get(), row(second), second, true)
    expect(answerPatches[0].patch).toEqual({ is_correct: true, stake: 1 })
    answerPatches.length = 0
    fake.set(gsWith(d)); await gradeDuel(fake.get(), row(second), second, false)
    expect(duelOf(fake.get().melody, scope)!.stage).toBe('result')
    expect(duelOf(fake.get().melody, scope)!.pts[second]).toBe(0)
  })
  it('устаревшая кнопка: бросает «устарела», patchAnswer НЕ вызван (порядок CAS → необратимое)', async () => {
    const { gradeDuel } = await import('../duelActions')
    const d = answering(); const stale = gsWith(d); const first = firstOf(d)
    fake.set({ ...gsWith(ok(duelVerdict(d, false))), state_rev: 3 })     // ход уже у второй
    await expect(gradeDuel(stale, row(first), first, true)).rejects.toThrow(/устарела/)
    expect(answerPatches).toHaveLength(0); expect(upserts).toHaveLength(0)
  })
  it('пульт другого раунда → ни записи, ни оценки', async () => {
    const { gradeDuel } = await import('../duelActions')
    const d = answering(); const stale = gsWith(d); const first = firstOf(d)
    fake.set({ ...gsWith(d), round_number: 2, state_rev: 9 })
    await expect(gradeDuel(stale, row(first), first, true)).rejects.toThrow(/устарела/)
    expect(answerPatches).toHaveLength(0); expect(events).toEqual([])
  })
  it('«откуда жали»: ✓ за команду, у которой уже не ход — не пишется', async () => {
    const { gradeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d))
    await expect(gradeDuel(fake.get(), row(secondOf(d)), secondOf(d), true)).rejects.toThrow(/устарела/)
    expect(answerPatches).toHaveLength(0)
  })
  it('«Пас» у ответа: ✗ + строка false; автопередача после miss — только если вердикт автомата не перебит', async () => {
    const { autoJudgeDuel, passDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const first = firstOf(d)
    await autoJudgeDuel(fake.get(), row(first), MISS)
    const only = { track: 0, turn: 0, team: first }
    expect(await passDuel(fake.get(), row(first), { onlyIfJudge: only })).toBe('written')
    expect(duelOf(fake.get().melody, scope)!.stage).toBe('listen2')
    expect(answerPatches.at(-1)!.patch).toEqual({ is_correct: false, stake: 0 })
    // повтор автопередачи на старом снимке — тихо skipped
    expect(await passDuel(gsWith(d), row(first), { onlyIfJudge: only })).toBe('skipped')
  })
  it('автопередача не срабатывает, если вердикт был «maybe» или ведущий уже решил', async () => {
    const { autoJudgeDuel, passDuel, gradeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const first = firstOf(d)
    await autoJudgeDuel(fake.get(), row(first), MAYBE)
    expect(await passDuel(fake.get(), row(first), { onlyIfJudge: { track: 0, turn: 0, team: first } })).toBe('skipped')
    await gradeDuel(fake.get(), row(first), first, true)
    expect(duelOf(fake.get().melody, scope)!.stage).toBe('result')
  })
})

describe('конфликт записи: параллельная запись melody.audio', () => {
  it('одна чужая запись между чтением и CAS → повтор на свежем снимке, один patchAnswer', async () => {
    const { autoJudgeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const gs = fake.get(); const first = firstOf(d)
    beforeCas = () => fake.set({ ...fake.get(), melody: { ...fake.get().melody, audio: { state: 'ready' } }, state_rev: (fake.get().state_rev as number) + 1 })
    expect(await autoJudgeDuel(gs, row(first), OK)).toBe('written')
    expect(answerPatches).toHaveLength(1)
    expect(fake.get().melody!.audio).toEqual({ state: 'ready' })           // чужая запись не потеряна
    expect(duelOf(fake.get().melody, scope)!.stage).toBe('result')
  })
  it('три проигранные CAS подряд → conflict, patchAnswer НЕ вызван', async () => {
    const { autoJudgeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const gs = fake.get(); const first = firstOf(d)
    const hit = () => { fake.set({ ...fake.get(), melody: { ...fake.get().melody, audio: { state: 'loading', done: Math.random() } }, state_rev: (fake.get().state_rev as number) + 1 }) }
    // перебиваем каждую попытку
    const orig = fake.casSession.bind(fake)
    fake.casSession = async (r, rev, p) => { hit(); return orig(r, rev, p) }
    try {
      expect(await autoJudgeDuel(gs, row(first), OK)).toBe('conflict')
    } finally { fake.casSession = orig }
    expect(answerPatches).toHaveLength(0)
  })
})

const foldL = async (gs: GameState, rows: Answer[]) => { listed = rows; return (await import('../duelActions')).foldPhoneBids(gs, rows) }
describe('телефонные ставки', () => {
  it('foldPhoneBids сворачивает ставки по очереди; старая/чужая строка не проходит', async () => {
    let d = ok(duelNext(newDuel(scope, [A, B], {}, 1, rng), rng)); d = ok(duelOpenBids(d))
    fake.set(gsWith(d)); const [x, y] = duelMatchOf(d)!.teams
    const bid = (team: string, text: string, track = 0): Answer =>
      row(team, track, { question_ref: `q-duel-1-${track}-bid`, answer_text: text, id: `bid-${team}` })
    expect((await foldL(fake.get(), [bid(y, '4'), bid(x, '6', 5)])).status).toBe('skipped')   // ход x, строка x — чужого трека
    expect((await foldL(fake.get(), [bid(x, '6'), bid(y, '4')])).status).toBe('written')
    const n = duelOf(fake.get().melody, scope)!
    expect(n.bids).toEqual([{ team: x, sec: 6 }, { team: y, sec: 4 }])
    expect(n.stage).toBe('bidding')                                         // ход x: его старая «6» уже не строго меньше 4
    expect((await foldL(fake.get(), [bid(x, '6'), bid(y, '4')])).status).toBe('skipped')      // повтор
    expect((await foldL(fake.get(), [bid(x, 'pass'), bid(y, '4')])).status).toBe('written')
    expect(duelOf(fake.get().melody, scope)!.stage).toBe('listen')
  })
  it('отмена ставки: состояние откатывается, строка телефона очищается ПОСЛЕ записи', async () => {
    const { duelUndoAction } = await import('../duelActions')
    let d = ok(duelNext(newDuel(scope, [A, B], {}, 1, rng), rng)); d = ok(duelOpenBids(d))
    fake.set(gsWith(d)); const x = duelMatchOf(d)!.teams[0]
    const rows = [row(x, 0, { question_ref: 'q-duel-1-0-bid', answer_text: '7', id: 'bid-x' })]
    await foldL(fake.get(), rows); events.length = 0
    await duelUndoAction(fake.get(), rows)
    expect(events).toEqual(['cas', 'patchAnswer'])
    expect(answerPatches[0]).toEqual({ id: 'bid-x', patch: { answer_text: '' } })
    expect(duelOf(fake.get().melody, scope)!.bids).toEqual([])
    await expect(duelUndoAction(fake.get(), rows)).rejects.toThrow(/устарела/)      // нечего отменять
  })
})

describe('paper (этап 7): ответ вслух, строки ответа нет', () => {
  const target = (team: string, track = 0) => ({ team_id: team, question_ref: `q-duel-1-${track}` })
  it('✓ вслух: строка создаётся ПОСЛЕ CAS, очки первой = 2', async () => {
    const { gradeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const first = firstOf(d)
    await gradeDuel(fake.get(), undefined, first, true)
    expect(events).toEqual(['cas', 'upsert'])
    expect(upserts[0]).toMatchObject({ team_id: first, question_ref: 'q-duel-1-0', is_correct: true, stake: 2, answer_text: '(вслух)' })
  })
  it('✗ вслух: ход ушёл ко второй, строка не создаётся', async () => {
    const { gradeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d))
    await gradeDuel(fake.get(), undefined, firstOf(d), false)
    expect(events).toEqual(['cas']); expect(upserts).toHaveLength(0)
    expect(duelOf(fake.get().melody, scope)!.stage).toBe('listen2')
  })
  it('«всё-таки верно» у первой без строки (вторая слушает): CAS, потом создаётся строка с 2 очками', async () => {
    const { overrideDuelMiss } = await import('../duelActions')
    const d = listen2(answering()); fake.set(gsWith(d)); const first = firstOf(d)
    expect(await overrideDuelMiss(fake.get(), target(first), [])).toBe('done')
    expect(events).toEqual(['cas', 'upsert'])
    expect(upserts[0]).toMatchObject({ team_id: first, is_correct: true, stake: 2 })
    const n = duelOf(fake.get().melody, scope)!
    expect(n.stage).toBe('result'); expect(n.pts[first]).toBe(2)
  })
  it('на разборе без очка: второй дописывается 1, строка создаётся; повтор — taken, второй записи нет', async () => {
    const { overrideDuelMiss } = await import('../duelActions')
    const d = ok(duelVerdict(answering2(answering()), false)); const first = firstOf(d), second = secondOf(d)
    fake.set(gsWith(d))
    expect(await overrideDuelMiss(fake.get(), target(second), [])).toBe('done')
    expect(upserts).toHaveLength(1); expect(upserts[0]).toMatchObject({ team_id: second, is_correct: true, stake: 1 })
    expect(await overrideDuelMiss(fake.get(), target(first), [])).toBe('taken')
    expect(upserts).toHaveLength(1); expect(events.filter(e => e === 'cas')).toHaveLength(1)
  })
  it('решение 5 и в paper: вторая взяла очко → у первой «всё-таки верно» не пишет ничего', async () => {
    const { overrideDuelMiss } = await import('../duelActions')
    const d = ok(duelVerdict(answering2(answering()), true)); fake.set(gsWith(d))
    expect(await overrideDuelMiss(fake.get(), target(firstOf(d)), [])).toBe('taken')
    expect(events).toEqual([]); expect(upserts).toHaveLength(0)
  })
  it('трек давно ушёл, а строки нет — читаемая ошибка, ничего не пишется', async () => {
    const { overrideDuelMiss } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d))
    await expect(overrideDuelMiss(fake.get(), target(firstOf(d), 7), [])).rejects.toThrow(/устарела/)
    expect(events).toEqual([]); expect(upserts).toHaveLength(0)
  })
  it('строка ответа найдена по ссылке в answers, если цель без id', async () => {
    const { overrideDuelMiss } = await import('../duelActions')
    const d = listen2(answering()); fake.set(gsWith(d)); const first = firstOf(d)
    await overrideDuelMiss(fake.get(), target(first), [row(first, 0, { is_correct: false, stake: 0 })])
    expect(events).toEqual(['cas', 'patchAnswer']); expect(upserts).toHaveLength(0)
  })
})

describe('overrideDuelMiss: «всё-таки верно»', () => {
  it('команда сейчас отвечает → обычное ✓', async () => {
    const { overrideDuelMiss } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const first = firstOf(d)
    expect(await overrideDuelMiss(fake.get(), row(first), [])).toBe('done')
    expect(answerPatches[0].patch).toEqual({ is_correct: true, stake: 2 })
  })
  it('первая промахнулась, вторая ещё слушает: первая «всё-таки верно» → 2 очка, матч закрыт', async () => {
    const { overrideDuelMiss } = await import('../duelActions')
    const d = listen2(answering()); fake.set(gsWith(d)); const first = firstOf(d)
    expect(await overrideDuelMiss(fake.get(), row(first, 0, { is_correct: false, stake: 0 }), [])).toBe('done')
    expect(events).toEqual(['cas', 'patchAnswer'])
    expect(answerPatches[0].patch).toEqual({ is_correct: true, stake: 2 })
    const n = duelOf(fake.get().melody, scope)!
    expect(n.stage).toBe('result'); expect(n.pts[first]).toBe(2)
  })
  it('РЕШЕНИЕ 5: вторая уже взяла очко → у первой «всё-таки верно» не начисляется, ответ taken, ничего не пишется', async () => {
    const { overrideDuelMiss, overrideDuelMissClick } = await import('../duelActions')
    const d = ok(duelVerdict(answering2(answering()), true)); fake.set(gsWith(d)); const first = firstOf(d)
    const before = JSON.stringify(fake.get().melody)
    expect(await overrideDuelMiss(fake.get(), row(first, 0, { is_correct: false, stake: 0 }), [])).toBe('taken')
    await expect(overrideDuelMissClick(fake.get(), row(first, 0, { is_correct: false, stake: 0 }), [])).rejects.toThrow(/уже взяла/)
    expect(answerPatches).toHaveLength(0); expect(events).toEqual([])
    expect(JSON.stringify(fake.get().melody)).toBe(before)
  })
  it('обе промахнулись, очка нет ни у кого: первой дописывается 2, второй 1; очки в состоянии растут', async () => {
    const { overrideDuelMiss } = await import('../duelActions')
    const d = ok(duelVerdict(answering2(answering()), false)); const first = firstOf(d); const second = secondOf(d)
    fake.set(gsWith(d))
    expect(await overrideDuelMiss(fake.get(), row(first, 0, { is_correct: false, stake: 0 }), [])).toBe('done')
    expect(answerPatches[0].patch).toEqual({ is_correct: true, stake: 2 })
    expect(duelOf(fake.get().melody, scope)!.pts[first]).toBe(2)
    // теперь очко взято — вторая получить его уже не может
    expect(await overrideDuelMiss(fake.get(), row(second, 0, { is_correct: false, stake: 0 }), [])).toBe('taken')
    expect(answerPatches).toHaveLength(1)
  })
  it('автопередача успела раньше (стадия ушла) — один повтор по свежему состоянию', async () => {
    const { overrideDuelMiss } = await import('../duelActions')
    const d = answering(); const first = firstOf(d)
    fake.set(gsWith(listen2(d)))
    // первый вызов видит answering у первой (снимок fresh берётся из базы — там уже listen2) → ветка (б)
    expect(await overrideDuelMiss(gsWith(d), row(first), [])).toBe('done')
    expect(answerPatches).toHaveLength(1)
  })
  it('трек давно ушёл (идёт следующий матч): правка только строки ответа, состояние не меняется', async () => {
    const { overrideDuelMiss } = await import('../duelActions')
    let d = ok(duelVerdict(answering2(answering()), false)); const first = firstOf(d)
    d = ok(duelNext({ ...d, circles: 2 }, rng))             // новый матч, track 1
    fake.set(gsWith(d)); const before = JSON.stringify(fake.get().melody)
    expect(await overrideDuelMiss(fake.get(), row(first, 0, { is_correct: false, stake: 0 }), [])).toBe('done')
    expect(answerPatches[0].patch).toEqual({ is_correct: true, stake: 2 })     // место из done[].order: первая → 2
    expect(JSON.stringify(fake.get().melody)).toBe(before)
  })
})

describe('markDuelAfterTheFact', () => {
  it('верно: очки по месту (первая 2, вторая 1); ✗ → false/0', async () => {
    const { markDuelAfterTheFact } = await import('../duelActions')
    const d = ok(duelVerdict(answering2(answering()), false)); const [f, s] = d.done[0].order!
    expect(await markDuelAfterTheFact(row(s), true, { answers: [], duel: d, round: 1, game: 'g1' })).toBe('done')
    expect(answerPatches[0].patch).toEqual({ is_correct: true, stake: 1 })
    expect(await markDuelAfterTheFact(row(f), true, { answers: [], duel: d, round: 1, game: 'g1' })).toBe('done')
    expect(answerPatches[1].patch).toEqual({ is_correct: true, stake: 2 })
    await markDuelAfterTheFact(row(f), false, { answers: [], duel: d, round: 1, game: 'g1' })
    expect(answerPatches[2].patch).toEqual({ is_correct: false, stake: 0 })
  })
  it('очко в треке уже у другой команды → taken (по состоянию и по строкам ответов)', async () => {
    const { markDuelAfterTheFact } = await import('../duelActions')
    const d = ok(duelVerdict(answering2(answering()), true)); const [f, s] = d.done[0].order!
    expect(await markDuelAfterTheFact(row(f), true, { answers: [], duel: d, round: 1, game: 'g1' })).toBe('taken')
    expect(await markDuelAfterTheFact(row(f), true, { answers: [row(s, 0, { is_correct: true, stake: 1 })], duel: null, round: 1, game: 'g1' })).toBe('taken')
    expect(answerPatches).toHaveLength(0)
  })
})

describe('healDuelWin', () => {
  it('строка без вердикта после сыгранного матча дописывается; уже оценённая и чужой раунд — нет; повтор ничего не делает', async () => {
    const { healDuelWin } = await import('../duelActions')
    const d = ok(duelVerdict(answering(), true)); const first = firstOf(d)
    fake.set(gsWith(d))
    expect(await healDuelWin(fake.get(), [row(first)])).toBe(1)
    expect(answerPatches[0].patch).toEqual({ is_correct: true, stake: 2 })
    expect(await healDuelWin(fake.get(), [row(first, 0, { is_correct: true, stake: 2 })])).toBe(0)
    fake.set({ ...gsWith(d), round_number: 2 })
    expect(await healDuelWin(fake.get(), [row(first)])).toBe(0)
  })
  it('победитель без строки (ответ вслух, сеть упала) — строка создаётся', async () => {
    const { healDuelWin } = await import('../duelActions')
    const d = ok(duelVerdict(answering(), true)); fake.set(gsWith(d))
    expect(await healDuelWin(fake.get(), [])).toBe(1)
    expect(upserts[0]).toMatchObject({ team_id: firstOf(d), is_correct: true, stake: 2, question_ref: 'q-duel-1-0' })
  })
})

describe('finishDuelRound', () => {
  const pack = (settings: Record<string, unknown> = { show_scoreboard_after: true }) => ({
    id: 'p1', settings: {}, rounds: [{ id: 'r0', settings }, { id: 'r1', settings: {} }],
  }) as never
  it('переход «откуда жали», потом банк: угаданные треки — из состояния', async () => {
    const { finishDuelRound } = await import('../duelActions')
    const d = ok(duelVerdict(answering(), true)); fake.set(gsWith(d, { round_number: 0 }))
    const dd = { ...d, round: 0 }; fake.set(gsWith(dd, { round_number: 0 }))
    await finishDuelRound(fake.get(), pack())
    expect(nav.scoreboard).toHaveBeenCalledWith(expect.objectContaining({ round_number: 0, phase: 'question' }))
    expect(pool.after).toHaveBeenCalledWith('r0', [0])
  })
  it('устаревшая кнопка (StaleNavError) → банк не трогается', async () => {
    const { finishDuelRound } = await import('../duelActions')
    nav.fail = true
    fake.set(gsWith({ ...answering(), round: 0 }, { round_number: 0 }))
    await expect(finishDuelRound(fake.get(), pack())).rejects.toThrow(/экран уже ушёл/)
    expect(pool.after).not.toHaveBeenCalled()
  })
  it('ошибка банка не ломает игру', async () => {
    const { finishDuelRound } = await import('../duelActions')
    pool.after.mockRejectedValueOnce(new Error('нет прав'))
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    fake.set(gsWith({ ...answering(), round: 0 }, { round_number: 0 }))
    await expect(finishDuelRound(fake.get(), pack())).resolves.toBeUndefined()
    expect(warn).toHaveBeenCalled(); warn.mockRestore()
  })
  it('финал: finishGame с флагом paper и «откуда жали»', async () => {
    const { finishDuelRound } = await import('../duelActions')
    fake.set(gsWith({ ...answering(), round: 1 }, { round_number: 1 }))
    await finishDuelRound(fake.get(), pack())
    expect(nav.finale).toHaveBeenCalledWith('p1', false, expect.objectContaining({ round_number: 1 }))
  })
})

describe('finishDuelRound: общий маршрут (10.132)', () => {
  const packOf = (extra: Record<string, unknown>, rounds = 3) => ({
    id: 'p1', settings: extra, rounds: Array.from({ length: rounds }, (_, i) => ({ id: 'r' + i, settings: {} })),
  }) as never
  it('слайд перед финалом показывается, а не пропускается', async () => {
    const { finishDuelRound } = await import('../duelActions')
    fake.set(gsWith({ ...answering(), round: 1 }, { round_number: 1 }))
    await finishDuelRound(fake.get(), packOf({ info_slides: [{}] }, 2))
    expect(nav.slide).toHaveBeenCalledWith(5, expect.objectContaining({ round_number: 1 })); expect(nav.finale).not.toHaveBeenCalled()
  })
  it('следующий раунд: слайд перед ним и сброс melody', async () => {
    const { finishDuelRound } = await import('../duelActions')
    fake.set(gsWith({ ...answering(), round: 1 }, { round_number: 1 }))
    await finishDuelRound(fake.get(), packOf({ info_slides: [{}] }))
    expect(nav.round).toHaveBeenCalledWith(2, 102, expect.objectContaining({ round_number: 1 }), { melody: {} })
  })
})

describe('пульт (10.128): закрыть торг, настройки на игре', () => {
  const bidding = (teams = [A, B]): DuelState => {
    let d = newDuel(scope, teams, {}, 1, rng)
    d = ok(duelNext(d, rng)); return ok(duelOpenBids(d))
  }
  it('closeDuelBids: после ставки остальные пасуют, играет держатель ставки; повтор устаревшей кнопки бросает', async () => {
    const { closeDuelBids, duelBidAction } = await import('../duelActions')
    const d0 = bidding(); fake.set(gsWith(d0)); const [x] = duelMatchOf(d0)!.teams
    await duelBidAction(fake.get(), x, 6)
    const stale = fake.get()
    await closeDuelBids(stale)
    const n = duelOf(fake.get().melody, scope)!
    expect(n.stage).toBe('listen'); expect(n.win).toEqual({ team: x, sec: 6 })
    await expect(closeDuelBids(stale)).rejects.toThrow(/устарела/)
    expect(events.filter(e => e === 'cas')).toHaveLength(2)
  })
  it('closeDuelBids без ставок ничего не пишет', async () => {
    const { closeDuelBids } = await import('../duelActions')
    fake.set(gsWith(bidding()))
    await expect(closeDuelBids(fake.get())).rejects.toThrow(/устарела/)
    expect(events).toEqual([])
  })
  it('setDuelOver: пишется на теме и по СТАРОМУ снимку (idle), на торге и в чужом раунде — нет', async () => {
    const { setDuelOver } = await import('../duelActions')
    const idle = newDuel(scope, [A, B], {}, 1, rng)
    fake.set(gsWith(idle)); const stale = fake.get()                 // пульт ещё видит idle
    fake.set({ ...gsWith(ok(duelNext(idle, rng))), state_rev: 5 })     // а в базе уже тема (другая версия)
    expect((await setDuelOver(stale, { answerSec: 35, bidMode: 'phones' })).status).toBe('written')
    expect(duelOf(fake.get().melody, scope)!.over).toEqual({ answerSec: 35, bidMode: 'phones' })
    expect((await setDuelOver(fake.get(), { answerSec: 35 })).status).toBe('skipped')      // ничего не меняется
    expect((await setDuelOver(gsWith(duelOf(fake.get().melody, scope)!, { round_number: 4 }), { answerSec: 50 })).status).toBe('skipped')
    const d = ok(duelOpenBids(duelOf(fake.get().melody, scope)!)); fake.set(gsWith(d))
    expect((await setDuelOver(fake.get(), { answerSec: 60 })).status).toBe('skipped')
    expect(duelOf(fake.get().melody, scope)!.over!.answerSec).toBe(35)
  })
})

describe('10.132: аварийное завершение, отмена ставки с телефона, свёртка по свежим строкам, текст ответа не затирается', () => {
  const bidding = (): DuelState => ok(duelOpenBids(ok(duelNext(newDuel(scope, [A, B], {}, 1, rng), rng))))
  it('finishDuel: из «отрывок завис» (listen) → done одной CAS-записью; повтор — skipped; чужой раунд — skipped', async () => {
    const { finishDuel } = await import('../duelActions')
    let d = bidding(); const [x] = duelMatchOf(d)!.teams; d = ok(duelBid(d, x, 5)); d = ok(duelPass(d, duelMatchOf(d)!.teams[1]))
    expect(d.stage).toBe('listen'); fake.set(gsWith(d))
    expect((await finishDuel(fake.get())).status).toBe('written')
    expect(duelOf(fake.get().melody, scope)!.stage).toBe('done')
    expect((await finishDuel(fake.get())).status).toBe('skipped')
    fake.set(gsWith(d, { round_number: 2 })); expect((await finishDuel(fake.get())).status).toBe('skipped')
  })
  it('отмена ставки помечает её отменённой, и свёртка по устаревшему списку её НЕ возвращает', async () => {
    const { duelUndoAction, foldPhoneBids } = await import('../duelActions')
    let d = bidding(); const [x] = duelMatchOf(d)!.teams
    const bidRow = { id: 'bid-x', team_id: x, game_id: 'g1', question_ref: `q-duel-1-${d.track}-bid`, round_number: 1, answer_text: '6', is_correct: null, stake: null, updated_at: '2020-01-01T00:00:00Z' } as Answer
    d = ok(duelBid(d, x, 6)); fake.set(gsWith(d)); listed = [bidRow]
    await duelUndoAction(fake.get(), [bidRow])
    expect(duelOf(fake.get().melody, scope)!.bids).toHaveLength(0)
    expect(duelOf(fake.get().melody, scope)!.voided).toHaveLength(1)
    listed = [bidRow]                                          // читаем «до очистки строки» — гонка
    await foldPhoneBids(fake.get(), [bidRow])
    expect(duelOf(fake.get().melody, scope)!.bids).toHaveLength(0)
  })
  it('свёртка читает строки заново (опрос отстал), а при сбое чтения берёт опрос', async () => {
    const { foldPhoneBids } = await import('../duelActions')
    const d = bidding(); const [x] = duelMatchOf(d)!.teams; fake.set(gsWith(d))
    const row = { id: 'b', team_id: x, game_id: 'g1', question_ref: `q-duel-1-${d.track}-bid`, round_number: 1, answer_text: '4', is_correct: null, stake: null, updated_at: 't' } as Answer
    listed = [row]; await foldPhoneBids(fake.get(), [])
    expect(duelOf(fake.get().melody, scope)!.bids).toHaveLength(1)
    fake.set(gsWith(d)); listed = []; listFails = true
    await foldPhoneBids(fake.get(), [row])
    expect(duelOf(fake.get().melody, scope)!.bids).toHaveLength(1)
  })
  it('двойной ✓ вслух: строка с текстом ответа с телефона, пришедшая позже, не затирается «(вслух)»', async () => {
    const { gradeDuel } = await import('../duelActions')
    const d = answering(); fake.set(gsWith(d)); const first = firstOf(d)
    listed = [row(first, 0, { answer_text: 'Пинк Флойд' })]
    await gradeDuel(fake.get(), undefined, first, true)
    expect(upserts).toHaveLength(0)
    expect(answerPatches[0]).toEqual({ id: `ans-${first}-0`, patch: { is_correct: true, stake: 2 } })
  })
})
