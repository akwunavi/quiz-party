import { infoNavigation } from '../../lib/infoNavigation'
import { useHint } from '../../components/Hint'
import { useQuestionShown } from '../../hooks/useQuestionShown'
import { type LoadedPack } from '../../lib/packLoader'
import { gotoQuestion, revealAnswer, gotoAnswers, startAnswerTime, setPhase, gotoQuestionShown } from '../../lib/gameActions'
import { runHostAction } from '../../lib/actionStatus'
import { afterRoundPlan } from '../../lib/afterRound'
import { forwardFrom, screenFrom } from '../../lib/navGuard'
import { type Answer, type Team, type GameState } from '../../types/quiz'
import { anagramAdvance, anagramBack, anagramAllAnswered, anagramFirst, anagramWasRun } from '../../lib/anagram'
import { serverNow } from '../../lib/serverClock'
import { introDone, backToTitle, afterLastQuestion, backFromAnswerTime, interactiveRound } from '../../lib/hostNavigation'

export type RoundProps = {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: GameState
  teams: Team[]
  answers: Answer[]
}

export function useRoundNavigation({ pack, round, gameState, teams, answers }: RoundProps) {
  const phase = gameState.phase
  const step = gameState.question_index
  const isAnagram = round.mechanic === 'anagram'
  const isInteractive = interactiveRound(round, phase)
  const paperMode = pack.settings?.play_mode === 'paper'
  const navHint = useHint()
  const shownMap = useQuestionShown(isAnagram ? gameState.game_id : null)
  const wasRun = anagramWasRun(shownMap, round.questions)
  const backToIntro = () => runHostAction('назад к раунду', () => backToTitle(gameState))
  const runAfterRound = () => {
    const plan = afterRoundPlan(pack, gameState)
    runHostAction(plan.label, plan.run)
  }

  const advance = () => {
    const from = screenFrom(gameState)
    if (phase === 'intro') return runHostAction('к первому раунду', () => introDone(pack, gameState))
    if (phase === 'round_intro') {
      // «Скрэмбл»: вернулись «← К титулу» — первый вопрос уже сыгран,
      // открываем его показанным, а не заново вживую (ревью 9.75)
      if (isAnagram && anagramFirst(wasRun).shown)
        return runHostAction('первый вопрос', () => gotoQuestionShown(0, from))
      runHostAction('следующий вопрос', () => gotoQuestion(0, from)); return
    }
    if (phase === 'question') {
      // «Скрэмбл»: вопрос → показ ответа → следующий; «время ответов» и
      // разбор в конце раунда у этой механики не существуют. reveal — из
      // свежего снимка сессии (поллинг), повторный клик по уже показанному
      // ответу ведёт дальше, а не пишет reveal второй раз.
      if (isAnagram) {
        // то же решение, что у кнопки «Дальше →» на проекторе (lib/anagram.ts)
        const allAnswered = anagramAllAnswered(teams, answers, round.questions[step]?.id ?? '', paperMode)
        const st = anagramAdvance({ reveal: gameState.reveal, timerStartedAt: gameState.timer_started_at,
          index: step, count: round.questions.length, nowMs: serverNow(), wasRun, allAnswered })
        if (st.kind === 'wait') return navHint.show(st.text)
        if (st.kind === 'reveal') return runHostAction('показ ответа', () => revealAnswer(from))
        if (st.kind === 'next') return runHostAction('следующий вопрос',
          () => st.shown ? gotoQuestionShown(st.index, from) : gotoQuestion(st.index, from))
        return runAfterRound()
      }
      if (step + 1 < round.questions.length) {
        runHostAction('следующий вопрос', () => gotoQuestion(step + 1, forwardFrom(gameState))); return
      }

      const next = afterLastQuestion(round, gameState)
      return runHostAction(next.label, next.run)
    }
    if (phase === 'recap') { runHostAction('время на ответы', () => startAnswerTime(from)); return }
    if (phase === 'answer_time') { runHostAction('переход к разбору ответов', () => gotoAnswers(0, false, from)); return }
    // с табло и из перерыва идём по общему маршруту: с табло может быть
    // ещё перерыв, а вот из перерыва — только вперёд
    if (phase === 'scoreboard' || phase === 'break') runAfterRound()
    if (phase === 'info') {
      const { next } = infoNavigation(pack, gameState)
      return runHostAction(next.label, next.run)
    }
  }
  /** Куда возвращает «Назад» с табло/перерыва: у обычного раунда — на разбор
   *  последнего вопроса, у интерактивного — на его доску (фаза вопроса). */
  const backToRound = () => {
    // «120 секунд» сюда не относится: у него разбор по вопросам обычный,
    // своя раскладка только у самой фазы вопроса
    const from = screenFrom(gameState)
    if (isInteractive) runHostAction('назад к раунду', () => gotoQuestion(0, from))
    // у «Скрэмбла» разбора по вопросам нет — назад к последнему вопросу
    // к ПОКАЗАННОМУ последнему вопросу, не перезапуская его (ревью 9.74)
    else if (isAnagram) runHostAction('назад к раунду', () => gotoQuestionShown(round.questions.length - 1, from))
    else runHostAction('назад к раунду', () => gotoAnswers(round.questions.length - 1, true, from))
  }
  const goBack = () => {
    // 9.78: переход пишется, только если игра всё ещё там, где её видит
    // пульт (lib/navGuard.ts) — замороженный в кармане телефон не откатит раунд
    const from = screenFrom(gameState)
    if (phase === 'intro') return runHostAction('назад в лобби', () => setPhase('lobby', from))
    if (phase === 'question' && isAnagram) {
      const b = anagramBack(step)
      if (b.kind === 'shown') return runHostAction('предыдущий вопрос', () => gotoQuestionShown(b.index, from))
      return backToIntro()
    }
    if (phase === 'question' && step > 0) runHostAction('предыдущий вопрос', () => gotoQuestion(step - 1, from))
    else if (phase === 'question') backToIntro()
    else if (phase === 'recap') {
      runHostAction('назад к вопросам', () => gotoQuestion(round.questions.length - 1, from))
    }

    else if (phase === 'answer_time') {
      const plan = backFromAnswerTime(round, gameState)
      runHostAction(plan.label, plan.run)
    }
    // «Табло»/«Перерыв» раньше не входили в goBack вообще — кнопка «Назад»
    // была на экране, но клик не делал ничего. Возврат тем же путём, каким
    // сюда пришли: с перерыва — на табло (если оно было в маршруте) или на
    // разбор последнего вопроса; с табло — на разбор последнего вопроса.
    // У интерактивных механик разбора по вопросам нет вообще (вопрос
    // выбирается плиткой/рулеткой/кубиком) — «назад» для них значит «вернуть
    // доску раунда», а не «открыть разбор последнего вопроса», которого не
    // существует: gotoAnswers увёл бы на пустой экран.
    else if (phase === 'break') {
      const s = (round.settings as { show_scoreboard_after?: boolean })
      if (s.show_scoreboard_after) runHostAction('назад к табло', () => setPhase('scoreboard', from))
      else backToRound()
    }
    else if (phase === 'scoreboard') backToRound()
  }

  return { navHint, advance, goBack, endRound: runAfterRound, backToIntro, isInteractive, paperMode, isAnagram }
}
