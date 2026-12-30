import { supabase } from './supabase'

type Item = { id: string; position: number }

export class MoveConflict extends Error {}
export class MoveUnavailable extends Error {}

// Один жест — один запрос. Позиции могут иметь пропуски на месте
// удалённых раундов и скрытых треков, поэтому не вычисляем их по индексу.
async function moveItems(kind: 'round' | 'question', parent: string, items: readonly Item[], from: number, to: number) {
  if (!Number.isInteger(from) || !Number.isInteger(to) || !items[from] || !items[to]) throw new MoveConflict()
  if (from === to) return
  const { data, error } = await supabase.rpc('move_editor_items', {
    p_kind: kind, p_parent_id: parent, p_ids: items.map(r => r.id),
    p_positions: items.map(r => r.position), p_from: from, p_to: to,
  })
  if (error) {
    if (error.code === 'PGRST202' || error.code === '42883') throw new MoveUnavailable('Сервер ещё не обновлён.')
    throw error
  }
  if (data === 'conflict') throw new MoveConflict('Порядок изменился. Обновите пакет.')
  if (data !== 'saved' && data !== 'unchanged') throw new Error('Сохранение порядка не подтверждено')
}

export function moveRounds(packId: string, rounds: readonly Item[], from: number, to: number) {
  return moveItems('round', packId, rounds, from, to)
}

/** Дуэль и лабиринт. Передаётся полный список видимых треков раунда. */
export function moveQuestions(roundId: string, questions: readonly Item[], from: number, to: number) {
  return moveItems('question', roundId, questions, from, to)
}
