// ═══ Автопроверка мелодии: запись (10.114, этап Б3) ═══
// Ожидания — словами правил: ставка 4 с → 2 балла; звезда ×2 → 4; вторая команда → ½ (× звезда); лот «2→6» → 1 балл.
// Порядок «сначала CAS, потом patchAnswer»; повтор и два экрана → одна запись; устаревшее состояние → ни записи, ни оценки.
// Хранилище — независимая эмуляция CAS (свой счётчик версий), как в melodyActions-order.test.ts.
import { describe, it, expect, beforeEach, vi } from 'vitest'
import type { Answer, GameState, MelodyState } from '../../types/quiz'
import type { CasResult, SessionPatch } from '../transport/types'

vi.mock('../room', () => ({ getRoomId: () => 'room1' }))

const BASE: GameState = {
  id: 1, game_id: 'g1', pack_id: null, phase: 'question', round_number: 1,
  question_index: 0, timer_started_at: null, reveal: false, completed_rounds: [],
  updated_at: 't0', melody: {}, state_rev: 0,
}

const events: string[] = []
function makeRoom() {
  let session: GameState = { ...BASE }
  const patches: { id: string; patch: Record<string, unknown> }[] = []
  const apply = (patch: SessionPatch) => {
    const before = JSON.stringify({ ...session, state_rev: undefined, updated_at: undefined })
    session = { ...session, ...patch } as GameState
    const after = JSON.stringify({ ...session, state_rev: undefined, updated_at: undefined })
    if (after !== before && typeof session.state_rev === 'number') session.state_rev += 1
  }
  return {
    get: () => session, set: (s: GameState) => { session = s }, patches,
    async readSession() { return { ...session } },
    async patchSession(_r: string | null, patch: SessionPatch) { events.push('blind'); apply(patch) },
    async casSession(_r: string | null, rev: number, patch: SessionPatch): Promise<CasResult> {
      if (session.state_rev !== rev) return { ok: false, current: { ...session } }
      events.push('cas'); apply(patch)
      return { ok: true, stateRev: session.state_rev as number }
    },
    async patchAnswer(id: string, patch: Record<string, unknown>) { events.push('patchAnswer'); patches.push({ id, patch }) },
  }
}
const fake = makeRoom()
vi.mock('../transport', () => ({ get room() { return fake } }))

const A = 'team-a', B = 'team-b'
const row = (team: string, key = '0-0', over: Partial<Answer> = {}): Answer => ({
  id: `ans-${team}-${key}`, team_id: team, game_id: 'g1', question_ref: `q-mel-${key}`, round_number: 1,
  answer_text: 'Пинк Флойд', stake: null, is_correct: null, updated_at: 't0', ...over,
})
const bidRow = (team: string, sec: number, key = '0-0'): Answer =>
  ({ ...row(team, key), id: `bid-${team}`, question_ref: `q-mel-${key}-bid`, answer_text: String(sec) })
const answering = (over: Partial<MelodyState> = {}): GameState => ({
  ...BASE, melody: { key: '0-0', stage: 'answering', order: [A, B], turn: 0, ...over },
})
const OK = { verdict: 'ok' as const, reason: 'exact' as const }
const MAYBE = { verdict: 'maybe' as const, reason: 'part' as const }
const MISS = { verdict: 'miss' as const, reason: 'near' as const }

beforeEach(() => { events.length = 0; fake.patches.length = 0; fake.set({ ...BASE }) })

describe('autoJudgeMelody: верный ответ', () => {
  it('сначала CAS (reveal + judge), потом patchAnswer; ставка 4 с → 2 балла первой команде', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    fake.set(answering()); const gs = fake.get()
    expect(await autoJudgeMelody(gs, row(A), OK, 4)).toBe('written')
    expect(events).toEqual(['cas', 'patchAnswer'])
    expect(fake.patches[0]).toEqual({ id: 'ans-team-a-0-0', patch: { is_correct: true, stake: 2 } })
    const m = fake.get().melody!
    expect(m.stage).toBe('reveal'); expect(m.wonTeam).toBe(A); expect(m.wonPts).toBe(2)
    expect(m.played).toContain('0-0')
    expect(m.judge).toMatchObject({ key: '0-0', turn: 0, team: A, verdict: 'ok', by: 'auto', text: 'Пинк Флойд' })
    expect(m.jlog!['0-0']).toEqual([{ team: A, text: 'Пинк Флойд', verdict: 'ok', by: 'auto', round: 1, game: 'g1' }])
  })
  it('ставка 8 с → 1 балл; звёздная плитка ×2 удваивает', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), OK, 8)
    expect(fake.patches[0].patch.stake).toBe(1)
    fake.patches.length = 0
    fake.set(answering({ stars: { round: 1, game: 'g1', mult: 2, keys: ['0-0'], count: 1, drawn: ['0-0'] } }))
    await autoJudgeMelody(fake.get(), row(A), OK, 4)
    expect(fake.patches[0].patch.stake).toBe(4)
  })
  it('вторая команда (ход передан) → ½ балла; со звездой ×2 → 1', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    fake.set(answering({ stage: 'passed', turn: 1 }))
    await autoJudgeMelody(fake.get(), row(B), OK, 4)
    expect(fake.patches[0].patch.stake).toBe(0.5)
    fake.patches.length = 0
    fake.set(answering({ stage: 'passed', turn: 1, stars: { round: 1, game: 'g1', mult: 2, keys: ['0-0'], count: 1, drawn: ['0-0'] } }))
    await autoJudgeMelody(fake.get(), row(B), OK, 4)
    expect(fake.patches[0].patch.stake).toBe(1)
  })
  it('лот «2→6» (топ-ставка сверх лимита): очки по засчитанным 6 с → 1 балл, а не 2', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    fake.set(answering({ lot: { key: '0-0', openAt: 't', eff: { [A]: 6 }, raw: { [A]: 2 }, capped: [A], void: [] } }))
    await autoJudgeMelody(fake.get(), row(A), OK, 2)
    expect(fake.patches[0].patch.stake).toBe(1)
  })
  it('повтор и второй экран: второго patchAnswer нет, статус skipped', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    fake.set(answering()); const stale = fake.get()
    await autoJudgeMelody(stale, row(A), OK, 4)
    // второй экран держит старый снимок (стадия answering) и судит то же самое
    expect(await autoJudgeMelody(stale, row(A), OK, 4)).toBe('skipped')
    expect(fake.patches).toHaveLength(1)
    expect(events.filter(e => e === 'cas')).toHaveLength(1)
  })
  it('два экрана ОДНОВРЕМЕННО → одна запись и один patchAnswer', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    fake.set(answering()); const gs = fake.get()
    const r = await Promise.all([autoJudgeMelody(gs, row(A), OK, 4), autoJudgeMelody(gs, row(A), OK, 4)])
    expect(r.filter(x => x === 'written')).toHaveLength(1)
    expect(fake.patches).toHaveLength(1)
  })
  it('устаревшая стадия (ведущий уже передал ход) → ни записи, ни оценки', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    const stale = answering()
    fake.set({ ...BASE, state_rev: 5, melody: { key: '0-0', stage: 'passed', order: [A, B], turn: 1 } })
    expect(await autoJudgeMelody(stale, row(A), OK, 4)).toBe('skipped')
    expect(fake.patches).toHaveLength(0); expect(events).toEqual([])
  })
  it('ответ не текущей команды (очередь другая) — не судится', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    fake.set(answering()); expect(await autoJudgeMelody(fake.get(), row(B), OK, 4)).toBe('skipped')
    expect(fake.patches).toHaveLength(0)
  })
})

describe('autoJudgeMelody: сомнительно и промах', () => {
  it('maybe — только judge: стадия та же, ответ не оценён, patchAnswer нет', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), MAYBE, 4)
    expect(fake.get().melody!.stage).toBe('answering')
    expect(fake.get().melody!.judge).toMatchObject({ verdict: 'maybe', reason: 'part' })
    expect(fake.patches).toHaveLength(0)
  })
  it('miss — только judge (с серверным временем), patchAnswer нет', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), MISS, 4)
    const j = fake.get().melody!.judge!
    expect(j.verdict).toBe('miss'); expect(Number.isFinite(Date.parse(j.at))).toBe(true)
    expect(fake.get().melody!.stage).toBe('answering'); expect(fake.patches).toHaveLength(0)
  })
  it('вердикт по этой паре трек/ход/команда уже есть — второй (даже другой) вердикт не пишется', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), MAYBE, 4)
    expect(await autoJudgeMelody(fake.get(), row(A, '0-0', { answer_text: 'другое' }), OK, 4)).toBe('skipped')
    expect(fake.get().melody!.judge!.verdict).toBe('maybe'); expect(fake.patches).toHaveLength(0)
  })
})

describe('passMelody с условием «вердикт всё ещё промах» (автопередача хода через 3 с)', () => {
  const only = { key: '0-0', turn: 0, team: A }
  it('промах не перебит — ход уходит второй команде, ответ первой помечается неверным', async () => {
    const { autoJudgeMelody, passMelody } = await import('../melodyActions')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), MISS, 4)
    await passMelody(fake.get(), row(A), { onlyIfJudge: only })
    expect(fake.get().melody).toMatchObject({ stage: 'passed', turn: 1 })
    expect(fake.patches[0].patch).toEqual({ is_correct: false, stake: 0 })
  })
  it('ведущий уже нажал «передать ход» — автопередача не идёт второй раз (ход не перескочит дальше)', async () => {
    const { autoJudgeMelody, passMelody } = await import('../melodyActions')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), MISS, 4)
    const stale = fake.get()
    await passMelody(stale, row(A))                                    // ведущий
    fake.patches.length = 0
    await expect(passMelody(stale, row(A), { onlyIfJudge: only })).rejects.toThrow(/устарела/)
    expect(fake.get().melody).toMatchObject({ stage: 'passed', turn: 1 }); expect(fake.patches).toHaveLength(0)
  })
  it('ведущий «всё-таки верно» (reveal) — автопередача ничего не пишет', async () => {
    const { autoJudgeMelody, passMelody, overrideMelodyMiss } = await import('../melodyActions')
    fake.set(answering()); const stale = (await autoJudgeMelody(fake.get(), row(A), MISS, 4), fake.get())
    await overrideMelodyMiss(stale, row(A), [bidRow(A, 4)])
    fake.patches.length = 0
    await expect(passMelody(stale, row(A), { onlyIfJudge: only })).rejects.toThrow(/устарела/)
    expect(fake.get().melody!.stage).toBe('reveal'); expect(fake.patches).toHaveLength(0)
  })
  it('вердикт не «промах» (сомнительно) — автопередача не идёт', async () => {
    const { autoJudgeMelody, passMelody } = await import('../melodyActions')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), MAYBE, 4)
    await expect(passMelody(fake.get(), row(A), { onlyIfJudge: only })).rejects.toThrow(/устарела/)
    expect(fake.get().melody!.stage).toBe('answering')
  })
  it('ручной passMelody по ответу с вердиктом пишет в журнал «решил ведущий: промах»', async () => {
    const { autoJudgeMelody, passMelody } = await import('../melodyActions')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), MAYBE, 4)
    await passMelody(fake.get(), row(A))
    expect(fake.get().melody!.jlog!['0-0']).toEqual([{ team: A, text: 'Пинк Флойд', verdict: 'miss', by: 'host', round: 1, game: 'g1' }])
  })
})

describe('gradeMelody после выноса melodyGradePoints', () => {
  it('те же очки: 3 с → 2; 8 с → 1; вторая команда → ½; звезда ×3 на плитке → 6', async () => {
    const { gradeMelody } = await import('../melodyActions')
    fake.set(answering()); await gradeMelody(fake.get(), row(A), true, 3)
    expect(fake.patches[0].patch).toEqual({ is_correct: true, stake: 2 })
    fake.patches.length = 0; fake.set(answering()); await gradeMelody(fake.get(), row(A), true, 8)
    expect(fake.patches[0].patch.stake).toBe(1)
    fake.patches.length = 0; fake.set(answering({ stage: 'passed', turn: 1 })); await gradeMelody(fake.get(), row(B), true, 3)
    expect(fake.patches[0].patch.stake).toBe(0.5)
    fake.patches.length = 0
    fake.set(answering({ stars: { round: 1, game: 'g1', mult: 3, keys: ['0-0'], count: 1, drawn: ['0-0'] } }))
    await gradeMelody(fake.get(), row(A), true, 4)
    expect(fake.patches[0].patch.stake).toBe(6)
  })
  it('ведущий засчитал спорный ответ: judge становится «верно, решил ведущий» и попадает в журнал', async () => {
    const { autoJudgeMelody, gradeMelody } = await import('../melodyActions')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), MAYBE, 4)
    await gradeMelody(fake.get(), row(A), true, 4)
    expect(fake.get().melody!.judge).toMatchObject({ verdict: 'ok', by: 'host' })
    expect(fake.get().melody!.jlog!['0-0'][0]).toMatchObject({ verdict: 'ok', by: 'host' })
  })
  it('автопроверка выключена (вердикта нет) — мешок не получает ни judge, ни jlog', async () => {
    const { gradeMelody } = await import('../melodyActions')
    fake.set(answering()); await gradeMelody(fake.get(), row(A), true, 4)
    expect(fake.get().melody!.judge).toBeUndefined(); expect(fake.get().melody!.jlog).toBeUndefined()
  })
})

describe('overrideMelodyMiss: три ветки', () => {
  const bids = [bidRow(A, 4), bidRow(B, 8)]
  it('(а) стадия answering у той же команды → обычная оценка «верно» с очками по ставке', async () => {
    const { autoJudgeMelody, overrideMelodyMiss } = await import('../melodyActions')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), MISS, 4)
    await overrideMelodyMiss(fake.get(), row(A), bids)
    expect(fake.get().melody).toMatchObject({ stage: 'reveal', wonTeam: A, wonPts: 2 })
    expect(fake.patches[0].patch).toEqual({ is_correct: true, stake: 2 })
  })
  it('(а) экран устарел: ход уже ушёл сам — кнопка работает по СВЕЖЕМУ состоянию (ветка б)', async () => {
    const { autoJudgeMelody, overrideMelodyMiss, passMelody } = await import('../melodyActions')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), MISS, 4)
    const stale = fake.get()
    await passMelody(fake.get(), row(A))
    fake.patches.length = 0
    await overrideMelodyMiss(stale, row(A, '0-0', { is_correct: false, stake: 0 }), bids)
    expect(fake.get().melody).toMatchObject({ stage: 'reveal', wonTeam: A, wonPts: 2 })
  })
  it('(б) ход у второй, промахнулась первая → reveal с очками ПЕРВОЙ команды (не ½), потом patchAnswer', async () => {
    const { overrideMelodyMiss } = await import('../melodyActions')
    fake.set(answering({ stage: 'passed', turn: 1 }))
    const missed = row(A, '0-0', { is_correct: false, stake: 0 })
    await overrideMelodyMiss(fake.get(), missed, bids)
    expect(events).toEqual(['cas', 'patchAnswer'])
    expect(fake.get().melody).toMatchObject({ stage: 'reveal', wonTeam: A, wonPts: 2 })
    expect(fake.patches[0]).toEqual({ id: missed.id, patch: { is_correct: true, stake: 2 } })
  })
  it('(б) со звездой ×2 первая команда получает 4; журнал помнит «решил ведущий»', async () => {
    const { overrideMelodyMiss } = await import('../melodyActions')
    fake.set(answering({ stage: 'passed', turn: 1, stars: { round: 1, game: 'g1', mult: 2, keys: ['0-0'], count: 1, drawn: ['0-0'] } }))
    await overrideMelodyMiss(fake.get(), row(A, '0-0', { is_correct: false, stake: 0 }), bids)
    expect(fake.patches[0].patch.stake).toBe(4)
    expect(fake.get().melody!.jlog!['0-0']).toEqual([{ team: A, text: 'Пинк Флойд', verdict: 'ok', by: 'host', round: 1, game: 'g1' }])
  })
  it('(б) устаревший снимок: стадия уже reveal у другой команды — оценка не пишется', async () => {
    const { overrideMelodyMiss } = await import('../melodyActions')
    fake.set({ ...BASE, melody: { key: '0-0', stage: 'reveal', order: [A, B], turn: 1, wonTeam: B, wonPts: 0.5, played: ['0-0'] } })
    const st = await overrideMelodyMiss(fake.get(), row(A, '0-0', { is_correct: false, stake: 0 }), bids)
    // 10.118: трек уже засчитан другой команде — очки первой не пишутся, победитель экрана не меняется
    expect(st).toBe('taken')
    expect(fake.get().melody!.wonTeam).toBe(B)
    expect(fake.patches).toEqual([])
  })
  it('кнопка пульта: «уже засчитан другой команде» — читаемая ошибка, без записи', async () => {
    const { overrideMelodyMissClick, TRACK_TAKEN } = await import('../melodyActions')
    fake.set({ ...BASE, melody: { key: '0-0', stage: 'reveal', order: [A, B], turn: 1, wonTeam: B, wonPts: 0.5, played: ['0-0'] } })
    await expect(overrideMelodyMissClick(fake.get(), row(A, '0-0', { is_correct: false, stake: 0 }), bids)).rejects.toThrow(TRACK_TAKEN)
    expect(fake.patches).toEqual([])
  })
  it('(в) трек закрыт, на экране «никто не угадал» — победитель дописывается, строка получает очки по ставке', async () => {
    const { overrideMelodyMiss } = await import('../melodyActions')
    fake.set({ ...BASE, melody: { key: '0-0', stage: 'reveal', order: [A, B], turn: 1, wonPts: 0, played: ['0-0'] } })
    await overrideMelodyMiss(fake.get(), row(A, '0-0', { is_correct: false, stake: 0 }), bids)
    expect(fake.get().melody).toMatchObject({ wonTeam: A, wonPts: 2 })
    expect(fake.patches[0].patch).toEqual({ is_correct: true, stake: 2 })
  })
  it('(в) трек давно закрыт (доска, другой трек) — только оценка строки, мешок не трогаем', async () => {
    const { overrideMelodyMiss } = await import('../melodyActions')
    fake.set({ ...BASE, melody: { stage: 'done', played: ['0-0'], key: '0-0' } })
    const before = JSON.stringify(fake.get().melody)
    await overrideMelodyMiss(fake.get(), row(A, '0-0', { is_correct: false, stake: 0 }), bids)
    expect(JSON.stringify(fake.get().melody)).toBe(before)
    expect(fake.patches[0].patch).toEqual({ is_correct: true, stake: 2 })
  })
})

describe('Команды ведущих в «Угадай мелодию»', () => {
  it('два пульта исправляют один трек в пользу разных команд, баллы получает ровно одна', async () => {
    const { overrideMelodyMiss } = await import('../melodyActions')
    const screen = answering({ stage: 'reveal', turn: 1, played: ['0-0'], wonPts: 0 })
    fake.set(screen)
    const result = await Promise.all([A, B].map(team =>
      overrideMelodyMiss(screen, row(team, '0-0', { is_correct: false, stake: 0 }), [bidRow(A, 4), bidRow(B, 8)]),
    ))
    const winner = fake.get().melody!.wonTeam!
    expect(result.sort()).toEqual(['done', 'taken'])
    expect(events).toEqual(['cas', 'patchAnswer'])
    expect(fake.patches).toEqual([{
      id: row(winner).id, patch: { is_correct: true, stake: fake.get().melody!.wonPts },
    }])
  })

  it('исчерпание попыток записи не засчитывает ответ', async () => {
    const { overrideMelodyMiss } = await import('../melodyActions')
    const screen = answering({ stage: 'reveal' })
    fake.set(screen)
    const cas = vi.spyOn(fake, 'casSession').mockResolvedValue({ ok: false, current: screen })
    try {
      await expect(overrideMelodyMiss(screen, row(A), [])).rejects.toThrow(/устарела/)
      expect(events).toEqual([])
    } finally { cas.mockRestore() }
  })

  it.each([{ game_id: 'g2' }, { round_number: 2 }, { phase: 'scoreboard' }, { pause_ms: 500 }])(
    'та же плитка на другом экране %j не принимает старую команду', async change => {
      const { gradeMelody, autoJudgeMelody, overrideMelodyMiss, melodyClick, passMelody } = await import('../melodyActions')
      const screen = answering()
      fake.set({ ...screen, state_rev: 1, ...change })
      await expect(melodyClick(screen, cur => ({ ...cur, stage: 'done' }))).rejects.toThrow(/устарела/)
      await expect(gradeMelody(screen, row(A), true, 4)).rejects.toThrow(/устарела/)
      await expect(passMelody(screen, row(A))).rejects.toThrow(/устарела/)
      await expect(overrideMelodyMiss(screen, row(A), [])).rejects.toThrow(/устарела/)
      expect(await autoJudgeMelody(screen, row(A), OK, 4)).toBe('skipped')
      expect(events).toEqual([])
    },
  )

  it('отложенный промах, автопроверка и восстановление не затирают уже выставленную оценку', async () => {
    const { passMelody, autoJudgeMelody, healMelodyWin } = await import('../melodyActions')
    const updates = vi.spyOn(fake, 'patchAnswer')
    try {
      fake.set(answering())
      await passMelody(fake.get(), row(A))
      fake.set(answering())
      await autoJudgeMelody(fake.get(), row(A), OK, 4)
      await healMelodyWin(fake.get(), [row(A)])
      expect(updates).toHaveBeenCalledTimes(3)
      expect(updates).toHaveBeenNthCalledWith(1, row(A).id, { is_correct: false, stake: 0 }, { onlyUngraded: true })
      for (const n of [2, 3]) {
        expect(updates).toHaveBeenNthCalledWith(n, row(A).id, { is_correct: true, stake: 2 }, { onlyUngraded: true })
      }
    } finally { updates.mockRestore() }
  })

  it('номер хода прежний, но после перестройки очереди право ответа уже у другой команды', async () => {
    const { gradeMelody, passMelody } = await import('../melodyActions')
    fake.set({ ...answering({ order: [B, A] }), state_rev: 1 })
    await expect(gradeMelody(answering(), row(A), true, 4)).rejects.toThrow(/устарела/)
    await expect(passMelody(answering(), row(A))).rejects.toThrow(/устарела/)
    expect(events).toEqual([])
  })
})

describe('markMelodyAfterTheFact', () => {
  it('«верно» по треку мелодии пишет готовые очки, перезаписывая stake: 0; не-мелодия — только is_correct', async () => {
    const { markMelodyAfterTheFact } = await import('../melodyActions')
    const ctx = { answers: [bidRow(A, 4)], melody: {} as MelodyState, round: 1, game: 'g1' }
    await markMelodyAfterTheFact(row(A, '0-0', { stake: 0, is_correct: false }), true, ctx)
    expect(fake.patches[0].patch).toEqual({ is_correct: true, stake: 2 })
    await markMelodyAfterTheFact({ ...row(A), question_ref: 'q-abc' }, true, ctx)
    expect(fake.patches[1].patch).toEqual({ is_correct: true })
    await markMelodyAfterTheFact(row(A), false, ctx)
    expect(fake.patches[2].patch).toEqual({ is_correct: false })
  })
})

describe('healMelodyWin', () => {
  const won = (over: Partial<MelodyState> = {}): GameState => ({ ...BASE, melody: {
    key: '0-0', stage: 'reveal', order: [A, B], turn: 0, wonTeam: A, wonPts: 2, played: ['0-0'],
    judge: { key: '0-0', turn: 0, team: A, text: 'x', verdict: 'ok', reason: 'exact', at: 't', by: 'auto', round: 1, game: 'g1' }, ...over } })
  it('сеть упала после CAS: у победителя нет вердикта → дописывает is_correct и очки из мешка; повтор не пишет', async () => {
    const { healMelodyWin } = await import('../melodyActions')
    expect(await healMelodyWin(won(), [row(A)])).toBe(true)
    expect(fake.patches[0].patch).toEqual({ is_correct: true, stake: 2 })
    // строка уже оценена (опрос принёс) — второй раз не пишем
    expect(await healMelodyWin(won(), [row(A, '0-0', { is_correct: true, stake: 2 })])).toBe(false)
    expect(fake.patches).toHaveLength(1)
  })
  it('не чинит: нет вердикта «верно» в мешке, не стадия reveal, нет победителя, нет строки, вердикт ведущего «неверно»', async () => {
    const { healMelodyWin } = await import('../melodyActions')
    expect(await healMelodyWin(won({ judge: undefined }), [row(A)])).toBe(false)
    expect(await healMelodyWin(won({ stage: 'done' }), [row(A)])).toBe(false)
    expect(await healMelodyWin(won({ wonTeam: undefined }), [row(A)])).toBe(false)
    expect(await healMelodyWin(won(), [])).toBe(false)
    expect(await healMelodyWin(won(), [row(A, '0-0', { is_correct: false, stake: 0 })])).toBe(false)
    expect(fake.patches).toHaveLength(0)
  })
})

describe('без миграции 0014 (нет state_rev)', () => {
  it('запись идёт вслепую (перечитав состояние), результат тот же', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    const gs = { ...answering(), state_rev: undefined } as unknown as GameState
    fake.set(gs)
    expect(await autoJudgeMelody(gs, row(A), OK, 4)).toBe('written')
    expect(events).toEqual(['blind', 'patchAnswer'])
    expect(fake.get().melody).toMatchObject({ stage: 'reveal', wonTeam: A, wonPts: 2 })
  })
})

describe('overrideMelodyMiss: промах ВТОРОЙ команды (10.115)', () => {
  const bids = [bidRow(A, 4), bidRow(B, 8)]
  it('вторая команда на стадии passed (ход ещё не ушёл) — «всё-таки верно» закрывает трек очками ½, а не пишет мимо', async () => {
    const { autoJudgeMelody, overrideMelodyMiss } = await import('../melodyActions')
    fake.set(answering({ stage: 'passed', turn: 1 })); await autoJudgeMelody(fake.get(), row(B), MISS, 8)
    await overrideMelodyMiss(fake.get(), row(B), bids)
    expect(fake.get().melody).toMatchObject({ stage: 'reveal', wonTeam: B, wonPts: 0.5 })
    expect(fake.patches.at(-1)).toEqual({ id: row(B).id, patch: { is_correct: true, stake: 0.5 } })
  })
  it('автопередача успела (трек закрыт «никто не угадал») — победитель дописывается и очки ½ ставятся строке', async () => {
    const { autoJudgeMelody, passMelody, overrideMelodyMiss } = await import('../melodyActions')
    fake.set(answering({ stage: 'passed', turn: 1 })); await autoJudgeMelody(fake.get(), row(B), MISS, 8)
    const stale = fake.get()
    await passMelody(stale, row(B), { onlyIfJudge: { key: '0-0', turn: 1, team: B } })
    expect(fake.get().melody).toMatchObject({ stage: 'reveal', wonPts: 0 })
    await overrideMelodyMiss(stale, row(B, '0-0', { is_correct: false, stake: 0 }), bids)
    expect(fake.get().melody).toMatchObject({ wonTeam: B, wonPts: 0.5 })
    expect(fake.patches.at(-1)!.patch).toEqual({ is_correct: true, stake: 0.5 })
  })
  it('экран устарел и запись «не прошла» (skipped): состояние перечитывается и ветки идут заново', async () => {
    const { autoJudgeMelody, overrideMelodyMiss } = await import('../melodyActions')
    fake.set(answering({ stage: 'passed', turn: 1 })); await autoJudgeMelody(fake.get(), row(B), MISS, 8)
    const real = fake.readSession.bind(fake)
    let first = true
    // первое чтение возвращает снимок «ещё ход первой команды» — запись по нему не пройдёт, второе — настоящее
    fake.readSession = async () => (first ? (first = false, { ...answering(), state_rev: 0 } as GameState) : real())
    await overrideMelodyMiss(answering(), row(A, '0-0', { is_correct: false, stake: 0 }), bids)
    fake.readSession = real
    expect(fake.get().melody).toMatchObject({ stage: 'reveal', wonTeam: A, wonPts: 2 })
  })
})

describe('журнал привязан к раунду и игре (10.115)', () => {
  it('строки старого раунда/другой игры не попадают в журнал нового раунда с теми же ключами треков', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    const { jlogOf } = await import('../melodyJudgeFlow')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), MAYBE, 4)
    const m = fake.get().melody!
    expect(jlogOf(m, '0-0', { round: 1, game: 'g1' })).toHaveLength(1)
    expect(jlogOf(m, '0-0', { round: 2, game: 'g1' })).toHaveLength(0)
    expect(jlogOf(m, '0-0', { round: 1, game: 'g2' })).toHaveLength(0)
  })
  it('запись без раунда/игры (старая) в журнал с областью не попадает', async () => {
    const { jlogOf } = await import('../melodyJudgeFlow')
    const m: MelodyState = { jlog: { '0-0': [{ team: A, text: 'x', verdict: 'miss', by: 'auto' }] } }
    expect(jlogOf(m, '0-0', { round: 1, game: 'g1' })).toHaveLength(0)
    expect(jlogOf(m, '0-0')).toHaveLength(1)
  })
})

describe('вердикт не переживает новый старт трека и новый раунд (10.118)', () => {
  it('аварийное «закрыть» → тот же трек заново: старый вердикт «промах» не уводит ход мгновенно', async () => {
    const { autoJudgeMelody, passMelody } = await import('../melodyActions')
    const { melodyEmergencyClose, melodyPick } = await import('../melody')
    const { updateMelodyBag } = await import('../sessionBag')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), MISS, 4)
    await updateMelodyBag(fake.get(), melodyEmergencyClose('0-0'))
    expect(fake.get().melody!.judge).toBeUndefined()
    // тот же трек выбран снова (ключ и ход те же)
    fake.set({ ...fake.get(), melody: { ...melodyPick(fake.get().melody!, '0-0', 30), stage: 'answering', order: [A, B] } })
    const gs = fake.get()
    await expect(passMelody(gs, row(A), { onlyIfJudge: { key: '0-0', turn: 0, team: A } })).rejects.toThrow()
    expect(fake.get().melody!.stage).toBe('answering')
  })
  it('конец раунда кнопкой пульта (мешок не чистится): вердикт раунда 1 не действует в раунде 2', async () => {
    const { autoJudgeMelody, passMelody } = await import('../melodyActions')
    fake.set(answering()); await autoJudgeMelody(fake.get(), row(A), MISS, 4)
    expect(fake.get().melody!.judge).toMatchObject({ round: 1, game: 'g1' })
    // раунд 2, тот же ключ трека и те же команды, мешок остался
    fake.set({ ...fake.get(), round_number: 2 })
    const gs = fake.get()
    await expect(passMelody(gs, row(A), { onlyIfJudge: { key: '0-0', turn: 0, team: A } })).rejects.toThrow()
    // Старая строка не относится к текущему раунду даже при одинаковом ключе.
    expect(await autoJudgeMelody(gs, row(A), MAYBE, 4)).toBe('skipped')
    expect(await autoJudgeMelody(gs, row(A, '0-0', { round_number: 2 }), MAYBE, 4)).toBe('written')
    expect(fake.get().melody!.judge).toMatchObject({ verdict: 'maybe', round: 2 })
    expect((fake.get().melody!.jlog!['0-0']).length).toBe(1)
  })
})

it.each([{ round_number: 0 }, { game_id: 'g2' }])('одноимённый трек другого раунда не меняет победителя %o', async delta => {
  const { autoJudgeMelody, healMelodyWin } = await import('../melodyActions')
  fake.set(answering())
  const stale = row(A, '0-0', delta)
  expect(await autoJudgeMelody(fake.get(), stale, OK, 4)).toBe('skipped')
  expect(events).toEqual([])
  expect(await autoJudgeMelody(fake.get(), row(A), OK, 4)).toBe('written')
  expect(await healMelodyWin(fake.get(), [stale])).toBe(false)
  expect(fake.patches).toHaveLength(1)
})
