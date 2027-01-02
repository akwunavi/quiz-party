import { useSyncExternalStore } from 'react'
import { lastReceipt, receiptState, subscribeQueue } from '../../lib/answerQueue'

export function Checks({ saved, issue = false, choice = false }: {
  saved: boolean; issue?: boolean; choice?: boolean
}) {
  const label = issue ? 'Нет подтверждения. Повторите отправку или сообщите ведущему'
    : saved ? 'Доставлено' : 'Отправляется'
  return <span className="qp-checks" role="status" aria-label={label} title={label}
    data-choice={choice && !issue ? (saved ? 'saved' : 'sending') : undefined}
    data-state={issue ? 'error' : saved ? 'saved' : 'sending'}>
    {issue ? '!' : <svg viewBox="0 0 24 16" width="24" height="16" fill="none" stroke="currentColor"
      strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 8l4 4 9-10" />{saved && <path d="M10 10l2 2 10-10"/>}
    </svg>}
  </span>
}

export function AnswerStatus({ teamId, questionRef, confirmed, text, stake, choice, onRetry }: {
  teamId: string; questionRef: string; confirmed?: boolean; text?: string; stake?: number; choice?: boolean; onRetry?: () => void
}) {
  const state = useSyncExternalStore(subscribeQueue, () => receiptState(teamId, questionRef), () => 'idle')
  const ack = useSyncExternalStore(subscribeQueue, () => lastReceipt(teamId, questionRef), () => undefined)
  const pending = state === 'pending' || state === 'retry'
  const saved = !pending && (confirmed || (!!ack && (text == null || text === ack.answer_text)
    && (stake == null || stake === ack.stake)))
  const issue = !saved && (state === 'unconfirmed' || state === 'expired')
  return <>
    <Checks saved={!!saved} choice={choice} issue={issue} />
    {onRetry && issue && state === 'unconfirmed' &&
      <button type="button" className="ghost pl-retry" onClick={onRetry}>Повторить отправку</button>}
  </>
}
