import { isDeepStrictEqual } from 'node:util'

// Два браузерных стенда проверяют один контракт. Права проверяет SQL-тест.
export function applyScreenLayout(questions, params) {
  const q = questions.find(row => row.id === params.p_question_id && row.round_id === params.p_round_id)
  if (!q) return 'conflict'
  const current = q.service?.layout ?? null
  if (isDeepStrictEqual(current, params.p_draft)) return 'unchanged'
  if (!isDeepStrictEqual(current, params.p_expected)) return 'conflict'
  const service = { ...q.service }
  if (params.p_draft === null) delete service.layout
  else service.layout = params.p_draft
  q.service = service
  return 'saved'
}
