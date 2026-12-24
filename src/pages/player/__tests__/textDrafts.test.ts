// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { forgetTextDrafts, textDrafts } from '../textDrafts'

const open = () => textDrafts('game', 'team', 'round')
afterEach(() => {
  vi.restoreAllMocks()
  sessionStorage.clear()
})

it('не смешивает ввод разных команд, игр, раундов и вопросов', () => {
  open().write('a', '', 'Рим')
  expect(open().read('a', '')).toBe('Рим')
  expect(open().read('b', '')).toBe('')
  expect(textDrafts('next', 'team', 'round').read('a', '')).toBe('')
  expect(textDrafts('game', 'other', 'round').read('a', '')).toBe('')
  expect(textDrafts('game', 'team', 'next').read('a', '')).toBe('')
})

it('новый отправленный ответ имеет приоритет, отправка и сброс убирают черновик', () => {
  open().write('a', 'Рим', 'Париж')
  expect(open().read('a', 'Рим')).toBe('Париж')
  expect(open().read('a', 'Омск')).toBe('Омск')
  open().clear('a')
  expect(open().read('a', 'Рим')).toBe('Рим')
  open().write('a', '', 'Рим')
  open().write('a', '', '')
  expect(open().read('a', '')).toBe('')
})

it('после выхода удаляет только текстовые черновики', () => {
  sessionStorage.setItem('qp-answer-queue', 'queued')
  open().write('a', '', 'Рим')
  forgetTextDrafts()
  expect(open().read('a', '')).toBe('')
  expect(sessionStorage.getItem('qp-answer-queue')).toBe('queued')
})

it('при запрете записи переключение между карточками сохраняет ввод', () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw Error() })
  const store = open()
  store.write('a', '', 'Рим')
  store.write('b', '', 'Омск')
  expect(store.read('a', '')).toBe('Рим')
  expect(store.read('b', '')).toBe('Омск')
})
