import { useSyncExternalStore, type ReactNode } from 'react'
import { deliveryState, subscribeQueue } from '../../lib/answerQueue'

/** Пока запись в очереди, даже после перезагрузки показываем ожидание.
 * Подтверждение одной команды или вопроса не меняет подпись у других. */
export function AnswerStatus({ teamId, questionRef, children, inline, pending = 'В очереди на отправку' }: {
  teamId: string; questionRef: string; children: ReactNode; pending?: ReactNode; inline?: boolean
}) {
  const status = useSyncExternalStore(subscribeQueue, () => deliveryState(teamId, questionRef), () => 'idle')
  if (status === 'expired') return <span role="status">Время вышло. Подтверждения нет.</span>
  const waiting = status === 'pending'
  if (!waiting && !children) return null
  return <span className={inline ? undefined : 'pl-sent'} role="status">{waiting ? pending : children}</span>
}
