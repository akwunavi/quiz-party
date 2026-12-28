import { useState } from 'react'
import { buildReport, type Data } from '../../lib/questionReport'
import type { LoadedPack } from '../../lib/packLoader'
import { ToolBtn } from './EdUi'

export function QuestionReport({ pack, data }: { pack: LoadedPack; data: Data }) {
  const [sort, setSort] = useState(false)
  const rows = buildReport(pack, data)
  if (!rows.length) return <p className="wide" role="status">Для вопросов этого пакета нет записей о показах и ответах.</p>
  if (sort) rows.sort((a, b) => (a.correctPct ?? 101) - (b.correctPct ?? 101))
  const graded = rows.reduce((n, r) => n + r.graded, 0)
  const correct = rows.reduce((n, r) => n + r.correct, 0)
  const pending = rows.reduce((n, r) => n + r.pending, 0)
  return <section className="wide" aria-label="Статистика вопросов" style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
    <p role="status">Вопросов с данными · {rows.length}<br />
      Верных · {correct} из {graded} проверенных{pending > 0 && <><br />Без оценки · {pending}</>}
    </p>
    <ToolBtn icon="list" onClick={() => setSort(v => !v)}>{sort ? 'По раундам' : 'Сначала сложные'}</ToolBtn>
    {rows.map(r => <details key={r.ref} style={{ paddingBlock: 8, borderBottom: '1px solid #8885' }}>
      <summary style={{ cursor: 'pointer', lineHeight: 1.6 }}>
        Р{r.round} · №{r.number} · <strong>{!r.total ? 'Нет ответов' : r.correctPct == null
          ? 'Без оценки' : r.correctPct + '% верных'}</strong>
        {r.graded > 0 && <> ({r.correct} из {r.graded})</>}
        <div>{r.text || r.title}</div>
      </summary>
      {r.title} · Ответов {r.total} · Без оценки {r.pending}
      {r.avgSpeed != null && <div>До первой отправки в среднем · {r.avgSpeed} с</div>}
    </details>)}
  </section>
}
