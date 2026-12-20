import type { ReactNode } from 'react'

/** Индекс вопроса начинается с нуля. Номер раунда уже рассчитан displayRoundNumber. */
export function QuestionNumber({ index, total, round, children }: {
  index: number
  total: number
  round?: string
  children?: ReactNode
}) {
  return (
    <span className="qnum">
      {round != null && `Р${round} · `}ВОПРОС <b>{index + 1}</b> / {total}{children}
    </span>
  )
}

/** Порядок и обработчики задаёт текущая фаза. В предпросмотре сохраняем класс блокировки. */
export function HostActions({ children, frozen, className }: {
  children: ReactNode
  frozen?: boolean
  className?: 'jp2-actions' | 'ml2-actions'
}) {
  const extra = className ? ' ' + className : ''
  return <div className={`host-actions${extra}${frozen ? ' pv-actions-frozen' : ''}`}>{children}</div>
}
