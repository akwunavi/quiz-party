import type { Question } from '../types/quiz'

/** Правильный ответ вопроса одной строкой — для экрана разбора и предпросмотра.
 *  Общая функция: ShowAnswers/RecapSlides/BlitzScreen в HostScreen.tsx и
 *  TileModal читают её же, чтобы формулировка не разъезжалась между экранами. */
export function displayAnswer(q: Question): string {
  const empty = '⚠ ответ не заполнен в редакторе'
  const a = q.answer as unknown as Record<string, unknown>
  const d = a.display
  if (Array.isArray(d)) return d.join(' · ')
  if (typeof d === 'string' && d) return d
  if (typeof a.correct === 'string' && a.correct) return String(a.correct).split('/')[0].trim()
  if (typeof a.word === 'string' && a.word) return a.word.toUpperCase()
  // «Скрэмбл» — на случай, если экран разбора откроют старой кнопкой
  if (typeof a.phrase === 'string' && a.phrase) return a.phrase.toUpperCase()
  if (typeof a.correct_choice === 'string' && a.correct_choice) return a.correct_choice
  if (typeof a.correct_order === 'string' && a.correct_order) return a.correct_order
  if (Array.isArray(a.correct_pairs) && a.correct_pairs.length)
    return (a.correct_pairs as string[]).join('  ')
  return empty
}
