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
