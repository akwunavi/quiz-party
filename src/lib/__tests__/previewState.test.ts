import { describe, expect, expectTypeOf, it } from 'vitest'
import { countsByDog, raceRef, scoreRows } from '../bulldog/bets'
import { topFor } from '../melodyAuction'
import { melodyBidSec } from '../melody'
import { serverNow } from '../serverClock'
import { previewAnswers, previewGameState, previewStages, previewTeams } from '../previewState'
import { anagramHintsOpen, anagramWinner, anagramElapsedMs } from '../anagram'
import type { LoadedPack, LoadedRound } from '../packLoader'
import type { MechanicKey } from '../../types/quiz'

const ALL_MECHANICS = [
  'standard', 'test_stop', 'rebus', 'jeopardy', 'stakes_unique', 'stakes_free',
  'thematic_x2', 'crossword', 'sprint', 'melody', 'race', 'blitz', 'four_pics', 'anagram', 'melody_duel',
  'wager', 'spy', 'maze',
] as const satisfies readonly MechanicKey[]

function fakeRound(mechanic: MechanicKey, over: Partial<LoadedRound> = {}): LoadedRound {
  return {
    id: 'r1', pack_id: 'p1', position: 1, mechanic,
    title_lines: ['Раунд'], rules: [], rules_audio: null,
    timer_seconds: 30, settings: {}, off_scoreboard: false,
    answers_reveal: 'after_round', meta_line_override: null, status: 'ready',
    questions: [], ...over,
  } as LoadedRound
}

function fakePack(rounds: LoadedRound[]): LoadedPack {
  return { id: 'p1', name: 'Тест', theme: 'classic', status: 'ready', settings: {}, rounds } as LoadedPack
}

describe('previewGameState', () => {
  it('всегда game_id пустой и таймер не запущен — вторая линия обороны от сети/записи в живую сессию', () => {
    const round = fakeRound('standard')
    const pack = fakePack([round])
    const gs = previewGameState(pack, round, 0, 0)
    expect(gs.game_id).toBe('')
    expect(gs.timer_started_at).toBeNull()
  })
})

describe('previewStages', () => {
  it('непустой список для КАЖДОЙ механики — забытая здесь новая механика ловится тестом', () => {
    for (const mech of ALL_MECHANICS) {
      expect(previewStages(mech).length).toBeGreaterThan(0)
    }
  })

  it('MechanicKey из типов не разъехался со списком в тесте (сверка на будущее)', () => {
    expectTypeOf<(typeof ALL_MECHANICS)[number]>().toEqualTypeOf<MechanicKey>()
  })
})

describe('индекс раунда при пропусках в позициях пакета', () => {
  const prior = fakeRound('standard', { id: 'previous', position: 0 })
  const teams = previewTeams()
  it('счётчик и итог забега видят все ставки', () => {
    const round = fakeRound('race', { position: 5 })
    const pack = fakePack([prior, round])
    for (const stage of ['betting', 'running', 'done']) {
      const gs = previewGameState(pack, round, 1, 0, stage)
      const rows = previewAnswers(round, 0, stage, teams, gs.round_number)
      const bets = rows.filter(a => a.game_id === gs.game_id && a.round_number === gs.round_number &&
        a.question_ref === raceRef(gs.round_number))
      expect(countsByDog(bets)).toEqual([1, 1, 1, 1, 0])
      expect(scoreRows(teams, bets, [1, 2, 0, 4, 3]).map(x => x.points)).toEqual([3, 5, 4, 1])
    }
  })
  it('лимит и ставки мелодии принадлежат одной игре и одному раунду', () => {
    const round = fakeRound('melody', { position: 5, settings: {
      themes: [{ name: 'Тема', tracks: [{ audio: 'q.mp3', correct: 'Ответ' }] }], topLimit: 2,
    } })
    const gs = previewGameState(fakePack([prior, round]), round, 1, 0, 'bids')
    const bids = previewAnswers(round, 0, 'bids', teams, gs.round_number)
    expect(topFor(gs.melody!, gs.round_number, gs.game_id)?.n).toBe(2)
    expect(topFor(gs.melody!, round.position, gs.game_id)).toBeNull()
    expect(bids).toHaveLength(4)
    for (const a of bids) expect(a).toMatchObject({ game_id: '', round_number: 1, question_ref: 'q-mel-0-0-bid' })
  })
})

describe('previewGameState: four_pics', () => {
  it('qid и phase соответствуют выбранной стадии', () => {
    const round = fakeRound('four_pics', {
      questions: [{ id: 'q1' } as LoadedRound['questions'][number]],
    })
    const pack = fakePack([round])
    const gs = previewGameState(pack, round, 0, 0, 'phase2')
    expect(gs.melody?.rv?.qid).toBe('q1')
    expect(gs.melody?.rv?.phase).toBe(2)
  })
})

describe('Длительность стадий в редакторе', () => {
  it.each([20, 60, 120])('забег и пьедестал используют одну дистанцию %i', courseSec => {
    const round = fakeRound('race', { settings: { courseSec } })
    const pack = fakePack([round])
    const running = previewGameState(pack, round, 0, 0, 'running').melody?.race
    const done = previewGameState(pack, round, 0, 0, 'done').melody?.race
    expect(running).toMatchObject({ stage: 'running', D: courseSec })
    expect(done).toMatchObject({ stage: 'done', D: courseSec, seed: running?.seed })
  })
  it('три попытки получают свои секунды на каждой подсказке и не запускают часы', () => {
    const round = fakeRound('four_pics', { settings: { p1Sec: 28, p2Sec: 17, p3Sec: 8 } })
    const pack = fakePack([round])
    const phases = previewStages(round.mechanic).map(({ key }) =>
      previewGameState(pack, round, 0, 0, key).melody?.rv)
    expect(phases.map(r => r?.phaseSec)).toEqual([28, 17, 8, undefined])
    expect(phases.every(r => !r?.startedAt)).toBe(true)
  })
  it('мелодия использует первый доступный трек, его ставку, настройки времени и множитель', () => {
    const round = fakeRound('melody', { settings: {
      themes: [{ name: 'Пусто', tracks: [] }, { name: 'Музыка', tracks: [{ audio: 'q.mp3', correct: 'Ответ' }] }],
      starCount: 1, starMult: 3, bidSec: 14, answerSec: 23, autoJudge: true,
    } })
    const pack = fakePack([round])
    const at = (stage: string) => previewGameState(pack, round, 0, 0, stage).melody!
    const rows = (stage: string) => previewAnswers(round, 0, stage, previewTeams(), 0)
    const bids = at('bids')
    expect(bids.key).toBe('1-0')
    expect(bids.order).toHaveLength(4)
    expect(rows('bids').every(a => a.question_ref === 'q-mel-1-0-bid')).toBe(true)
    const bid = melodyBidSec(rows('bids'), bids)
    expect(bid).toBeGreaterThan(0)
    expect(at('snippet').snippetSec).toBe(bid)
    for (const [stage, seconds] of [['bidding', 14], ['snippet', bid], ['answering', 23], ['answering-check', 23]] as const) {
      const before = serverNow(), m = at(stage)
      const end = Date.parse(m.deadline!)
      expect(end).toBeGreaterThanOrEqual(before + seconds * 1000)
      expect(end).toBeLessThanOrEqual(serverNow() + seconds * 1000)
      if (stage !== 'bidding') expect(melodyBidSec([], m)).toBe(bid)
    }
    expect(at('answering-check').judge?.key).toBe('1-0')
    expect(rows('answering-check')[0].question_ref).toBe('q-mel-1-0')
    expect(at('reveal')).toMatchObject({ played: ['1-0'], wonPts: 6, wonTeam: bids.order?.[0] })
    expect(at('reveal').deadline).toBeUndefined()
    expect(at('reveal-miss').wonPts).toBe(0)
  })
})

describe('previewGameState: jeopardy', () => {
  it('стадия «плитка открыта» даёт jp.tile === 0', () => {
    const round = fakeRound('jeopardy')
    const pack = fakePack([round])
    const gs = previewGameState(pack, round, 0, 0, 'tile')
    expect(gs.melody?.jp?.tile).toBe(0)
  })

  it('стадия «доска» — плитка закрыта', () => {
    const round = fakeRound('jeopardy')
    const pack = fakePack([round])
    const gs = previewGameState(pack, round, 0, 0, 'board')
    expect(gs.melody?.jp?.tile).toBeNull()
  })
})

describe('previewTeams', () => {
  it('ровно 4 команды по умолчанию (Р2 — без переключателя числа команд)', () => {
    expect(previewTeams()).toHaveLength(4)
  })
})

describe('предпросмотр «Скрэмбла»', () => {
  const q = { id: 'q1', answer: { mode: 'anagram', phrase: 'ПРИВЕТ', order: [1, 0, 3, 2, 5, 4] } }
  const round = fakeRound('anagram', { timer_seconds: 30, settings: { hintIntervalSec: 10 } as never,
    questions: [q] as never })
  const pack = fakePack([round])

  it('стадии: вопрос / подсказки / ответ; на «подсказках» открыты ровно 2 буквы', () => {
    expect(previewStages('anagram').map(x => x.key)).toEqual(['question', 'hints', 'answer'])
    expect(previewGameState(pack, round, 0, 0, 'question').timer_started_at).toBeNull()
    const gs = previewGameState(pack, round, 0, 0, 'hints')
    expect(gs.game_id).toBe('')
    expect(gs.reveal).toBe(false)
    expect(anagramHintsOpen({ nowMs: Date.now(), startedAtIso: gs.timer_started_at,
      intervalSec: 10, timerSec: 30, maxHints: 4 })).toBe(2)
  })

  it('на «ответе» — reveal, таймер истёк, победитель гонки — первая команда за 00:07.482', () => {
    const gs = previewGameState(pack, round, 0, 0, 'answer')
    expect(gs.reveal).toBe(true)
    expect(Date.now() - Date.parse(gs.timer_started_at!)).toBeGreaterThan(30_000)
    const teams = previewTeams()
    const answers = previewAnswers(round, 0, 'answer', teams, gs.round_number)
    expect(anagramWinner(answers, 'ПРИВЕТ')).toBe(teams[0].id)
    const w = answers.find(a => a.team_id === teams[0].id)!
    expect(Math.round(anagramElapsedMs(w, gs.timer_started_at))).toBeGreaterThanOrEqual(7470)
    expect(Math.round(anagramElapsedMs(w, gs.timer_started_at))).toBeLessThanOrEqual(7500)
  })
})

describe('предпросмотр мелодии: разбор без победителя (9.76)', () => {
  it('стадия «Никто не угадал» — экран reveal без команды и без очков', () => {
    expect(previewStages('melody').some(s => s.key === 'reveal-miss')).toBe(true)
    const round = fakeRound('melody', { questions: [{ id: 'q1' } as LoadedRound['questions'][number]] })
    const gs = previewGameState(fakePack([round]), round, 0, 0, 'reveal-miss')
    expect(gs.melody?.stage).toBe('reveal')
    expect(gs.melody?.wonTeam).toBeUndefined()
  })
})
