import { QuestionFrame } from './QuestionFrame'
import type { LoadedPack, LoadedRound } from '../../lib/roundMeta'
import type { GameState, Question, Team } from '../../types/quiz'
import { afterLastQuestion, backToTitle } from '../../lib/hostNavigation'
import { screenFrom, forwardFrom, quietStale } from '../../lib/navGuard'
import { gotoQuestion, revealAnswer } from '../../lib/gameActions'
import { AnagramNav } from './AnagramActions'
import { QuestionAudio } from './QuestionAudio'
import { QuestionAutomation } from '../../components/QuestionAutomation'
import { AnagramBoard } from '../rounds/AnagramRound'
import { Timer } from '../../components/Timer'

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

  return <QuestionFrame pack={pack} round={round} q={q} gameState={gameState}
    timerSlot={timerSlot} effectsSlot={effectsSlot} actions={{
      back: () => void (gameState.question_index > 0
        ? gotoQuestion(gameState.question_index - 1, screenFrom(gameState))
        : backToTitle(gameState)).catch(quietStale),
      reveal: () => void revealAnswer(screenFrom(gameState)).catch(quietStale),
      next: () => void (isLast
        ? afterLastQuestion(round, gameState).run()
        : gotoQuestion(gameState.question_index + 1, forwardFrom(gameState))).catch(quietStale),
    }} />
}
