import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Fit } from '../Stage'
import type { MelodyState } from '../../types/quiz'
import './melodyScene.css'

type Props = {
  stage: NonNullable<MelodyState['stage']>
  trackKey?: string
  topic: string
  number: number
  multiplier: number
  board: ReactNode
  children: ReactNode
}

const travel = { duration: 920, easing: 'cubic-bezier(.44,.02,.22,1)' }

// getBoundingClientRect includes the editor's scale. Animations need local CSS pixels.
function fly(from: HTMLElement, to: HTMLElement, scaleX: number, scaleY: number) {
  const a = from.getBoundingClientRect()
  const b = to.getBoundingClientRect()
  const x = (a.left - b.left + (a.width - b.width) / 2) / scaleX
  const y = (a.top - b.top + (a.height - b.height) / 2) / scaleY
  const ratio = Math.min(a.width / b.width, a.height / b.height)
  return to.animate([
    { transform: `translate(${x}px,${y}px) scale(${ratio})` },
    { transform: `translate(${x * .45}px,${y * .45 - b.height / scaleY * .25}px) scale(${(ratio + 1) / 2})`, offset: .55 },
    { transform: 'translate(0,0) scale(1)' },
  ], travel)
}

export function MelodyScene({ stage, trackKey, topic, number, multiplier, board, children }: Props) {
  const choosing = stage === 'idle' || stage === 'done' || stage === 'spinning'
  const root = useRef<HTMLDivElement>(null)
  const previous = useRef(choosing)
  const [retained, retain] = useState(choosing)
  const leaving = retained && stage === 'listen'

  // Keep the real grid for one lift. Visual completion can only discard that grid.
  useLayoutEffect(() => {
    const wasChoosing = previous.current
    previous.current = choosing
    const scene = root.current!
    const grid = scene.querySelector<HTMLElement>('.melody-grid')
    const motion = grid?.animate && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (choosing) {
      retain(true)
      if (!wasChoosing && stage !== 'spinning' && grid && motion) {
        const drop = grid.animate([
          { transform: 'translateY(-110%)', opacity: 0 },
          { transform: 'translateY(1.6%)', opacity: 1, offset: .82 },
          { transform: 'translateY(0)' },
        ], travel)
        return () => drop.cancel()
      }
      return
    }
    if (!leaving || !wasChoosing || !motion || !grid) {
      retain(false)
      return
    }
    const source = grid.querySelector<HTMLElement>('.boards-landed > span')
    const title = source?.closest('.boards-bay')?.querySelector<HTMLElement>('.boards-theme > strong')
    const lens = scene.querySelector<HTMLElement>('.melody-lens')
    const topicText = scene.querySelector<HTMLElement>('.melody-topic > div')
    const bounds = scene.getBoundingClientRect()
    if (!source || !title || !lens || !topicText || !bounds.width || !bounds.height ||
        [source, title, lens, topicText].some(el => !el.offsetWidth || !el.offsetHeight)) {
      retain(false)
      return
    }
    const sx = bounds.width / scene.offsetWidth
    const sy = bounds.height / scene.offsetHeight
    const numberFlight = fly(source, lens, sx, sy)
    const titleFlight = fly(title, topicText, sx, sy)
    source.style.visibility = title.style.visibility = 'hidden'
    const lift = grid.animate([
      { transform: 'translateY(0)', opacity: 1 },
      { transform: 'translateY(-12%)', opacity: .42, offset: .3 },
      { transform: 'translateY(-112%)', opacity: 0 },
    ], { ...travel, fill: 'forwards' })
    lift.onfinish = () => retain(false)
    return () => {
      lift.onfinish = null
      for (const effect of [lift, numberFlight, titleFlight]) effect.cancel()
      source.style.visibility = title.style.visibility = ''
    }
  }, [choosing, leaving, stage, trackKey])

  return <div ref={root} className="melody-scene" data-stage={stage} data-lifting={leaving || undefined}>
    <div className="melody-lights" aria-hidden><i /><i /><i /></div>
    {(choosing || leaving) && <div className="melody-grid" aria-hidden={leaving}>{board}</div>}
    {!choosing && <>
      <div className="melody-track" key={trackKey}>
        <Fit className="melody-topic">{topic}</Fit>
        <span className="melody-lens">{number}</span>
        {multiplier > 1 && <span className="melody-multiplier">★ ×{multiplier}</span>}
      </div>
      {children}
    </>}
  </div>
}

// Decorative only. No audio analyser, timer or playback side effects.
const bars = Array.from({ length: 77 }, (_, i) => {
  const envelope = Math.sin(i / 76 * Math.PI)
  const height = 4 + envelope * (28 + 26 * Math.cos(i * .49) + 35 * Math.sin(i * 2.3) ** 2)
  return <i key={i} style={{ height: height + '%', '--phase': i % 13 } as CSSProperties} />
})

export function MelodyWave({ active }: { active: boolean }) {
  return <div className="melody-wave" data-playing={active} aria-hidden>{bars}</div>
}
