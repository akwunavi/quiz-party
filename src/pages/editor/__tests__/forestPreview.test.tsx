// @vitest-environment jsdom
import { act, type ComponentProps, type ReactNode } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { PreviewPlayback } from '../../../components/previewPlayback'
import { QuestionPreview } from '../QuestionPreview'
import type { Answer, GameState, Question } from '../../../types/quiz'

// Проверяем весь путь от выбора механики до свойств сцены. Вместо отрисовки
// графики проверяем её входные данные. Опрос, звук и запись недопустимы.
const io = vi.hoisted(() => ({ live: vi.fn(), play: vi.fn(), write: vi.fn(), saving: false }))
vi.mock('../../../lib/supabase', () => ({ supabase: {} }))
vi.mock('../../../lib/transport', () => ({ room: { patchAnswer: io.write } }))
vi.mock('../../../lib/audioSource', () => ({ playSynced: io.play, createAudio: io.play }))
vi.mock('../../../lib/media', () => ({ mediaUrl: String }))
vi.mock('../../../lib/jeopardyActions', () => ({}))
vi.mock('../../../lib/gameActions', () => ({}))
vi.mock('../../../lib/hostNavigation', () => ({ backFromReview: () => null }))
vi.mock('../../../lib/afterRound', () => ({ afterRoundPlan: () => ({ button: 'К итогам' }) }))
vi.mock('../../../lib/revealActions', () => ({ saveReveal: io.write, clearReveal: io.write }))
vi.mock('../../../hooks/useTeams', () => ({ useTeams: (id: string | null) => { if (id) io.live(); return [] } }))
vi.mock('../../../hooks/useAnswers', () => ({ useAnswers: (id: string | null) => { if (id) io.live(); return [] } }))
vi.mock('../../../hooks/useScrambleReveal', () => ({ useScrambleReveal: String }))
vi.mock('../../../components/AfterRoundNav', () => ({ AfterRoundNav: () => <button>Переход</button> }))
vi.mock('../../../components/ManualLayout', () => ({}))
vi.mock('../../../components/screens/QuestionScreen', () => ({ displayAnswer: () => 'Ответ' }))
vi.mock('../../rounds/ForestAnswers', () => ({ ForestAnswers: () => <div data-review="forest" /> }))
vi.mock('../../rounds/ForestCrossword', () => ({
  crosswordGridOf: () => ({}), ForestCrosswordAnswers: () => <div data-review="forest-crossword" />,
}))
vi.mock('../../../theatre/puzzles', () => ({
  TheatrePuzzleAnswers: () => <div data-review="theatre-puzzle" />,
}))
vi.mock('../../../components/screens/AnswerScreen', () => ({
  TheatreAnswerStage: ({ video }: { video?: ReactNode }) => <div data-review="theatre">{video}</div>,
  AnswerScreen: ({ rows, roundIdx }: { rows: Answer[]; roundIdx: number }) =>
    <div data-review="standard" data-round={roundIdx} data-rows={rows.filter(a => a.round_number === roundIdx).length} />,
}))
vi.mock('../../../components/Timer', () => ({}))
vi.mock('../../../components/ThemeLayer', () => ({
  ThemeLayer: ({ children, isProjector }: { children: ReactNode; isProjector: boolean }) =>
    <PreviewPlayback.Consumer>{silent =>
      <section data-projector={isProjector} data-silent={silent}>{children}</section>
    }</PreviewPlayback.Consumer>,
}))
vi.mock('../../../forest/stage1/common', () => ({ useEntrance: () => ({ root: { current: null } }) }))
vi.mock('../../../forest/stage2/Jeopardy', () => ({
  JeopardyScene: ({ children, view, onTile }: { children: ReactNode; view: string; onTile?: unknown }) =>
    <div data-forest-jp={view} data-active={!!onTile}>{children}</div>,
  jpSelPos: () => ({ x: 0, y: 0 }), JpPanel: () => <span data-panel />, JpVessel: () => null,
  JP_NOTE: '',
}))
vi.mock('../../../forest/rounds/ForestRounds', () => ({
  ForestBlitz: ({ question }: { question: () => { text: string } }) => <div data-blitz="forest">{question().text}</div>,
  ForestReveal: ({ phase, phaseSec, startedAt, answers }: {
    phase: string | number; phaseSec: number; startedAt: string | null; answers: unknown[]
  }) => <div data-phase={phase} data-seconds={phaseSec} data-running={!!startedAt} data-rows={answers.length} />,
}))
vi.mock('../../../theatre/speed/Speed', () => ({
  TheatreBlitz: ({ question }: { question: () => { text: string } }) => <div data-blitz="theatre">{question().text}</div>,
}))
vi.mock('../../../theatre/Stage', () => ({}))
vi.mock('../../../theatre/Question', () => ({}))
vi.mock('../../../theatre/boards/Board', () => ({}))
vi.mock('../../rounds/BlitzRound', () => ({
  BlitzBoard: ({ book, questionText }: { book: boolean; questionText: string }) =>
    <div data-blitz={book ? 'book' : 'classic'}>{questionText}</div>,
}))
vi.mock('../useLayoutEdit', () => ({
  useLayoutEdit: ({ q, round }: { q?: Question; round: { mechanic: string } }) =>
    ({ saving: io.saving, open: round.mechanic === 'standard', screen: 'answer', qView: q }),
}))
vi.mock('../../rounds/SprintRound', () => ({}))
vi.mock('../../rounds/MelodyRound', () => ({}))
vi.mock('../../rounds/RaceRound', () => ({
  RaceBoard: ({ preview, gameState }: { preview: { answers: Answer[] }; gameState: GameState }) =>
    <div data-round={gameState.round_number}
      data-rows={preview.answers.filter(a => a.question_ref === 'q-race-' + gameState.round_number).length} />,
}))
vi.mock('../../rounds/AnagramRound', () => ({}))
vi.mock('../../rounds/DuelRound', () => ({}))
vi.mock('../../rounds/MazeRound', () => ({}))
vi.mock('../../host/QuestionFrame', () => ({}))
vi.mock('../../wager/Wager', () => ({}))
vi.mock('../../wager/WagerPrompt', () => ({}))
vi.mock('../../../lib/audioKeepAlive', () => ({ projectorContext: io.play }))
vi.mock('../../../lib/spyActions', () => ({ changeSpy: io.write }))

beforeEach(() => {
  vi.clearAllMocks()
  io.saving = false
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
})

async function preview(mechanic: string, theme = 'enchanted_forest', paper = false, gap = false, probe?: string) {
  const view = mount()
  const round = {
    id: 'r', position: gap ? 5 : 0, title_lines: ['Вопросы'], mechanic,
    settings: { themes: [{ name: 'Тема', tiles: [{ value: 10, audio: 'q.mp3', correct: 'Ответ' }] }], p2Sec: 17 },
    questions: [{ id: 'q', question_text: 'Вопрос', media: {}, service: {}, answer: { mode: 'crossword_word', word: 'ЛЕС' } }],
  }
  const props = {
    round, pack: { id: 'p', theme, rounds: gap ? [{ ...round, id: 'previous', position: 0 }, round] : [round], settings: { play_mode: paper ? 'paper' : 'phones' } },
    qIndex: 0, onClose: vi.fn(), probe,
  } as unknown as ComponentProps<typeof QuestionPreview>
  if (mechanic === 'spy') props.round.settings = { discussionSec: 37, spyPoints: 1 }
  if (mechanic === 'blitz') {
    round.questions.push({ ...round.questions[0], id: 'q2', question_text: 'Второй вопрос' })
    props.qIndex = 1
  }
  if (probe === 'review-answer') {
    const q = props.round.questions[0]
    if (mechanic !== 'crossword') q.answer = { mode: 'free_text', correct: 'Лес', display: 'Лес' }
    q.media = { hidden: true, question: ['example.mp4'], answer: ['answer.mp3'] }
  }
  await view.render(<QuestionPreview {...props} />)
  const scene = view.el.querySelector<HTMLElement>('[data-projector=true]')!
  expect(scene.dataset.silent).toBe('true')
  const stage = async (index: number) => {
    act(() => view.el.querySelectorAll<HTMLButtonElement>('.pv-stage')[index].click())
    await act(async () => { await vi.advanceTimersByTimeAsync(3000) })
  }
  return { ...view, scene, stage, close: props.onClose }
}

it.each(['race', 'standard'])('после удаления соседнего раунда все ответы видны в %s', async mechanic => {
  const { scene } = await preview(mechanic, 'classic', false, true)
  expect(scene.querySelector('[data-round="1"][data-rows="4"]')).not.toBeNull()
})

it('своя игра от доски до ответа не запускает звук, оценивание и навигацию', async () => {
  const { scene, stage, render } = await preview('jeopardy')
  expect(scene.querySelector('[data-forest-jp="board"][data-active=false]')).not.toBeNull()
  expect(scene.querySelector('button')).toBeNull()
  await stage(1)
  expect(scene.querySelector('[data-forest-jp="question"] [data-panel]')).not.toBeNull()
  await stage(2)
  expect(scene.querySelector('[data-forest-jp="reveal"] [data-panel]')).not.toBeNull()
  expect(scene.querySelector('button')).toBeNull()
  await render(null)
  expect(io.play).not.toHaveBeenCalled()
  expect(io.live).not.toHaveBeenCalled()
  expect(io.write).not.toHaveBeenCalled()
})

it.each([true, false])('три попытки сохраняют фазы без автозапуска, игра на бумаге %s', async paper => {
  const { scene, stage, render } = await preview('four_pics', 'enchanted_forest', paper)
  await stage(1)
  expect(scene.querySelector('[data-phase="2"][data-seconds="17"][data-running=false]')).not.toBeNull()
  await stage(3)
  expect(scene.querySelector('[data-phase="review"]')?.getAttribute('data-rows')).toBe(paper ? '0' : '4')
  expect(scene.querySelector('button')).toBeNull()
  await render(null)
  expect(io.play).not.toHaveBeenCalled()
  expect(io.write).not.toHaveBeenCalled()
})

it.each([
  ['enchanted_forest', 'forest'], ['theatre', 'theatre'], ['ny_book', 'book'], ['classic', 'classic'],
])('блиц %s открывает свою сцену, во время записи раскладки закрытие недоступно', async (theme, expected) => {
  io.saving = true
  const { el, scene, close } = await preview('blitz', theme)
  expect(scene.querySelector('[data-blitz]')?.getAttribute('data-blitz')).toBe(expected)
  expect(scene.querySelector('[data-blitz]')?.textContent).toBe('Второй вопрос')
  act(() => el.querySelector<HTMLButtonElement>('.pv-close')!.click())
  expect(close).not.toHaveBeenCalled()
})

it.each([
  ['classic', 'standard', 'standard'],
  ['ny_book', 'standard', 'standard'],
  ['theatre', 'standard', 'theatre'],
  ['theatre', 'crossword', 'theatre-puzzle'],
  ['enchanted_forest', 'standard', 'forest'],
  ['enchanted_forest', 'crossword', 'forest-crossword'],
])('замер разбора %s %s использует сцену игры без опроса и воспроизведения', async (theme, mechanic, expected) => {
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
  const { el, scene, render } = await preview(mechanic, theme, false, false, 'review-answer')
  expect(scene.querySelector('[data-review]')?.getAttribute('data-review')).toBe(expected)
  expect(el.querySelector('.pv-stage, .pv-stages, .pv-close')).toBeNull()
  if (expected === 'theatre') expect(scene.querySelector('video')?.muted).toBe(true)
  await act(async () => { await vi.advanceTimersByTimeAsync(12000) })
  await render(null)
  expect(play).not.toHaveBeenCalled()
  expect(io.play).not.toHaveBeenCalled()
  expect(io.live).not.toHaveBeenCalled()
  expect(io.write).not.toHaveBeenCalled()
})

it('замер второй подсказки запускает указанную стадию без панели и без старта часов', async () => {
  const { el, scene } = await preview('four_pics', 'enchanted_forest', false, false, 'phase2')
  expect(scene.querySelector('[data-phase="2"][data-seconds="17"][data-running=false]')).not.toBeNull()
  expect(el.querySelector('.pv-stage, .pv-stages, .pv-close')).toBeNull()
})

it('«Шпион» показывает настроенное время обсуждения без звука и запуска раунда', async () => {
  const { scene, render } = await preview('spy', 'theatre', false, false, 'talk')
  expect(scene.querySelector('.spy-number')?.textContent).toBe('37 сек')
  await render(null)
  expect(io.live).not.toHaveBeenCalled()
  expect(io.play).not.toHaveBeenCalled()
  expect(io.write).not.toHaveBeenCalled()
})
