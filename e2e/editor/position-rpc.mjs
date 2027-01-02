// Имитация двух RPC на одноразовых данных браузерного стенда.
// Проверка настоящих блокировок и прав выполняется в PostgreSQL.
export function applyEditorOrder(db, operation, params) {
  const { p_kind: kind, p_parent_id: parent } = params
  if (!parent || !['round','question'].includes(kind)) return 'conflict'
  const items = kind === 'round'
    ? db.pack_rounds.filter(r => r.pack_id === parent)
    : db.pack_questions.filter(q => q.round_id === parent && (operation === 'swap_editor_positions' || !q.hidden))
  if (operation === 'swap_editor_positions') {
    const first = items.find(row => row.id === params.p_first)
    const second = items.find(row => row.id === params.p_second)
    if (!first || !second || first === second) return 'conflict'
    if (first.position === params.p_second_position && second.position === params.p_first_position) return 'unchanged'
    if (first.position !== params.p_first_position || second.position !== params.p_second_position) return 'conflict'
    first.position = params.p_second_position
    second.position = params.p_first_position
    return 'saved'
  }
  if (operation !== 'move_editor_items') return 'conflict'
  const { p_ids: ids, p_positions: positions, p_from: from, p_to: to } = params
  items.sort((a, b) => a.position - b.position)
  if (!Array.isArray(ids) || !Array.isArray(positions) || items.length !== ids.length ||
    items.length !== positions.length || !Number.isInteger(from) || !Number.isInteger(to) ||
    !items[from] || !items[to] || items.some((row, i) => row.position !== positions[i])) return 'conflict'
  const target = [...ids]
  target.splice(to, 0, target.splice(from, 1)[0])
  if (items.every((row, i) => row.id === target[i])) return 'unchanged'
  if (items.some((row, i) => row.id !== ids[i])) return 'conflict'
  items.splice(to, 0, items.splice(from, 1)[0])
  items.forEach((row, i) => { row.position = positions[i] })
  return 'saved'
}
