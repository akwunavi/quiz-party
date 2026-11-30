import { describe, it, expect } from 'vitest'
import { choicesHaveText, orderPosition } from '../choiceOptions'

describe('choicesHaveText', () => {
  it('все с текстом — да', () => expect(choicesHaveText([{ key: 'А', text: 'Марс' }, { key: 'Б', text: 'Венера' }])).toBe(true))
  it('пустой текст или пробелы — нет (картинки)', () => {
    expect(choicesHaveText([{ key: 'А', text: '' }, { key: 'Б', text: '  ' }])).toBe(false)
  })
  it('частично подписано — нет', () => expect(choicesHaveText([{ key: 'А', text: 'Марс' }, { key: 'Б', text: '' }])).toBe(false))
  it('пусто/нет списка — нет', () => {
    expect(choicesHaveText([])).toBe(false)
    expect(choicesHaveText(undefined)).toBe(false)
  })
})

describe('orderPosition', () => {
  it('номер выбранного, 0 если не выбран', () => {
    expect(orderPosition('БА', 'Б')).toBe(1)
    expect(orderPosition('БА', 'А')).toBe(2)
    expect(orderPosition('БА', 'В')).toBe(0)
    expect(orderPosition('', 'А')).toBe(0)
  })
})

import { choiceLayout } from '../choiceOptions'
describe('choiceLayout', () => {
  const mk = (...t: string[]) => t.map((text, i) => ({ key: 'АБВГ'[i], text }))
  it('короткие — две колонки, крупный кегль', () => expect(choiceLayout(mk('Марс', 'Венера', 'Нептун', 'Земля'))).toEqual({ cols: 2, size: 'm' }))
  it('средние — одна колонка', () => expect(choiceLayout(mk('Монако — страна', 'Ангара — река текущая из Байкала'))).toEqual({ cols: 1, size: 's' }))
  it('самый длинный (102) — мельче всего', () => expect(choiceLayout(mk('Да', 'x'.repeat(102)))).toEqual({ cols: 1, size: 'xxs' }))
  it('границы кегля', () => {
    expect(choiceLayout(mk('x'.repeat(30))).size).toBe('m')
    expect(choiceLayout(mk('x'.repeat(31))).size).toBe('s')
    expect(choiceLayout(mk('x'.repeat(61))).size).toBe('xs')
    expect(choiceLayout(mk('x'.repeat(91))).size).toBe('xxs')
  })
})
