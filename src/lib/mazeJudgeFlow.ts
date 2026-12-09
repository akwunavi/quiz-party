// ═══ «Лабиринт»: автопроверка ответа — чистые помощники без сети и часов (10.133, HANDOFF §3he) ═══
// Копия `duelJudgeFlow` под `MazeJudge`: вердикт привязан к ХОДУ (трек может выпасть той же команде повторно), команде,
// раунду и игре. Вердикт лежит в `cur.judge`. Запись — этап 2 (CAS).
import type { Answer, JudgeReason, JudgeVerdict, MazeJudge, MazeState } from '../types/quiz'
import { judgeAnswerLate, judgeMelody, type JudgeResult } from './melodyJudge'
import type { MazeScope } from './maze'

export const MAZE_MISS_PASS_MS = 3000

export function mazeJudgeMatches(d: MazeState, scope?: MazeScope): boolean {
  const j = d.cur?.judge
  if (!j || !d.cur || j.team !== d.cur.team || j.turn !== d.cur.turn || j.track !== d.cur.track) return false
  return !scope || (j.round === scope.round && j.game === scope.game)
}

/** Вердикт по текущему ответу или null (не судили / вердикт чужой). */
export function currentMazeJudge(d: MazeState, scope?: MazeScope): MazeJudge | null {
  return mazeJudgeMatches(d, scope) ? d.cur!.judge! : null
}

/** Положить вердикт в состояние. Повтор того же вердикта ничего не меняет (null). */
export function withMazeJudge(d: MazeState, e: Omit<MazeJudge, 'track' | 'turn'>, scope?: MazeScope): MazeState | null {
  const cur = d.cur
  if (d.stage !== 'answering' || !cur || cur.team !== e.team || cur.track == null) return null
  const had = currentMazeJudge(d, scope)
  if (had && had.verdict === e.verdict && had.by === e.by) return null
  return { ...d, cur: { ...cur, judge: { ...e, track: cur.track, turn: cur.turn } } }
}

/** Что делать с вердиктом: `correct` — засчитать, `wrong` — не угадали (через MAZE_MISS_PASS_MS), `wait` — решает ведущий. */
export function mazeJudgeAction(v: JudgeVerdict): 'correct' | 'wrong' | 'wait' {
  return v === 'ok' ? 'correct' : v === 'miss' ? 'wrong' : 'wait'
}

/** Что судить СЕЙЧАС (или null): стадия приёма ответа, ответ текущей команды, не оценён, не пуст, не опоздал. */
export function planMazeJudge(o: {
  enabled: boolean; d: MazeState; ans: Answer | undefined
  track: { correct: string; accept?: string[] } | undefined; parts?: 'any' | 'all'; scope?: MazeScope
}): JudgeResult | null {
  const { d, ans, track } = o
  const team = d.cur?.team
  if (!o.enabled || !track || !team || d.stage !== 'answering') return null
  if (mazeJudgeMatches(d, o.scope)) return null
  if (!ans || ans.team_id !== team || ans.is_correct != null || !ans.answer_text?.trim()) return null
  if (judgeAnswerLate(ans.accepted_at, d.cur?.deadline)) return null
  return judgeMelody(ans.answer_text, track, { parts: o.parts })
}

export type { JudgeVerdict, JudgeReason }
