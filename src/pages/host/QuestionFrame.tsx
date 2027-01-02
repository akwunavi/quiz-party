import type { ReactNode } from 'react'
import type { LoadedPack, LoadedRound } from '../../lib/roundMeta'
import type { GameState, Question } from '../../types/quiz'
import { TheatrePuzzleQuestion } from '../../theatre/puzzles'
import { HostActions } from '../../components/screens/ProjectorControls'
import { isForestTheme } from '../../forest/config'
import { ForestCrosswordQuestion, crosswordGridOf } from '../rounds/ForestCrossword'
import { QuestionScreen } from '../../components/screens/QuestionScreen'
import { serverNow } from '../../lib/serverClock'

type Actions = { back: () => void; reveal: () => void; next: () => void }

// Одинаковые кнопки на проекторе и в редакторе. У макета нет обработчиков,
// поэтому клавиатура и программный клик не могут отправить команду в игру.
export function QuestionButtons({ round, gameState, actions }: {
  round: LoadedRound; gameState: GameState; actions?: Actions
}) {
  const last = gameState.question_index + 1 >= round.questions.length
  const mode = round.answers_reveal ?? 'after_round'
  const frozen = actions ? undefined : { type: 'button' as const, tabIndex: -1 }
  return <HostActions frozen={!actions}>
    <button {...frozen} className="ghost" onClick={actions?.back}>
      {gameState.question_index > 0 ? '← Назад' : '← К титулу'}
    </button>
    {mode === 'after_question' && !gameState.reveal
      ? <button {...frozen} onClick={actions?.reveal}>Показать ответ</button>
      : <button {...frozen} onClick={actions?.next}>
          {!last ? 'Дальше →' : mode === 'after_round' ? 'Время ответов →' : 'К ответам →'}
        </button>}
  </HostActions>
}

/** Только представление вопроса. В редактор не передаём автоматику и управление игрой. */
export function QuestionFrame({ pack, round, q, gameState, timerSlot, effectsSlot, actions }: {
  pack: LoadedPack; round: LoadedRound; q: Question; gameState: GameState
  timerSlot: ReactNode; effectsSlot?: ReactNode; actions?: Actions
}) {
  const timeLow = !!gameState.timer_started_at &&
    (serverNow() - new Date(gameState.timer_started_at).getTime()) / 1000 > round.timer_seconds - 10
  const actionsSlot = <QuestionButtons round={round} gameState={gameState} actions={actions} />
  if (pack.theme === 'theatre' && (q.answer.mode === 'order' || q.answer.mode === 'match' ||
    (round.mechanic === 'crossword' && crosswordGridOf(round)))) {
    return <TheatrePuzzleQuestion key={q.id} pack={pack} round={round} q={q} qIndex={gameState.question_index}
      qCount={round.questions.length} gameState={gameState} effectsSlot={effectsSlot} actionsSlot={actionsSlot} />
  }

  if (round.mechanic === 'crossword' && isForestTheme(pack.theme) && crosswordGridOf(round)) {
    return <ForestCrosswordQuestion key={q.id} pack={pack} round={round} q={q} qIndex={gameState.question_index}
      qCount={round.questions.length} gameState={gameState} effectsSlot={effectsSlot} actionsSlot={actionsSlot} />
  }
  return (
    <QuestionScreen pack={pack} round={round} roundIdx={gameState.round_number}
      q={q} qIndex={gameState.question_index} qCount={round.questions.length}
      timeLow={timeLow} reveal={gameState.reveal} timerRunning={!!gameState.timer_started_at}
      timerStartedAt={gameState.timer_started_at}
      timerSlot={timerSlot}
      effectsSlot={effectsSlot}
      actionsSlot={actionsSlot} />
  )
}
