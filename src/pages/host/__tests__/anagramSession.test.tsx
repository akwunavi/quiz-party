// @vitest-environment jsdom
import { act, type ComponentProps, type ReactNode } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { useTeams } from '../../../hooks/useTeams'
import { AnagramBoard } from '../../rounds/AnagramRound'
import { QuestionSlide } from '../QuestionSlide'

// Оставляем настоящие циклы опроса и реальные кнопки. Считаем запросы,
// а не вызовы хуков при очередном рендере доски.
const io = vi.hoisted(() => ({
  timer: vi.fn(() => ({ left: 30 })),
  teams: vi.fn(async () => [{ id: 'a', name: 'Филины', game_id: 'g', color: '#222' }]),
  answers: vi.fn(async () => [{ team_id: 'a', question_ref: 'q-one', answer_text: 'СОВА',
    is_correct: true, accepted_at: new Date(10000).toISOString() }]),
  shown: vi.fn(async () => ({ data: [{ question_ref: 'q-two', shown_at: new Date(1000).toISOString() }] })),
  reveal: vi.fn(async () => {}), revisit: vi.fn(async () => {}),
}))
vi.mock('../../../lib/transport', () => ({ room: { listTeams: io.teams, listAnswers: io.answers } }))
vi.mock('../../../lib/transport/mode', () => ({ isLocalMode: () => false }))
vi.mock('../../../lib/supabase', () => ({
  supabase: { from: () => ({ select: () => ({ eq: io.shown }) }) },
}))
vi.mock('../../../lib/gameActions', () => ({ revealAnswer: io.reveal, gotoQuestionShown: io.revisit }))
vi.mock('../../../lib/navGuard', () => ({ screenFrom: () => 'current', quietStale: vi.fn() }))
vi.mock('../../../lib/serverClock', () => ({ serverNow: () => 10000 }))
vi.mock('../../../lib/hostNavigation', () => ({}))
vi.mock('../../../lib/media', () => ({ mediaUrl: String }))
vi.mock('../../../forest/config', () => ({ isForestTheme: (theme: string) => theme === 'enchanted_forest' }))
vi.mock('../../../forest/stage3/ScrambleGame', () => ({ ScrambleGame: () => <div data-forest /> }))
vi.mock('../../../forest/useTimer', () => ({ useRealTimer: io.timer }))
vi.mock('../../../forest/util', () => ({ hueOf: String, tcol: String }))
vi.mock('../../../theatre/puzzles', () => ({
  TheatreScramble: ({ rows }: { rows: { name: string }[] }) => <div data-theatre>{rows.map(r => r.name)}</div>,
}))
vi.mock('../../../ny/book/BookTeamCard', () => ({ BookTeamCard: ({ name }: { name: string }) => name }))
vi.mock('../../../ny/book/BookNote', () => ({ BookNoteStatic: () => null }))
vi.mock('../../../hooks/useNameHyphen', () => ({ useNameHyphen: (text: string) => ({ text }) }))
vi.mock('../../../hooks/useFitText', () => ({ useFitText: () => ({ current: null }) }))
vi.mock('../../../components/TeamName', () => ({ TeamName: ({ team }: { team: { name: string } }) => team.name }))
vi.mock('../../../components/screens/ProjectorControls', () => ({
  QuestionNumber: () => null, HostActions: ({ children }: { children: ReactNode }) => <>{children}</>,
}))
vi.mock('../../../components/AudioGate', () => ({ AudioGate: () => null }))
vi.mock('../../../components/PictureGrid', () => ({ PictureGrid: () => null }))
vi.mock('../../../components/AfterRoundNav', () => ({ AfterRoundNav: () => null }))
vi.mock('../../../components/screens/QuestionScreen', () => ({}))
vi.mock('../../rounds/ForestCrossword', () => ({}))
vi.mock('../../../components/Timer', () => ({ Timer: () => null }))
vi.mock('../../../components/QuestionAutomation', () => ({ QuestionAutomation: () => null }))
vi.mock('../QuestionAudio', () => ({ QuestionAudio: () => null }))

function props(theme: string, reveal = false) {
  const q = { id: 'one', question_text: '', media: {}, answer: { mode: 'anagram', phrase: 'СОВА', order: [1, 0, 3, 2] } }
  const round = { mechanic: 'anagram', questions: [q, { ...q, id: 'two' }], title_lines: ['Скрэмбл'],
    timer_seconds: 30, settings: {} }
  return {
    q, round, pack: { theme, rounds: [round] },
    gameState: { game_id: 'g', phase: 'question', round_number: 0, question_index: 0,
      reveal, timer_started_at: new Date(9900).toISOString() },
  } as unknown as Pick<ComponentProps<typeof QuestionSlide>, 'q' | 'round' | 'pack' | 'gameState'>
}

function Projector({ theme, reveal }: { theme: string; reveal?: boolean }) {
  const teams = useTeams('g')
  return <QuestionSlide {...props(theme, reveal)} route="anagram" teams={teams} />
}

const themes = [
  ['classic', '.an-board'], ['ny_book', '.bk-an-board'],
  ['theatre', '[data-theatre]'], ['enchanted_forest', '[data-forest]'],
]
beforeEach(() => {
  vi.clearAllMocks()
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
})

it.each(themes)('%s использует один опрос для доски и кнопок', async (theme, selector) => {
  const { render, el } = mount()
  await render(<Projector theme={theme} />)
  expect(el.querySelector(selector)).toBeTruthy()
  expect(el.textContent).toContain('Филины')
  expect(io.teams).toHaveBeenCalledTimes(1)
  expect(io.answers).toHaveBeenCalledTimes(1)
  expect(io.answers).toHaveBeenCalledWith('g', 0)
  expect(io.shown).toHaveBeenCalledTimes(1)
  const next = () => Array.from(el.querySelectorAll('button')).find(b => b.textContent === 'Дальше →')!.click()
  // Уже все ответили. Защита от двойного нажатия пропускает показ сразу.
  await act(async () => { next() })
  expect(io.reveal).toHaveBeenCalledTimes(1)
  await render(<Projector theme={theme} reveal />)
  await act(async () => { next() })
  expect(io.revisit).toHaveBeenCalledWith(1, 'current')
  await act(async () => { await vi.advanceTimersByTimeAsync(5000) })
  expect(io.teams).toHaveBeenCalledTimes(3)
  expect(io.answers).toHaveBeenCalledTimes(3)
  expect(io.shown).toHaveBeenCalledTimes(2)
  await render(null)
  await act(async () => { await vi.advanceTimersByTimeAsync(5000) })
  expect(io.teams).toHaveBeenCalledTimes(3)
  expect(io.answers).toHaveBeenCalledTimes(3)
  expect(io.shown).toHaveBeenCalledTimes(2)
})

it.each(themes)('%s в редакторе не запрашивает живую игру даже с непустым game_id', async (theme, selector) => {
  const { render, el } = mount()
  const propsForScene = props(theme)
  const teams = [{ id: 'preview', name: 'Пробная команда', game_id: '', color: '#222', icon: null, last_seen_at: null }]
  await render(<AnagramBoard {...propsForScene} roundIdx={0} qIndex={0} qCount={2}
    preview={{ teams, answers: [] }} actionsSlot={<span>Проверка</span>} />)
  expect(el.textContent).toContain(teams[0].name)
  expect(el.querySelector(selector)).toBeTruthy()
  if (theme === 'enchanted_forest') expect(io.timer).toHaveBeenLastCalledWith(expect.any(String), 30, false)
  expect(el.textContent).toContain('Проверка')
  const paper = { ...propsForScene.pack, settings: { play_mode: 'paper' as const } }
  await render(<AnagramBoard {...propsForScene} pack={paper} roundIdx={0} qIndex={0} qCount={2}
    preview={{ teams, answers: [] }} />)
  expect(el.textContent).not.toContain(teams[0].name)
  await act(async () => { await vi.advanceTimersByTimeAsync(5000) })
  expect(io.teams).not.toHaveBeenCalled()
  expect(io.answers).not.toHaveBeenCalled()
  expect(io.shown).not.toHaveBeenCalled()
})

it('отдельная доска по-прежнему получает команды и показывает свой слот управления', async () => {
  const { render, el } = mount()
  await render(<AnagramBoard {...props('classic')} roundIdx={0} qIndex={0} qCount={2}
    actionsSlot={<span>Проверка</span>} />)
  expect(el.textContent).toContain('Филины')
  expect(el.textContent).toContain('Проверка')
  expect(io.teams).toHaveBeenCalledTimes(1)
  expect(io.answers).toHaveBeenCalledTimes(1)
  expect(io.shown).toHaveBeenCalledTimes(1)
})

it('в бумажном режиме раннее раскрытие защищено даже при ответах в базе', async () => {
  const { render, el } = mount()
  const slide = props('theatre')
  const pack = { ...slide.pack, settings: { ...slide.pack.settings, play_mode: 'paper' as const } }
  await render(<QuestionSlide {...slide} pack={pack} route="anagram" teams={[
    { id: 'a', name: 'Филины', game_id: 'g', color: '#222', icon: null, last_seen_at: null },
  ]} />)
  expect(el.textContent).not.toContain('Филины')
  const next = Array.from(el.querySelectorAll('button')).find(b => b.textContent === 'Дальше →')!
  await act(async () => { next.click() })
  expect(io.reveal).not.toHaveBeenCalled()
  expect(el.textContent).toContain('Вопрос только что открыт')
})
