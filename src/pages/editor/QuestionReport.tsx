import { useMemo, useState } from 'react'
import { buildReport } from '../../lib/questionReport'
import { eveningReport, points, scoreText } from '../../lib/eveningReport'
import type { fetchReport } from '../../lib/editorApi'
import type { LoadedPack } from '../../lib/packLoader'
import { ToolBtn } from './EdUi'
import { TeamCard } from './TeamCard'

type Data = Awaited<ReturnType<typeof fetchReport>>
type Props = { pack: LoadedPack; data: Data }
const tabs = ['Вопросы', 'Качество', 'Команды', 'Динамика', 'Карточки']
const style = { paddingBlock: 10, borderBottom: '1px solid #8885' }

export function QuestionReport({ pack, data }: Props) {
  const [tab, setTab] = useState(0)
  const [game, setGame] = useState(data.ids[0] ?? '')
  const [sort, setSort] = useState(false)
  const [flagged, setFlagged] = useState(false)
  const rows = useMemo(() => buildReport(pack, data), [pack, data])
  const graded = rows.reduce((n, r) => n + r.graded, 0)
  const correct = rows.reduce((n, r) => n + r.correct, 0)
  const pending = rows.reduce((n, r) => n + r.pending, 0)
  const quality = tab === 1
  const list = quality && flagged ? rows.filter(r => r.flags.length) : [...rows]
  if (sort) list.sort((a, b) => (a.correctPct ?? 101) - (b.correctPct ?? 101))
  const votes = rows.reduce((n, r) => n + r.votes, 0)
  const avg = votes ? rows.reduce((n, r) => n + (r.average ?? 0) * r.votes, 0) / votes : null
  return <section className="wide" aria-label="Статистика игры" style={{ minWidth: 0, overflowWrap: 'anywhere', lineHeight: 1.55 }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
      {tabs.map((name, i) => <button key={name} type="button" className="ed-tbtn" aria-pressed={tab === i}
        style={{ minHeight: 42, boxShadow: tab === i ? 'inset 0 -3px currentColor' : undefined }}
        onClick={() => setTab(i)}>{name}</button>)}
    </div>
    {tab >= 2 ? <>
      {data.ids.length > 1 && <label>Вечер
        <select className="pack-export-select" value={game} onChange={e => setGame(e.target.value)}>
          {data.plays.map(p => <option key={p.game_id} value={p.game_id}>
            {new Date(p.played_at).toLocaleString('ru-RU')} · {p.game_id.slice(0, 5)}
          </option>)}
        </select>
      </label>}
      <Evening key={game} pack={pack} data={data} game={game} tab={tab} />
    </> : !rows.length ? <p role="status">Для вопросов этого пакета нет данных.</p> : <>
      {quality ? <>
        <p>Оценка · {avg == null ? 'нет голосов' : avg.toFixed(1) + ' из 10 · голосов ' + votes}
          <br />На разбор · {rows.filter(r => r.flags.length).length} из {rows.length}</p>
        <label><input type="checkbox" checked={flagged} onChange={e => setFlagged(e.target.checked)} /> Только на разбор</label>
        <details><summary>Как отбираются вопросы</summary>
          У одного вопроса есть оценки и 4 или ниже, и 8 или выше, средняя ниже 6 при трёх и более голосах
          или одинаковый неверный ответ минимум дважды. Это повод проверить формулировку.
        </details>
      </> : <p role="status">Вопросов с данными · {rows.length}<br />
        Верных · {correct} из {graded} проверенных{pending > 0 && <><br />Без оценки · {pending}</>}
      </p>}
      <ToolBtn icon="list" onClick={() => setSort(v => !v)}>{sort ? 'По раундам' : 'Сначала сложные'}</ToolBtn>
      {!list.length && <p>Нет вопросов для разбора.</p>}
      {list.map(r => <details key={r.ref} style={style}>
        <summary style={{ cursor: 'pointer' }}>
          Р{r.round} · №{r.number} · <strong>{!r.total ? 'Нет ответов' : r.correctPct == null
            ? 'Без оценки' : r.correctPct + '% верных'}</strong>
          {r.graded > 0 && <> ({r.correct} из {r.graded})</>}
          {quality && <><br />{r.average == null ? 'Нет голосов' : r.average.toFixed(1) + ' / 10 · голосов ' + r.votes}
            {r.flags.length > 0 && <><br /><strong>{r.flags.join(' · ')}</strong></>}</>}
          <br />{r.text || r.title}
        </summary>
        {r.title} · Ответов {r.total} · Без оценки {r.pending}
        {r.avgSpeed != null && <div>До первой отправки в среднем · {r.avgSpeed} с</div>}
        {quality && r.frequent && <div>Частая ошибка · «{r.frequent[0]}» × {r.frequent[1]}</div>}
      </details>)}
    </>}
  </section>
}

function Evening({ pack, data, game, tab }: Props & { game: string; tab: number }) {
  const [id, setId] = useState('')
  const result = useMemo(() => eveningReport(pack, data, game), [pack, data, game])
  const row = result.teams.find(r => r.team.id === id) ?? result.teams[0]
  if (!row) return <p role="status">{result.missing ? 'Состав команд неполный. Места недоступны.' : 'Нет записей о зачётных раундах.'}</p>
  const byAccuracy = row.history.filter(h => h.graded).sort((a, b) => b.correct / b.graded - a.correct / a.graded)
  const best = byAccuracy[0], worst = byAccuracy[byAccuracy.length - 1]
  return <>
    <p>Места восстановлены по текущему пакету и сохранённым ответам. После правок пакета итоги могут отличаться.</p>
    <select aria-label="Команда" className="pack-export-select" value={row.team.id} onChange={e => setId(e.target.value)}>
      {result.teams.map(t => <option key={t.team.id} value={t.team.id}>{t.place}. {t.team.name} · {points(t.total)}</option>)}
    </select>
    {tab === 4 ? <TeamCard game={game} row={row} title={pack.name} /> : <>
      <h3>{row.team.name} · {row.place} место{row.shared && ' (общее)'} · {scoreText(row.total)}</h3>
      {tab === 2 ? <>
        {row.graded > 0 ? <p>Точность · {row.correctPct}% ({row.correct} из {row.graded})</p> : <p>Нет проверенных ответов</p>}
        {row.pending > 0 && <p>Без оценки · {row.pending}</p>}
        {row.avgSpeed != null && <p>До первой отправки в среднем · {row.avgSpeed} с</p>}
        {best && worst && best.correctPct !== worst.correctPct && <p>Выше всего точность · {best.label} ({best.correctPct}%)<br />
          Ниже всего · {worst.label} ({worst.correctPct}%)</p>}
        <small>Точность учитывает проверенные ответы. Время в раундах со ставками исключено, поскольку ставка могла прийти раньше ответа.</small>
      </> : <>
        <p>Места · {row.history.map(h => h.place).join(' → ')}</p>
        {row.facts.map(f => <div key={f}>{f}</div>)}
      </>}
      {row.history.map((h, i) => <div key={h.label} style={style}>
        <strong>{h.label} · {h.title}</strong><br />
        {tab === 2 ? <>
          {scoreText(h.score)}{h.graded > 0 && ' · верно ' + h.correct + ' из ' + h.graded}
          {h.avgSpeed != null && ' · ' + h.avgSpeed + ' с'}
        </> : <>
          {h.place} место · {scoreText(h.total)} · {h.place === 1 ? 'В лидерах' : 'До лидера ' + points(h.gap)}
          <details><summary>Все команды</summary>
            {result.rounds[i].rows.map(t => <div key={t.team.id}>{t.place}. {t.team.name} · {points(t.total)}</div>)}
          </details>
        </>}
      </div>)}
    </>}
  </>
}
