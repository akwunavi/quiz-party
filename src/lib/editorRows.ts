import type { RoundBase, Question } from '../types/quiz'
import { supabase } from './supabase'
import { historyByIds, historyPages } from './historyPages'

// Копирование и редактор должны видеть одинаковый набор, включая скрытые вопросы.
export function editorRounds(packId: string) {
  return historyPages<RoundBase>((from, to) => supabase.from('pack_rounds')
    .select('*', { count: 'exact' }).eq('pack_id', packId)
    .order('position').order('id').range(from, to))
}

export function editorQuestions(roundIds: string[]) {
  return historyByIds(roundIds, batch => historyPages<Question>((from, to) => supabase
    .from('pack_questions').select('*', { count: 'exact' }).in('round_id', batch)
    .order('round_id').order('position').order('id').range(from, to)))
}
