import type { Team } from '../types/quiz'
import { TeamMark } from './TeamMark'

type Props = {
  team: Pick<Team, 'name' | 'icon' | 'color'> | undefined
  markClass?: string
  nameClass?: string
}

/** Без общей обёртки: в таблицах и декорациях темы значок остаётся
 * прямым ребёнком ячейки. В шапке игрока текст подгоняется отдельно. */
export function TeamName({ team, markClass, nameClass }: Props) {
  const name = team?.name ?? '—'
  return (
    <>
      {team?.icon && <TeamMark icon={team.icon} color={team.color} className={markClass} />}
      {nameClass ? <span className={nameClass}>{name}</span> : name}
    </>
  )
}
