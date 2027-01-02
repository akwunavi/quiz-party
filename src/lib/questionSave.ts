import type { Question } from '../types/quiz'
import { log } from './editorApi'
import { supabase } from './supabase'

// Сравнение идёт на сервере под блокировкой строки. Компоновкой владеет
// предпросмотр. Перестановка, отметка игры и скрытие не являются полями формы.
export function draftFields(q: Question) {
  const { layout: _layout, ...service } = q.service ?? {}
  return {
    question_text: q.question_text, answer: q.answer, media: q.media,
    answer_note: q.answer_note ?? null, service,
    is_final_question: q.is_final_question, status: q.status, hidden: q.hidden,
  }
}

type SaveResult = 'saved' | 'unchanged' | 'conflict' | 'unavailable'

export async function saveQuestionDraft(packId: string, base: Question, draft: Question): Promise<SaveResult> {
  if (base.id !== draft.id || base.round_id !== draft.round_id) return 'conflict'
  const fields = draftFields(draft)
  const { data, error } = await supabase.rpc('save_editor_question', {
    p_pack_id: packId, p_round_id: base.round_id, p_question_id: base.id,
    p_expected: draftFields(base), p_draft: fields,
  })
  // Старый сервер или потерянный ответ не повод делать безусловную запись.
  if (error) {
    if (error.code === 'PGRST202' || error.code === '42883') return 'unavailable'
    throw error
  }
  if (data === 'conflict' || data === 'unchanged') return data
  if (data !== 'saved') throw new Error('Сохранение не подтверждено')
  void log('question', draft.id, 'update', { fields: Object.keys(fields).filter(k => k !== 'hidden') }).catch(() => {})
  return 'saved'
}
