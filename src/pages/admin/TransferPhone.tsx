import { useEffect, useState } from 'react'
import { issueTransfer } from '../../lib/transport/teamDevice'
import type { Team } from '../../types/quiz'

export function TransferPhone({ game, teams }: { game: string; teams: Team[] }) {
  const [team, select] = useState('')
  const [code, show] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, fail] = useState('')
  useEffect(() => {
    if (!code) return
    const id = setTimeout(() => show(''), 120000)
    return () => clearTimeout(id)
  }, [code])

  const selected = teams.find(t => t.id === team && t.game_id === game)
  async function generate() {
    if (!selected || busy) return
    show('')
    fail('')
    setBusy(true)
    try { show(await issueTransfer(game, team)) }
    catch (e) { fail(e instanceof Error ? e.message : 'Не удалось получить код') }
    finally { setBusy(false) }
  }

  return <details>
    <summary className="adm-btn">Сменить телефон команды</summary>
    <p>Передай код только капитану. После ввода старый телефон отключится. В команду перенесутся только сохранённые ответы.</p>
    <select aria-label="Команда для переноса" value={team} disabled={busy}
      onChange={e => { select(e.target.value); show(''); fail('') }} style={{ maxWidth: '100%' }}>
      <option value="">Выбери команду</option>
      {teams.filter(t => t.game_id === game).map((t, i) =>
        <option key={t.id} value={t.id}>{i + 1}. {t.name} · {t.id.slice(0, 6)}</option>)}
    </select>
    <button className="adm-btn" disabled={!selected || busy} onClick={generate}>Получить код</button>
    {selected && code && <p role="status">Код на 2 минуты <strong>{code.match(/.{4}/g)?.join(' ')}</strong></p>}
    {error && <p role="alert">{error}</p>}
  </details>
}
