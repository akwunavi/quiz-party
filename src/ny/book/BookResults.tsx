// ═══ «Книга»: промежуточные результаты (Б), итоговая таблица (Б), «вспоминаем игру» (А) — 28.11.2026, HANDOFF §3fj ═══
// Без подложки-плитки команды: имя — просто красивый текст (EB Garamond, чернила темы; у победителя финала — золотое тиснение на кожаной ленте),
// значок TeamMark — маленький слева от имени, по центру по высоте. Игровую логику не трогаем: места, суммы и прирост приходят готовыми.
import { HostActions } from '../../components/screens/ProjectorControls'
import { useLayoutEffect, type CSSProperties, type ReactNode, type MutableRefObject } from 'react'
import { useFitText } from '../../hooks/useFitText'
import { useNameHyphen } from '../../hooks/useNameHyphen'
import { NAME_FLOOR_U } from '../../lib/fitName'
import { bookUnit } from './adaptive/safeArea'
import { TeamMark } from '../../components/TeamMark'
import { FinMedal } from '../../components/FinMedal'
import type { RankRow } from '../../lib/ranking'
import { deltaView, finalPlan, fmtPts, interimPlan, pointsWord } from './resultsPlan'

/** Имя команды: значок (если есть) + текст, который useFitText вписывает в свою рамку (1–2 строки, слова не рвутся). */
function Who({ name, icon, color, hi = 0.56, lo = 0.26, className = '' }: {
  name: string; icon?: string | null; color?: string; hi?: number; lo?: number; className?: string
}) {
  const { text, onFit } = useNameHyphen(name, () => NAME_FLOOR_U * bookUnit({ w: window.innerWidth, h: window.innerHeight }))
  const ref: MutableRefObject<HTMLSpanElement | null> = useFitText<HTMLSpanElement>([text, hi, lo], { onFit, range: () => {
    const h = ref.current?.parentElement?.clientHeight ?? 0
    return { min: Math.max(9, h * lo), max: Math.max(12, h * hi) }
  } })
  // имя в две строки: числа строки встают по центру, а не по первой базовой линии (data-two на .bkr-line, CSS)
  useLayoutEffect(() => {
    const el = ref.current, line = el?.closest('.bkr-line')
    if (!el || !line) return
    const upd = () => line.toggleAttribute('data-two', el.offsetHeight > parseFloat(getComputedStyle(el).lineHeight) * 1.5)
    upd()
    const ro = new ResizeObserver(upd); ro.observe(el)
    return () => ro.disconnect()
  }, [name]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <span className={`bkr-who${className ? ' ' + className : ''}`}>
      {icon && <TeamMark className="bkr-mark" icon={icon} color={color} />}
      <span className="bkr-nmbox"><span className="bkr-nm" ref={ref}>{text}</span></span>
    </span>
  )
}

function Seal({ place, children }: { place: number; children: ReactNode }) {
  return <span className={`bkr-seal s${place}`}>{children}</span>
}

function Chip({ delta }: { delta: number | null | undefined }) {
  const v = deltaView(delta)
  return v ? <span className={`bkr-chip ${v.kind}`}>{v.text}</span> : <span className="bkr-chip none" aria-hidden="true" />
}

function Head({ kicker, title }: { kicker: string; title: string }) {
  return (<>
    <div className="bkr-kicker">{kicker}</div>
    <h2 className="bkr-h1">{title}</h2>
  </>)
}

/** Список «остальных»: место, значок+имя, сумма (и прирост — только на табло). Колонки заполняются сверху вниз. */
function RestList({ rows, plan, revealedFrom, total, delta, label }: {
  rows: RankRow[]; plan: { cols: number; perCol: number }; revealedFrom: (idx: number) => boolean
  total: (r: RankRow) => number; delta?: (r: RankRow) => number | null; label?: string
}) {
  if (rows.length === 0) return null
  return (
    <div className="bkr-rest" style={{ '--rows': plan.perCol, '--cols': plan.cols } as CSSProperties}>
      {label && <div className="bkr-rest-label">{label}</div>}
      <div className="bkr-listbox"><div className="bkr-list">
        {rows.map((r, i) => (
          <div key={r.team.id} className={`bkr-row ${revealedFrom(i) ? 'is-in' : 'is-veiled'}`}>
            <div className="bkr-line">
              <span className="bkr-place">{r.place}</span>
              <Who name={r.team.name} icon={r.team.icon} color={r.team.color} hi={0.6} lo={0.3} />
              <span className="bkr-score">{fmtPts(total(r))}</span>
              {delta && <Chip delta={delta(r)} />}
            </div>
          </div>
        ))}
      </div></div>
    </div>
  )
}

/** Промежуточные результаты: топ-3 крупно (медаль, имя, печать Σ, прирост), остальные — компактным списком. БЕЗ колонок раундов. */
export function BookInterim({ rows, revealed, total, delta, actions }: {
  rows: RankRow[]
  /** сколько мест открыто с конца (последнее место — первым, лидер — последним) */
  revealed: number
  total: (r: RankRow) => number
  /** прирост за последний сыгранный раунд; null — раунд не в зачёте (метки нет) */
  delta: (r: RankRow) => number | null
  actions: ReactNode
}) {
  const plan = interimPlan(rows)
  const n = rows.length
  const cols = n > 12 ? 2 : 1
  const per = Math.max(1, Math.ceil(n / cols))
  const withDelta = rows.some(r => delta(r) != null)
  return (
    <div className="host-screen bkr-screen bkr-interim" data-size={plan.size} data-teams={n}>
      <Head kicker="ПОЛОЖЕНИЕ КОМАНД" title="ПРОМЕЖУТОЧНЫЕ РЕЗУЛЬТАТЫ" />
      <div className="bkr-tables" style={{ '--columns': cols, '--line': Math.min(98, 620 / (per + 1)) } as CSSProperties}>
        {Array.from({ length: cols }, (_, col) => (
          <table key={col} aria-label="Промежуточные результаты">
            <thead><tr><th>№</th><th>Команда</th>{withDelta && <th>Раунд</th>}<th>Итого</th></tr></thead>
            <tbody>{rows.slice(col * per, (col + 1) * per).map((r, i) => {
              const shown = col * per + i >= n - revealed
              const d = deltaView(delta(r))
              return <tr key={r.team.id} className={shown ? 'is-in' : 'is-veiled'}>
                <td>{r.place}</td>
                <td><Who name={r.team.name} icon={r.team.icon} color={r.team.color} /></td>
                {withDelta && <td>{d?.text ?? '—'}</td>}
                <td>{fmtPts(total(r))}</td>
              </tr>
            })}</tbody>
          </table>
        ))}
      </div>
      <HostActions>{actions}</HostActions>
    </div>
  )
}

/** Итоговая таблица: победитель на кожаной ленте с золотым тиснением, 2–3 места с медалью и печатью, остальные списком. Без названий раундов и без «отрыва». */
export function BookFinal({ rows, revealed, total, actions }: {
  rows: RankRow[]; revealed: number; total: (r: RankRow) => number; actions: ReactNode
}) {
  const plan = finalPlan(rows)
  const n = rows.length
  const shown = (r: RankRow) => rows.indexOf(r) >= n - revealed
  return (
    <div className="host-screen bkr-screen bkr-final" data-size={plan.size} data-teams={n} data-ribbons={plan.champs.length}>
      <Head kicker="ИТОГИ ИГРЫ" title="НАШИ ПОБЕДИТЕЛИ" />
      <div className="bkr-ribbons">
        {plan.champs.map(r => (
          <div key={r.team.id} className={`bkr-ribbon ${shown(r) ? 'is-in' : 'is-veiled'}`}>
            <div className="bkr-ribbon-in">
              <FinMedal place={1} />
              <Who name={r.team.name} icon={r.team.icon} color={r.team.color} hi={0.62} lo={0.26} className="bkr-gold" />
              <span className="bkr-gold-sum">{fmtPts(total(r))}</span>
            </div>
          </div>
        ))}
      </div>
      {plan.medals.length > 0 && (
        <div className="bkr-medals">
          {plan.medals.map(r => (
            <div key={r.team.id} className={`bkr-mrow p${r.place} ${shown(r) ? 'is-in' : 'is-veiled'}`}>
              <div className="bkr-line">
                <FinMedal place={Math.min(3, Math.max(2, r.place)) as 2 | 3} />
                <Who name={r.team.name} icon={r.team.icon} color={r.team.color} hi={0.56} lo={0.28} />
                <Seal place={r.place}>{fmtPts(total(r))}</Seal>
              </div>
            </div>
          ))}
        </div>
      )}
      <RestList rows={plan.rest} plan={plan.list} revealedFrom={i => shown(plan.rest[i])} total={total} />
      <HostActions>{actions}</HostActions>
    </div>
  )
}

/** Слайд «вспоминаем игру»: название раунда золотым тиснением, лучший результат, команда, очки, точки прогресса. */
export function BookRecap({ title, team, score, step, labels, onClick }: {
  title: string
  team: { name: string; color?: string; icon?: string | null } | null
  score: number
  step: number
  /** подписи точек (номера раундов) */
  labels: string[]
  onClick?: () => void
}) {
  const fit: MutableRefObject<HTMLHeadingElement | null> = useFitText<HTMLHeadingElement>([title], { range: () => {
    const h = fit.current?.parentElement?.clientHeight ?? 0
    return { min: Math.max(16, h * 0.2), max: Math.max(24, h * 0.5) }
  } })
  return (
    <div className="host-screen bkr-screen bkr-recap" onClick={onClick}>
      <span className="bkr-corner l" aria-hidden="true" /><span className="bkr-corner r" aria-hidden="true" />
      <div className="bkr-kicker with-sprigs"><i className="bkr-sprig" aria-hidden="true" /><span>ВСПОМИНАЕМ ИГРУ</span><i className="bkr-sprig r" aria-hidden="true" /></div>
      <div className="bkr-orn" aria-hidden="true"><i /><b>❖</b><i /></div>
      <div className="bkr-rname-box"><h2 className="bkr-rname" ref={fit}>{title}</h2></div>
      <div className="bkr-best">ЛУЧШИЙ РЕЗУЛЬТАТ</div>
      <div className="bkr-team-box">
        {team
          ? <Who name={team.name} icon={team.icon} color={team.color} hi={0.55} lo={0.26} className="bkr-big" />
          : <span className="bkr-nm-none">—</span>}
      </div>
      {team && <div className="bkr-pts"><span className="bkr-pts-n">{fmtPts(score)}</span><span className="bkr-pts-w">{pointsWord(score).toUpperCase()}</span></div>}
      <div className="bkr-dots" role="presentation">
        {labels.map((l, i) => <span key={i} className={`bkr-dot${i === step ? ' on' : ''}${i < step ? ' done' : ''}`}>{i === step ? l : ''}</span>)}
      </div>
    </div>
  )
}
