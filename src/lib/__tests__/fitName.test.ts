import { describe, it, expect } from 'vitest'
import { canHyphenate, nameText, needsHyphen, NAME_FLOOR_U, NAME_HYPHEN_MIN } from '../fitName'
import { softHyphenate } from '../softHyphen'

const SOFT = '­'
const clean = (s: string) => s.replace(new RegExp(SOFT, 'g'), '')

describe('длинное название команды: мягкие переносы — последняя мера (10.87)', () => {
  it('короткие и обычные названия переносов не получают', () => {
    for (const n of ['Ёлка', 'Эй!', 'Команда №7', 'Гарри Поттер и Жопа с ручкой', 'Дед Мороз и Снегурочка и Ко', 'Непобедимые защитники']) {
      expect(canHyphenate(n)).toBe(n.split(/\s+/).some(w => w.length >= NAME_HYPHEN_MIN && softHyphenate(w, NAME_HYPHEN_MIN) !== w))
    }
    expect(canHyphenate('Ёлка')).toBe(false)
    expect(canHyphenate('Гарри Поттер и Жопа с ручкой')).toBe(false)
    expect(nameText('Гарри Поттер и Жопа с ручкой', true)).toBe('Гарри Поттер и Жопа с ручкой')
  })
  it('одно очень длинное слово получает переносы по слогам; склеенное — то же название', () => {
    const n = 'Сверхъестественнопротиворечивая'
    expect(canHyphenate(n)).toBe(true)
    const out = nameText(n, true)
    expect(out).not.toBe(n)
    expect(clean(out)).toBe(n)
    for (const p of out.split(SOFT)) expect([...p].length).toBeGreaterThanOrEqual(3)
  })
  it('переносы выключены — текст как есть (по умолчанию слово не рвётся)', () => {
    expect(nameText('Сверхъестественнопротиворечивая', false)).toBe('Сверхъестественнопротиворечивая')
  })
  it('в длинной фразе переносятся только длинные слова, остальные нетронуты', () => {
    const out = nameText('Тридцать три богатыря и Электрификация всей страны', true)
    expect(clean(out)).toBe('Тридцать три богатыря и Электрификация всей страны')
    expect(out.startsWith('Тридцать три богатыря и ')).toBe(true)
    expect(out.endsWith(' всей страны')).toBe(true)
  })
  it('порог слова — NAME_HYPHEN_MIN: слово в 9 букв не трогаем, хотя общая функция его бы тронула', () => {
    const nine = 'Волшебство'.slice(0, 9)
    expect(nine.length).toBe(9)
    expect(nameText(nine, true)).toBe(nine)
    expect(softHyphenate(nine, 9)).toBe(softHyphenate(nine))   // без minLen поведение прежнее
  })
  it('needsHyphen: только когда кегль ниже предела читаемости И есть что переносить', () => {
    const floor = NAME_FLOOR_U * 0.667   // 1280×720
    expect(floor).toBeCloseTo(14, 0)
    expect(needsHyphen('Сверхъестественнопротиворечивая', floor - 1, floor)).toBe(true)
    expect(needsHyphen('Сверхъестественнопротиворечивая', floor + 1, floor)).toBe(false)
    expect(needsHyphen('Гарри Поттер и Жопа с ручкой', 5, floor)).toBe(false)
  })
})

describe('needsHyphen: имя не влезло даже на минимуме (overflow)', () => {
  it('кегль на минимуме выше предела, но слово не поместилось — переносы всё равно включаются', () => {
    expect(needsHyphen('Сверхъестественнопротиворечивая', 15, 14, true)).toBe(true)
    expect(needsHyphen('Сверхъестественнопротиворечивая', 15, 14, false)).toBe(false)
    expect(needsHyphen('Ёлка', 5, 14, true)).toBe(false)   // переносить нечего
  })
})
