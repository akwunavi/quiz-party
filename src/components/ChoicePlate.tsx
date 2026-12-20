import type { CSSProperties, ReactElement, RefObject, ReactNode } from 'react'
import { useFitText } from '../hooks/useFitText'
import { plateLenClass } from '../lib/questionLayout'

type ChoicePlateProps = {
  label: string
  /** Строка в обычной сетке или элемент с собственным замером в рамке редактора. */
  text: string | ReactElement
  fitScroll?: boolean
  orderIndex?: number
  delaySeconds?: number
  state?: '' | ' hidden-yet' | ' correct' | ' dimmed'
  children?: ReactNode
}

/** Общая разметка текстовых вариантов. Порядок классов и вложенность важны для CSS тем. */
export function ChoicePlate({ label, text = '', fitScroll, orderIndex, delaySeconds, state = '', children }: ChoicePlateProps) {
  const ordered = orderIndex !== undefined
  const manual = typeof text !== 'string'
  const size = manual ? ' lay-plate' : ordered ? '' : plateLenClass(text)
  const style = ordered ? { '--oi': orderIndex } as CSSProperties
    : delaySeconds === undefined ? undefined : { animationDelay: `${delaySeconds}s` }
  return (
    <div className={`choice-plate${ordered ? ' order-plate' : ''}${size}${state}`} style={style}>
      <span className="key">{label}</span>
      {manual ? <span className="lay-tile-t">{text}</span>
        : ordered ? <span className="oi-text">{text}</span>
        : fitScroll && size ? <ScrollText text={text} /> : text}
      {ordered && <i className="oi-pos">{orderIndex + 1}</i>}
      {children}
    </div>
  )
}

/** Ширина текста зависит от литеры и печати правильного ответа. */
function ScrollText({ text }: { text: string }) {
  const fit: RefObject<HTMLSpanElement> = useFitText<HTMLSpanElement>([text], {
    range: () => {
      const height = fit.current?.parentElement?.clientHeight ?? 0
      return { min: Math.max(9, height * .23), max: Math.max(12, height * .45) }
    },
  })
  return <span className="scroll-text"><span ref={fit}>{text}</span></span>
}
