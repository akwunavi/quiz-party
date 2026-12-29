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
function fly(from: HTMLElement, to: HTMLElement, scaleX: number, scaleY: number, back: boolean) {
  const a = from.getBoundingClientRect()
  const b = to.getBoundingClientRect()
  const x = (a.left - b.left + (a.width - b.width) / 2) / scaleX
  const y = (a.top - b.top + (a.height - b.height) / 2) / scaleY
  const ratio = Math.min(a.width / b.width, a.height / b.height)
  return to.animate([
    { transform: `translate(${x}px,${y}px) scale(${ratio})` },
    { transform: `translate(${x * .45}px,${y * .45 - b.height / scaleY * .25}px) scale(${(ratio + 1) / 2})`, offset: .55 },
    { transform: 'translate(0,0) scale(1)' },
  ], { ...travel, direction: back ? 'reverse' : 'normal', fill: 'both' })
}

export function MelodyScene({ stage, trackKey, topic, number, multiplier, board, children }: Props) {
  const choosing = stage === 'idle' || stage === 'done' || stage === 'spinning'
  const root = useRef<HTMLDivElement>(null)
  const previous = useRef(choosing)
  const [stored, store] = useState<Pick<Props, 'trackKey' | 'topic' | 'number'> | null>(null)
  const returning = choosing ? stored : null
  const [retained, retain] = useState(choosing)
  const leaving = retained && stage === 'listen'

  // A return can arrive without a key. Save only the visual label, never game state.
  useLayoutEffect(() => {
    if (!choosing) store({ trackKey, topic, number })
  }, [choosing, trackKey, topic, number])

  // Animate between two real layouts. Completion only removes temporary visuals.
  useLayoutEffect(() => {
    const wasChoosing = previous.current
    previous.current = choosing
    const scene = root.current!
    const grid = scene.querySelector<HTMLElement>('.melody-grid')
    const motion = grid?.animate && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const back = !!returning
    const reset = () => {
      if (back) store(null)
      retain(choosing)
    }
    const entering = leaving && wasChoosing
    if ((!entering && !back) || stage === 'spinning' || !motion || !grid) {
      reset()
      return
    }
    const [row, col] = (returning?.trackKey ?? trackKey ?? '').split('-').map(Number)
    const source = grid.querySelectorAll('.boards-bay')[row]
      ?.querySelectorAll<HTMLElement>('.boards-tile > span')[col]
    const title = source?.closest('.boards-bay')?.querySelector<HTMLElement>('.boards-theme > strong')
    const lens = scene.querySelector<HTMLElement>('.melody-lens')
    const topicText = scene.querySelector<HTMLElement>('.melody-topic > div')
    const bounds = scene.getBoundingClientRect()
    if (!source || !source.closest(back ? '.boards-spent' : '.boards-landed') || !title || !lens || !topicText || !bounds.width || !bounds.height ||
        [source, title, lens, topicText].some(el => !el.offsetWidth || !el.offsetHeight)) {
      reset()
      return
    }
    const sx = bounds.width / scene.offsetWidth
    const sy = bounds.height / scene.offsetHeight
    const numberFlight = fly(source, lens, sx, sy, back)
    const titleFlight = fly(title, topicText, sx, sy, back)
    source.style.visibility = title.style.visibility = 'hidden'
    const lift = grid.animate(back ? [
      { transform: 'translateY(-110%)', opacity: 0 },
      { transform: 'translateY(1.6%)', opacity: 1, offset: .82 },
      { transform: 'translateY(0)' },
    ] : [
      { transform: 'translateY(0)', opacity: 1 },
      { transform: 'translateY(-12%)', opacity: .42, offset: .3 },
      { transform: 'translateY(-112%)', opacity: 0 },
    ], { ...travel, fill: 'forwards' })
    lift.onfinish = reset
    return () => {
      lift.onfinish = null
      for (const effect of [lift, numberFlight, titleFlight]) effect.cancel()
      source.style.visibility = title.style.visibility = ''
    }
  }, [choosing, leaving, stage, trackKey, returning])

  const heading = returning ?? { trackKey, topic, number }
  return <div ref={root} className="melody-scene" data-stage={stage} data-lifting={leaving || undefined}>
    <div className="melody-lights" aria-hidden><i /><i /><i /></div>
    {(choosing || leaving) && <div className="melody-grid" aria-hidden={leaving}>{board}</div>}
    {(!choosing || returning) &&
      <div className="melody-track" key={heading.trackKey} aria-hidden={!!returning}>
        <Fit className="melody-topic">{heading.topic}</Fit>
        <span className="melody-lens">{heading.number}</span>
        {!returning && multiplier > 1 && <span className="melody-multiplier">★ ×{multiplier}</span>}
      </div>}
    {!choosing && children}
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
