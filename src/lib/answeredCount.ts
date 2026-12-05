// Сколько вопросов раунда команда уже ответила (счётчик «ответила N/M» на проекторе).
// Считаются ТОЛЬКО строки-ответы на видимые вопросы раунда: служебные (q-adjust-stk-*,
// q-adjust-stkoff-*, q-paper-*, ручные q-adjust-*) — не ответы (10.85).
import type { Answer } from '../types/quiz'

export function answeredCount(
  questions: { id: string; hidden?: boolean }[], answers: Answer[], teamId: string,
): number {
  const refs = new Set(questions.filter(q => !q.hidden).map(q => `q-${q.id}`))
  return answers.filter(a => a.team_id === teamId && refs.has(a.question_ref) && !!a.answer_text?.trim()).length
}
