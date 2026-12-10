// ═══ «Лабиринт»: голографический стол — карта команды (10.136, этап 3, HANDOFF §3he) ═══
// Утверждённый макет: docs-dev/plans/2026-12-09-maze-holo-mockup.html. Производительность — план, раздел 6:
//  • стены — растр в canvas, считается один раз и кэшируется (`mazeRaster.ts`); туман — маска, перерисовывается при смене видимого набора;
//  • камера и наклон — ТОЛЬКО `transform` (слой-якорь `.mz-tilt` + слой карты `.mz-cam`), `viewBox` не двигается;
//  • нить, стена тупика, выход — лёгкая SVG без фильтров (свечение — широкая полупрозрачная линия); вечные анимации (голова, кольца
//    дверей, вспышка) — HTML-элементы с transform/opacity, чисто на композиторе; режим `lite` их выключает.
// Цифры дверей (маяки) — HTML НАД картой: стол наклонён, цифры стоят прямо. Их место считает та же проекция, что у браузера (`mazeProject`).
// Анимации (нить, раскрытие тумана, тупик, выход, закрытие тумана после показа карты) играют ТОЛЬКО на переходе, увиденном этой вкладкой
// (`animate`); после перезагрузки вкладки состояние рисуется сразу.
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MutableRefObject } from 'react'
import type { Cell, Maze } from '../../lib/mazeGen'
import type { MazeVisible } from '../../lib/mazeView'
import { BEACON_CS, MAZE_GEO, mazeBeaconLayout, mazeCamera, mazeProject, rasterRegion } from '../../lib/mazeScene'
import { paintFog, wallsFor } from './mazeRaster'

export interface MazeTableHandle {
  /** центр монеты-цифры «в покое» (viewport px) — отсюда растёт и сюда сворачивается модалка */
  beaconOrigin(digit: number): { x: number; y: number } | null
  /** где клетка карты на экране (viewport px) */
  cellPoint(x: number, y: number): { x: number; y: number } | null
}
export type MazeFxEvent = { kind: 'dead'; cell: Cell } | { kind: 'forward' } | { kind: 'exit' }

export interface MazeBeacon { digit: number; dead: boolean; cell: Cell }
interface Props {
  maze: Maze
  /** ключ карты: сид + сид команды + длина пути */
  mazeKey: string
  color: string
  vis: MazeVisible
  mode: 'play' | 'preview'
  /** маяки текущей развилки; null — не показывать */
  beacons: MazeBeacon[] | null
  selected: number | null
  /** выбранный маяк спрятан: на его месте модалка */
  hideSelected: boolean
  /** «пружинка» после сворачивания модалки / дрожь после промаха */
  pulse: { digit: number; key: string; kind: 'spring' | 'shake' } | null
  /** эта вкладка видела переход — играть анимации */
  animate: boolean
  lite: boolean
  handle: MutableRefObject<MazeTableHandle | null>
  onFx?: (e: MazeFxEvent) => void
}

const CELL = MAZE_GEO.cell
const cu = (n: number) => `${n.toFixed(3)}cqw`
const C = (c: Cell) => `${c.x + 0.5} ${c.y + 0.5}`
const pathOf = (cells: Cell[]) => (cells.length < 2 ? '' : 'M' + cells.map(C).join('L'))
const THREAD_MS = 1100

function Wall({ c, dim }: { c: Cell; dim?: boolean }) {
  const x = c.x + 0.5, y = c.y + 0.5
  return (
    <g className={`mz-wall${dim ? ' dim' : ''}`} transform={`translate(${x} ${y})`}>
      <rect x={-0.78} y={-0.58} width={1.56} height={1.16} rx={0.1} />
      <path d="M-.78 0H.78M-.26 -.58V0M.26 0V.58" />
    </g>
  )
}

export function MazeTable(p: Props) {
  const { maze, mazeKey, color, vis, mode, beacons, selected, hideSelected, pulse, animate, lite, handle, onFx } = p
  const region = useMemo(() => rasterRegion(maze), [maze])
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [wallColor, setWallColor] = useState('#22d3ee')
  const full = mode === 'preview'
  const onFxRef = useRef(onFx); onFxRef.current = onFx

  // цвет стен — переменная темы (`--accent2`); холст её сам не видит
  useLayoutEffect(() => {
    const c = rootRef.current ? getComputedStyle(rootRef.current).getPropertyValue('--accent2').trim() : ''
    if (c && c !== wallColor) setWallColor(c)
  }, [wallColor])

  // ── что нарисовано статически, а что играет анимацию ──
  const trailLen = vis.trail.length
  const deadKeys = vis.doors.filter(d => d.state === 'dead').map(d => `${d.fork}:${d.digit}`)
  const sig = `${mazeKey}|${trailLen}|${vis.exited ? 1 : 0}|${deadKeys.join(',')}`
  const [drawLen, setDrawLen] = useState(trailLen)
  const [seg, setSeg] = useState<{ from: number; to: number; key: string } | null>(null)
  const [deadFx, setDeadFx] = useState<{ fork: number; digit: number; key: string } | null>(null)
  const [burst, setBurst] = useState<string | null>(null)
  const prevRef = useRef<{ key: string; trailLen: number; dead: Set<string>; exited: boolean } | null>(null)

  useLayoutEffect(() => {
    const prev = prevRef.current
    const dead = new Set(deadKeys)
    prevRef.current = { key: mazeKey, trailLen, dead, exited: vis.exited }
    const timers: number[] = []
    const later = (fn: () => void, ms: number) => { timers.push(window.setTimeout(fn, ms)) }
    if (!prev || prev.key !== mazeKey || !animate) { setDrawLen(trailLen); setSeg(null); setDeadFx(null); return }
    if (trailLen > prev.trailLen) {
      const key = `${mazeKey}-${trailLen}`
      setDrawLen(prev.trailLen); setSeg({ from: prev.trailLen - 1, to: trailLen - 1, key })
      later(() => { setDrawLen(trailLen); setSeg(null); onFxRef.current?.({ kind: 'forward' }) }, THREAD_MS + 60)
      if (vis.exited && !prev.exited) later(() => { setBurst(key); onFxRef.current?.({ kind: 'exit' }) }, THREAD_MS - 100)
    } else setDrawLen(trailLen)
    const fresh = vis.doors.find(d => d.state === 'dead' && !prev.dead.has(`${d.fork}:${d.digit}`))
    if (fresh) {
      const door = maze.forks[fresh.fork]?.doors.find(x => x.digit === fresh.digit)
      const end = door?.cells[door.cells.length - 1]
      setDeadFx({ fork: fresh.fork, digit: fresh.digit, key: `${mazeKey}-d${fresh.fork}-${fresh.digit}` })
      if (end) later(() => onFxRef.current?.({ kind: 'dead', cell: end }), THREAD_MS + 150)
      later(() => setDeadFx(null), THREAD_MS + 1700)
    }
    return () => { timers.forEach(clearTimeout) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sig, animate])

  // ── стены × туман ──
  const fogRef = useRef<{ key: string; revealed: ReadonlySet<number>; full: boolean } | null>(null)
  useEffect(() => {
    const view = canvasRef.current
    if (!view) return
    const walls = wallsFor(maze, mazeKey, wallColor)
    const key = `${mazeKey}|${wallColor}`
    const target = vis.revealed
    const snap = () => { paintFog(view, walls, maze, target, null, full); fogRef.current = { key, revealed: target, full } }
    const prev = fogRef.current
    if (!prev || prev.key !== key || !animate) { snap(); return }
    let dir: 'grow' | 'shrink' | null = null
    let cells: number[] = []
    if (prev.full && !full) { dir = 'shrink'; cells = walls.open.filter(k => !target.has(k)) }
    else if (!full) { cells = [...target].filter(k => !prev.revealed.has(k)); if (cells.length) dir = 'grow' }
    if (!dir || !cells.length) { snap(); return }
    const stable = dir === 'grow' ? prev.revealed : target
    const dur = dir === 'grow' ? 900 : 1400, delay = dir === 'grow' ? 350 : 250
    const t0 = performance.now()
    let raf = 0, last = 0, cancelled = false
    const step = (now: number) => {
      if (cancelled) return
      const t = Math.min(1, Math.max(0, (now - t0 - delay) / dur))
      const e = 1 - Math.pow(1 - t, 3)
      if (now - last >= 60 || t === 1) { last = now; paintFog(view, walls, maze, stable, { cells, f: dir === 'grow' ? e : 1 - e }, false) }
      if (t < 1) raf = requestAnimationFrame(step); else snap()
    }
    raf = requestAnimationFrame(step)
    return () => { cancelled = true; cancelAnimationFrame(raf) }
  }, [maze, mazeKey, wallColor, vis, full, animate])

  // ── камера и наклон ──
  const cam = mazeCamera(region, vis.head, mode)
  const camStyle: CSSProperties = {
    width: cu(region.rw * CELL), height: cu(region.rh * CELL),
    transform: `scale(${cam.k.toFixed(4)}) translate(${cu(-cam.px)}, ${cu(-cam.py)})`,
    transition: animate ? undefined : 'none',
  }
  const tiltStyle: CSSProperties = { transform: `rotateX(${cam.tilt}deg)`, transition: animate ? undefined : 'none' }
  const at = (c: Cell, dx = 0, dy = 0): CSSProperties => ({ left: cu((c.x + 0.5 + dx - region.rx0) * CELL), top: cu((c.y + 0.5 + dy - region.ry0) * CELL) })

  // ── маяки: проекция точек дверей ──
  const headPt = { x: vis.head.x + 0.5, y: vis.head.y + 0.5 }
  const bpos = useMemo(() => (beacons && !full ? beacons.filter(b => !b.dead).map(b => ({ b, ...mazeProject({ x: b.cell.x + 0.5, y: b.cell.y + 0.5 }, headPt, 1, MAZE_GEO.tiltDeg) })) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [beacons, full, vis.head.x, vis.head.y])
  const lifts = useMemo(() => mazeBeaconLayout(bpos.map(q => ({ digit: q.b.digit, x: q.x, y: q.y })), BEACON_CS), [bpos])

  useEffect(() => {
    handle.current = {
      beaconOrigin(digit) {
        const el = rootRef.current?.querySelector<HTMLElement>(`.mz-beacon[data-digit="${digit}"]`)
        if (!el) return null
        const r = el.getBoundingClientRect()
        const coin = el.querySelector<HTMLElement>('.mz-coin')
        return { x: r.left + r.width / 2, y: r.top + (coin?.offsetHeight ?? 0) / 2 }
      },
      cellPoint(x, y) {
        const st = rootRef.current?.closest<HTMLElement>('.mz-stage')
        if (!st) return null
        const r = st.getBoundingClientRect()
        const q = mazeProject({ x: x + 0.5, y: y + 0.5 }, headPt, cam.k, cam.tilt)
        return { x: r.left + (q.x / 100) * r.width, y: r.top + (q.y / 100) * r.width }
      },
    }
    return () => { handle.current = null }
  })

  const trailD = pathOf(vis.trail.slice(0, Math.max(1, drawLen)))
  const segCells = seg ? vis.trail.slice(seg.from, seg.to + 1) : []
  const fxDoor = deadFx ? maze.forks[deadFx.fork]?.doors.find(d => d.digit === deadFx.digit) : undefined
  const fxCells = deadFx && fxDoor ? [maze.forks[deadFx.fork].cell, ...fxDoor.cells] : []
  const deadList = vis.doors.filter(d => d.state === 'dead' && !(deadFx && deadFx.fork === d.fork && deadFx.digit === d.digit))
    .map(d => { const door = maze.forks[d.fork]?.doors.find(x => x.digit === d.digit); return door ? { d, door, cells: [maze.forks[d.fork].cell, ...door.cells] } : null })
    .filter((x): x is NonNullable<typeof x> => !!x)

  return (
    <div ref={rootRef} className={`mz-table${lite ? ' lite' : ''}`} data-mode={mode} style={{ '--c': color } as CSSProperties}>
      <div className="mz-persp">
        <div className="mz-tilt" style={tiltStyle}>
          <div className="mz-cam" style={camStyle}>
            <canvas ref={canvasRef} className="mz-view" />
            <svg className="mz-fx" viewBox={`${region.rx0} ${region.ry0} ${region.rw} ${region.rh}`} preserveAspectRatio="none" aria-hidden="true">
              {deadList.map(({ d, door, cells }) => (
                <g key={`${d.fork}-${d.digit}`}>
                  <path className="mz-dpath" d={pathOf(cells)} />
                  <Wall c={door.cells[door.cells.length - 1]} dim />
                </g>
              ))}
              {trailD && <>
                <path className="mz-th g1" d={trailD} /><path className="mz-th g2" d={trailD} /><path className="mz-th g3" d={trailD} />
              </>}
              {seg && segCells.length > 1 && <g key={seg.key} className="mz-seg">
                <path className="mz-th g1" d={pathOf(segCells)} pathLength={1} /><path className="mz-th g2" d={pathOf(segCells)} pathLength={1} />
                <path className="mz-th g3" d={pathOf(segCells)} pathLength={1} />
              </g>}
              {deadFx && fxCells.length > 1 && <g key={deadFx.key} className="mz-dfx">
                <path className="mz-th g1" d={pathOf(fxCells)} pathLength={1} /><path className="mz-th g3" d={pathOf(fxCells)} pathLength={1} />
                <g className="mz-wall-in"><Wall c={fxCells[fxCells.length - 1]} /></g>
              </g>}
              {vis.exit && <g className={`mz-gate${vis.exited ? ' on' : ''}`} transform={`translate(${vis.exit.x + 0.5} ${vis.exit.y + 0.5})`}>
                <circle r={1.15} /><path d="M-.38 .46V-.1a.38 .38 0 0 1 .76 0V.46z" />
              </g>}
              {full && <>
                <g className="mz-gate on" transform={`translate(${maze.exit.x + 0.5} ${maze.exit.y + 0.5})`}><circle r={1.3} /><path d="M-.42 .5V-.1a.42 .42 0 0 1 .84 0V.5z" /></g>
                {maze.forks.map((f, i) => <circle key={`f${i}`} className="mz-fork" cx={f.cell.x + 0.5} cy={f.cell.y + 0.5} r={0.5} />)}
                {maze.forks.flatMap((f, i) => f.doors.map(d => (
                  <g key={`n${i}-${d.digit}`} className="mz-num" transform={`translate(${d.cells[0].x + 0.5} ${d.cells[0].y + 0.5})`}>
                    <circle r={0.62} /><text y={0.3} textAnchor="middle">{d.digit}</text>
                  </g>
                )))}
              </>}
            </svg>
            {!full && <div className="mz-head" key={`h${drawLen}`} style={at(vis.trail[Math.max(0, drawLen - 1)] ?? vis.head)}><i /><b /></div>}
            {burst && vis.exit && <div key={burst} className="mz-burst" style={at(vis.exit)}><i /><i /><i /></div>}
            {beacons && !full && beacons.map(b => (
              <div key={`pin${b.digit}`} className="mz-pin" data-pin={b.digit} style={at(b.cell)} />
            ))}
            {beacons && !full && beacons.filter(b => !b.dead).map(b => (
              <div key={`ring${b.digit}`} className={`mz-ring${selected != null && selected !== b.digit ? ' dim' : ''}`} style={at(b.cell)} />
            ))}
          </div>
        </div>
      </div>
      <div className="mz-bcn">
        {bpos.map((q, i) => {
          const sel = selected === q.b.digit
          const dim = selected != null && !sel
          const fx = pulse && pulse.digit === q.b.digit ? pulse : null
          return (
            <div key={q.b.digit} className={`mz-beacon${dim ? ' dim' : ''}${sel ? ' sel' : ''}${sel && hideSelected ? ' hid' : ''}${fx ? ` ${fx.kind}` : ''}`}
              data-digit={q.b.digit} data-fx={fx?.key}
              style={{ left: cu(q.x), top: cu(q.y), '--lift': cu(lifts[i]?.lift ?? 0) } as CSSProperties}>
              <div className="mz-bob"><div className="mz-coin" style={{ animationDelay: `${-i * 1.7}s` }}><i>{q.b.digit}</i><i>{q.b.digit}</i></div></div>
              <div className="mz-stem" />
            </div>
          )
        })}
      </div>
    </div>
  )
}
