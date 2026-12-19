// ═══ Запись шага финала «Книги»: «откуда жали», повтор при обрыве сети, флаг автораскрытия (10.84, ревью) ═══
import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { GameState } from '../../types/quiz'
import type { CasResult, SessionPatch } from '../transport/types'

vi.mock('../room', () => ({ getRoomId: () => 'room1' }))
vi.mock('../supabase', () => ({ supabase: {} }))

let session: GameState
let failWrites = 0   // сколько ближайших записей падает сетевой ошибкой
const fakeRoom = {
  async readSession(): Promise<GameState | null> { return { ...session } },
  async patchSession(_r: string | null, patch: SessionPatch) { session = { ...session, ...patch } as GameState },
  async casSession(_r: string | null, rev: number, patch: SessionPatch): Promise<CasResult> {
    if (failWrites > 0) { failWrites--; throw new Error('network') }
    if (session.state_rev !== rev) return { ok: false, current: { ...session } }
    session = { ...session, ...patch, state_rev: rev + 1 } as GameState
    return { ok: true, stateRev: rev + 1 }
  },
}
vi.mock('../transport', () => ({ get room() { return fakeRoom } }))

const { finaleGoto, finaleGotoRetry, setFinaleAuto } = await import('../finaleActions')
const { StaleNavError } = await import('../navGuard')
const { finaleFrom, clampStep } = await import('../finalePlan')
const { finaleRetryDelayMs, legacyShowTickAllowed, buildFinalePlan, raceRunning, autoPolicy } = await import('../finalePlan')

const base = (over: Partial<GameState> = {}): GameState => ({
  id: 1, game_id: 'g', pack_id: 'p', phase: 'finale', round_number: 7, question_index: 0,
  timer_started_at: null, reveal: false, completed_rounds: [], updated_at: '', state_rev: 5, ...over,
})
const from = (q?: number) => ({ game_id: 'g', phase: 'finale', round_number: 7, question_index: q })
beforeEach(() => { session = base(); failWrites = 0 })

describe('finaleGoto', () => {
  it('пишет шаг, если игра там, откуда жали', async () => {
    await finaleGoto(from(0), 1)
    expect(session.question_index).toBe(1)
  })
  it('замороженный телефон (шаг уже 3, жмёт с 1) ничего не пишет и получает StaleNavError', async () => {
    session = base({ question_index: 3 })
    await expect(finaleGoto(from(1), 2)).rejects.toBeInstanceOf(StaleNavError)
    expect(session.question_index).toBe(3)
  })
  it('повтор уже прошедшего перехода — успех, ничего не меняет', async () => {
    session = base({ question_index: 2 })
    await finaleGoto(from(1), 2)
    expect(session.state_rev).toBe(5)
  })
  it('«закончить сразу» (без question_index в from) проходит с любого шага', async () => {
    session = base({ question_index: 4 })
    await finaleGoto(from(undefined), 9)
    expect(session.question_index).toBe(9)
  })
  it('вкладка от другой игры (game_id) не пишет', async () => {
    session = base({ game_id: 'other' })
    await expect(finaleGoto(from(0), 1)).rejects.toBeInstanceOf(StaleNavError)
  })
})

describe('finaleGotoRetry: автопереход проектора переживает обрыв сети', () => {
  const nosleep = async () => {}
  it('две сетевые ошибки подряд, третья попытка пишет', async () => {
    failWrites = 2
    await finaleGotoRetry(from(0), 1, () => false, nosleep)
    expect(session.question_index).toBe(1)
  })
  it('сеть не вернулась за все попытки — ошибка наружу (не молча)', async () => {
    failWrites = 99
    await expect(finaleGotoRetry(from(0), 1, () => false, nosleep)).rejects.toThrow('network')
  })
  it('«экран уже ушёл дальше» — без повторов', async () => {
    session = base({ question_index: 5 })
    const sleep = vi.fn(nosleep)
    await expect(finaleGotoRetry(from(0), 1, () => false, sleep)).rejects.toBeInstanceOf(StaleNavError)
    expect(sleep).not.toHaveBeenCalled()
  })
  it('эффект снят (шаг сменился/размонтирован) — ничего не пишет', async () => {
    await finaleGotoRetry(from(0), 1, () => true, nosleep)
    expect(session.question_index).toBe(0)
  })
  it('паузы растут и кончаются', () => {
    expect([1, 2, 3, 4, 5].map(a => finaleRetryDelayMs(a))).toEqual([1000, 2000, 4000, 8000, 8000])
    expect(finaleRetryDelayMs(6)).toBeNull()
  })
})

describe('setFinaleAuto', () => {
  it('пишет флаг в мешок, не трогая чужие ключи; повтор того же значения ничего не пишет', async () => {
    session = base({ melody: { voice: { state: 'ready', done: 1, failed: 0, total: 1 } } })
    await setFinaleAuto(session, true)
    expect(session.melody?.fin?.auto).toBe(true)
    expect(session.melody?.voice?.total).toBe(1)
    const rev = session.state_rev
    await setFinaleAuto(session, true)
    expect(session.state_rev).toBe(rev)
  })
})

describe('«Книга»: старый таймер «шоу» финала не работает (ревью 10.84, блокер)', () => {
  const o = { bookFin: false, bar: false, step: 0, winnerStep: 6, cinematicDone: true }
  it('онлайн-игра пишет reveal=false («шоу») — в «Книге» таймер шоу выключен', () => {
    expect(legacyShowTickAllowed({ ...o, bookFin: true })).toBe(false)
    expect(legacyShowTickAllowed({ ...o, bookFin: true, step: 99 })).toBe(false)
  })
  it('в других темах «шоу» работает как раньше; не тикает в «баре», за победителем и до конца вставки', () => {
    expect(legacyShowTickAllowed(o)).toBe(true)
    expect(legacyShowTickAllowed({ ...o, bar: true })).toBe(false)
    expect(legacyShowTickAllowed({ ...o, step: 7 })).toBe(false)
    expect(legacyShowTickAllowed({ ...o, cinematicDone: false })).toBe(false)
  })
})

describe('«гонка идёт» — одна формула для проектора и пульта', () => {
  const mk = (board: number[]) => buildFinalePlan({
    teamIds: ['a', 'b'], ranked: [{ id: 'a', total: 3, place: 1 }, { id: 'b', total: 2, place: 2 }],
    rounds: [0, 1, 2].map(i => ({ scored: true, board: board.includes(i), num: String(i + 1), title: '' })),
    roundScores: new Map([['a', [1, 1, 1]], ['b', [1, 1, 0]]]),
  })
  it('идёт на шаге гонки перед завесой, пока не доиграла', () => {
    const p = mk([0])
    expect(raceRunning(p, 0, false)).toBe(true)
    expect(raceRunning(p, 0, true)).toBe(false)
    expect(raceRunning(p, 1, false)).toBe(false)
  })
  it('нет закрытых раундов: гонка к таблице — обычный шаг (тап/15 с), блокировки нет — и при «авто», и без', () => {
    const p = mk([])
    expect(raceRunning(p, 0, false)).toBe(false)
    expect(autoPolicy(p, 0, false).kind).toBe('gated')
  })
})

describe('ревью 10.88: план стал короче номера шага в базе', () => {
  it('from с сырым question_index проходит; с подрезанным — вечное «устарело»', async () => {
    session = base({ question_index: 9 })                       // в базе шаг 9, а в плане теперь 6 шагов (0…5)
    const plan = { steps: new Array(6).fill({}) } as unknown as Parameters<typeof clampStep>[0]
    const clamped = clampStep(plan, 9)
    expect(clamped).toBe(5)
    await expect(finaleGoto(from(clamped), clamped - 1)).rejects.toBeInstanceOf(StaleNavError)   // прежнее поведение
    await finaleGoto(finaleFrom({ game_id: 'g', round_number: 7, question_index: 9 }), clamped - 1)
    expect(session.question_index).toBe(4)
  })
  it('finaleFrom: пустой шаг = 0', () => {
    expect(finaleFrom({ game_id: 'g', round_number: 7 }).question_index).toBe(0)
  })
})

describe('Тайный победитель — общий сценарий', () => {
  it('для игры с телефонами и на бумаге начальный сценарий один, даже если в мешке осталась предыдущая игра', async () => {
    const { finaleMode, finaleSettings } = await import('../finalePlan')
    expect(finaleMode(base())).toBe('secret')
    expect(finaleMode(base({ reveal: true }))).toBe('secret')
    const old = base({ melody: { fin: { scenario: 'show', auto: true, game: 'old' } } })
    expect(finaleMode(old)).toBe('secret')
    expect(finaleSettings(old)).toBeUndefined()
  })
  it('переключение сценария сбрасывает шаг, сохраняет остальные ключи, не даёт старому таймеру сработать', async () => {
    const { chooseFinale } = await import('../finaleActions')
    const { finaleMode } = await import('../finalePlan')
    session = base({ melody: { voice: { state: 'ready', done: 1, total: 1, failed: 0 } } })
    const start = finaleFrom(session)
    await chooseFinale(session, 'show')
    expect(finaleMode(session)).toBe('show')
    await expect(finaleGoto(start, 1)).rejects.toBeInstanceOf(StaleNavError)
    await finaleGoto(finaleFrom(session), 1)
    await chooseFinale(session, 'bar')
    expect(session.reveal).toBe(true)
    expect(session.question_index).toBe(0)
    await chooseFinale(session, 'secret')
    expect(session.melody?.voice?.state).toBe('ready')
    expect(session.reveal).toBe(false)
    expect(finaleMode(session)).toBe('secret')
    await expect(finaleGoto(start, 1)).rejects.toBeInstanceOf(StaleNavError)
  })
  it('не применяет смену сценария после перехода к другой игре и не включает авторежим после смены сценария', async () => {
    const { chooseFinale } = await import('../finaleActions')
    const before = session
    await chooseFinale(session, 'bar')
    await expect(setFinaleAuto(before, true)).rejects.toBeInstanceOf(StaleNavError)
    session = base({game_id:'other'})
    await expect(chooseFinale(before, 'show')).rejects.toBeInstanceOf(StaleNavError)
    expect(session.state_rev).toBe(5)
  })
})
