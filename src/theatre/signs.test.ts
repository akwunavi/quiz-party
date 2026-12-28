import { expect, it } from 'vitest'
import { signColumns, signOrder } from './signs'

const choices = ['Новый день','Нет пути домой','Возвращение домой','Вдали от дома']
  .map((text,i) => ({ key:'АБВГ'[i], text }))

it('при раскрытии сохраняет букву вместе с названием, исходник не меняется', () => {
  expect(signOrder(choices, 'ВГБА')).toEqual([choices[2],choices[3],choices[1],choices[0]])
  expect(choices.map(c => c.key).join('')).toBe('АБВГ')
})

it.each(['АБ','ААВГ','ДГБА',undefined])('не теряет ответы при неполном порядке %s', key => {
  expect(signOrder(choices, key)).toBe(choices)
})

it('оставляет место для длинных названий, иллюстраций и ответов зала', () => {
  expect(signColumns(choices, false)).toBe(4)
  expect(signColumns(choices, true)).toBe(2)
  expect(signColumns(choices.map(c => ({...c,text:c.text.repeat(5)})), false)).toBe(2)
})
