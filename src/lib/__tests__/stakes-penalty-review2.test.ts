// Повторное ревью 10.85 (коммиты 352bd9a + 91b6a5c): ВАЖНО 1–5 и придирки 6–10.
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { autocheck } from '../autocheck'
import {
  computeStakesPenalty, markersToWrite, markersToReopen, stakesRoundAcceptsAgain,
  resolveStake, answerTextForStake, stkCloseRef, STK_OPEN,
} from '../stakesPenalty'
import { expectedStakesPenalty } from '../devSeedCheck'
import { answeredCount } from '../answeredCount'
import { exportAnswersCsv } from '../exportAnswers'
import { mkRound, mkAns } from '../../test/stakesFixtures'
import type { LoadedPack } from '../packLoader'
import type { Answer, Team } from '../../types/quiz'

const mk = (team: string, i: number, o: Partial<Answer> = {}) =>
  mkAns({ team_id: team, question_ref: `q-q${i}`, stake: i - 1, answer_text: 'a', is_correct: true, ...o })
const mark = (team: string, text = '') =>
  mkAns({ team_id: team, question_ref: stkCloseRef(0), stake: 0, is_correct: true, answer_text: text })
const pack2 = { settings: { play_mode: 'online' }, rounds: [mkRound(), mkRound()] } as unknown as LoadedPack
const g = (phase: string, round_number = 0, question_index = 0) => ({ phase, round_number, question_index })
const full = (team: string) => [1, 2, 3, 4, 5, 6].map(i => mk(team, i))

describe('ВАЖНО 1: переоткрывать только при РЕАЛЬНОМ возврате к приёму ответов', () => {
  const closed = [...full('t1'), mark('t1')]
  it('info / перерыв / табло / интро / подсчёт — маркеры не трогаем', () => {
    for (const ph of ['info', 'break', 'scoreboard', 'round_intro', 'counting', 'finale', 'lobby', 'show_answers'])
      expect(markersToReopen(pack2, ['t1'], closed, g(ph)), ph).toEqual([])
  })
  it('вопрос / повтор / время на ответ того же раунда — переоткрыт', () => {
    for (const ph of ['question', 'recap', 'answer_time'])
      expect(markersToReopen(pack2, ['t1'], closed, g(ph, 0, 2)), ph).toEqual([{ ri: 0, teamId: 't1' }])
  })
  it('приём ответов в БОЛЕЕ РАННЕМ раунде открывает более поздний закрытый, но не наоборот', () => {
    const later = [...full('t1'), mkAns({ team_id: 't1', question_ref: stkCloseRef(1), stake: 0, is_correct: true })]
    const rows = later.map(a => ({ ...a, round_number: a.question_ref === stkCloseRef(1) ? 1 : 0 }))
    expect(markersToReopen(pack2, ['t1'], rows, g('question', 0, 1)).map(x => x.ri)).toEqual([1])
    expect(markersToReopen(pack2, ['t1'], rows, g('question', 1, 1)).map(x => x.ri)).toEqual([1])
    expect(markersToReopen(pack2, ['t1'], rows, g('show_answers', 1)).map(x => x.ri)).toEqual([])
  })
  it('after_question: последний вопрос с показанным ответом — не возврат', () => {
    const r = mkRound(6, {}, { answers_reveal: 'after_question' })
    expect(stakesRoundAcceptsAgain(r, 0, { ...g('question', 0, 5), reveal: true })).toBe(false)
    expect(stakesRoundAcceptsAgain(r, 0, { ...g('question', 0, 5), reveal: false })).toBe(true)
  })
})

describe('ВАЖНО 1/6/7: запись через nav (поведенческие, на моках транспорта)', () => {
  const calls: { fn: string; arg?: unknown }[] = []
  let session: Record<string, unknown>
  let answers: Answer[]
  let casMove: Record<string, unknown> | null = null   // куда «ушла» игра, пока наш CAS проигрывал
  let cachedHasStakes = true
  const pack = { settings: { play_mode: 'online' }, rounds: [mkRound()] }
  beforeEach(() => {
    calls.length = 0; casMove = null; cachedHasStakes = true
    session = { game_id: 'g', pack_id: 'p', phase: 'show_answers', round_number: 0, question_index: 0, state_rev: 1 }
    answers = [...full('t1'), mark('t1')]
    vi.resetModules()
    vi.doMock('../room', () => ({ getRoomId: () => 'r' }))
    vi.doMock('../supabase', () => ({ supabase: {} }))
    vi.doMock('../packLoader', () => ({
      loadPack: async () => pack,
      cachedPacks: () => (cachedHasStakes ? [pack] : [{ ...pack, rounds: [mkRound(6, { penalizeMissingStakes: false })] }]),
    }))
    vi.doMock('../transport', () => ({
      room: {
        readSession: async () => { calls.push({ fn: 'read' }); return session },
        casSession: async () => {
          calls.push({ fn: 'cas' })
          if (!casMove) return { ok: true }
          session = { ...session, ...casMove, state_rev: 2 }
          return { ok: false, current: session }
        },
        patchSession: async () => { calls.push({ fn: 'patch' }) },
        listTeams: async () => [{ id: 't1' }],
        listAnswers: async () => answers,
        upsertAnswers: async (rows: unknown[]) => {
          calls.push({ fn: 'upsert', arg: rows })
          // как настоящая база: строка (team_id, question_ref) заменяется
          for (const r of rows as Answer[]) {
            answers = [...answers.filter(a => !(a.team_id === r.team_id && a.question_ref === r.question_ref)), mkAns(r)]
          }
        },
      },
    }))
  })
  const from = { game_id: 'g', phase: 'show_answers', round_number: 0, question_index: 0 }

  it('ручной слайд (info) и «вернуться к раунду» (round_intro) НЕ снимают начисленный штраф', async () => {
    const { setPhase } = await import('../gameActions')
    await setPhase('info', from)
    expect(calls.map(c => c.fn)).toEqual(['read', 'cas'])   // read — проверка «откуда жали»; ни одной записи маркеров
    calls.length = 0
    session.phase = 'info'
    await setPhase('round_intro', { ...from, phase: 'info' })
    expect(calls.some(c => c.fn === 'upsert')).toBe(false)
  })
  it('настоящий возврат на приём ответов переоткрывает', async () => {
    const { startAnswerTime } = await import('../gameActions')
    await startAnswerTime(from)
    const up = calls.find(c => c.fn === 'upsert')!.arg as { answer_text: string }[]
    expect(up[0].answer_text).toBe(STK_OPEN)
  })
  it('слепой переход БЕЗ штрафа в загруженных паках: ни readSession, ни листингов', async () => {
    cachedHasStakes = false
    const { showScoreboard } = await import('../gameActions')
    await showScoreboard()
    expect(calls.map(c => c.fn)).toEqual(['patch'])
  })
  it('слепой переход со штрафом читает состояние и пишет маркер', async () => {
    answers = full('t1')
    const { showScoreboard } = await import('../gameActions')
    await showScoreboard()
    expect(calls.map(c => c.fn)).toEqual(['read', 'upsert', 'patch'])
  })
  const markerText = () => answers.find(a => a.team_id === 't1' && a.question_ref === stkCloseRef(0))?.answer_text
  const lose = async () => {
    const { gotoAnswers } = await import('../gameActions')
    await expect(gotoAnswers(0, false, { game_id: 'g', phase: 'answer_time', round_number: 0, question_index: 0 })).rejects.toThrow()
  }
  it('7: пульт «К ответам» проиграл CAS, проектор сам перешёл на разбор — маркер остаётся ЗАКРЫТЫМ', async () => {
    answers = full('t1')
    session.phase = 'answer_time'
    casMove = { phase: 'show_answers', reveal: true }
    await lose()
    expect(markerText()).toBe('')            // закрыт, а не «open»: штраф применится без следующего перехода
  })
  it('7: игра ушла на приём ответов — раунд открыт (откат по свежей фазе)', async () => {
    answers = full('t1')
    session.phase = 'answer_time'
    casMove = { phase: 'question', question_index: 3 }
    await lose()
    expect(markerText()).toBe(STK_OPEN)
  })
  it('7: игра осталась на той же фазе (проиграл CAS по чужой записи) — раунд ещё не закрыт, маркер не остаётся закрытым', async () => {
    answers = full('t1')
    session.phase = 'answer_time'
    casMove = { phase: 'answer_time', question_index: 0 }   // from совпадает, ретраи исчерпаны
    await lose()
    expect(markerText()).toBe(STK_OPEN)
  })
  it('4: слепой переход, когда ни один пак ещё не загружен, всё же спрашивает сессию', async () => {
    vi.resetModules()
    vi.doMock('../packLoader', () => ({ loadPack: async () => pack, cachedPacks: () => [] }))
    answers = full('t1')
    const { showScoreboard } = await import('../gameActions')
    await showScoreboard()
    expect(calls.map(c => c.fn)).toEqual(['read', 'upsert', 'patch'])
  })
})

describe('ВАЖНО 2: опоздавшая команда после «закрыт → переоткрыт → закрыт»', () => {
  it('маркер в состоянии open тоже считается «раунд уже закрывался»', () => {
    const view = g('show_answers')
    let rows: Answer[] = [...full('t1'), ...full('t2')]
    // 1) закрытие
    rows = [...rows, ...markersToWrite(pack2, ['t1', 't2'], rows, view).map(x => mark(x.teamId))]
    // 2) переоткрытие (вернулись на вопрос)
    const reopened = markersToReopen(pack2, ['t1', 't2'], rows, g('question', 0, 3))
    rows = rows.map(a => reopened.some(x => x.teamId === a.team_id) && a.question_ref === stkCloseRef(0) ? { ...a, answer_text: STK_OPEN } : a)
    // 3) регистрируется опоздавшая; 4) раунд закрывается снова
    const todo = markersToWrite(pack2, ['t1', 't2', 'tLate'], rows, view)
    expect(todo.map(x => x.teamId).sort()).toEqual(['t1', 't2'])
    rows = [...rows.filter(a => a.question_ref !== stkCloseRef(0)), ...todo.map(x => mark(x.teamId))]
    expect(computeStakesPenalty(mkRound(), 0, 'tLate', rows).applied).toBe(0)
    expect(computeStakesPenalty(mkRound(), 0, 't1', rows).closed).toBe(true)
  })
})

describe('ВАЖНО 3: страховка пульта решает по свежему состоянию', () => {
  let session: Record<string, unknown>, teams: { id: string }[], answers: Answer[]
  const writes: unknown[][] = []
  const pack = { settings: { play_mode: 'online' }, rounds: [mkRound()] } as unknown as LoadedPack
  beforeEach(async () => {
    writes.length = 0
    session = { game_id: 'g', phase: 'show_answers', round_number: 0, question_index: 0 }
    teams = [{ id: 't1' }]; answers = full('t1')
    vi.resetModules()
    vi.doMock('../supabase', () => ({ supabase: {} }))
    vi.doMock('../room', () => ({ getRoomId: () => 'r' }))
    vi.doMock('../packLoader', () => ({ loadPack: async () => pack, cachedPacks: () => [pack] }))
    vi.doMock('../transport', () => ({ room: {
      readSession: async () => session, listTeams: async () => teams, listAnswers: async () => answers,
      upsertAnswers: async (r: unknown[]) => { writes.push(r) },
    } }))
  })
  it('а) устаревший снимок «закрыт», а игра уже вернулась к приёму ответов — не закрываем', async () => {
    session = { game_id: 'g', phase: 'answer_time', round_number: 0, question_index: 0 }
    const { closeStakesRounds } = await import('../stakesPenaltyActions')
    expect(await closeStakesRounds(pack, 'g')).toBe(0)
    expect(writes).toEqual([])
  })
  it('б) команда C зарегистрирована между закрытием и опросом ответов — маркера и штрафа нет', async () => {
    answers = [...full('t1'), mark('t1')]
    teams = [{ id: 't1' }, { id: 'tC' }]
    const { closeStakesRounds } = await import('../stakesPenaltyActions')
    expect(await closeStakesRounds(pack, 'g')).toBe(0)
    expect(writes).toEqual([])
  })
  it('нормальное закрытие: маркер получают все существующие команды, включая без строк', async () => {
    teams = [{ id: 't1' }, { id: 'tEmpty' }]
    const { closeStakesRounds } = await import('../stakesPenaltyActions')
    expect(await closeStakesRounds(pack, 'g')).toBe(2)
  })
})

describe('ВАЖНО 4: локальная ставка держится, пока сервер не покажет именно её', () => {
  it('прошло много времени, опрос держит СТАРУЮ строку (плохая связь) — остаётся новая локальная', () => {
    // локально поставили в момент 10_000; серверная строка обновлена в 2_000, а «сейчас» уже 60_000
    expect(resolveStake({ local: 4, server: 1, pending: false, localAt: 10_000, serverAt: 2_000 })).toBe(4)
  })
  it('сервер показал именно её — берём (локальное больше не нужно)', () => {
    expect(resolveStake({ local: 4, server: 4, pending: false, localAt: 10_000, serverAt: 11_000 })).toBe(4)
  })
  it('строка на сервере НОВЕЕ клика (другой телефон команды) — побеждает сервер', () => {
    expect(resolveStake({ local: 4, server: 2, pending: false, localAt: 10_000, serverAt: 12_000 })).toBe(2)
  })
  it('очередь не пуста — локальное при любых данных сервера', () => {
    expect(resolveStake({ local: 4, server: 2, pending: true, localAt: 10_000, serverAt: 99_000 })).toBe(4)
  })
  it('локальное из прошлого сеанса уступает серверу', () => {
    expect(resolveStake({ local: 4, server: 2, pending: false })).toBe(2)
  })
})

describe('ВАЖНО 5: стёртый ответ не воскресает', () => {
  it('«стёрто» (cleared) отличается от «неизвестно»', () => {
    expect(answerTextForStake(undefined, 'Старый', true)).toBe('')
    expect(answerTextForStake(undefined, 'С другого телефона', false)).toBe('С другого телефона')
    expect(answerTextForStake('новый', 'Старый', true)).toBe('новый')
  })
})

describe('8: сверка и экспорт знают про open; генератор их покрывает', () => {
  it('devSeedCheck: маркер open — штрафа нет (как в боевом коде)', () => {
    const ids = mkRound().questions.map(x => x.id)
    const base = { questionIds: ids, stakesValues: [0, 1, 2, 3, 4, 5], roundIndex: 0, teamId: 't1' }
    const part = [mk('t1', 1)]
    expect(expectedStakesPenalty({ ...base, answers: [...part, mark('t1', STK_OPEN)] })).toBe(0)
    expect(expectedStakesPenalty({ ...base, answers: [...part, mark('t1')] })).toBeGreaterThan(0)
    expect(computeStakesPenalty(mkRound(), 0, 't1', [...part, mark('t1', STK_OPEN)]).applied).toBe(0)
  })
  it('экспорт: open подписан как «снова принимает ответы», а не «раунд закрыт»', () => {
    const p = { id: 'p', name: 'P', rounds: [{ ...mkRound(), title_lines: ['Р'] }], settings: {} } as unknown as LoadedPack
    const csv = exportAnswersCsv(p, [{ id: 't1', name: 'К', color: '#fff' } as unknown as Team], [mark('t1', STK_OPEN), mark('t1')])
    expect(csv).toMatch(/снова принимает ответы/)
    expect(csv).toMatch(/раунд закрыт/)
  })
})

describe('10: autocheck на ПОЛНОМ пакете с пустым correct* даёт null (не false)', () => {
  it('free_text/choice/order/match без правильного ответа — «проверить нечем»', () => {
    for (const spec of [
      { mode: 'free_text' }, { mode: 'choice' }, { mode: 'order' }, { mode: 'match' },
    ]) expect(autocheck(spec as never, 'что-то')).toBeNull()
    expect(autocheck({ mode: 'free_text', correct: 'Лондон' } as never, 'лондон')).toBe(true)
  })
})

describe('П2: счётчик «ответила N/M» (поведенческий)', () => {
  it('служебные строки штрафа и пустые ответы не считаются; скрытые вопросы — тоже', () => {
    const qs = [{ id: 'q1' }, { id: 'q2' }, { id: 'q3', hidden: true }]
    const rows = [
      mk('t1', 1), mk('t1', 2, { answer_text: '  ' }), mk('t1', 3), mark('t1'),
      mkAns({ team_id: 't1', question_ref: 'q-adjust-stkoff-0', answer_text: 'waive' }),
      mk('t2', 1),
    ]
    expect(answeredCount(qs, rows, 't1')).toBe(1)
    expect(answeredCount(qs, rows, 't2')).toBe(1)
    expect(answeredCount(qs, rows, 'none')).toBe(0)
  })
})
