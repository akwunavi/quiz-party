// @vitest-environment jsdom
import { act, type ComponentProps } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { navMatches } from '../../../lib/navGuard'
import { RaceBoard } from '../RaceRound'
import { SprintBoard } from '../SprintRound'

const io = vi.hoisted(() => ({ audio: vi.fn(), review: vi.fn(), prep: vi.fn(), open: vi.fn(), begin: vi.fn(), ready: false, stats: { raceReady: true }, empty: [] }))
vi.mock('../../../lib/gameActions', () => ({ gotoAnswers: io.review }))
vi.mock('../../../lib/raceActions', () => ({ reportPrep: io.prep, openRaceBets: io.open, beginRace: io.begin }))
vi.mock('../../../lib/room', () => ({ getRoomId: () => '1' }))
vi.mock('../../../lib/transport', () => ({ room: {} }))
vi.mock('../../../lib/media', () => ({ mediaUrl: String, lenClass: () => '' }))
vi.mock('../../../lib/audioSource', () => ({ createAudio: io.audio }))
vi.mock('../../../lib/serverClock', () => ({ serverNow: () => Date.now() }))
vi.mock('../../../forest/config', () => ({ isForestTheme: () => false }))
vi.mock('../../../theatre/speed/Speed', () => ({ TheatreSprintBoard: () => null }))
vi.mock('../../../forest/rounds/ForestRounds', () => ({ ForestSprintBoard: () => null }))
vi.mock('../../../components/BulldogStage', async () => {
  const { useEffect } = await import('react')
  return { BulldogStage: function MockStage({ onStats }: { onStats: (v: typeof io.stats) => void }) {
    useEffect(() => { if (io.ready) onStats(io.stats) }, [onStats])
    return null
  } }
})
vi.mock('../../../components/AfterRoundNav', () => ({ AfterRoundNav: () => null }))
vi.mock('../../../hooks/useTeams', () => ({ useTeams: () => io.empty }))
vi.mock('../../../hooks/useAnswers', () => ({ useAnswers: () => io.empty }))
vi.mock('../../../hooks/useNow', () => ({ useNow: () => Date.now() }))
vi.mock('../../../lib/bulldog/engine', () => ({ raceFor: () => ({ end: 30, places: [0,1,2,3,4] }) }))

const start = Date.parse('2026-03-01T10:00:00Z')
const iso = (ms: number) => new Date(start + ms).toISOString()
const game = { id: 1, game_id: 'g', pack_id: 'p', phase: 'question' as const, round_number: 1,
  question_index: 0, pause_ms: 0, paused_at: null, reveal: false, timer_started_at: iso(0) }
const tick = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms) })
function sprint(change = {}, seconds = 5, after = 1, paper = false, bg_music?: string) {
  const props = {
    gameState: { ...game, ...change }, timerNode: null,
    pack: { theme: 'classic', settings: { play_mode: paper ? 'paper' : 'phones' } },
    round: { questions: [], settings: { afterTimerSec: after, bg_music }, title_lines: ['Спринт'], timer_seconds: seconds },
  } as unknown as ComponentProps<typeof SprintBoard>
  return <SprintBoard {...props} />
}
function race(rev: number, seed: number | null = 12, game_id = 'g') {
  const props = {
    pack: { settings: {} }, round: { settings: {}, title_lines: ['Гонка'] },
    gameState: { ...game, game_id, timer_started_at: null, state_rev: rev,
      melody: { race: seed == null ? undefined : { seed, stage: 'preparing', D: 30, noMusic: true } } },
  } as unknown as ComponentProps<typeof RaceBoard>
  return <RaceBoard {...props} />
}

let hidden = false
beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(start)
  hidden = false
  vi.spyOn(document, 'hidden', 'get').mockImplementation(() => hidden)
  io.ready = false
  io.open.mockReset().mockResolvedValue('written')
  io.begin.mockReset().mockResolvedValue('written')
  io.review.mockReset().mockResolvedValue(undefined)
  io.prep.mockReset().mockResolvedValue(undefined)
})

it('гонка сообщает статус один раз на забег, после сбоя повторяет со свежим снимком', async () => {
  const { render } = mount()
  io.prep.mockRejectedValueOnce(Error('offline'))
  await render(race(1))
  await tick(2000)
  await render(race(2))
  await tick(2000)
  await render(race(3))
  expect(io.prep).toHaveBeenCalledTimes(2)
  expect(io.prep.mock.calls[1][0].state_rev).toBe(2)
  await render(race(4, 17))
  expect(io.prep).toHaveBeenCalledTimes(3)
  expect(io.prep.mock.calls[2][1]).toBe(17)
})

it.each([false, true])('спринт после старта по серверному времени переходит один раз, бумага %s', async paper => {
  const { render } = mount()
  for (let n = 0; n < 3; n++) {
    await render(sprint({ state_rev: n }, 5, 1, paper))
    await tick(n === 2 ? 1999 : 2000)
  }
  expect(io.review).not.toHaveBeenCalled()
  await tick(1)
  await render(sprint({ state_rev: 4 }, 5, 1, paper))
  await tick(2000)
  expect(io.review).toHaveBeenCalledOnce()
  expect(navMatches({ ...game, timer_started_at: iso(6000) }, io.review.mock.calls[0][2])).toBe(false)
})

it('пауза и повтор убирают старые дедлайны, изменение длительности пересчитывает новый', async () => {
  const { render } = mount()
  await render(sprint())
  await tick(2000)
  await render(sprint({ paused_at: iso(2000) }))
  await tick(7000)
  expect(io.review).not.toHaveBeenCalled()
  await render(sprint({ pause_ms: 7000, timer_started_at: iso(7000) }))
  await tick(2000)
  const repeat = { pause_ms: 7000, timer_started_at: iso(11000) }
  await render(sprint(repeat))
  await tick(1000)
  await render(sprint(repeat, 6, 2))
  await tick(6999)
  expect(io.review).not.toHaveBeenCalled()
  await tick(1)
  expect(io.review).toHaveBeenCalledOnce()
  expect(io.review.mock.calls[0][2]).toMatchObject(repeat)
})

it('скрытый проектор догоняет истёкший таймер при возврате, после ухода нет действий', async () => {
  const { render } = mount()
  hidden = true
  await render(sprint())
  await tick(9000)
  expect(io.review).not.toHaveBeenCalled()
  hidden = false
  document.dispatchEvent(new Event('visibilitychange'))
  await tick(1)
  document.dispatchEvent(new Event('visibilitychange'))
  await tick(1)
  expect(io.review).toHaveBeenCalledOnce()
  await render(sprint({ timer_started_at: iso(9000) }))
  await render(null)
  document.dispatchEvent(new Event('visibilitychange'))
  await tick(8000)
  expect(io.review).toHaveBeenCalledOnce()
})

async function visibility(value: boolean) {
  hidden = value
  await act(async () => { document.dispatchEvent(new Event('visibilitychange')) })
}

it('спринт при скрытии выключает звук, до срока продолжает тот же трек, после срока молчит', async () => {
  const { render } = mount()
  const track = { play: vi.fn().mockResolvedValue(undefined), pause: vi.fn(), currentTime: 0 }
  io.audio.mockReturnValue(track)
  hidden = true
  await render(sprint({}, 5, 1, false, 'intro'))
  expect(track.play).not.toHaveBeenCalled()
  await visibility(false)
  expect(track.play).toHaveBeenCalledOnce()
  await tick(2000)
  track.currentTime = 2
  await visibility(true)
  expect(track.pause).toHaveBeenCalledOnce()
  await visibility(false)
  expect(io.audio).toHaveBeenCalledOnce()
  expect(track.currentTime).toBe(2)
  expect(track.play).toHaveBeenCalledTimes(2)
  await visibility(true)
  await tick(4500)
  await visibility(false)
  await tick(1)
  expect(track.play).toHaveBeenCalledTimes(2)
  expect(io.review).toHaveBeenCalledOnce()
})

it('ставки открываются после возврата, долгий запрос не дублируется, сбой повторяется со свежей версией', async () => {
  const { render } = mount()
  let reject!: () => void
  io.open.mockImplementationOnce(() => new Promise((_, no) => { reject = () => no(Error('offline')) }))
  hidden = true
  await render(race(1, null))
  expect(io.open).not.toHaveBeenCalled()
  await visibility(false)
  await tick(2000)
  await render(race(2, null))
  await visibility(true)
  await visibility(false)
  expect(io.open).toHaveBeenCalledOnce()
  await act(async () => { reject() })
  await tick(1499)
  expect(io.open).toHaveBeenCalledOnce()
  await tick(1)
  expect(io.open).toHaveBeenCalledTimes(2)
  expect(io.open.mock.calls[1][0].state_rev).toBe(2)
})

it('новая игра с тем же сидом стартует, отложенная попытка старой отменяется', async () => {
  const { render } = mount()
  io.ready = true
  io.begin.mockRejectedValueOnce(Error('offline'))
  await render(race(1))
  await tick(500)
  await render(race(2, 12, 'new'))
  await tick(2500)
  await render(race(3, 12, 'new'))
  expect(io.begin.mock.calls.map(([state, seed]) => [state.game_id, seed])).toEqual([['g', 12], ['new', 12]])
  await render(race(4, 18, 'new'))
  expect(io.begin.mock.calls[2][1]).toBe(18)
})
