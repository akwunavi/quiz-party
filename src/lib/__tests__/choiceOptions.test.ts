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
