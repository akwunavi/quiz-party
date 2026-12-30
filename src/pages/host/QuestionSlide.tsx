import type { LoadedPack, LoadedRound } from '../../lib/roundMeta'
import type { GameState, Question, Team } from '../../types/quiz'
import { afterLastQuestion, backToTitle } from '../../lib/hostNavigation'
import { screenFrom, forwardFrom, quietStale } from '../../lib/navGuard'
import { gotoQuestion, revealAnswer } from '../../lib/gameActions'
import { TheatrePuzzleQuestion } from '../../theatre/puzzles'
import { AnagramNav } from './AnagramActions'
import { HostActions } from '../../components/screens/ProjectorControls'
import { QuestionAudio } from './QuestionAudio'
import { QuestionAutomation } from '../../components/QuestionAutomation'
import { isForestTheme } from '../../forest/config'
import { AnagramBoard } from '../rounds/AnagramRound'
import { ForestCrosswordQuestion, crosswordGridOf } from '../rounds/ForestCrossword'
import { Timer } from '../../components/Timer'
import { QuestionScreen } from '../../components/screens/QuestionScreen'
import { serverNow } from '../../lib/serverClock'

/** «Назад»: предыдущий вопрос или титул раунда; между раундами не ходит (п.12). */
function BackBtn({ gameState }: { gameState: GameState }) {
  return gameState.question_index > 0
    ? <button className="ghost" onClick={() => void gotoQuestion(gameState.question_index - 1, screenFrom(gameState)).catch(quietStale)}>← Назад</button>
    : <button className="ghost" onClick={() => void backToTitle(gameState).catch(quietStale)}>← К титулу</button>
}

type SlideProps = {
  pack: LoadedPack
  round: LoadedRound
  q: Question
  gameState: GameState
  route: 'questions' | 'anagram'
  teams: Team[]
}

export function QuestionSlide({ pack, round, q, gameState, route, teams }: SlideProps) {
  const paperMode = pack.settings?.play_mode === 'paper'
  const anagram = route === 'anagram'
  const isLast = gameState.question_index + 1 >= round.questions.length
  const revealMode = round.answers_reveal ?? 'after_round'
  // При возврате к уже показанному скрэмблу таймер и озвучку не запускаем.
  // В живом вопросе раскрытие ответа не должно прерывать музыку.
  const revisiting = anagram && gameState.reveal && !gameState.timer_started_at
  const timerSlot = revisiting ? null : <Timer key={q.id}
    startedAt={gameState.timer_started_at} seconds={round.timer_seconds} theme={pack.theme} />
  const effectsSlot = <>
    {!revisiting && <QuestionAudio key={JSON.stringify([gameState.game_id, gameState.round_number, q.id, paperMode])}
      revealed={gameState.reveal} questionIndex={gameState.question_index}
      startedAt={gameState.timer_started_at} seconds={round.timer_seconds} q={q} round={round} pack={pack}
      timerRunning={!!gameState.timer_started_at} manual={paperMode} gameId={gameState.game_id}
      roundNumber={gameState.round_number} />}
    <QuestionAutomation state={gameState} seconds={round.timer_seconds}
      reveal={anagram || revealMode === 'after_question'}
      advance={isLast ? 0 : (round.settings as { autoAdvanceSec?: number }).autoAdvanceSec ?? 0} />
  </>

  if (anagram) {
    return <AnagramBoard key={q.id} pack={pack} round={round} roundIdx={gameState.round_number}
      q={q} qIndex={gameState.question_index} qCount={round.questions.length}
      gameState={gameState} timerSlot={timerSlot} effectsSlot={effectsSlot}
      projectorTeams={teams}
      renderActions={data => <AnagramNav pack={pack} round={round} gameState={gameState}
        teams={data.teams} sheet={data} />} />
  }

  const timeLow = !!gameState.timer_started_at &&
    (serverNow() - new Date(gameState.timer_started_at).getTime()) / 1000 > round.timer_seconds - 10
  const actionsSlot = (
    <HostActions>
      <BackBtn gameState={gameState} />
      {revealMode === 'after_question' && !gameState.reveal &&
        <button onClick={() => void revealAnswer(screenFrom(gameState)).catch(quietStale)}>Показать ответ</button>}
      {(revealMode !== 'after_question' || gameState.reveal) && (
        !isLast
          ? <button onClick={() => void gotoQuestion(gameState.question_index + 1, forwardFrom(gameState)).catch(quietStale)}>Дальше →</button>
          : <button onClick={() => void afterLastQuestion(round, gameState).run().catch(quietStale)}>
              {revealMode === 'after_round' ? 'Время ответов →' : 'К ответам →'}
            </button>
      )}
    </HostActions>
  )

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
