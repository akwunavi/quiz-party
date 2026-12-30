// @vitest-environment jsdom
import { act, type ComponentProps, type ReactNode } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import type { MechanicKey } from '../../../types/quiz'
import { QuestionPhase } from '../QuestionPhase'
import { QuestionFrame } from '../QuestionFrame'
import { previewSelection } from '../../../lib/previewState'

// Проверяется реальный выбор экрана и состав его слотов. Сами доски не
// загружают медиа и не открывают игру на сервере.
type Slots = { effectsSlot: ReactNode; timerSlot?: ReactNode; actionsSlot?: ReactNode }
vi.mock('../../../lib/hostNavigation', () => ({ backToTitle: vi.fn(), afterLastQuestion: vi.fn() }))
vi.mock('../../../lib/navGuard', () => ({}))
vi.mock('../../../lib/gameActions', () => ({}))
vi.mock('../../../lib/serverClock', () => ({ serverNow: () => 10000 }))
vi.mock('../../../forest/config', () => ({ isForestTheme: (theme: string) => theme === 'enchanted_forest' }))
vi.mock('../../../components/screens/ProjectorControls', () => ({
  HostActions: ({ children }: { children: ReactNode }) => <>{children}</>,
}))
vi.mock('../../../components/screens/QuestionScreen', () => ({
  QuestionScreen: (s: Slots) => <>Обычный{s.effectsSlot}{s.timerSlot}{s.actionsSlot}</>,
}))
vi.mock('../../../components/Timer', () => ({ Timer: () => 'Таймер' }))
vi.mock('../QuestionAudio', () => ({
  QuestionAudio: ({ manual }: { manual: boolean }) => manual ? 'Вручную' : 'Автозвук',
}))
vi.mock('../../../components/QuestionAutomation', () => ({
  QuestionAutomation: ({ reveal, advance }: { reveal: boolean; advance: number }) =>
    <span>{reveal ? 'Раскрыть' : 'Ждать'}+{advance}</span>,
}))
vi.mock('../../../theatre/puzzles', () => ({
  TheatrePuzzleQuestion: (s: Slots) => <>Театр{s.effectsSlot}{s.actionsSlot}</>,
}))
vi.mock('../../rounds/ForestCrossword', () => ({
  ForestCrosswordQuestion: (s: Slots) => <>Лес{s.effectsSlot}{s.actionsSlot}</>,
  crosswordGridOf: (round: { grid?: boolean }) => round.grid !== false,
}))
vi.mock('../AnagramActions', () => ({ AnagramNav: () => 'Скрэмбл' }))
vi.mock('../../rounds/AnagramRound', () => ({
  AnagramBoard: (s: ComponentProps<typeof import('../../rounds/AnagramRound').AnagramBoard>) =>
    <>{s.renderActions?.({ teams: [], answers: [], shown: new Map() })}{s.timerSlot}{s.effectsSlot}</>,
}))
vi.mock('../../rounds/SprintRound', () => ({
  SprintBoard: ({ timerNode }: { timerNode: ReactNode }) => <>Спринт{timerNode}</>,
}))
vi.mock('../../rounds/BlitzScreen', () => ({ BlitzScreen: () => 'Блиц' }))
vi.mock('../../rounds/MelodyRound', () => ({ MelodyBoard: () => 'Мелодия' }))
vi.mock('../../rounds/JeopardyRound', () => ({ JeopardyBoard: () => 'Табло' }))
vi.mock('../../rounds/RaceRound', () => ({ RaceBoard: () => 'Забег' }))
vi.mock('../../rounds/RevealRound', () => ({ RevealBoard: () => 'Попытки' }))
vi.mock('../../rounds/DuelRound', () => ({ DuelBoard: () => 'Дуэль' }))
vi.mock('../../rounds/MazeRound', () => ({ MazeBoard: () => 'Лабиринт' }))
vi.mock('../../wager/Wager', () => ({ WagerBoard: () => 'Тема' }))
vi.mock('../../spy/SpyBoard', () => ({ SpyBoard: () => 'Шпион' }))

function show(mechanic: MechanicKey, options: {
  theme?: string; paper?: boolean; empty?: boolean; reveal?: boolean; timer?: boolean; mode?: string
} = {}) {
  const q = { id: 'one', answer: { mode: options.mode ?? 'text' } }
  const props = {
    gameState: { game_id: 'g', phase: 'question', round_number: 0, question_index: 0,
      reveal: !!options.reveal, timer_started_at: options.timer ? new Date(5000).toISOString() : null },
    teams: [], pack: { theme: options.theme ?? 'classic', settings: { play_mode: options.paper ? 'paper' : 'phones' } },
    round: { id: 'r', mechanic, settings: { autoAdvanceSec: 5 }, timer_seconds: 30,
      questions: options.empty ? [] : [q, { ...q, id: 'two' }] },
  } as unknown as ComponentProps<typeof QuestionPhase>
  return <QuestionPhase {...props} />
}

const cases = {
  standard: 'Обычный', test_stop: 'Обычный', rebus: 'Обычный', thematic_x2: 'Обычный',
  stakes_unique: 'Обычный', stakes_free: 'Обычный', crossword: 'Обычный', anagram: 'Скрэмбл',
  blitz: 'Блиц', sprint: 'Спринт', race: 'Забег', four_pics: 'Попытки', melody: 'Мелодия',
  jeopardy: 'Табло', melody_duel: 'Дуэль', maze: 'Лабиринт', spy: 'Шпион', wager: 'Тема',
} satisfies Record<MechanicKey, string>

it.each(Object.keys(cases) as MechanicKey[])('проектор открывает %s', async mechanic => {
  const { render, el } = mount()
  const expected = cases[mechanic]
  await render(show(mechanic, { empty: expected !== 'Обычный' && mechanic !== 'anagram' }))
  if (mechanic === 'maze' || mechanic === 'melody_duel') {
    await act(async () => { await vi.dynamicImportSettled() })
  }
  expect(el.textContent).toContain(expected)
})

it('при возврате к уже показанному скрэмблу таймер и озвучка не запускаются заново', async () => {
  const { render, el } = mount()
  await render(show('anagram', { reveal: true, timer: true }))
  expect(el.textContent).toBe('СкрэмблТаймерАвтозвукРаскрыть+5')
  await render(show('anagram', { reveal: true }))
  expect(el.textContent).toBe('СкрэмблРаскрыть+5')
})

it('в темах с собственной сценой сохраняются эффекты, бумажный режим и управление', async () => {
  const { render, el } = mount()
  await render(show('crossword', { theme: 'enchanted_forest', paper: true }))
  expect(el.textContent).toContain('ЛесВручнуюЖдать+5')
  expect(el.textContent).toContain('Дальше →')
  await render(show('standard', { theme: 'theatre', mode: 'order' }))
  expect(el.textContent).toContain('ТеатрАвтозвукЖдать+5')
  expect(el.textContent).toContain('Дальше →')
  await render(show('standard', { empty: true }))
  expect(el.textContent).toContain('В этом раунде нет вопросов')
  expect(el.textContent).not.toContain('Автозвук')
})

it('спринт показывает внешний таймер только вне тематических сцен', async () => {
  const { render, el } = mount()
  await render(show('sprint'))
  expect(el.textContent).toContain('СпринтТаймер')
  for (const theme of ['theatre', 'enchanted_forest']) {
    await render(show('sprint', { theme }))
    expect(el.textContent).not.toContain('Таймер')
    expect(el.textContent).toContain('К ответам →')
  }
})

it('предпросмотр использует сцену проектора без команд, звука и автоматического перехода', async () => {
  const { render, el } = mount()
  const q = { id: 'one', answer: { mode: 'crossword_word' } }
  const frame = (theme: string, grid: boolean, afterQuestion = false) => {
    const props = {
      pack: { theme }, q, timerSlot: 'Таймер',
      gameState: { question_index: 0, round_number: 0, reveal: false },
      round: { mechanic: 'crossword', grid, questions: [q], answers_reveal: afterQuestion ? 'after_question' : 'after_round' },
    } as unknown as ComponentProps<typeof QuestionFrame>
    return <QuestionFrame {...props} />
  }
  await render(frame('enchanted_forest', true))
  expect(el.textContent).toBe('Лес← К титулуВремя ответов →')
  await render(frame('theatre', false))
  expect(el.textContent).toBe('ОбычныйТаймер← К титулуВремя ответов →')
  await render(frame('theatre', true, true))
  expect(el.textContent).toBe('Театр← К титулуПоказать ответ')
  const buttons = Array.from(el.querySelectorAll('button'))
  expect(buttons.map(b => b.tabIndex)).toEqual([-1, -1])
  expect(buttons.every(b => b.type === 'button')).toBe(true)
  act(() => buttons.forEach(b => b.click()))
})

it('нумерация не учитывает скрытые вопросы, кроме явно открытого черновика', () => {
  const round = { mechanic: 'standard', questions: [
    { id: 'a', hidden: true }, { id: 'b' }, { id: 'c', hidden: true }, { id: 'd' },
  ] } as unknown as Parameters<typeof previewSelection>[0]
  const visible = previewSelection(round, 3)
  expect(visible.round.questions.map(q => q.id)).toEqual(['b', 'd'])
  expect(visible.qIndex).toBe(1)
  const draft = previewSelection(round, 2)
  expect(draft.round.questions[draft.qIndex].id).toBe('c')
  expect(draft.round.questions).toHaveLength(3)
  expect(round.questions).toHaveLength(4)
})
