import type { CSSProperties } from 'react'
import { Fit } from './Stage'
import { useStagePage } from './useStagePage'
import './cast.css'

export type Entry = { name: string; text: string; ok: boolean | null; color?: string }

/** Only the rows supplied by the current round may be shown. Keep the
 * verdict empty until the host checks the answer. */
export function Cast({ entries }: { entries: Entry[] }) {
  const longest = entries.reduce((n, r) => Math.max(n, r.text.length, r.name.length), 0)
  const size = longest > 120 ? 3 : longest > 35 ? 5 : 7
  const { start, end, index, pages } = useStagePage(entries.length, size)
  if (!entries.length) return null
  const rows = entries.slice(start, end)
  return <div className="th-question-cast">
    <table aria-label="Ответы команд" style={{ '--count': rows.length, '--capacity': size } as CSSProperties}>
      <thead><tr><th scope="col">Команда</th><th scope="col">Ответ</th><th scope="col" aria-label="Результат"/></tr></thead>
      <tbody>{rows.map(({ name, text, ok, color }, i) =>
        <tr key={start + i}>
          <th scope="row">
            {color && <i aria-hidden="true" style={{ backgroundColor: color }}/>}
            <Fit>{name}</Fit>
          </th>
          <td><Fit>{text || '—'}</Fit></td>
          <td aria-label={ok == null ? 'Не проверено' : ok ? 'Верно' : 'Неверно'} data-correct={ok ?? undefined}>
            {ok == null ? '' : ok ? '✓' : '✗'}
          </td>
        </tr>)}</tbody>
    </table>
    {pages > 1 && <small>{index + 1} / {pages}</small>}
  </div>
}
