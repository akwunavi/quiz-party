// ═══ «Дуэль мелодий»: автопроверка ответа — чистые помощники без сети и часов (10.125, HANDOFF §3hd) ═══
// Вердикт по тексту — `melodyJudge.judgeMelody`; запись — этап 2 (CAS). Здесь: «какой вердикт у ЭТОГО ответа сейчас» и «что с ним делать».
// Вердикт привязан к треку, ходу, команде, раунду и игре (ключи повторяются, мешок не чистится между раундами).
import type { Answer, DuelJudge, DuelState, JudgeReason, JudgeVerdict } from '../types/quiz'
import { judgeAnswerLate, judgeMelody, type JudgeResult } from './melodyJudge'
import { duelActiveTeam, type DuelScope } from './duel'

export const DUEL_MISS_PASS_MS = 3000

export function duelJudgeMatches(j: DuelState['judge'], d: DuelState, scope?: DuelScope): j is DuelJudge {
  const team = d.order?.[d.turn ?? 0]
  if (!j || !team || j.team !== team || j.track !== d.track || j.turn !== (d.turn ?? 0)) return false
  return !scope || (j.round === scope.round && j.game === scope.game)
}

/** Вердикт по текущему ответу или null (не судили / вердикт чужой). */
export function currentDuelJudge(d: DuelState, scope?: DuelScope): DuelJudge | null {
  return duelJudgeMatches(d.judge, d, scope) ? d.judge! : null
}

/** Положить вердикт в состояние. Повтор того же вердикта ничего не меняет (null). */
export function withDuelJudge(d: DuelState, e: Omit<DuelJudge, 'track' | 'turn'>, scope?: DuelScope): DuelState | null {
  if (d.stage !== 'answering' && d.stage !== 'answering2') return null
  if (duelActiveTeam(d) !== e.team) return null
  const cur = currentDuelJudge(d, scope)
  if (cur && cur.verdict === e.verdict && cur.by === e.by) return null
  return { ...d, judge: { ...e, track: d.track, turn: d.turn ?? 0 } }
}

/** Что делать с вердиктом: `correct` — засчитать, `wrong` — не угадала (через DUEL_MISS_PASS_MS), `wait` — решает ведущий. */
export function duelJudgeAction(v: JudgeVerdict): 'correct' | 'wrong' | 'wait' {
  return v === 'ok' ? 'correct' : v === 'miss' ? 'wrong' : 'wait'
}

/** Что судить СЕЙЧАС (или null): стадия приёма ответа, ответ текущей команды, не оценён, не пуст, не опоздал. */
export function planDuelJudge(o: {
  enabled: boolean; d: DuelState; ans: Answer | undefined
  track: { correct: string; accept?: string[] } | undefined; parts?: 'any' | 'all'; scope?: DuelScope
}): JudgeResult | null {
  const { d, ans, track } = o
  const team = duelActiveTeam(d)
  if (!o.enabled || !track || !team || (d.stage !== 'answering' && d.stage !== 'answering2')) return null
  if (duelJudgeMatches(d.judge, d, o.scope)) return null
  if (!ans || ans.team_id !== team || ans.is_correct != null || !ans.answer_text?.trim()) return null
  if (judgeAnswerLate(ans.accepted_at, d.deadline)) return null
  return judgeMelody(ans.answer_text, track, { parts: o.parts })
}

export type { JudgeVerdict, JudgeReason }
