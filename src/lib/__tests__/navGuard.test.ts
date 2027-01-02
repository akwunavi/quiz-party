// ═══ navGuard: переход пишется, только если игра всё ещё «там, откуда жали» ═══
// (9.78, HANDOFF §3cc). Сценарии — словами по живой игре; фейковое хранилище
// эмулирует настоящую CAS-семантику миграции 0014 (версия растёт только на
// реальное изменение), а не копирует код navGuard.
import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { GameState } from '../../types/quiz'
import type { CasResult, SessionPatch } from '../transport/types'

vi.mock('../room', () => ({ getRoomId: () => 'room1' }))
vi.mock('../supabase', () => ({ supabase: {} }))
// Здесь у игры нет штрафных раундов. Переход всё равно проходит через
// stakesBeforeNav с загруженным пакетом, без обращения к сети браузера.
vi.mock('../packLoader', () => ({
  cachedPacks: () => [],
  loadPack: async (id: string) => ({ id, rounds: [], settings: {} }),
}))

let session: GameState
let beforeCas: (() => void) | null = null
function apply(patch: SessionPatch) {
  const before = JSON.stringify({ ...session, state_rev: undefined })
  session = { ...session, ...patch } as GameState
  if (JSON.stringify({ ...session, state_rev: undefined }) !== before && typeof session.state_rev === 'number')
    session.state_rev += 1
}
const fakeRoom = {
  markQuestionShown: vi.fn(),
  async readSession(): Promise<GameState | null> { return { ...session } },
  async patchSession(_r: string | null, patch: SessionPatch) { apply(patch) },
  async casSession(_r: string | null, rev: number, patch: SessionPatch): Promise<CasResult> {
    if (beforeCas) { const f = beforeCas; beforeCas = null; f() }
    if (session.state_rev !== rev) return { ok: false, current: { ...session } }
    apply(patch)
    return { ok: true, stateRev: session.state_rev as number }
  },
}
vi.mock('../transport', () => ({ get room() { return fakeRoom } }))

const { repeatTimer, startTimer, gotoQuestion, startAnswerTime, gotoRound, revealAnswer, startGame } = await import('../gameActions')
const { StaleNavError, navFrom, patchSessionFrom } = await import('../navGuard')

const base = (over: Partial<GameState> = {}): GameState => ({
  id: 1, game_id: 'g', pack_id: 'p', phase: 'question', round_number: 2, question_index: 8,
  timer_started_at: 'x', reveal: false, completed_rounds: [], updated_at: '', state_rev: 10, ...over,
})

describe('переходы «откуда жали» (9.78)', () => {
  beforeEach(() => { session = base(); beforeCas = null })

  it('после паузы старое нажатие отклоняется ещё до побочных действий', async () => {
    const from = navFrom(base({ pause_ms: 0 }))
    session = base({ pause_ms: 1000 })
    const before = vi.fn()
    await expect(patchSessionFrom(from, { question_index: 9 }, 3, before)).rejects.toBeInstanceOf(StaleNavError)
    expect(before).not.toHaveBeenCalled()
  })

  it('задержавшееся «Дальше» не перелистывает вопрос после паузы на другом пульте', async () => {
    session = base({ pause_ms: 0, paused_at: null })
    const from = navFrom(session)
    beforeCas = () => {
      session = base({ state_rev: 12, pause_ms: 1500, paused_at: null, timer_started_at: 'shifted' })
    }
    await expect(patchSessionFrom(from, { phase: 'question', question_index: 9 })).rejects.toBeInstanceOf(StaleNavError)
    expect(session.question_index).toBe(8)
    expect(session.timer_started_at).toBe('shifted')
    await patchSessionFrom(navFrom(session), { phase: 'question', question_index: 9 })
    expect(session.question_index).toBe(9)
  })

  it('пульт не меняет вопрос, пока второй ведущий держит паузу', async () => {
    const from = navFrom(base({ pause_ms: 0, paused_at: null }))
    session = base({ pause_ms: 0, paused_at: '2026-12-24T11:00:00Z' })
    await expect(patchSessionFrom(from, { phase: 'question', question_index: 9 })).rejects.toBeInstanceOf(StaleNavError)
    expect(session.question_index).toBe(8)
  })

  it('пульт с экрана ставок не прерывает гонку после старта с проектора', async () => {
    session = base({ melody: { race: { stage: 'betting' } } })
    const from = navFrom(session)
    beforeCas = () => apply({ melody: { race: { stage: 'running', seed: 8 } } })
    await expect(gotoRound(2, undefined, from)).rejects.toBeInstanceOf(StaleNavError)
    expect(session.phase).toBe('question')
    expect(session.melody?.race?.stage).toBe('running')
  })

  it('выход со старого забега не прерывает другой забег на том же этапе', async () => {
    session = base({ melody: { race: { stage: 'running', seed: 9 } } })
    const from = navFrom(base({ melody: { race: { stage: 'running', seed: 8 } } }))
    await expect(gotoRound(2, undefined, from)).rejects.toBeInstanceOf(StaleNavError)
  })

  it('телефон «замёрз» на 6-м вопросе, игра уже на 9-м — «Далее» НЕ откатывает раунд', async () => {
    const stalePhone = base({ question_index: 5 })        // снимок пульта до заморозки
    await expect(gotoQuestion(6, navFrom(stalePhone))).rejects.toBeInstanceOf(StaleNavError)
    expect(session.question_index).toBe(8)
    expect(session.phase).toBe('question')
  })

  it('вкладка от ПРОШЛОЙ игры (те же раунд/вопрос, другой game_id) ничего не пишет (10.80)', async () => {
    const stale = base({ game_id: 'old-game' })
    await expect(gotoQuestion(9, navFrom(stale))).rejects.toBeInstanceOf(StaleNavError)
    expect(session.question_index).toBe(8)
  })

  it('игра уже на «Отвечайте» — запоздалое автопролистывание вопроса ничего не пишет', async () => {
    session = base({ phase: 'answer_time' })
    await expect(gotoQuestion(8, { phase: 'question', round_number: 2, question_index: 7 }))
      .rejects.toBeInstanceOf(StaleNavError)
    expect(session.phase).toBe('answer_time')
  })

  it('пульт видит актуальный последний вопрос — переход на «Отвечайте» проходит', async () => {
    await startAnswerTime(navFrom(base()))
    expect(session.phase).toBe('answer_time')
  })

  it('между чтением и записью проектор стартовал таймер — переход всё равно проходит', async () => {
    beforeCas = () => apply({ timer_started_at: 'y' })   // чужая запись, игра на том же вопросе
    await startAnswerTime(navFrom(base()))
    expect(session.phase).toBe('answer_time')
  })

  it('между чтением и записью игру увели на другой вопрос — переход не пишется', async () => {
    beforeCas = () => apply({ question_index: 3 })
    await expect(startAnswerTime(navFrom(base()))).rejects.toBeInstanceOf(StaleNavError)
    expect(session.phase).toBe('question')
    expect(session.question_index).toBe(3)
  })

  it('без миграции 0014 (нет state_rev) — проверка по свежему чтению всё равно работает', async () => {
    session = base({ state_rev: undefined })
    await expect(gotoQuestion(6, navFrom(base({ question_index: 5 })))).rejects.toBeInstanceOf(StaleNavError)
    await gotoQuestion(0, navFrom(base()))
    expect(session.question_index).toBe(0)
  })

  // ревью 9.78, находка 1: переход, который УЖЕ прошёл, — не ошибка
  it('двойной тап «Далее»: второй клик видит игру уже на цели — успех, без ошибки и без перескока', async () => {
    const snap = navFrom(base({ question_index: 5 }))
    session = base({ question_index: 5 })
    await gotoQuestion(6, snap)
    await expect(gotoQuestion(6, snap)).resolves.toBeUndefined()
    expect(session.question_index).toBe(6)
  })

  it('двойное раскрытие ответа (проектор + пульт): второй вызов — успех без записи', async () => {
    session = base({ phase: 'show_answers', question_index: 3, reveal: false })
    const snap = navFrom(session)
    await revealAnswer(snap)
    expect(session.reveal).toBe(true)
    const rev = session.state_rev
    await expect(revealAnswer(snap)).resolves.toBeUndefined()
    expect(session.state_rev).toBe(rev)
  })

  it('«Начать игру»: замёрзший снимок лобби не сбрасывает уже идущий раунд (ревью 10.39)', async () => {
    const lobbySnap = navFrom(base({ phase: 'lobby', round_number: 0, question_index: 0 }))
    session = base({ phase: 'question', round_number: 0, question_index: 3 })
    await expect(startGame({ intro: false }, lobbySnap)).rejects.toBeInstanceOf(StaleNavError)
    await expect(startGame({ intro: true }, lobbySnap)).rejects.toBeInstanceOf(StaleNavError)
    expect(session.phase).toBe('question')
    expect(session.question_index).toBe(3)
  })

  it('ответ на запись потерялся, повтор видит конфликт — но цель уже достигнута, ошибки нет', async () => {
    beforeCas = () => apply({ phase: 'answer_time', timer_started_at: 'z', reveal: false })
    await expect(startAnswerTime(navFrom(base()))).resolves.toBeUndefined()
    expect(session.phase).toBe('answer_time')
  })

  it('пульт замёрз на табло 2-го раунда, игра уже в 3-м — «Дальше» не откатывает раунд на заставку', async () => {
    session = base({ phase: 'question', round_number: 3, question_index: 4 })
    await expect(gotoRound(3, undefined, { phase: 'scoreboard', round_number: 2, question_index: 8 }))
      .rejects.toBeInstanceOf(StaleNavError)
    expect(session.round_number).toBe(3)
    expect(session.question_index).toBe(4)
  })
})

describe('Завершение мелодии', () => {
  async function plan() {
    const { afterRoundPlan } = await import('../afterRound')
    const pack = { rounds: [{ mechanic: 'melody', settings: {} }], settings: { play_mode: 'paper' } }
    return afterRoundPlan(pack as unknown as Parameters<typeof afterRoundPlan>[0], session)
  }
  beforeEach(() => {
    beforeCas = null
    session = base({ round_number: 0, melody: { stage: 'idle', played: ['0-0'] } })
  })
  it('сброс и подсчёт одной записью, повтор без изменений, свежие настройки переживают конфликт', async () => {
    const action = await plan()
    const remoteTiming = { game: 'g', rounds: { '0': { bet: 15 } } }
    const projectorMute = { game: 'g', round: 0, id: 'm', muted: true }
    beforeCas = () => apply({ melody: { ...session.melody, remoteTiming, projectorMute } })
    await action.run()
    await action.run()
    expect(session.phase).toBe('counting')
    expect(session.state_rev).toBe(12)
    expect(session.melody).toEqual({ remoteTiming, projectorMute })
  })
  it('старая кнопка не сбрасывает новую плитку', async () => {
    const action = await plan()
    beforeCas = () => apply({ melody: { key: '0-1', stage: 'bids' } })
    await expect(action.run()).rejects.toBeInstanceOf(StaleNavError)
    expect(session.melody?.key).toBe('0-1')
  })
  it('старый таймер не раскрывает ответ после перезапуска', async () => {
    await expect(revealAnswer({ ...navFrom(session), timer_started_at: 'old' })).rejects.toBeInstanceOf(StaleNavError)
  })
})

it('страховка таймера после заморозки не сдвигает старт и не пишет вторую метку', async () => {
  session = base({ timer_started_at: null })
  const question = { gameId: 'g', roundNumber: 2, questionIndex: 8, questionRef: 'q-id' }
  await startTimer(question)
  const first = session.timer_started_at
  expect(first).toBeTruthy()
  await expect(startTimer(question)).rejects.toBeInstanceOf(StaleNavError)
  expect(session.timer_started_at).toBe(first)
  expect(fakeRoom.markQuestionShown).toHaveBeenCalledTimes(1)
})
it('таймер не заменяет старт другого проектора между чтением и записью', async () => {
  session = base({ timer_started_at: null })
  beforeCas = () => apply({ timer_started_at: 'first' })
  await expect(startTimer({ gameId: 'g', roundNumber: 2, questionIndex: 8, questionRef: 'q-id' }))
    .rejects.toBeInstanceOf(StaleNavError)
  expect(session.timer_started_at).toBe('first')
})

it('«Мелодия» после тайной ставки сохраняет снимок табло и состояние до финала', async()=>{
 const board={game:'g',places:{a:1}}
 const wager={game:'g',round:1,phase:'closed' as const,order:['a'],removed:[],topics:[],deadline:0,rev:10}
 session=base({melody:{wagers:{1:wager},lastBoard:board,key:'1-0'}})
 await gotoRound(3,undefined,{...navFrom(session),clearMelody:{key:'1-0'}})
 expect(session.melody?.wagers?.[1]).toEqual(wager)
 expect(session.melody?.lastBoard).toEqual(board)
 expect(session.melody?.key).toBeUndefined()
})

it('повтор вопроса меняет запущенный отсчёт один раз, сохраняя первый показ', async () => {
  session = base()
  const from = { ...session }
  const count = fakeRoom.markQuestionShown.mock.calls.length
  await repeatTimer(from, 'q-id')
  expect(session.timer_started_at).not.toBe(from.timer_started_at)
  await expect(repeatTimer(from, 'q-id')).rejects.toBeInstanceOf(StaleNavError)
  expect(fakeRoom.markQuestionShown).toHaveBeenCalledTimes(count)
})

it.each([{ question_index: 9 }, { reveal: true }, { pack_id: 'p2' }, { timer_started_at: 'new' }])(
  'устаревший повтор не заменяет таймер после %j', async patch => {
    session = base()
    beforeCas = () => apply(patch)
    await expect(repeatTimer({ ...session }, 'q-id')).rejects.toBeInstanceOf(StaleNavError)
    expect(session.timer_started_at).toBe(base(patch).timer_started_at)
  })

it('повтор при сборе ответов не затрагивает следующий этап', async () => {
  session = base({ phase: 'answer_time' })
  await repeatTimer({ ...session })
  const from = { ...session }
  apply({ phase: 'show_answers' })
  await expect(repeatTimer(from)).rejects.toBeInstanceOf(StaleNavError)
})
