import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { Answer } from '../../types/quiz'
import { scheduleAutoPass } from '../answerTimeout'

const read = vi.hoisted(() => vi.fn<() => Promise<Answer[]>>())
vi.mock('../transport', () => ({ room: { listAnswers: read } }))

const game = { game_id: 'g', round_number: 2 }
const ref = 'q-duel-2-4'
const row = { team_id: 'a', question_ref: ref, answer_text: 'Париж', is_correct: null } as Answer
const pass = vi.fn<(row: Answer | undefined) => Promise<string>>().mockResolvedValue('written')
function start() {
  return scheduleAutoPass(game, new Date(Date.now() + 1000).toISOString(), 'a', ref, pass)
}

beforeEach(() => {
  vi.useFakeTimers()
  read.mockReset().mockResolvedValue([])
  pass.mockClear()
})
afterEach(() => { vi.useRealTimers() })

it('запас шесть секунд, ответы другой команды и другого трека не мешают пасу', async () => {
  read.mockResolvedValue([{ ...row, team_id: 'b' }, { ...row, question_ref: 'q-duel-2-3' }])
  start()
  await vi.advanceTimersByTimeAsync(6999)
  expect(read).not.toHaveBeenCalled()
  await vi.advanceTimersByTimeAsync(1)
  expect(read).toHaveBeenCalledWith('g', 2)
  expect(pass).toHaveBeenCalledTimes(1)
  expect(pass).toHaveBeenCalledWith(undefined)
})

it.each([row, { ...row, answer_text: '', is_correct: false }, { ...row, answer_text: '', is_correct: true }])(
  'текст или уже выставленная оценка исключают пас — %o', async answer => {
    read.mockResolvedValue([answer])
    start()
    await vi.runAllTimersAsync()
    expect(pass).not.toHaveBeenCalled()
  },
)

it('ответ на последней секунде виден после восстановления чтения', async () => {
  read.mockRejectedValueOnce(new Error('offline')).mockResolvedValue([row])
  start()
  await vi.advanceTimersByTimeAsync(9499)
  expect(read).toHaveBeenCalledTimes(1)
  await vi.advanceTimersByTimeAsync(1)
  expect(read).toHaveBeenCalledTimes(2)
  expect(pass).not.toHaveBeenCalled()
})

it('после восстановления сети передаёт пустую строку действию лабиринта', async () => {
  const blank = { ...row, answer_text: '   ', question_ref: 'q-maze-2-3' }
  read.mockRejectedValueOnce(new Error('offline')).mockResolvedValue([blank])
  scheduleAutoPass(game, new Date().toISOString(), 'a', blank.question_ref, pass)
  await vi.runAllTimersAsync()
  expect(pass).toHaveBeenCalledTimes(1)
  expect(pass).toHaveBeenCalledWith(blank)
})

it('при длительном обрыве связи не записывает пас вслепую', async () => {
  read.mockRejectedValue(new Error('offline'))
  start()
  await vi.runAllTimersAsync()
  expect(read).toHaveBeenCalledTimes(21)
  expect(pass).not.toHaveBeenCalled()
  expect(vi.getTimerCount()).toBe(0)
})

it('после неудачной записи перед повтором перечитывает ответы', async () => {
  read.mockResolvedValueOnce([]).mockResolvedValue([row])
  pass.mockRejectedValueOnce(new Error('offline'))
  start()
  await vi.runAllTimersAsync()
  expect(read).toHaveBeenCalledTimes(2)
  expect(pass).toHaveBeenCalledTimes(1)
})

it('устаревший ход не повторяет', async () => {
  pass.mockRejectedValueOnce(new Error('Экран уже перешёл дальше — кнопка устарела'))
  start()
  await vi.runAllTimersAsync()
  expect(read).toHaveBeenCalledTimes(1)
  expect(pass).toHaveBeenCalledTimes(1)
})

it('смена экрана во время чтения отменяет решение', async () => {
  let complete!: (rows: Answer[]) => void
  read.mockReturnValueOnce(new Promise(resolve => { complete = resolve }))
  const cancel = start()
  await vi.advanceTimersByTimeAsync(7000)
  cancel?.()
  complete([])
  await vi.runAllTimersAsync()
  expect(pass).not.toHaveBeenCalled()
})

it('отмена во время ожидания повтора убирает таймер', async () => {
  read.mockRejectedValueOnce(new Error('offline'))
  const cancel = start()
  await vi.advanceTimersByTimeAsync(7000)
  cancel?.()
  expect(vi.getTimerCount()).toBe(0)
})

it('повреждённый срок не обрывает ход', () => {
  scheduleAutoPass(game, 'invalid', 'a', ref, pass)
  expect(vi.getTimerCount()).toBe(0)
})
