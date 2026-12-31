import { useEffect, useRef, useState } from 'react'
import { tvCatalog, type TvResult } from '../../lib/tvCatalog'

function save(game: TvResult, format: 'json' | 'csv') {
  const csv = format === 'csv'
  const columns = Array.from({ length: game.count }, (_, i) =>
    (game.schema === 2 ? 'Раунд ' : 'Вопрос ') + (i + 1) + (game.counted?.[i] === false ? ' (вне зачёта)' : ''))
  const rows = [
    ['Команда', 'Итого', ...columns],
    ...game.teams.map(t => [t.name, t.score, ...t.points]),
  ]
  const text = csv ? '\uFEFF' + rows.map(row => row.map(value => {
    if (typeof value === 'number') return String(value).replace('.', ',')
    const cell = /^[\s]*[=+@-]/.test(value) ? "'" + value : value
    return '"' + cell.replaceAll('"', '""') + '"'
  }).join(';')).join('\r\n') : JSON.stringify(game, null, 2)
  const url = URL.createObjectURL(new Blob([text], { type: csv ? 'text/csv;charset=utf-8' : 'application/json' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'tv-' + game.id + '.' + format
  a.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 30000)
}

function Result({ game }: { game: TvResult }) {
  const teams = [...game.teams].sort((a, b) => b.score - a.score)
  return <details>
    <summary>{game.title} · {new Date(game.ended).toLocaleString('ru-RU')}</summary>
    <p>{game.pack} · редакция {game.revision}</p>
    <div style={{ overflowX: 'auto', maxWidth: '100%' }} tabIndex={0} role="region" aria-label="Баллы команд">
      <table style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', borderSpacing: '12px 4px' }}>
        <thead><tr><th scope="col">Команда</th><th scope="col">Итого</th>
          {Array.from({ length: game.count }, (_, i) =>
            <th key={i} scope="col">{game.schema === 2 ? 'Р' : 'В'}{i + 1}{game.counted?.[i] === false ? '*' : ''}</th>)}
        </tr></thead>
        <tbody>{teams.map((team, i) => <tr key={i}>
          <th scope="row" style={{ textAlign: 'left' }}>{team.name}</th>
          <td><b>{team.score}</b></td>
          {team.points.map((value, j) => <td key={j} style={{ textAlign: 'right' }}>{value}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
    {game.counted?.includes(false) && <p>* Раунд вне зачёта</p>}
    <button type="button" onClick={() => save(game, 'csv')}>Скачать CSV</button>{' '}
    <button type="button" onClick={() => save(game, 'json')}>Скачать JSON</button>
  </details>
}

export function TelevisionArchive({ ownerId }: { ownerId: string }) {
  return <Archive key={ownerId} ownerId={ownerId} />
}

function Archive({ ownerId }: { ownerId: string }) {
  const request = useRef<AbortController | null>(null)
  const [page, setPage] = useState<{ items: TvResult[], more: boolean, offset: number }>()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  useEffect(() => () => request.current?.abort(), [])
  async function open(offset: number) {
    request.current?.abort()
    const task = new AbortController()
    request.current = task
    setLoading(true)
    setError('')
    try {
      const result = await tvCatalog(ownerId, task.signal).archive(offset)
      if (!task.signal.aborted) setPage({ ...result, offset })
    } catch (e) {
      if (!task.signal.aborted) {
        setPage(undefined)
        setError(e instanceof Error ? e.message : 'Не удалось получить итоги с ТВ')
      }
    } finally {
      if (!task.signal.aborted) setLoading(false)
    }
  }
  return <section aria-busy={loading} style={{ minWidth: 0, maxWidth: '100%' }}>
    <button type="button" disabled={loading} onClick={() => void open(0)}>
      {loading ? 'Загрузка…' : page ? 'Обновить итоги' : 'Итоги с ТВ'}
    </button>
    {error && <p role="alert">{error}</p>}
    {page && <>
      {!page.items.length && <p>Пока нет игр. На пульте ведущего открой «Пакеты» и передай итоги.</p>}
      {page.items.map(game => <Result key={game.id} game={game} />)}
      {page.offset > 0 && <button type="button" disabled={loading} onClick={() => void open(Math.max(0, page.offset - 20))}>Новее</button>}
      {page.more && <button type="button" disabled={loading} onClick={() => void open(page.offset + 20)}>Раньше</button>}
    </>}
  </section>
}
