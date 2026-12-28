import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { spotlightAim } from './spotlight'
import './boards.css'
import './spotlight.css'

// Visual pagination only. It never writes a session or delays a transition.
export function useBoardPage(count: number, size: number) {
  const pages = Math.max(1, Math.ceil(count / size))
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (pages <= 1) return
    const handle = window.setInterval(() => setIndex(n => (n + 1) % pages), 4600)
    return () => clearInterval(handle)
  }, [pages])
  const page = index % pages
  return { start: page * size, end: (page + 1) * size, note: pages > 1 ? ` · ${page + 1} / ${pages}` : '' }
}

export function Wave() {
  return <div className="boards-wave" aria-hidden>{Array.from({ length: 29 }, (_, i) =>
    <i key={i} style={{ '--i': i, '--h': (Math.sin(i * 0.77) ** 2 * (1 - 0.8 * Math.abs(i - 14) / 14) * 83 + 13) + '%' } as CSSProperties} />)}</div>
}

type Category = { name: string; hint?: string; labels: number[] }
type Props = {
  themes: Category[]
  played: string[]
  jp?: boolean
  hot?: string
  landed?: boolean
  starOf?: (id: string) => number
  pick?: (id: string, index: number, bounds: DOMRect) => void
  notice?: ReactNode
}

function CategoryTitle({ name, hint }: Pick<Category, 'name' | 'hint'>) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const box = ref.current!
    const fit = () => {
      const title = box.querySelector('strong')!
      title.style.fontSize = ''
      const subtitle = box.querySelector('span')
      if (subtitle) subtitle.style.fontSize = ''
      const base = parseFloat(getComputedStyle(title).fontSize)
      for (let n = 1; n <= 14 && (box.scrollWidth > box.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1); n++) {
        const px = base * (1 - n * 0.04)
        title.style.fontSize = px + 'px'
        if (subtitle) subtitle.style.fontSize = px * .68 + 'px'
      }
    }
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    document.fonts.addEventListener('loadingdone', fit)
    fit()
    return () => {
      observer.disconnect()
      document.fonts.removeEventListener('loadingdone', fit)
    }
  }, [name, hint])
  return <div ref={ref} className="boards-theme"><strong>{name}</strong>{hint && <span>{hint}</span>}</div>
}

export function Board({ themes, jp, played, hot, landed, starOf, pick, notice }: Props) {
  const rows = Math.max(1, ...themes.map(t => t.labels.length))
  const remaining = themes.reduce((count, t, ti) => count + t.labels.filter((_, i) => !played.includes(`${ti}-${i}`)).length, 0)
  if (!themes.length) return <div className="boards-foot">Темы не заполнены</div>
  const slots = Math.max(5, rows)
  const aim = jp || !hot || played.includes(hot) ? null : spotlightAim(themes, slots, hot)
  return <div className="theatre-board">
    <div className={`boards-display ${jp ? 'boards-jp' : 'boards-melody'}`}>
      <div className="boards-wall" data-locked={!!aim && landed || undefined}
        style={{ '--columns': themes.length, '--rows': rows, '--slots': slots } as CSSProperties}>
        {aim && <div className="boards-beam" aria-hidden="true"
          style={{ '--aim-x': aim.x, '--aim-y': aim.y } as CSSProperties} />}
        {themes.map(({ name, hint, labels }, ti) =>
          <section className="boards-bay" key={ti} style={{ '--bay': ti } as CSSProperties}>
            <CategoryTitle name={name || `Тема ${ti + 1}`} hint={hint} />
            <div className="boards-tiles">{labels.map((label, i) => {
              const id = `${ti}-${i}`
              const spent = played.includes(id)
              const star = starOf?.(id)
              const active = id === hot && (jp || !spent)
              const click = pick && !spent ? pick : undefined
              return <div key={id} className={`boards-tile${spent ? ' boards-spent' : ''}${active ? ' boards-hot' : ''}${active && landed ? ' boards-landed' : ''}`}
                data-pickable={click ? true : undefined}
                aria-label={spent ? 'Сыграно' : undefined}
                onClick={click && (e => click(id, themes.slice(0, ti).reduce((n, t) => n + t.labels.length, i), e.currentTarget.getBoundingClientRect()))}>
                <span>{spent ? star ? '★ ×' + star : '—' : label}</span>
              </div>
            })}</div>
          </section>)}
      </div>
      <div className="boards-foot"><span>{notice || (remaining ? `Осталось ${jp ? 'плиток' : 'треков'} · ${remaining}` : jp ? 'Все плитки сыграны' : 'Все треки сыграны')}</span></div>
    </div>
  </div>
}
