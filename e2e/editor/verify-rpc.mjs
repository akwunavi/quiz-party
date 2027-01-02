// Быстрая самопроверка данных браузерного стенда. Реальная база — в replay.sh.
import { strict as assert } from 'node:assert'
import { applyEditorRpc as rpc } from './editor-rpc.mjs'

const pack = { id: 'p', name: 'Игра', theme: 'theatre', status: 'ready', is_private: true }
const round = { id: 'r', pack_id: 'p', position: 0, mechanic: 'standard' }
const initial = { question_text: 'A', answer: {}, media: {}, service: {}, answer_note: null,
  status: 'draft', is_final_question: false, hidden: false }
const row = { ...initial, id: 'q', round_id: 'r', position: 0 }
const db = { packs: [pack, { id: 'b', status: 'bank' }], pack_rounds: [round, { ...round, id: 'br', pack_id: 'b' }],
  pack_questions: [row] }

const layout = { p_question_id: 'q', p_round_id: 'r', p_expected: null, p_draft: { answer: { x: 7 } } }
assert.equal(rpc(db, 'save_editor_layout', layout), 'saved')
const form = { p_pack_id: 'p', p_round_id: 'r', p_question_id: 'q', p_expected: initial,
  p_draft: { ...initial, question_text: 'Б', service: { topic: 'Спорт' } } }
assert.equal(rpc(db, 'save_editor_question', form), 'saved')
assert.equal(rpc(db, 'save_editor_question', form), 'unchanged')
assert.equal(rpc(db, 'save_editor_question', { ...form, p_draft: initial }), 'conflict')
assert.equal(rpc(db, 'save_editor_layout', { ...layout, p_draft: null }), 'conflict')
assert.deepEqual(row.service, { topic: 'Спорт', layout: layout.p_draft })

const duplicate = rpc(db, 'duplicate_editor_pack', { p_pack_id: 'p' })
assert.equal(duplicate.is_private, true)
assert.equal(duplicate.theme, pack.theme)
assert.equal(duplicate.status, 'draft')
const newRound = db.pack_rounds.find(r => r.pack_id === duplicate.id)
const newQ = db.pack_questions.find(q => q.round_id === newRound.id)
assert.notEqual(newQ.id, row.id)
assert.deepEqual(newQ.service, row.service)
newQ.service.layout.answer.x = 11
assert.equal(row.service.layout.answer.x, 7)

const transfer = { p_action: 'copy', p_question_id: row.id, p_target_id: 'br', p_position: 0,
  p_expected: { question: { ...row }, bank: 'b', source: 'p', target: 'b', round: 'r',
    sourceMechanic: 'standard', targetMechanic: 'standard', sourcePrivate: true, targetPrivate: false } }
assert.ok(rpc(db, 'transfer_editor_question', transfer))
assert.equal(rpc(db, 'transfer_editor_question', transfer), null)
assert.equal(row.round_id, 'r')
assert.equal(rpc(db, 'transfer_editor_question', { ...transfer, p_action: 'move', p_position: 1 }), 'q')
assert.equal(row.round_id, 'br')

let cases = 0
for (const kind of ['question', 'round']) {
  for (let count = 2; count <= 12; count++) {
    for (let from = 0; from < count; from++) {
      for (let to = 0; to < count; to++) {
        const items = Array.from({ length: count }, (_, n) =>
          ({ id: 'id' + n, position: 2 * n, pack_id: 'p', round_id: 'r' }))
        const rows = { pack_rounds: items, pack_questions: items }
        const move = { p_kind: kind, p_parent_id: kind === 'question' ? 'r' : 'p',
          p_ids: items.map(r => r.id), p_positions: items.map(r => r.position), p_from: from, p_to: to }
        assert.equal(rpc(rows, 'move_editor_items', move), from === to ? 'unchanged' : 'saved')
        assert.equal(rpc(rows, 'move_editor_items', move), 'unchanged')
        assert.equal(items[from].position, 2 * to)
        assert.equal(new Set(items.map(item => item.position)).size, count)
        const swap = { p_kind: kind, p_parent_id: move.p_parent_id, p_first: items[0].id,
          p_second: items[1].id, p_first_position: items[0].position, p_second_position: items[1].position }
        assert.equal(rpc(rows, 'swap_editor_positions', swap), 'saved')
        assert.equal(rpc(rows, 'swap_editor_positions', swap), 'unchanged')
        assert.equal(rpc(rows, 'swap_editor_positions', { ...swap, p_second_position: -5 }), 'conflict')
        cases++
      }
    }
  }
}
console.log('Editor fixture OK', cases)
