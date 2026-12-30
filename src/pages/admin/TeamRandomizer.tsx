import { isLocalMode } from '../../lib/transport/mode'
import { useEffect, useState } from 'react'
import { clearLobby } from '../../lib/gameActions'
import { runAction, runHostAction } from '../../lib/actionStatus'
import { teamColor } from '../../lib/teamColors'
import { patchSessionFrom, screenFrom } from '../../lib/navGuard'
import { type Team, type GameState } from '../../types/quiz'

// ── Рандомайзер команд (перенос as is) ──
// палитра общая для всего проекта, см. lib/teamColors.ts

// Имена и составы переживают закрытие меню, но принадлежат только этой игре.
export function useTeamDraw(gameId?: string | null) {
  const [namesText, setNamesText] = useState('')
  const [teamCount, setTeamCount] = useState('4')
  const [preview, setPreview] = useState<string[][] | null>(null)
  const [publishing, setPublishing] = useState(false)
  useEffect(() => {
    setNamesText('')
    setTeamCount('4')
    setPreview(null)
  }, [gameId])
  return { namesText, setNamesText, teamCount, setTeamCount, preview, setPreview, publishing, setPublishing }
}

export function TeamRandomizer({ gameState, lobby, draw }: { gameState: GameState; lobby?: { game: string; teams: Team[] }; draw: ReturnType<typeof useTeamDraw> }) {
  const { namesText, setNamesText, teamCount, setTeamCount, preview, setPreview, publishing, setPublishing } = draw
  const [open, setOpen] = useState(false)

  const shuffle = () => {
    const names = namesText.split('\n').map(s => s.trim()).filter(Boolean)
    if (names.length === 0) return
    const shuffled = [...names].sort(() => Math.random() - 0.5)
    const n = Math.max(2, Math.min(8, parseInt(teamCount, 10) || 2))
    const groups: string[][] = Array.from({ length: n }, () => [])
    shuffled.forEach((name, i) => groups[i % n].push(name))
    setPreview(groups)
  }

  const publish = async () => {
    if (!preview) return
    setPublishing(true)
    try { await runAction('Рандомайзер команд', () => patchSessionFrom(screenFrom(gameState), { random_groups: preview })) }
    catch { /* runAction reports errors in the host panel. */ }
    finally { setPublishing(false) }
  }

  return (
    <div className="adm-box">
      <button className="adm-link" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {open ? 'СКРЫТЬ РАНДОМАЙЗЕР КОМАНД' : 'Рандомайзер команд'}
      </button>
      {open && (<>
        <div id="draw-names-label" className="adm-dim">ВСТАВЬ ИМЕНА — КАЖДОЕ С НОВОЙ СТРОКИ</div>
        <textarea aria-labelledby="draw-names-label" rows={5} value={namesText} placeholder={'Ваня\nМаша\nПетя\n…'}
          onChange={e => { setNamesText(e.target.value); setPreview(null) }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="adm-dim">КОМАНД:</span>
          <input inputMode="numeric" value={teamCount} placeholder="2-8" style={{ width: 64, textAlign: 'center' }}
            onChange={e => { setTeamCount(e.target.value.replace(/[^0-9]/g, '')); setPreview(null) }} />
          <button className="adm-btn primary" onClick={shuffle}>Перемешать</button>
        </div>
        {lobby && !isLocalMode() && lobby.teams.length > 0 && <button className="adm-btn danger" style={{ width: '100%', marginTop: 12 }} onClick={() => {
            const ids = lobby.teams.map(t => t.id)
            if (!confirm(`Удалить команды из этого лобби? Всего команд — ${ids.length}. История прошлых игр сохранится.`)) return
            if (!confirm('Командам придётся подключиться заново. Удалить?')) return
            runHostAction('очистка лобби', () => clearLobby(lobby.game, ids))
              .then(() => alert('Команды удалены из лобби.'))
              .catch(e => alert(e instanceof Error ? e.message : 'Очистка не подтверждена'))
        }}>Очистить лобби · {lobby.teams.length}</button>}
        {preview && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {preview.map((group, i) => (
              <div key={i} className="adm-group" style={{
                borderColor: teamColor(i),
                borderLeft: `3px solid ${teamColor(i)}`,
              }}>
                <div style={{ color: teamColor(i), fontSize: 13 }}>КОМАНДА {i + 1}</div>
                <div style={{ fontSize: 14, opacity: .85 }}>{group.join(', ') || '—'}</div>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="adm-btn" onClick={shuffle}>↻ ЕЩЁ РАЗ</button>
              <button className="adm-btn ok" disabled={publishing} onClick={() => void publish()}>
                {publishing ? 'ПУБЛИКУЮ…' : '📺 ПОКАЗАТЬ НА ЭКРАНЕ'}
              </button>
            </div>
          </div>
        )}
      </>)}
    </div>
  )
}
