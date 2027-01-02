import { WagerControls } from '../wager/Wager'
import { SpyControls } from '../spy/SpyControls'
import { MelodyControls } from './MelodyControls'
import { RaceControls } from './RaceControls'
import { AnagramControls } from './AnagramControls'
import { RevealControls } from './RevealControls'
import { JeopardyControls } from './JeopardyControls'
import { BlitzControls } from './BlitzControls'
import { RemoteSeconds } from '../RemoteClock'
import { MainButton } from './Dock'
import { raceOf } from '../../lib/bulldog/bets'
import { gotoAnswers } from '../../lib/gameActions'
import { backToTitle } from '../../lib/hostNavigation'
import { afterRoundPlan } from '../../lib/afterRound'
import { runHostAction } from '../../lib/actionStatus'
import { screenFrom } from '../../lib/navGuard'
import { DuelControls } from './DuelControls'
import { MazeControls } from './MazeControls'
import { type RoundProps } from './useRoundNavigation'

type Props = RoundProps & {
  endRound: () => void
  backToIntro: () => void
  paperMode: boolean
}

// Пульты механик смонтированы только на фазе вопроса.
export function MechanicControls({ pack, round, gameState, teams, answers,
  endRound, backToIntro, paperMode }: Props) {
  const isSprint = round.mechanic === 'sprint'
  const needsPaperStart = !!round.questions[gameState.question_index] && paperMode && !gameState.timer_started_at
  const isJeopardy = round.mechanic === 'jeopardy'
  const isBlitz = round.mechanic === 'blitz'
  const isMelody = round.mechanic === 'melody'
  const isFourPics = round.mechanic === 'four_pics'
  const isAnagram = round.mechanic === 'anagram'
  const raceStage = round.mechanic === 'race' ? raceOf(gameState.melody, gameState.round_number, gameState.game_id).stage : null
  const raceInProgress = raceStage === 'preparing' || raceStage === 'running'
  const mayLeaveRace = () => !raceInProgress ||
    confirm('Прервать гонку до финиша? Команды могут остаться без баллов за забег.')
  return <>
        {isBlitz && (
          <BlitzControls key={JSON.stringify([gameState.game_id, gameState.round_number])} round={round} gameState={gameState} onFinished={endRound} />
        )}

        {round.mechanic === 'race' && (
          <RaceControls gameState={gameState} round={round} />
        )}

        {isAnagram && (
          <AnagramControls pack={pack} round={round} gameState={gameState}
            teams={teams} answers={answers} />
        )}

        {/* Пульты «Своей игры» и мелодии (8.86): раньше у обеих механик в
            телефоне была ровно одна кнопка «ЗАВЕРШИТЬ РАУНД» и надпись
            «управляется с проектора» — вести раунд с телефона было нельзя. */}
        {isJeopardy && (
          <JeopardyControls key={JSON.stringify([gameState.game_id, gameState.round_number])} round={round} gameState={gameState} teams={teams} answers={answers}
            onBack={screen => runHostAction('назад к раунду', () => backToTitle(screen))}
            onFinish={screen => {
              const next = afterRoundPlan(pack, screen)
              runHostAction(next.label, next.run)
            }} />
        )}

        {round.mechanic === 'melody_duel' && (
          <DuelControls pack={pack} round={round} gameState={gameState} />
        )}

        {round.mechanic==='wager' && <WagerControls gs={gameState} teams={teams} pack={pack} round={round}/>}
        {round.mechanic === 'spy' &&
          <SpyControls key={gameState.game_id+round.id} round={round} gameState={gameState} teams={teams} answers={answers}
            paper={paperMode} onFinish={endRound} back={backToIntro}/>}
        {round.mechanic === 'maze' && (
          <MazeControls pack={pack} round={round} gameState={gameState} />
        )}

        {isMelody && (
          <MelodyControls round={round} gameState={gameState} onFinish={endRound} paper={paperMode} />
        )}

        {isFourPics && (
          <RevealControls pack={pack} round={round} gameState={gameState}
            isLast={gameState.question_index + 1 >= round.questions.length} onFinish={endRound} />
        )}

        {isSprint && (
          <div className="remote-guide">
            <strong>{gameState.timer_started_at
              ? <RemoteSeconds pack={pack} round={round} gameState={gameState} />
              : paperMode ? 'Запустите таймер' : 'Команды читают вопросы'}</strong>
            {!paperMode && <span>Начали отвечать: {teams.filter(t => answers.some(a => a.team_id === t.id &&
              a.answer_text?.trim() && round.questions.some(q => a.question_ref === 'q-' + q.id))).length} из {teams.length} команд</span>}
            <span>Переход к ответам завершит приём.</span>
            <button className="adm-btn" onClick={backToIntro}>← НАЗАД</button>
            <MainButton inline={needsPaperStart} className={needsPaperStart ? 'adm-btn' : 'adm-btn primary'} onClick={() => {
              if (confirm('Завершить приём и открыть разбор ответов?'))
                runHostAction('переход к разбору ответов', () => gotoAnswers(0, false, screenFrom(gameState)))
            }}>К ОТВЕТАМ →</MainButton>
          </div>
        )}
        {(round.mechanic === 'melody_duel' || round.mechanic === 'maze') && (
          <div className="adm-row-btns">
            <button className="adm-btn" onClick={backToIntro}>← НАЗАД</button>
          </div>
        )}
        {round.mechanic === 'race' && (
          <div className="adm-row-btns">
            <button className="adm-btn" onClick={() => { if (mayLeaveRace()) backToIntro() }}>← НАЗАД</button>
            {raceStage === 'done' ? (
              <MainButton className="adm-btn primary" onClick={endRound}>
                ЗАВЕРШИТЬ РАУНД {(round.settings as { show_scoreboard_after?: boolean }).show_scoreboard_after ? '→ ТАБЛО' : '→'}
              </MainButton>
            ) : (
              <button className="adm-btn danger" onClick={() => {
                if (raceInProgress ? mayLeaveRace() : confirm('Пропустить забег? Команды не получат баллы за гонку.')) endRound()
              }}>{raceInProgress ? 'Прервать гонку' : 'Пропустить забег'}</button>
            )}
          </div>
        )}
  </>
}
