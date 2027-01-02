// @vitest-environment jsdom
import { act, type ComponentProps } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { RaceBoard } from '../RaceRound'
import type { StageInput } from '../../../lib/bulldog/stage'
import { T } from '../../../lib/bulldog/config'

const io = vi.hoisted(() => ({
  answers: [] as unknown[], read: vi.fn(), write: vi.fn(), finish: vi.fn(), play: vi.fn(), stop: vi.fn(),
}))
vi.mock('../../../lib/transport', () => ({ room: { listAnswers: io.read, upsertAnswers: io.write } }))
vi.mock('../../../lib/raceActions', () => ({ finishRace: io.finish }))
vi.mock('../../../components/BulldogStage', () => ({
  BulldogStage: ({ input }: { input: StageInput }) =>
    <canvas data-arena={input.arena?.arenaId} data-time={input.frozenElapsed} />,
}))
vi.mock('../../../components/AfterRoundNav', () => ({ AfterRoundNav: () => null }))
vi.mock('../../../hooks/useTeams', () => ({ useTeams: () => [] }))
vi.mock('../../../hooks/useAnswers', () => ({ useAnswers: () => io.answers }))
vi.mock('../../../lib/bulldog/engine', () => ({ raceFor: () => ({ end: 30, places: [0,1,2,3,4] }) }))
vi.mock('../../../lib/media', () => ({ mediaUrl: String }))
vi.mock('../../../lib/bulldog/raceMusic', () => ({
  createRaceMusic: () => ({
    status: () => 'ready', reason: () => '', onChange: () => () => {},
    playAt: io.play, stop: io.stop, destroy: () => {},
  }),
}))

const tick = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms) })
async function setup() {
  vi.useFakeTimers()
  vi.resetAllMocks()
  io.answers = []
  const bet = { team_id: 'a', game_id: 'g', round_number: 0, question_ref: 'q-race-0', answer_text: '1' }
  io.read.mockResolvedValue([bet])
  const view = mount()
  const props = {
    pack: { settings: {} }, round: { settings: {}, title_lines: ['Гонка'] },
    gameState: { game_id: 'g', round_number: 0, phase: 'question',
      melody: { race: { seed: 1, D: 30, stage: 'running', startedAt: new Date(0).toISOString(), noMusic: true } } },
  } as unknown as ComponentProps<typeof RaceBoard>
  await view.render(<RaceBoard {...props} />)
  return {
    leave: () => view.render(null),
    poll: (seed: number) => view.render(<RaceBoard {...props} gameState={{
      ...props.gameState, state_rev: 5, melody: { race: { ...props.gameState.melody?.race, seed } },
    }} />),
    load: () => { io.answers = [bet]; return view.render(<RaceBoard {...props} />) },
  }
}
it('ждёт загрузки после перезапуска, сверяет ставку и пишет пять очков', async () => {
  const view = await setup()
  await tick(2000)
  expect(io.finish).not.toHaveBeenCalled()
  expect(io.read).not.toHaveBeenCalled()
  await view.load()
  expect(io.write).toHaveBeenCalledWith([expect.objectContaining({ stake: 5, team_id: 'a' })])
  expect(io.finish).toHaveBeenCalledTimes(1)
})
it('два отказа записи, финиш только после третьей попытки', async () => {
  const view = await setup()
  io.write.mockRejectedValueOnce(Error()).mockRejectedValueOnce(Error())
  await view.load()
  await tick(1499)
  expect(io.finish).not.toHaveBeenCalled()
  await tick(1)
  expect(io.write).toHaveBeenCalledTimes(3)
  expect(io.finish).toHaveBeenCalledTimes(1)
})
it('уход во время ожидания отменяет следующую попытку и запись финиша', async () => {
  const view = await setup()
  io.write.mockRejectedValueOnce(Error())
  await view.load()
  await view.leave()
  await tick(4000)
  expect(io.write).toHaveBeenCalledTimes(1)
  expect(io.finish).not.toHaveBeenCalled()
})

it('после паузы продолжает только ранее запланированную музыку той же гонки', async () => {
  vi.useFakeTimers()
  vi.resetAllMocks()
  io.play.mockReturnValue(true)
  const view = mount()
  const origin = Date.now()
  const render = (pause: number, seed = 12, noMusic = false) => {
    const props = {
      pack: { settings: {} }, round: { settings: { race_music: 'music' }, title_lines: ['Гонка'] },
      gameState: { game_id: 'g', round_number: 0, phase: 'question', pause_ms: pause,
        melody: { race: { seed, D: 30, stage: 'running', startedAt: new Date(origin + pause).toISOString(), noMusic } } },
    } as unknown as ComponentProps<typeof RaceBoard>
    return view.render(<RaceBoard {...props} />)
  }
  const start = origin + (T.transition + T.countdown) * 1000
  await render(0)
  expect(io.play).toHaveBeenLastCalledWith(start)
  await tick(start - origin + 3000)
  await view.render(null)
  expect(io.stop).toHaveBeenCalledTimes(1)
  await tick(5000)
  await render(5000)
  expect(io.play).toHaveBeenLastCalledWith(start + 5000, start + 35000)
  // Вторую паузу проектор пропустил между опросами.
  await tick(300)
  await render(5300)
  expect(io.play).toHaveBeenLastCalledWith(start + 5300, start + 35300)
  await render(6000, 13)
  expect(io.play).toHaveBeenLastCalledWith(start + 6000)
  await render(7000, 13, true)
  expect(io.play).toHaveBeenCalledTimes(4)
})

it('долгое чтение ставок переживает опрос, но после смены сида не пишет старые баллы', async () => {
  const view = await setup()
  let complete!: () => void
  io.read.mockImplementationOnce(() => new Promise(resolve => {
    complete = () => resolve([{ team_id: 'old', game_id: 'g', round_number: 0,
      question_ref: 'q-race-0', answer_text: '1' }])
  }))
  await view.load()
  await tick(2000)
  await view.poll(1)
  expect(io.read).toHaveBeenCalledOnce()
  await view.poll(2)
  await act(async () => { complete() })
  expect(io.read).toHaveBeenCalledTimes(2)
  expect(io.write).toHaveBeenCalledOnce()
  expect(io.write.mock.calls[0][0][0].team_id).toBe('a')
  expect(io.finish).toHaveBeenCalledOnce()
  expect(io.finish.mock.calls[0][1]).toBe(2)
})

it('Театр на проекторе и в просмотре использует одну сцену и уважает явный выбор зимней арены', async () => {
  const view = mount()
  const render = async (theme: string, preview: boolean, arenaId?: string) => {
    const props = {
      pack: { theme, settings: {} }, round: { settings: { arenaId }, title_lines: ['Гонка'] },
      gameState: { game_id: 'g', round_number: 0, phase: 'question', paused_at: new Date(16000).toISOString(),
        melody: { race: { seed: 328, D: 42, stage: 'running', startedAt: new Date(0).toISOString(), noMusic: true } } },
      preview: preview ? { teams: [], answers: [] } : undefined,
    } as unknown as ComponentProps<typeof RaceBoard>
    await view.render(<RaceBoard {...props} />)
    return view.el.querySelector('canvas')!.dataset
  }
  expect((await render('theatre', false)).arena).toBe('theatre')
  expect(view.el.querySelector('.race-theatre canvas')?.getAttribute('data-time')).toBe('16')
  expect((await render('theatre', true)).arena).toBe('theatre')
  expect((await render('theatre', false, 'winter')).arena).toBe('winter')
  expect((await render('ny_book', false)).arena).toBe('night')
  expect(view.el.querySelector('.race-theatre')).toBeNull()
})
