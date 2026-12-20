import { useEffect, useState } from 'react'
import { isAlive } from '../../hooks/useTeams'
import type { Team } from '../../types/quiz'
import { TeamMark } from '../TeamMark'

/** Команды уже отсортированы по времени входа. На каждой странице до четырёх рядов. */
export function lobbyRange(total: number, page: number) {
  const pages = Math.max(1, Math.ceil(total / 12))
  const size = Math.ceil(total / pages)
  const start = (page % pages) * size
  return { pages, start, end: Math.min(total, start + size) }
}

/** Лобби с угловым QR. При подключении сразу виден конец списка. */
export function LobbyTeams({ teams, paper }: { teams: Team[]; paper: boolean }) {
  const total = teams.length
  const { pages } = lobbyRange(total, 0)
  const [page, setPage] = useState(pages - 1)
  useEffect(() => {
    setPage(pages - 1)
    if (pages === 1) return
    const id = setInterval(() => {
      if (!document.hidden) setPage(p => (p + 1) % pages)
    }, 6500)
    return () => clearInterval(id)
  }, [total, pages])
  const { start, end } = lobbyRange(total, page)
  return (
    <div className={total > 6 ? 'lobby-teams lobby-many' : 'lobby-teams'}>
      {total > 0 && <div className="mono-tag">
        ПОДКЛЮЧИЛИСЬ ({total}){pages > 1 && ` · ${start + 1}–${end}`}
      </div>}
      {total === 0 && !paper && <span style={{ opacity: .5 }}>ждём команды…</span>}
      {teams.slice(start, end).map(t => (
        <span key={t.id} className="lobby-team team-chip-fx"
          style={{ ['--tc' as string]: t.color, opacity: isAlive(t) ? 1 : .4 }}>
          {t.icon && <TeamMark className="lobby-team-icon" icon={t.icon} color={t.color} />}{t.name}
        </span>
      ))}
    </div>
  )
}
