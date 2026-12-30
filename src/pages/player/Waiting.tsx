import { ConnectionDot } from '../../components/ConnectionDot'
import { TeamName } from '../../components/TeamName'
import type { Team } from '../../types/quiz'

export function Waiting({ message, sub, team, retry }: { retry?: () => void; message: string; sub?: string; team?: Team }) {
  return (
    <div className="pl-center">
      <ConnectionDot />
      {team && <div className="pl-team-badge" style={{ color: team.color }}>
        <TeamName team={team} markClass="pl-team-icon" nameClass="pl-team-title" />
      </div>}
      <div className="pl-wait">{message}</div>
      {retry && <button className="pl-send" onClick={retry}>Повторить</button>}
      {sub && <div className="pl-wait-sub">{sub}</div>}
    </div>
  )
}
