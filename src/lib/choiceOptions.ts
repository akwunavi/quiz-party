// Варианты ответа на телефоне: когда у ВСЕХ вариантов есть текст — рисуем строки
// «буква + текст» во всю ширину; если текста нет (варианты — картинки на проекторе)
// остаются прежние кнопки с одной буквой. Смешанный случай считаем «картинками»:
// частично подписанные кнопки выглядели бы разнобоем.
import type { ChoiceOption } from '../types/quiz'

export function choicesHaveText(choices: readonly ChoiceOption[] | undefined): boolean {
  return !!choices && choices.length > 0 && choices.every(c => String(c.text ?? '').trim() !== '')
}

/** «Порядок»: номер, под которым вариант уже выбран (1…n), или 0 — ещё не выбран. */
export function orderPosition(value: string, key: string): number {
  const i = value.split('').indexOf(key)
  return i < 0 ? 0 : i + 1
}

export interface ChoiceLayout { cols: 1 | 2; size: 'm' | 's' | 'xs' | 'xxs' }

/** Вид списка вариантов по самому длинному тексту: короткие — в две колонки, чем длиннее текст,
 *  тем мельче кегль (16 → 15 → 14 → 13 px), все строки одной высоты (CSS `grid-auto-rows: 1fr`). */
export function choiceLayout(choices: readonly ChoiceOption[]): ChoiceLayout {
  const max = choices.reduce((m, c) => Math.max(m, String(c.text ?? '').trim().length), 0)
  return {
    cols: max <= 16 ? 2 : 1,
    size: max <= 30 ? 'm' : max <= 60 ? 's' : max <= 90 ? 'xs' : 'xxs',
  }
}
