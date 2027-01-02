import { ResultsPanel } from './ResultsPanel'
import { runAction } from '../../lib/actionStatus'
import { stakesPenaltyActive } from '../../lib/stakesPenalty'
import { markMelodyAfterTheFact } from '../../lib/melodyActions'
import { type Answer } from '../../types/quiz'
import { useRoundNavigation, type RoundProps } from './useRoundNavigation'
import { AnswersView } from './AnswersView'
import { QuestionTextOnly, AnsweredIndicator, AnswerTimeBoard } from './QuestionGuide'
import { StakesPenaltyPanel } from './StakesPenaltyPanel'
import { MechanicControls } from './MechanicControls'
import { RoundButtons } from './RoundButtons'
import { DevSeedPanel } from './DevSeedPanel'

export function RoundView(props: RoundProps) {
  const { pack, round, gameState, teams, answers } = props
  const { phase } = gameState
  const { navHint, advance, goBack, endRound, backToIntro, isInteractive, paperMode, isAnagram } =
    useRoundNavigation(props)
  const isSprint = round.mechanic === 'sprint'
  const grade = async (a: Answer, correct: boolean) => {
    // Ревью 10.88/10.91: «верно» на треке мелодии из общего разбора пишет готовые очки (лот, ½ второй команде, звезда) —
    // логика вынесена в `markMelodyAfterTheFact` (10.114), её же зовёт «засчитать задним числом» автопроверки
    await runAction('оценка ответа', () => markMelodyAfterTheFact(a, correct, {
      answers, melody: gameState.melody ?? {}, round: gameState.round_number, game: gameState.game_id }))
  }

  // Раскладка (8.86): на телефоне — один столбец в порядке Игра → Команды →
  // на широком
  // экране (≥1100px) те же самые узлы становятся двумя колонками —
  // «Игра» слева, «Команды» справа фиксированной шириной.
  // Порядок в DOM один и тот же, переключает только медиазапрос
  // (.adm-flex в 06-admin.css) — второй раскладки в JSX нет и заводить её
  // нельзя: разъедутся, как уже разъезжались проектор с админкой.
  return (
    <div className="adm-flex">
      <div className="adm-main">
      {phase === 'show_answers' && (
        <AnswersView pack={pack} round={round} gameState={gameState}
          answers={answers} teams={teams} onGrade={grade} />
      )}

      {/* «120 секунд» показывает все вопросы разом на проекторе — question_index
          тут не «текущий вопрос», а просто 0 всю дорогу. Шпаргалка по одному
          вопросу (QuestionTextOnly) и счётчик «ответили» вводили бы в
          заблуждение — на проекторе разом отвечают на всё, а не на «вопрос 1». */}
      {/* «Время ответов»: своя раскладка — простой таймер (не стилизованный,
          те же секунды, что и на проекторе) и по сколько вопросов раунда
          сдала каждая команда, а не «ответили N/M» на текущий вопрос —
          во «время ответов» отвечают на ВЕСЬ раунд разом, а не по одному. */}
      {phase === 'answer_time' && (
        <div className="adm-mid">
          <AnswerTimeBoard round={round} gameState={gameState} answers={answers}
            teams={teams} showTally={!paperMode} />
        </div>
      )}
      {/* У интерактивных механик на фазе вопроса своя раскладка (пульты
          ниже): шпаргалка «ВОПРОС N/M» с текстом из round.questions там ни о
          чём — вопрос выбирается плиткой/рулеткой/кубиком, а не по порядку. */}
      {phase !== 'show_answers' && phase !== 'answer_time'
        && !((isSprint || isInteractive) && phase === 'question') && (
        <div className="adm-mid">
          <QuestionTextOnly round={round} gameState={gameState} />
          {/* На бумаге команды отвечают на бланк — кто уже ответил, узнать
              неоткуда (в базе этого нет), счётчик врал бы «0 из N» всегда. */}
          {!paperMode && (phase === 'question' || phase === 'recap') && (
            <AnsweredIndicator round={round} gameState={gameState} answers={answers} teams={teams} />
          )}
        </div>
      )}

      {stakesPenaltyActive(round, pack.settings?.play_mode) && phase !== 'round_intro' && (
        <StakesPenaltyPanel pack={pack} round={round} gameState={gameState} teams={teams} answers={answers} />
      )}

      <div className="adm-footer">
        {phase === 'question' &&
          <MechanicControls {...props} endRound={endRound} backToIntro={backToIntro}
            paperMode={paperMode} />}
        <RoundButtons {...props} navHint={navHint} advance={advance} goBack={goBack}
          isInteractive={isInteractive} isAnagram={isAnagram} paperMode={paperMode} />

      </div>
      </div>

      {/* Панель остаётся смонтированной для фоновой проверки штрафов. */}
      <aside className="adm-side">
        <ResultsPanel pack={pack} gameState={gameState} teams={teams} />

        <DevSeedPanel pack={pack} gameState={gameState} />


      </aside>
    </div>
  )
}
