// ═══ Запись ручной компоновки: точечно, поверх СВЕЖЕГО service (не снимка формы) ═══
// service — общий jsonb (слова ребуса, открытые буквы «3 попыток»). Читаем свежую строку, меняем ОДИН ключ layout, пишем service назад.
// Так правка компоновки не затирает остальные поля, а сохранение формы вопроса (QuestionForm) берёт layout из базы (mergeServiceKeepLayout).
import { supabase } from './supabase'
import { mergeServiceKeepLayout, withScreenLayout, type LayoutScreen, type Rects } from './layoutRects'

async function fetchService(questionId: string, roundId: string): Promise<unknown> {
  const { data, error } = await supabase.from('pack_questions').select('service').eq('id', questionId).eq('round_id', roundId).single()
  if (error) throw error
  return (data as { service?: unknown } | null)?.service ?? {}
}

/** Обе вкладки записываем одним запросом. Старое окно после переноса
 *  вопроса не может менять данные в другой рубрике или сообщить об успехе. */
export async function saveScreenLayouts(
  questionId: string, roundId: string, changes: Partial<Record<LayoutScreen, Rects | null>>,
): Promise<Record<string, unknown>> {
  let next = await fetchService(questionId, roundId) as Record<string, unknown>
  for (const screen of ['question', 'answer'] as const) {
    const rects = changes[screen]
    if (rects !== undefined) next = withScreenLayout(next, screen, rects)
  }
  const { error } = await supabase.from('pack_questions').update({ service: next })
    .eq('id', questionId).eq('round_id', roundId).select('id').single()
  if (error) throw error
  return next
}

export async function serviceForFormSave(questionId: string, roundId: string, formService: unknown) {
  return mergeServiceKeepLayout(formService, await fetchService(questionId, roundId))
}
