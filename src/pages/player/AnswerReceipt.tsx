import { AnswerStatus } from './AnswerStatus'

export function AnswerReceipt({ teamId, questionRef, text, saved, choice, stake, savedStake }: {
  teamId: string; questionRef: string; text?: string; saved?: string; choice?: boolean
  stake?: number; savedStake?: number | null
}) {
  if (!text && stake == null) return null
  return <AnswerStatus teamId={teamId} questionRef={questionRef} text={text ?? ''} choice={choice} stake={stake}
    confirmed={(saved ?? '') === (text ?? '') && (stake == null || stake === savedStake)} />
}
