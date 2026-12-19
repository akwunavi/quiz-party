import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import QrCode from '../components/QrCode'
import './lobby/lobby.css'

type Team = { id: string; name: string; color: string; alive: boolean }
type Props = {
  teams: Team[]
  playerUrl: string
  paper: boolean
  groups: string[][]
  groupsOpen: boolean
  onGroupsOpen: () => void
  onGroupsClose: () => void
  leaving?: boolean
  onLeft?: () => void
}

const rails = [
  [35, 3.2, 1.2], [55, 2.4, 1.1], [71.4, -1.6, 2.3], [85.1, -3.2, 3.8],
]

function cue(node: HTMLElement | null, miss: boolean) {
  if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  node.getAnimations().forEach(a => a.cancel())
  node.animate([
    { opacity: 0, translate: miss ? '-34%' : '0' },
    { opacity: .95, translate: miss ? '-26%' : '0', offset: .27 },
    { opacity: 1, translate: '0', offset: .56 },
    { opacity: 0, translate: '0' },
  ], { duration: miss ? 1800 : 950, easing: 'ease-in-out' })
}

// Keep each team name on its own rail. Measure only on content or viewport changes.
function fit(root: HTMLElement) {
  const signs = Array.from(root.querySelectorAll<HTMLElement>('.tl-print'))
  const groups = root.querySelector<HTMLElement>('.tl-lists')
  for (const sign of signs) sign.style.removeProperty('font-size')
  groups?.style.removeProperty('font-size')
  for (let pass = 0; pass < 18; pass++) {
    const crowded = signs.filter(s => s.scrollWidth > s.clientWidth + 1 || s.scrollHeight > s.clientHeight + 1)
    if (groups && groups.scrollHeight > groups.clientHeight + 1) crowded.push(groups)
    if (!crowded.length) return
    const sizes = crowded.map(s => parseFloat(getComputedStyle(s).fontSize) * .94)
    crowded.forEach((s, i) => { s.style.fontSize = sizes[i] + 'px' })
  }
}

// The phone publishes complete groups. Large casts are paginated for the projector,
// preserving both the team's number and the exact published order.
function castPages(groups: string[][]) {
  const limit = Math.floor(420 / Math.ceil(groups.length / 2))
  const pages: { index: number; line: string }[][] = []
  groups.forEach((members, index) => {
    let line = '', page = 0
    const append = () => {
      pages[page] ??= []
      pages[page++].push({ index, line })
      line = ''
    }
    for (const name of members) {
      if (line && line.length + name.length + 3 > limit) append()
      line += (line ? ' · ' : '') + name
    }
    if (line) append()
  })
  return pages
}

export function Lobby({ teams, playerUrl, paper, groups, groupsOpen, onGroupsOpen, onGroupsClose, leaving, onLeft }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const beam = useRef<HTMLDivElement>(null)
  const published = JSON.stringify(groups)
  const visible = groupsOpen && groups.length > 0
  const cast = castPages(groups)
  const pages = visible ? cast.length : Math.ceil(teams.length / 8)
  const [page, setPage] = useState(0)
  const current = page < pages ? page : 0
  const perPage = Math.ceil(teams.length / Math.max(1, pages))
  const start = current * perPage
  const previous = useRef({ teams, published })
  const [arrivals, setArrivals] = useState<string[]>([])
  const [reveal, setReveal] = useState(false)
  const content = JSON.stringify(teams.map(t => [t.id, t.name]))

  useLayoutEffect(() => {
    const old = previous.current
    previous.current = { teams, published }
    if (old.published !== published) {
      setPage(0)
      setReveal(true)
    } else if (!visible) setReveal(false)
    if (visible) return
    const known = new Set(old.teams.map(t => t.id))
    const joined = teams.filter(t => !known.has(t.id))
    if (joined.length) {
      setPage(Math.floor(teams.indexOf(joined[joined.length - 1]) / perPage))
      setArrivals(joined.map(t => t.id))
      cue(beam.current, !old.teams.length)
    }
  }, [teams, published, perPage, visible])
  useEffect(() => {
    if (!arrivals.length) return
    const timer = window.setTimeout(() => setArrivals([]), 1400)
    return () => clearTimeout(timer)
  }, [arrivals])
  useEffect(() => {
    if (pages < 2) return
    const ticker = window.setInterval(() => {
      if (!document.hidden) setPage(p => (p + 1) % pages)
    }, visible ? 11500 : 7200)
    return () => clearInterval(ticker)
  }, [pages, visible, published, content])
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const update = () => fit(el)
    const observer = new ResizeObserver(update)
    observer.observe(el)
    document.fonts.addEventListener('loadingdone', update)
    update()
    return () => {
      observer.disconnect()
      document.fonts.removeEventListener('loadingdone', update)
    }
  }, [current, content, visible, published])
  useEffect(() => {
    if (visible || leaving) return
    const timer = window.setInterval(() => { if (!document.hidden) cue(beam.current, true) }, 47000)
    return () => clearInterval(timer)
  }, [visible, leaving])
  useEffect(() => {
    if (!groups.length) return
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape' && visible) onGroupsClose()
      if (e.key === 'Enter' && !visible && e.target === document.body) onGroupsOpen()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [visible, groups.length, onGroupsClose, onGroupsOpen])
  useEffect(() => {
    if (!leaving || !onLeft) return
    const timer = window.setTimeout(onLeft, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 820)
    return () => clearTimeout(timer)
  }, [leaving, onLeft])

  const seats = teams.slice(start, start + perPage)
  return (
    <div ref={root} className={`tl-house${leaving ? ' tl-leaving' : ''}${visible ? ' tl-casting' : ''}${paper ? ' tl-paper' : ''}`}>
      <div className="tl-wing tl-west" />
      <div className="tl-wing tl-east" />
      <div className="tl-sky" />
      <div className="tl-practicals" />
      <div className="tl-beam" ref={beam} />
      {!visible && <div className="tl-company">
        {seats.map((team, i) => {
          const [top, angle, inset] = rails[Math.floor(i / 2)]
          const style = {
            top: top + '%', [i % 2 ? 'right' : 'left']: inset + '%',
            rotate: (i % 2 ? -angle : angle) + 'deg', '--enamel': team.color,
          } as CSSProperties
          return <div key={team.id} data-side={i % 2} data-online={team.alive || paper}
            className={`tl-sign${team.name.length > 29 ? ' tl-long' : ''}${arrivals.includes(team.id) ? ' tl-arrival' : ''}`}
            style={style}><div className="tl-print">{team.name}</div></div>
        })}
        {pages > 1 && <div className="tl-range">Команды {start + 1}–{start + seats.length} из {teams.length}</div>}
      </div>}
      <div className="tl-welcome">
        <img src={import.meta.env.BASE_URL + 'theatre/logo.webp'} className="tl-brand" alt="Квиз Парти" />
        <div className="tl-message">
          <div className="tl-caption">{visible ? 'Составы' : teams.length ? 'Сбор команд' : <>Ожидаем<br />команды</>}</div>
          {!paper && <>
            <div className="tl-joinline">Присоединяйтесь по QR-коду</div>
            <QrCode value={playerUrl} quiet ink="#320d25" title="QR для подключения" />
          </>}
          {visible && pages > 1 && <div className="tl-joinline">{current + 1} / {pages}</div>}
        </div>
      </div>
      {visible && <div className={`tl-lists${reveal ? ' tl-reveal' : ''}`} key={published} onClick={onGroupsClose}>
        {cast[current]?.map(({ index, line }, i) => <div key={index} style={{ animationDelay: i * .07 + 's' }}>
          <b>Команда {index + 1}</b>{line}
        </div>)}
      </div>}
      {groups.length > 0 && !visible && <button className="tl-reopen" type="button" onClick={onGroupsOpen}>Составы команд</button>}
    </div>
  )
}
