// Правила подбора и сравнения вопросов для ручного и автоматического переноса.
import type { MechanicKey, Pack, Question } from '../types/quiz'
import { questionFields } from './questionFields'
import { isPackPicture } from './packMediaKind'

export type NewQuestionMode = 'free_text' | 'crossword_word' | 'choice' | 'anagram'

export function defaultModeFor(mechanic: string): NewQuestionMode {
  if (mechanic === 'anagram') return 'anagram'
  if (mechanic === 'crossword' || mechanic === 'four_pics') return 'crossword_word'
  if (mechanic === 'test_stop' || mechanic === 'stakes_unique') return 'choice'
  return 'free_text'
}

export const canCreateRubric = (mechanic: MechanicKey) =>
  !['jeopardy', 'melody', 'race', 'spy'].includes(mechanic)

export const hasBankQuestions = (mechanic: MechanicKey) =>
  canCreateRubric(mechanic) && !['melody_duel', 'maze'].includes(mechanic)

export function fitsBankTarget(q: Question, mechanic: MechanicKey, toBank: boolean) {
  if (!hasBankQuestions(mechanic)) return false
  if (questionFields(mechanic).fixedMode && q.answer.mode !== defaultModeFor(mechanic)) return false
  if (toBank) return true
  if (q.answer.mode === 'anagram' && mechanic !== 'anagram') return false
  if (mechanic === 'four_pics') {
    const n = (q.media.question ?? []).filter(isPackPicture).length
    return n >= 2 && n <= 4
  }
  return true
}

export function bankKey(q: Pick<Question, 'question_text' | 'answer' | 'media'> & {
  service?: unknown; is_final_question?: boolean; answer_note?: string | null
}) {
  const text = (q.question_text ?? '').trim().toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ')
  // Порядок полей JSON меняется при проходе через JSONB. Порядок
  // вариантов и медиа, напротив, значим для задания.
  return JSON.stringify([text, q.answer, q.answer_note || '', q.media, q.service ?? {}, !!q.is_final_question],
    (_key, value: unknown) => value && typeof value === 'object' && !Array.isArray(value)
      ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0))
      : value)
}

export function bankAnswer(q: Question) {
  const a = q.answer
  switch (a.mode) {
    case 'free_text': return [a.correct, ...(a.accept ?? [])].filter(Boolean).join(' / ')
    case 'choice': return [a.correct_choice, a.choices.find(c => c.key === a.correct_choice)?.text].filter(Boolean).join(' · ')
    case 'order': return Array.from(a.correct_order, key => a.choices.find(c => c.key === key)?.text || key).join(' → ')
    case 'match': return a.correct_pairs.join(' ')
    case 'anagram': return a.phrase
    case 'crossword_word': return a.word
    default: return a.display
  }
}

export function bankOrder(a: Pack, b: Pack) {
  return Number(!!a.is_private) - Number(!!b.is_private) || a.id.localeCompare(b.id)
}

export function bankName(p: Pack, i: number) {
  return `${i + 1}. ${p.name} · ${p.is_private ? 'приватный' : 'общий'}`
}
