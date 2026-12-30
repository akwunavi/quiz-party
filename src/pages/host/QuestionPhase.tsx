import { Suspense, lazy } from 'react'
import type { GameState, Team } from '../../types/quiz'
import type { LoadedPack, LoadedRound } from '../../lib/roundMeta'
import { routes } from '../../lib/roundRoute'
import { backToTitle } from '../../lib/hostNavigation'
import { screenFrom, quietStale } from '../../lib/navGuard'
import { gotoAnswers } from '../../lib/gameActions'
import { QuestionSlide } from './QuestionSlide'
import { WagerBoard } from '../wager/Wager'
import { SpyBoard } from '../spy/SpyBoard'
import { BlitzScreen } from '../rounds/BlitzScreen'
import { HostActions } from '../../components/screens/ProjectorControls'
import { isForestTheme } from '../../forest/config'
import { SprintBoard } from '../rounds/SprintRound'
import { MelodyBoard } from '../rounds/MelodyRound'
import { RaceBoard } from '../rounds/RaceRound'
import { RevealBoard } from '../rounds/RevealRound'
import { JeopardyBoard } from '../rounds/JeopardyRound'
import { Timer } from '../../components/Timer'

// «Дуэль мелодий» (10.127): отдельный чанк — механика редкая, остальным проекторам её код не нужен (CLAUDE.md §5, экраны отдельными файлами)
const MazeBoard = lazy(() => import('../rounds/MazeRound').then(m => ({ default: m.MazeBoard })))
const DuelBoard = lazy(() => import('../rounds/DuelRound').then(m => ({ default: m.DuelBoard })))

type BoardProps = { pack: LoadedPack; round: LoadedRound; gameState: GameState }

/** У Театра и Леса таймер внутри сцены, в остальных темах снаружи. */
function SprintQuestion({ pack, round, gameState }: BoardProps) {
  const sprintActions = (
    <HostActions>
      <button className="ghost dark" onClick={() => void gotoAnswers(0, false, screenFrom(gameState)).catch(quietStale)}>К ответам →</button>
    </HostActions>
  )
  // «Волшебный лес»: сцена во весь кадр оболочки, без обёртки .host-screen (её 100vh не совпадает с кадром 1920×1080)
  if (pack.theme === 'theatre' || isForestTheme(pack.theme)) return (
    <>
      <SprintBoard pack={pack} round={round} gameState={gameState} timerNode={null} />
      {sprintActions}
    </>
  )
  return (
    <div className="host-screen grid-bg">
      <SprintBoard pack={pack} round={round} gameState={gameState}
        timerNode={<Timer startedAt={gameState.timer_started_at}
          seconds={round.timer_seconds} theme={pack.theme} />} />
      {sprintActions}
    </div>
  )
}

/** Доски открываются и без обычного вопроса. Ветка по умолчанию принимает
 * только типы, которым общий маршрут разрешает поштучный показ вопросов. */
export function QuestionPhase({ pack, round, gameState, teams }: BoardProps & { teams: Team[] }) {
  const turn = JSON.stringify([gameState.game_id, gameState.round_number])
  switch (round.mechanic) {
    case 'sprint':
      return <SprintQuestion pack={pack} round={round} gameState={gameState} />
    case 'blitz':
      return <BlitzScreen key={turn} pack={pack} round={round} gameState={gameState} />
    case 'race':
      return <RaceBoard key={`${gameState.game_id}-${gameState.round_number}`} pack={pack} round={round} gameState={gameState} />
    case 'melody_duel':
      return <Suspense fallback={<div className="host-screen grid-bg" />}>
        <DuelBoard key={`${gameState.game_id}-${gameState.round_number}`} pack={pack} round={round} gameState={gameState} />
      </Suspense>
    case 'wager':
      return <WagerBoard key={turn} round={round} gs={gameState} teams={teams} />
    case 'spy':
      return <SpyBoard key={gameState.game_id + round.id} round={round} gameState={gameState} />
    case 'maze':
      return <Suspense fallback={<div className="host-screen grid-bg" />}>
        <MazeBoard key={`${gameState.game_id}-${gameState.round_number}`} pack={pack} round={round} gameState={gameState} />
      </Suspense>
    case 'melody':
      return <MelodyBoard pack={pack} round={round} gameState={gameState} />
    case 'four_pics':
      // В «Трёх попытках» таймер свой для каждой подсказки.
      return <RevealBoard pack={pack} round={round} gameState={gameState}
        timerNode={(seconds, key, chime) => <Timer key={key}
          startedAt={gameState.melody?.rv?.startedAt ?? null}
          seconds={seconds} theme={pack.theme} chime={chime} />} />
    case 'jeopardy':
      return <JeopardyBoard key={turn} pack={pack} round={round} gameState={gameState} />
    default: {
      const q = round.questions[gameState.question_index]
      if (!q) return <UnavailablePhase gameState={gameState} />
      return <QuestionSlide pack={pack} round={round} q={q} gameState={gameState}
        route={routes[round.mechanic]} teams={teams} />
    }
  }
}

/** Резервный выход из неизвестной фазы или пустого набора вопросов. */
export function UnavailablePhase({ gameState }: { gameState: GameState }) {
  return <div className="host-screen grid-bg">
    <div className="mono-tag">ФАЗА: {gameState.phase}</div>
    {gameState.phase === 'question' &&
      <p style={{ opacity: .7 }}>В этом раунде нет вопросов — добавь их в редакторе</p>}
    <HostActions>
      <button onClick={() => void backToTitle(gameState).catch(quietStale)}>← К титулу раунда</button>
    </HostActions>
  </div>
}
