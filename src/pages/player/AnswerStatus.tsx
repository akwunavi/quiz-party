import { useSyncExternalStore, type ReactNode } from 'react'
import { hasPending, subscribeQueue } from '../../lib/answerQueue'

/** Пока запись в очереди, даже после перезагрузки показываем ожидание.
 * Подтверждение одной команды или вопроса не меняет подпись у других. */
export function AnswerStatus({ teamId, questionRef, children, inline, pending = 'В очереди на отправку' }: {
  teamId: string; questionRef: string; children: ReactNode; pending?: ReactNode; inline?: boolean
}) {
  const waiting = useSyncExternalStore(subscribeQueue, () => hasPending(teamId, questionRef), () => false)
  if (!waiting && !children) return null
  return <span className={inline ? undefined : 'pl-sent'} role="status">{waiting ? pending : children}</span>
}
