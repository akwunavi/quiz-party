import { PaperScores } from './PaperScores'
import { MainButton } from './Dock'
import { useGameState } from '../../hooks/useGameState'
import { type LoadedPack } from '../../lib/packLoader'
import { finishGame } from '../../lib/gameActions'
import { runAction } from '../../lib/actionStatus'
import { navFrom, quietStale } from '../../lib/navGuard'
import { type Team } from '../../types/quiz'

/** Пульт на время подсчёта (игра в баре). */
export function CountingPanel({ pack, gameState, teams }: {
  pack: LoadedPack; teams: Team[]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  return (
    <div className="adm-pad">
      <div className="adm-h1">СЧИТАЕМ БАЛЛЫ</div>
      <div className="adm-dim">На проекторе — заставка с отсчётом. Внеси баллы за
        раунды и, когда всё сойдётся, уводи зал к итогам.</div>
      <PaperScores pack={pack} gameState={gameState} teams={teams} />
      <MainButton className="adm-btn primary adm-start-question"
        onClick={() => void runAction('переход к итогам', () =>
          finishGame(gameState.pack_id, true, navFrom(gameState))).catch(quietStale)}>ПЕРЕЙТИ К ИТОГАМ →</MainButton>
    </div>
  )
}
