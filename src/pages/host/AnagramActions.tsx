import type { LoadedPack, LoadedRound } from '../../lib/roundMeta'
import type { Answer, GameState, Team } from '../../types/quiz'
import { backToTitle } from '../../lib/hostNavigation'
import { screenFrom, quietStale } from '../../lib/navGuard'
import { gotoQuestion, gotoQuestionShown, revealAnswer } from '../../lib/gameActions'
import { HostActions } from '../../components/screens/ProjectorControls'
import { AfterRoundNav } from '../../components/AfterRoundNav'
import { useAnswers } from '../../hooks/useAnswers'
import { anagramAdvance, anagramBack, anagramFirst, anagramWasRun, anagramAllAnswered } from '../../lib/anagram'
import { useQuestionShown } from '../../hooks/useQuestionShown'
import { Hint, useHint } from '../../components/Hint'
import { serverNow } from '../../lib/serverClock'

/** Кнопки ведущего на вопросе «Скрэмбла». Решение «что делает Дальше/Назад»
 *  — общие anagramAdvance/anagramBack (lib/anagram.ts), те же, что на пульте:
 *  «Дальше» без показанного ответа сначала показывает ответ (раньше
 *  проектор уходил дальше без показа), «Назад» — к ПОКАЗАННОМУ вопросу, не
 *  перезапуская его (ревью 9.74). */
export function AnagramNav({ pack, round, gameState, teams, sheet }: {
  pack: LoadedPack
  teams: Team[]
  round: LoadedRound
  gameState: GameState
  sheet?: { answers: Answer[]; shown: ReadonlyMap<string, string> }
}) {
  const hint = useHint()
  // Самостоятельные кнопки читают данные сами. На доске опрос уже идёт.
  const gameId = sheet ? null : gameState.game_id
  const shown = useQuestionShown(gameId)
  const answers = useAnswers(gameId, gameState.round_number)
  const wasRun = anagramWasRun(sheet?.shown ?? shown, round.questions)
  const allAnswered = anagramAllAnswered(teams, sheet?.answers ?? answers, round.questions[gameState.question_index]?.id ?? '', pack.settings?.play_mode === 'paper')
  const step = anagramAdvance({ reveal: gameState.reveal, timerStartedAt: gameState.timer_started_at,
    index: gameState.question_index, count: round.questions.length, nowMs: serverNow(), wasRun, allAnswered })
  const back = () => {
    const b = anagramBack(gameState.question_index)
    const from = screenFrom(gameState)
    void (b.kind === 'shown' ? gotoQuestionShown(b.index, from) : backToTitle(gameState)).catch(quietStale)
  }
  const next = () => {
    const st = anagramAdvance({ reveal: gameState.reveal, timerStartedAt: gameState.timer_started_at,
      index: gameState.question_index, count: round.questions.length, nowMs: serverNow(), wasRun, allAnswered })
    if (st.kind === 'wait') return hint.show(st.text)
    const from = screenFrom(gameState)
    if (st.kind === 'reveal') return void revealAnswer(from).catch(quietStale)
    // уже сыгранный вопрос (вернулись «Назад») — показанным, не вживую
    if (st.kind === 'next') return void (st.shown ? gotoQuestionShown(st.index, from) : gotoQuestion(st.index, from)).catch(quietStale)
  }
  return (
    <HostActions>
      <Hint text={hint.text} />
      <button className="ghost" onClick={back}>{gameState.question_index > 0 ? '← Назад' : '← К титулу'}</button>
      {!gameState.reveal && <button onClick={() => void revealAnswer(screenFrom(gameState)).catch(quietStale)}>Показать ответ</button>}
      {step.kind === 'afterRound'
        ? <AfterRoundNav pack={pack} gameState={gameState} />
        : <button onClick={next}>Дальше →</button>}
    </HostActions>
  )
}

/** «Первый вопрос →» с заставки раунда «Скрэмбла»: если первый вопрос уже
 *  запускался (вернулись «← К титулу»), он открывается показанным, а не
 *  перезапускается вживую (ревью 9.75). */
export function AnagramFirstBtn({ round, gameState }: {
  round: LoadedRound
  gameState: GameState
}) {
  const shownMap = useQuestionShown(gameState.game_id)
  const first = anagramFirst(anagramWasRun(shownMap, round.questions))
  return <button onClick={() => void (first.shown ? gotoQuestionShown(0, screenFrom(gameState)) : gotoQuestion(0, screenFrom(gameState))).catch(quietStale)}>Первый вопрос →</button>
}
