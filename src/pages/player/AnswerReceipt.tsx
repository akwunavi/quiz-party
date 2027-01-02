import { AnswerStatus } from './AnswerStatus'

export function AnswerReceipt({ teamId, questionRef, text, saved, choice, stake, savedStake, onRetry }: {
  teamId: string; questionRef: string; text?: string; saved?: string; choice?: boolean
  stake?: number; savedStake?: number | null; onRetry?: () => void
}) {
  if (!text && stake == null) return null
  return <AnswerStatus teamId={teamId} questionRef={questionRef} text={text ?? ''} choice={choice} stake={stake} onRetry={onRetry}
    confirmed={(saved ?? '') === (text ?? '') && (stake == null || stake === savedStake)} />
}
