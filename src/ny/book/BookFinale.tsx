// ═══ «Книга»: финал с раскрытием закрытых раундов — «кожа» над чистым планом (lib/finalePlan.ts), 10.84, HANDOFF §3gm ═══
// Здесь только оформление: полосы-ленты, значок и имя, прирост «+N» внутри полосы, счёт, затемнение, вспышка, таблица. Что и в каком порядке
// показывать, решает план (шаги, кадры, тайминги, слоты строк). Кадры — готовые состояния; компонент лишь проигрывает их по таймерам
// и отдаёт переходам стилей (CSS) плавность. Таймеры чистятся в cleanup. Начало шага = конец предыдущего (перезагрузка проектора не ломает картину).
import { HostActions } from '../../components/screens/ProjectorControls'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MutableRefObject, type ReactNode } from 'react'
import { useResultSheet } from '../../hooks/useResultSheet'
import { useFitText } from '../../hooks/useFitText'
import { TeamMark } from '../../components/TeamMark'
import { FIN_T, startFrame, stepTimeline, type Frame, type FinalePlan, type RowFrame } from '../../lib/finalePlan'
import { fmtPts } from './resultsPlan'

export interface FinaleTeam { id: string; name: string; color?: string; icon?: string | null }

/** Счёт, который «набегает» к новому значению (целыми, на последнем шаге — точное значение, в т. ч. дробное). */
function Count({ value, ms }: { value: number | null; ms: number }) {
  const [shown, setShown] = useState<number | null>(value)
  const live = useRef<number | null>(value)
  useEffect(() => {
    const from = live.current
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (value == null || from == null || reduce || from === value) { live.current = value; setShown(value); return }
    const t0 = performance.now()
    let raf = 0
    const tick = () => {
      const p = Math.min(1, (performance.now() - t0) / ms)
      const v = p >= 1 ? value : Math.round(from + (value - from) * (1 - Math.pow(1 - p, 2)))
      live.current = v; setShown(v)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, ms])
  return <>{shown == null ? '?' : fmtPts(shown)}</>
}

/** Имя в рамке с определённой высотой (высота полосы): useFitText подбирает наибольший кегль, 1–2 строки, слова не рвутся. */
function Name({ name }: { name: string }) {
  const ref: MutableRefObject<HTMLSpanElement | null> = useFitText<HTMLSpanElement>([name], { range: () => {
    const h = ref.current?.parentElement?.clientHeight ?? 0
    return { min: Math.max(8, h * 0.12), max: Math.max(12, h * 0.6) }
  } })
  // имя в две строки: число и место встают по центру, а не по первой базовой линии (data-two на строке)
  useLayoutEffect(() => {
    const el = ref.current, row = el?.closest('.bkf-row')
    if (!el || !row) return
    const upd = () => row.toggleAttribute('data-two', el.offsetHeight > parseFloat(getComputedStyle(el).lineHeight) * 1.5)
    upd()
    const ro = new ResizeObserver(upd); ro.observe(el)
    return () => ro.disconnect()
  }, [name]) // eslint-disable-line react-hooks/exhaustive-deps
  return <span className="bkf-nmbox"><span className="bkf-nm" ref={ref}>{name}</span></span>
}

/** Имя в таблице разбивки: рамка с высотой строки, кегль подбирает useFitText (1–3 слова, до ~40 знаков, одно длинное слово) — в строку, не выше строки. */
function TableName({ name }: { name: string }) {
  const ref: MutableRefObject<HTMLSpanElement | null> = useFitText<HTMLSpanElement>([name], { range: () => {
    const h = ref.current?.parentElement?.clientHeight ?? 0
    return { min: Math.max(8, h * 0.1), max: Math.max(12, h * 0.6) }
  } })
  return <span className="bkf-tnbox"><span className="bkf-tnm" ref={ref}>{name}</span></span>
}

/** Плиток бархата в ленте: четные зеркалятся (CSS). Хватает на самую длинную полосу при 10 командах (плитка = 640 пикселей ассета). */
const MID_TILES = Array.from({ length: 10 }, (_, i) => i)

function Row({ team, r, depth }: { team: FinaleTeam; r: RowFrame; depth: number }) {
  // Место на развороте следует за текущим слотом, включая смену лидера.
  const layout = { '--slot': r.slot % depth, '--page': Math.floor(r.slot / depth), '--f': r.frac } as CSSProperties
  return (
    <div className="bkf-row" data-tone={r.tone} data-drum={r.drum ? '1' : undefined} style={layout}>
      <span className="bkf-rk">{r.rank ?? '·'}</span>
      <div className="bkf-fill">
        <span className="bkf-art" aria-hidden="true">
          <span className="bkf-capl" />
          <span className="bkf-mid">{MID_TILES.map(i => <i key={i} />)}</span>
          <span className="bkf-capr" />
        </span>
        <TeamMark className="bkf-mark" icon={team.icon} color={team.color} />
        <Name name={team.name} />
        {r.delta && (
          <span key={r.delta.key} className={`bkf-delta ${r.delta.kind}`}>
            {r.delta.text}{r.delta.sub && <small>{r.delta.sub}</small>}
          </span>
        )}
        <span className="bkf-sc"><Count value={r.score} ms={FIN_T.grow} /></span>
      </div>
    </div>
  )
}

/** Название раунда/этапа над полосами: вписывается по ширине и высоте своей рамки. */
function Label({ text }: { text: string }) {
  const ref: MutableRefObject<HTMLHeadingElement | null> = useFitText<HTMLHeadingElement>([text], { range: () => {
    const h = ref.current?.parentElement?.clientHeight ?? 0
    return { min: Math.max(14, h * 0.3), max: Math.max(20, h * 0.8) }
  } })
  return <div className="bkf-labelbox"><h2 className="bkf-label" ref={ref}>{text || ' '}</h2></div>
}

export function BookFinale({ plan, step, teams, onDone, actions }: {
  plan: FinalePlan
  step: number
  teams: FinaleTeam[]
  /** шаг отыграл до конца (вызывается один раз за проигрыш шага) */
  onDone: (step: number) => void
  actions: ReactNode
}) {
  const byId = useMemo(() => new Map(teams.map(t => [t.id, t])), [teams])
  const frame = useFinaleFrame(plan, step, onDone)
  const n = plan.teamIds.length
  const spread = n > 18
  const depth = spread ? Math.ceil(n / 2) : n
  const sheet = useResultSheet(plan.table.rows.length, plan.table.cols.length, frame.table, 10)
  const rows = plan.table.rows.slice(sheet.rowStart, sheet.rowEnd)
  const cols = plan.table.cols.slice(sheet.colStart, sheet.colEnd)
  // Ширина чисел в долях кегля с запасом на знак, точку и отступы.
  const units = (v: number) => fmtPts(v).replace(/[.,]/g, '').length * .6 + .55
  const cellUnits = Math.max(2.4, ...rows.flatMap(r => r.parts.slice(sheet.colStart, sheet.colEnd).map(units)))
  const totalUnits = Math.max(3, ...rows.map(r => units(r.total)))
  const caption = frame.table && sheet.count > 1 ? `${frame.label} · ${sheet.page + 1} / ${sheet.count}` : frame.label
  // шапка с названием — только у гонки и таблицы; в раскрытии подписей нет, и места под них тоже (по виду шага, а не по тексту кадра: размер сцены не прыгает внутри шага)
  const headRoom = plan.steps[Math.min(step, plan.steps.length - 1)].kind === 'race' || frame.table
  const size = n <= 6 ? 'l' : n <= 8 ? 'm' : 's'
  return (
    <div className="host-screen bkr-screen bkf-screen" data-teams={n} data-size={size} data-table={frame.table ? '1' : undefined} data-flash={frame.flash ? '1' : undefined}>
      <span className="bkf-vig" data-on={frame.vig ? '1' : undefined} aria-hidden="true" />
      {frame.flash && <span className="bkf-flash" aria-hidden="true" />}
      {headRoom && <Label text={caption} />}
      <div className="bkf-pips" aria-hidden="true">
        {frame.pips.map((p, i) => <span key={i} className={`bkf-pip ${p.state}`}>{p.state === 'secret' ? '?' : p.label}</span>)}
      </div>
      <div className="bkf-stage" data-spread={spread || undefined} style={{ '--n': depth } as CSSProperties}>
        <div className="bkf-rows" data-hidden={frame.table ? '1' : undefined}>
          {plan.teamIds.map(id => {
            const t = byId.get(id)
            return t ? <Row key={id} team={t} depth={depth} r={frame.rows[id]} /> : null
          })}
        </div>
        <div className="bkf-tblwrap" data-on={frame.table ? '1' : undefined}>
          <table className="bkf-table" data-cols={cols.length} style={{ '--n': rows.length + 1,
            '--cell-fit': `${58 / Math.max(1, cols.length) / cellUnits}cqw`, '--total-fit': `${12 / totalUnits}cqw` } as CSSProperties}>
            <thead><tr>
              <th className="n">КОМАНДА</th>
              {cols.map(c => <th key={c.idx}>Р{c.num}</th>)}
              <th className="t">ИТОГО</th>
            </tr></thead>
            <tbody>
              {rows.map(r => {
                const t = byId.get(r.id)
                return (
                  <tr key={r.id} className={plan.place.get(r.id) === 1 ? 'w' : undefined}>
                    <td className="n"><span className="bkf-tn">{t && <TeamMark className="bkf-tmark" icon={t.icon} color={t.color} />}<TableName name={t?.name ?? ''} /></span></td>
                    {r.parts.slice(sheet.colStart, sheet.colEnd).map((v, i) => <td key={i} className={r.best[sheet.colStart + i] ? 'best' : undefined}>{fmtPts(v)}</td>)}
                    <td className="t">{fmtPts(r.total)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
      <HostActions>{actions}</HostActions>
    </div>
  )
}


export function useFinaleFrame(plan: FinalePlan, step: number, onDone: (step: number) => void) {
  const [cur, setFrame] = useState<Frame>(() => startFrame(plan, step))
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  useLayoutEffect(() => {
    const tl = stepTimeline(plan, step)
    setFrame(startFrame(plan, step))
    const timers = tl.frames.map(f => window.setTimeout(() => setFrame(f), f.at))
    timers.push(window.setTimeout(() => doneRef.current(step), tl.durationMs))
    return () => timers.forEach(t => window.clearTimeout(t))
  }, [plan, step])

  // план мог смениться раньше, чем эффект подставил кадр (команда пришла/ушла, поправили очки): без этой проверки строка без кадра роняла экран
  return plan.teamIds.every(id => cur.rows[id]) ? cur : startFrame(plan, step)
}
