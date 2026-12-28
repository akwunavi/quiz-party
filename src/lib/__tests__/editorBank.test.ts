import { describe, expect, it, vi } from 'vitest'
import type { Question } from '../../types/quiz'
import { bankKey, bankAnswer, fitsBankTarget, canCreateRubric } from '../editorBank'
import { removeFromBank } from '../questionPool'

const rows = vi.hoisted(() => [] as { id: string; round_id: string; hidden: boolean }[])
vi.mock('../editorApi', () => ({ getOrCreateBank: vi.fn(), findBank: vi.fn() }))
vi.mock('../supabase', () => ({ supabase: {
  from: () => {
    const filters = new Map<string, unknown>()
    let remove = false
    const api = {
      delete() { remove = true; return api },
      update() { return api },
      eq(key: string, value: unknown) { filters.set(key, value); return api },
      in(_key: string, ids: string[]) { filters.set('ids', ids); return api },
      async select() {
        const matched = rows.filter(r => (filters.get('ids') as string[]).includes(r.id) &&
          (!filters.has('round_id') || r.round_id === filters.get('round_id')) &&
          (!filters.has('hidden') || r.hidden === filters.get('hidden')))
        const done = matched.filter(r => !remove || r.id !== 'can-hide')
        for (const r of done) {
          if (remove) rows.splice(rows.indexOf(r), 1)
          else r.hidden = true
        }
        return { data: done, error: null }
      },
    }
    return api
  },
} }))

const q: Question = {
  id: 'test', round_id: 'r', position: 0, hidden: false, status: 'ready', is_final_question: false,
  question_text: 'Сколько?', answer: { mode: 'free_text', correct: 'два / 2', display: 'два' },
  media: { question: [] }, service: {}, answer_note: null,
}

describe('Банк вопросов редактора', () => {
  it('проверяет тип при переносе в обе стороны', () => {
    for (const toBank of [true, false]) {
      for (const m of ['four_pics', 'crossword', 'anagram'] as const) {
        expect(fitsBankTarget(q, m, toBank)).toBe(false)
      }
      expect(fitsBankTarget(q, 'standard', toBank)).toBe(true)
      expect(fitsBankTarget(q, 'melody_duel', toBank)).toBe(false)
    }
    const word = { ...q, answer: { mode: 'crossword_word' as const, word: 'два' } }
    expect(fitsBankTarget(word, 'crossword', false)).toBe(true)
    expect(fitsBankTarget(word, 'four_pics', false)).toBe(false)
    expect(fitsBankTarget({ ...word, media: { question: ['1.jpg', '2.png'] } }, 'four_pics', false)).toBe(true)
    for (const m of ['melody', 'race', 'jeopardy'] as const) expect(canCreateRubric(m)).toBe(false)
  })
  it('различает озвучку, пояснения, изображения ответа и темы', () => {
    for (const diff of [{ media: { voice: 'a.mp3' } }, { media: { answer: ['a.jpg'] } },
      { answer_note: 'Второй' }, { service: { topic: 'Города' } }]) {
      expect(bankKey({ ...q, ...diff })).not.toBe(bankKey(q))
    }
    expect(bankKey({ ...q, question_text: ' СКОЛЬКО? ' })).toBe(bankKey(q))
    expect(bankAnswer(q)).toContain('2')
  })
  it('при завершении раунда не удаляет и не скрывает вопросы, которые уже перенесли или скрыли', async () => {
    rows.push({ id: 'moved', round_id: 'game', hidden: false },
      { id: 'hidden', round_id: 'bank', hidden: true },
      { id: 'can-hide', round_id: 'bank', hidden: false },
      { id: 'remove', round_id: 'bank', hidden: false })
    expect(await removeFromBank(rows.map(q => q.id), 'bank')).toBe(2)
    expect(rows.map(q => [q.id, q.hidden])).toEqual([['moved', false], ['hidden', true], ['can-hide', true]])
  })
})
