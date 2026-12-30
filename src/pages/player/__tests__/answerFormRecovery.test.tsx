// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { forgetQueue } from '../../../lib/answerQueue'
import type { LoadedRound } from '../../../lib/packLoader'
import type { GameState, Team } from '../../../types/quiz'
import { AnswerForm } from '../AnswerForm'

const io = vi.hoisted(() => ({ playerSheet: vi.fn(), submitAnswer: vi.fn() }))
vi.mock('../../../lib/transport', () => ({ room: io }))
vi.mock('../../../lib/transport/mode', () => ({ isLocalMode: () => true }))
vi.mock('../AnswerFeedback', () => ({ QuestionRating: () => null, RoundComment: () => null }))

const game = { game_id: 'g', round_number: 1, question_index: 0, phase: 'question' } as GameState
const team = { id: 't', name: 'Орлы' } as Team
const row = { team_id: 't', game_id: 'g', round_number: 1, question_ref: 'q-one', answer_text: 'Рим' }
const choice = { mode: 'choice', choices: [{ key: 'А', text: '' }, { key: 'Б', text: '' }] }

function form(mechanic: string, answer: object = { mode: 'free_text' }) {
  const round = {
    id: 'r', mechanic, settings: { stakesValues: [0, 5] }, questions: [{ id: 'one', answer }],
  } as unknown as LoadedRound
  return <AnswerForm team={team} gameState={game} round={round} roundLabel="1" />
}

beforeEach(() => {
  vi.useFakeTimers()
  localStorage.clear()
  sessionStorage.clear()
  forgetQueue()
  io.playerSheet.mockReset().mockResolvedValue({ rows: [row], counts: [] })
  io.submitAnswer.mockReset().mockResolvedValue(true)
})

it.each(['crossword', 'sprint'])('новый телефон восстанавливает %s и подтверждение без повторной записи', async mechanic => {
  const { render, el } = mount()
  await render(form(mechanic, mechanic === 'crossword' ? { mode: 'crossword_word', word: 'РИМ' } : undefined))
  expect(io.playerSheet).toHaveBeenCalledWith('g', 1, 't', false)
  expect(el.querySelector('input')!.value).toBe('Рим')
  expect(el.querySelector('.qp-checks')?.getAttribute('data-state')).toBe('saved')
  expect(io.submitAnswer).not.toHaveBeenCalled()
})

it('восстанавливает выбор по вопросу своей команды и считает следующую замену правкой', async () => {
  const { render, el } = mount()
  localStorage.setItem('qp-answers-g-r', JSON.stringify({ teamId: 'old', answers: { 0: 'А' }, stakes: {}, edits: { 0: 2 } }))
  io.playerSheet.mockResolvedValue({ rows: [
    { ...row, team_id: 'old', answer_text: 'А' },
    { ...row, question_ref: 'q-other', answer_text: 'А' },
    { ...row, answer_text: 'Б' },
  ], counts: [] })
  await render(form('test_stop', choice))
  expect(el.querySelector('.pl-choices .sel')?.textContent).toBe('Б')
  expect(el.querySelector('.qp-checks')?.getAttribute('data-choice')).toBe('saved')
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-choices button')!.click() })
  expect(el.querySelector('.pl-sent')?.textContent).toContain('1/2')
  expect(io.submitAnswer).toHaveBeenCalledWith(expect.objectContaining({ answer_text: 'А' }))
})

it('не отправляет ставку с пустым ответом до успешного чтения и сохраняет ответ при смене нулевой ставки', async () => {
  const { render, el } = mount()
  io.playerSheet.mockRejectedValueOnce(new Error('offline'))
    .mockResolvedValue({ rows: [{ ...row, stake: 0 }], counts: [] })
  await render(form('stakes_unique'))
  const five = () => el.querySelector<HTMLButtonElement>('.pl-stakes button:last-child')!
  expect(five().disabled).toBe(true)
  await act(async () => { five().click() })
  expect(io.submitAnswer).not.toHaveBeenCalled()
  await act(async () => { await vi.advanceTimersByTimeAsync(4000) })
  expect(el.querySelector('.pl-stakes .sel')?.textContent).toBe('0')
  await act(async () => { five().click() })
  expect(io.submitAnswer).toHaveBeenCalledWith(expect.objectContaining({ answer_text: 'Рим', stake: 5 }))
})

it('переключатель ×2 показывает серверную ставку и сохраняет ответ при снятии', async () => {
  const { render, el } = mount()
  io.playerSheet.mockResolvedValue({ rows: [{ ...row, stake: 2 }], counts: [] })
  await render(form('stakes_free'))
  const toggle = el.querySelector<HTMLInputElement>('.pl-x2 input')!
  expect(toggle.checked).toBe(true)
  await act(async () => { toggle.click() })
  expect(io.submitAnswer).toHaveBeenCalledWith(expect.objectContaining({ answer_text: 'Рим', stake: 0 }))
})

it('запоздавшая ведомость не затирает несохранённый ввод', async () => {
  const { render, el } = mount()
  let finish = () => {}
  io.playerSheet.mockImplementationOnce(() => new Promise(resolve => {
    finish = () => resolve({ rows: [row], counts: [] })
  }))
  await render(form('test_stop'))
  const input = el.querySelector('input')!
  await act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, 'Париж')
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await act(async () => { finish() })
  expect(input.value).toBe('Париж')
  expect(el.querySelector('.pl-draft')).not.toBeNull()
  expect(io.submitAnswer).not.toHaveBeenCalled()
})

it('не воскрешает ответ при стирании до прихода первой ведомости', async () => {
  const { render, el } = mount()
  let finish = () => {}
  io.playerSheet.mockImplementationOnce(() => new Promise(resolve => {
    finish = () => resolve({ rows: [row], counts: [] })
  }))
  localStorage.setItem('qp-answers-g-r', JSON.stringify({ answers: { 0: 'Рим' }, stakes: {}, edits: {} }))
  await render(form('test_stop'))
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-erase')!.click() })
  await act(async () => { finish() })
  expect(el.querySelector('input')!.value).toBe('')
  expect(io.submitAnswer).toHaveBeenCalledOnce()
  expect(io.submitAnswer).toHaveBeenCalledWith(expect.objectContaining({ answer_text: '' }))
})

it.each(['', 'Париж'])('при восстановлении очередь имеет приоритет над прежним ответом, в том числе стирание (%s)', async answer_text => {
  const { render, el } = mount()
  localStorage.setItem('qp-answer-queue', JSON.stringify([{ ...row, answer_text }]))
  await render(form('test_stop'))
  expect(el.querySelector('input')!.value).toBe(answer_text)
  expect(el.querySelector('.qp-checks[data-state="saved"]')).toBeNull()
})

it('после пустой ведомости не опрашивает обычный раунд каждые четыре секунды', async () => {
  const { render } = mount()
  io.playerSheet.mockResolvedValue({ rows: [], counts: [] })
  await render(form('test_stop'))
  await act(async () => { await vi.advanceTimersByTimeAsync(12000) })
  expect(io.playerSheet).toHaveBeenCalledOnce()
})
