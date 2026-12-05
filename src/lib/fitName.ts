// ═══ Длинное название команды: мягкие переносы как ПОСЛЕДНЯЯ мера (10.87, HANDOFF §3go) ═══
// Порядок мер для имени команды в «Книге» (общий для плиток, результатов, любых мест с подгонкой useFitText):
//   1) перенос по словам и ужим кегля (useFitText, range) — слово НЕ рвётся;
//   2) если одно длинное слово ужалось ниже читаемого предела (`NAME_FLOOR_U`) — в слова от `NAME_HYPHEN_MIN` букв ставятся мягкие переносы (U+00AD),
//      слово может перенестись по слогам, кегль вырастает (мягкие переносы только добавляют варианты — размер не станет меньше);
//   3) всё ещё не влезло на минимуме — прежняя крайняя мера CSS (`overflow-wrap: anywhere` при data-bk-fit="overflow").
// Чистая логика без DOM. Сам хук — hooks/useNameHyphen.ts.
import { softHyphenate } from './softHyphen'

/** Предел читаемости имени в «пикселях мокапа» (умножается на bookUnit): на 1280×720 это 14 px, на 1920×1080 — 21 px. */
export const NAME_FLOOR_U = 21
/** С какой длины (в буквах) слово названия считается «длинным» и может получить мягкие переносы. */
export const NAME_HYPHEN_MIN = 10

/** Есть ли в названии слово, которому можно поставить перенос. */
export function canHyphenate(name: string): boolean {
  return softHyphenate(name, NAME_HYPHEN_MIN) !== name
}

/** Текст для показа: с мягкими переносами (`on`) или как есть. */
export function nameText(name: string, on: boolean): string {
  return on ? softHyphenate(name, NAME_HYPHEN_MIN) : name
}

/** Нужно ли включать переносы: кегль после подбора ниже предела читаемости (или имя не влезло даже на минимуме — `overflow`), а переносить есть что. */
export function needsHyphen(name: string, fitSize: number, floorPx: number, overflow = false): boolean {
  return (overflow || fitSize < floorPx) && canHyphenate(name)
}
