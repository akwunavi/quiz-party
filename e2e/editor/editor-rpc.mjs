import { randomUUID } from 'node:crypto'
import { isDeepStrictEqual } from 'node:util'
import { applyScreenLayout } from './layout-rpc.mjs'
import { applyEditorOrder } from './position-rpc.mjs'

// Оба браузерных стенда работают от владельца. Проверки RLS, блокировки
// и откат при сбое выполняются отдельно в лаборатории PostgreSQL.
const fields = ['question_text', 'answer', 'media', 'answer_note', 'service', 'is_final_question', 'status', 'hidden']
const serial = value => JSON.parse(JSON.stringify(value))

function saveQuestion(db, params) {
  const { p_pack_id: pack, p_round_id: round, p_question_id: id, p_expected: expected, p_draft: draft } = params
  const q = db.pack_questions.find(row => row.id === id && row.round_id === round)
  if (!q || !db.pack_rounds.some(r => r.id === round && r.pack_id === pack)) return 'conflict'
  const current = serial(Object.fromEntries(fields.map(key => [key, q[key]])))
  delete current.service?.layout
  if (isDeepStrictEqual(current, draft)) return 'unchanged'
  if (!isDeepStrictEqual(current, expected) || !draft || draft.hidden !== q.hidden ||
    !fields.every(k => Object.hasOwn(draft, k))) return 'conflict'
  const service = { ...draft.service }
  delete service.layout
  if (Object.hasOwn(q.service ?? {}, 'layout')) service.layout = q.service.layout
  for (const key of fields) if (key !== 'service' && key !== 'hidden') q[key] = draft[key]
  q.service = service
  return 'saved'
}

function transferQuestion(db, params) {
  const { p_action: action, p_question_id: id, p_target_id: target, p_position: position, p_expected: expected } = params
  if (!['copy','move'].includes(action) || !expected?.question || !Number.isInteger(position) || position < 0) return null
  const src = db.pack_rounds.find(r => r.id === expected.round)
  const dst = db.pack_rounds.find(r => r.id === target)
  const from = db.packs.find(p => p.id === src?.pack_id)
  const to = db.packs.find(p => p.id === dst?.pack_id)
  if (!src || !dst || !from || !to || (from.status === 'bank') === (to.status === 'bank') ||
    expected.bank !== (from.status === 'bank' ? from.id : to.id) || expected.source !== from.id ||
    expected.target !== to.id || expected.sourceMechanic !== src.mechanic || expected.targetMechanic !== dst.mechanic ||
    expected.sourcePrivate !== !!from.is_private || expected.targetPrivate !== !!to.is_private) return null
  const q = db.pack_questions.find(row => row.id === id && row.round_id === src.id && !row.hidden)
  const next = db.pack_questions.filter(row => row.round_id === target).reduce((max, row) => Math.max(max, row.position + 1), 0)
  if (!q || position !== next) return null
  const current = serial(q), snapshot = { ...expected.question }
  delete current.played_at
  delete snapshot.played_at
  if (!isDeepStrictEqual(current, snapshot)) return null
  if (action === 'move') {
    Object.assign(q, { round_id: target, position })
    return q.id
  }
  const copy = { ...current, id: randomUUID(), round_id: target, position, status: 'draft', hidden: false, played_at: null }
  db.pack_questions.push(copy)
  return copy.id
}

const operations = new Set(['save_editor_layout','save_editor_question','transfer_editor_question',
  'swap_editor_positions','move_editor_items','duplicate_editor_pack'])

export function editorOperation(path) {
  const name = path.split('/rpc/')[1]
  return operations.has(name) ? name : null
}

export function applyEditorRpc(db, name, params) {
  if (name === 'save_editor_layout') return applyScreenLayout(db.pack_questions, params)
  if (name === 'save_editor_question') return saveQuestion(db, params)
  if (name === 'transfer_editor_question') return transferQuestion(db, params)
  if (name === 'duplicate_editor_pack') {
    const source = db.packs.find(p => p.id === params.p_pack_id && p.status !== 'bank')
    if (!source) return null
    const copy = { ...serial(source), id: randomUUID(), name: source.name + ' (копия)', status: 'draft', last_game_id: null }
    db.packs.push(copy)
    for (const r of db.pack_rounds.filter(x => x.pack_id === source.id)) {
      const round = { ...serial(r), id: randomUUID(), pack_id: copy.id }
      db.pack_rounds.push(round)
      for (const q of db.pack_questions.filter(x => x.round_id === r.id)) {
        db.pack_questions.push({ ...serial(q), id: randomUUID(), round_id: round.id, played_at: null })
      }
    }
    return copy
  }
  return applyEditorOrder(db, name, params)
}
