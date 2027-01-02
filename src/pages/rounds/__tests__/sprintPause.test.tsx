// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { LoadedPack, LoadedRound } from '../../../lib/packLoader'
import type { PreviewCtx } from '../../../lib/previewState'
import type { GameState } from '../../../types/quiz'
import { SprintBoard } from '../SprintRound'

const room = vi.hoisted(() => ({ readSession: vi.fn(), casSession: vi.fn(), patchSession: vi.fn() }))
vi.mock('../../../lib/room', () => ({ getRoomId: () => '1' }))
vi.mock('../../../lib/transport', () => ({ room }))
vi.mock('../../../lib/gameActions', () => ({ gotoAnswers: vi.fn() }))
vi.mock('../../../lib/audioSource', () => ({ createAudio: vi.fn() }))
vi.mock('../../../lib/media', () => ({ lenClass: () => '', mediaUrl: (s: string) => s }))
vi.mock('../../../forest/config', () => ({ isForestTheme: (theme: string) => theme === 'enchanted_forest' }))
vi.mock('../../../theatre/speed/Speed', () => ({ TheatreSprintBoard: () => null }))
vi.mock('../../../forest/rounds/ForestRounds', () => ({ ForestSprintBoard: ({ startedAt }: { startedAt: string | null }) => startedAt === null ? 'Поляна' : 'Идёт отсчёт' }))

const start = Date.parse('2026-02-01T10:00:00Z')
const game: GameState = {
  id: 1, updated_at: new Date(start).toISOString(), completed_rounds: [],
  game_id: 'g', pack_id: 'p', phase: 'question', round_number: 1, question_index: 0,
  state_rev: 5, paused_at: null, pause_ms: 0, reveal: false, timer_started_at: null,
}
const round: LoadedRound = { id: 'r', pack_id: 'p', position: 1, mechanic: 'sprint', title_lines: ['120 секунд'], questions: [],
  settings: { startDelaySec: 5 }, timer_seconds: 120, rules: [], rules_audio: null, off_scoreboard: false,
  answers_reveal: 'after_round', meta_line_override: null, status: 'ready' }

function board(gs: GameState, paper = false, preview?: PreviewCtx, theme: LoadedPack['theme'] = 'classic') {
  const pack: LoadedPack = { id: 'p', name: 'Пакет', status: 'active', theme, rounds: [round],
    created_at: game.updated_at, updated_at: game.updated_at,
    settings: { play_mode: paper ? 'paper' : 'phones' } }
  return <SprintBoard pack={pack} round={round} gameState={gs} timerNode={null} preview={preview} />
}
const advance = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms) })

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(start)
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
  room.readSession.mockReset().mockResolvedValue(game)
  room.patchSession.mockReset()
  room.casSession.mockReset().mockResolvedValue({ ok: true })
})

it('после паузы на третьей секунде до старта остаются две, запуск один по свежей версии', async () => {
  const { render, el } = mount()
  await render(board(game))
  await advance(3000)
  await render(null)
  await advance(30000)
  expect(room.readSession).not.toHaveBeenCalled()
  const resumed = { ...game, pause_ms: 30000, state_rev: 7 }
  room.readSession.mockResolvedValue(resumed)
  await render(board(resumed))
  expect(el.querySelector('.sprint-pre-num')?.textContent).toBe('2')
  await advance(1999)
  expect(room.casSession).not.toHaveBeenCalled()
  await advance(1)
  expect(room.casSession).toHaveBeenCalledOnce()
  expect(room.casSession).toHaveBeenCalledWith('1', 7, { timer_started_at: new Date(start + 35000).toISOString() })
  expect(room.patchSession).not.toHaveBeenCalled()
})

it.each([
  { paused_at: new Date(start + 4000).toISOString(), state_rev: 6 },
  { pause_ms: 30000, state_rev: 7 },
  { timer_started_at: new Date(start + 3000).toISOString(), state_rev: 6 },
  { round_number: 2, state_rev: 6 },
])('проектор ещё не заметил смену состояния $state_rev, таймер не перезаписывается', async change => {
  const { render } = mount()
  room.readSession.mockResolvedValue({ ...game, ...change })
  await render(board(game))
  await advance(9000)
  expect(room.readSession).toHaveBeenCalledOnce()
  expect(room.patchSession).not.toHaveBeenCalled()
  expect(room.casSession).not.toHaveBeenCalled()
})

it('после конфликта на записи не посылает старое время с новой ревизией', async () => {
  const { render } = mount()
  room.casSession.mockResolvedValueOnce({ ok: false, current: { ...game, pause_ms: 800, state_rev: 7 } })
  await render(board(game))
  await advance(9000)
  expect(room.casSession).toHaveBeenCalledOnce()
  expect(room.patchSession).not.toHaveBeenCalled()
})

it('не запускает таймер в бумажном режиме и предпросмотре', async () => {
  const { render } = mount()
  await render(board(game, true))
  await advance(6000)
  await render(board(game, false, {} as PreviewCtx))
  await advance(6000)
  expect(room.readSession).not.toHaveBeenCalled()
  expect(room.casSession).not.toHaveBeenCalled()
  expect(room.patchSession).not.toHaveBeenCalled()
})

it('лесной предпросмотр показывает поляну без отсчёта и записи в игру', async () => {
  const { render, el } = mount()
  await render(board({ ...game, timer_started_at: game.updated_at }, false, {} as PreviewCtx, 'enchanted_forest'))
  expect(el.textContent).toBe('Поляна')
  await advance(130000)
  expect(room.readSession).not.toHaveBeenCalled()
  expect(room.casSession).not.toHaveBeenCalled()
  expect(room.patchSession).not.toHaveBeenCalled()
})
