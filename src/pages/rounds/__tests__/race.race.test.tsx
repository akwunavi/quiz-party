// @vitest-environment jsdom
import { act, type ComponentProps } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { RaceBoard } from '../RaceRound'

const io = vi.hoisted(() => ({
  answers: [] as unknown[], read: vi.fn(), write: vi.fn(), finish: vi.fn(),
}))
vi.mock('../../../lib/transport', () => ({ room: { listAnswers: io.read, upsertAnswers: io.write } }))
vi.mock('../../../lib/raceActions', () => ({ finishRace: io.finish }))
vi.mock('../../../components/BulldogStage', () => ({ BulldogStage: () => null }))
vi.mock('../../../components/AfterRoundNav', () => ({ AfterRoundNav: () => null }))
vi.mock('../../../hooks/useTeams', () => ({ useTeams: () => [] }))
vi.mock('../../../hooks/useAnswers', () => ({ useAnswers: () => io.answers }))
vi.mock('../../../lib/bulldog/engine', () => ({ raceFor: () => ({ end: 30, places: [0,1,2,3,4] }) }))
vi.mock('../../../lib/media', () => ({ mediaUrl: String }))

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
