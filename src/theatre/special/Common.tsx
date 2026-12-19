import { useEffect, useState } from 'react'
import { Fit as Text, Stage } from '../Stage'
import './special.css'

export function Fit({ text, className = '' }: { text: string; className?: string }) {
  return <Text className={'th-special-fit ' + className}>{text}</Text>
}

export function Wave() {
  return <svg className="th-wave" viewBox="0 0 400 72" aria-hidden="true">
    {Array.from({ length: 60 }, (_, i) => {
      const h = Math.round(5 + 59 * Math.abs(Math.sin(i * 0.49) * Math.cos(i * 0.13)))
      return <rect key={i} x={i * 6.7} y={36 - h / 2} width="3" height={h} rx="1" />
    })}
  </svg>
}

export const num = (n: number) => n.toLocaleString('ru-RU')

export function usePage(count: number, length: number) {
  const [page, setPage] = useState(0)
  const pages = Math.max(1, Math.ceil(count / length))
  useEffect(() => {
    if (pages <= 1) return
    const id = setInterval(() => setPage(p => (p + 1) % pages), 7000)
    return () => clearInterval(id)
  }, [pages])
  const index = page % pages
  return { start: index * length, marker: pages > 1 ? <small>{index + 1} / {pages}</small> : null }
}

export function Scores({ rows, title, caption }: {
  rows: { id: string; name: string; pts: number; place?: number | null }[]
  title: string; caption: string
}) {
  const { start, marker } = usePage(rows.length, 12)
  const slice = rows.slice(start, start + 12)
  return <Stage title={title} label="Итоги раунда">
    <section className="th-scores">
      <strong>{caption}</strong>
      <div className="th-rows" style={{ gridTemplateRows: `repeat(${Math.min(6, slice.length)}, 1fr)` }}>
        {slice.map(row => <div key={row.id}>
          {row.place != null && <span>{row.place}</span>}
          <Fit text={row.name} />
          <b>{num(row.pts)}</b>
        </div>)}
      </div>
      {marker}
    </section>
  </Stage>
}
