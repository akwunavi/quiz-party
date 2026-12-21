import { TeamName } from '../../components/TeamName'
import type { Team } from '../../types/quiz'

export function PlayerHeader({ team, round }: { team: Team; round: string }) {
  return (
    <div className="pl-header">
      <span className="pl-hname" style={{ color: team.color }}><TeamName team={team} markClass="pl-team-icon" nameClass="pl-hname-t" /></span>
      <span className="pl-round">РАУНД {round}</span>
    </div>
  )
}
