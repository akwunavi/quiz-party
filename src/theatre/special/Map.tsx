import { memo, useId } from 'react'
import { asset } from '../Stage'
import type { Maze } from '../../lib/mazeGen'
import type { MazeVisible } from '../../lib/mazeView'

export const RouteMap = memo(function RouteMap({ maze, vis, preview, fork }: {
  maze: Maze; vis: MazeVisible; preview: boolean; fork?: number
}) {
  const gradient = useId()
  // Adjacent open cells are connected by construction, including side spurs.
  // Never emit paths, digits or bounds of unexplored cells during play.
  const cells = preview ? new Set(maze.open.flatMap((open, i) => open ? [i] : [])) : vis.revealed
  const road: string[] = [], arches: string[] = [], stairs: string[] = []
  let x0 = maze.w, y0 = maze.h, x1 = 0, y1 = 0
  for (const key of cells) {
    const x = key % maze.w, y = Math.floor(key / maze.w)
    x0 = Math.min(x, x0); y0 = Math.min(y, y0)
    x1 = Math.max(x, x1); y1 = Math.max(y, y1)
    if (x + 1 < maze.w && cells.has(key + 1)) {
      road.push(`M${x} ${y}h1`)
      arches.push(`M${x - .08} ${y + .1}h1.16v.88h-.18q-.03-.56-.4-.56t-.4.56h-.18z`)
    }
    if (cells.has(key + maze.w)) {
      road.push(`M${x} ${y}v1`)
      stairs.push(`M${x - .21} ${y + .28}h.42m-.43 .2h.44m-.45 .2h.46`)
    }
  }
  const route = road.join('')
  return <svg className="th-map" viewBox={`${x0-1} ${y0-1} ${x1-x0+2} ${y1-y0+2.35}`} aria-label="Маршрут команды">
    <defs><linearGradient id={gradient} x2="0" y2="1">
      <stop stopColor="#df7046"/><stop offset=".45" stopColor="#894458"/><stop offset="1" stopColor="#382247"/>
    </linearGradient></defs>
    <path d={arches.join('')} fill={`url(#${gradient})`} stroke="#341735" strokeWidth=".035"/>
    <g fill="none" strokeLinecap="round">
      <path d={route} transform="translate(0 .13)" stroke="#602340" strokeWidth=".72"/>
      <path d={route} stroke="#9e4833" strokeWidth=".66"/>
      <path d={route} stroke="#ffbd61" strokeWidth=".54"/>
      <path d={route} stroke="#fff2b6" strokeWidth=".32"/>
      <path d={stairs.join('')} stroke="#984531" strokeWidth=".055"/>
    </g>
    {preview && maze.forks.map(f => <image key={f.idx} href={asset('passage.png')} x={f.cell.x-.39} y={f.cell.y-.91} width=".78" height="1.16"/>)}
    <circle cx={vis.head.x} cy={vis.head.y} r=".34" fill="#36e6cc" stroke="#143549" strokeWidth=".1"/>
    {(preview || vis.exited) && <text x={maze.exit.x} y={maze.exit.y+.42} fontSize="1.65" textAnchor="middle" paintOrder="stroke" stroke="#7f2d13" strokeWidth=".11" fill="#fff2a1">★</text>}
    {!preview && vis.doors.filter(d => d.fork === fork).map(d => <g key={d.digit} transform={`translate(${d.cell.x} ${d.cell.y})`}>
      <circle r=".45" fill="#55152c" stroke="#f8bf60" strokeWidth=".08"/>
      <text textAnchor="middle" y=".23" fontSize=".66" fill="#fff5c3">{d.state === 'dead' ? '×' : d.digit}</text>
    </g>)}
  </svg>
})
