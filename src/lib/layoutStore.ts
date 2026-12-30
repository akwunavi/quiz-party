// Обычная форма редактора и раскладка меняют разные части общего service.
// Только ключ layout отправляется на сервер, версия сверяется под блокировкой.
import { supabase } from './supabase'
import { withScreenLayout, type LayoutScreen, type Rects } from './layoutRects'

type Service = Record<string, unknown>
export class LayoutConflict extends Error {}
export class LayoutUnavailable extends Error {}

async function fetchService(questionId: string, roundId: string): Promise<Service> {
  const { data, error } = await supabase.from('pack_questions').select('service').eq('id', questionId).eq('round_id', roundId).single()
  if (error) throw error
  const service: unknown = data?.service
  if (!service || typeof service !== 'object' || Array.isArray(service)) throw new LayoutConflict()
  return service as Service
}

// Порядок полей jsonb может различаться даже для двух одинаковых рамок.
function screenValue(service: unknown, screen: LayoutScreen) {
  const layout = (service as { layout?: Partial<Record<LayoutScreen, unknown>> } | null)?.layout
  return JSON.stringify(layout?.[screen] ?? null, (_key, v: unknown) =>
    v && typeof v === 'object' && !Array.isArray(v)
      ? Object.fromEntries(Object.keys(v).sort().map(k => [k, (v as Service)[k]]))
      : v)
}

/** Изменившаяся с открытия вторая вкладка переносится из базы. Конфликт
 * на редактируемой вкладке не затираем. Повтор после обрыва допустим. */
export async function saveScreenLayouts(
  questionId: string, roundId: string, changes: Partial<Record<LayoutScreen, Rects | null>>, openedService: unknown,
): Promise<Service> {
  const fresh = await fetchService(questionId, roundId)
  let next = fresh
  for (const screen of ['question', 'answer'] as const) {
    const rects = changes[screen]
    if (rects === undefined) continue
    next = withScreenLayout(next, screen, rects)
    const actual = screenValue(fresh, screen)
    if (actual !== screenValue(openedService, screen) && actual !== screenValue(next, screen)) {
      throw new LayoutConflict()
    }
  }
  const { data, error } = await supabase.rpc('save_editor_layout', {
    p_round_id: roundId, p_question_id: questionId,
    p_expected: fresh.layout ?? null, p_draft: next.layout ?? null,
  })
  if (error) {
    if (error.code === 'PGRST202' || error.code === '42883') throw new LayoutUnavailable()
    throw error
  }
  if (data === 'conflict') throw new LayoutConflict()
  if (data !== 'saved' && data !== 'unchanged') throw new Error('Сохранение компоновки не подтверждено')
  return next
}
