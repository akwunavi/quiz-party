// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { flush, forgetQueue } from '../../../lib/answerQueue'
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

function form(mechanic: string, answer: object = { mode: 'free_text' }, maxEdits?: number) {
  const round = {
    id: 'r', mechanic, settings: { stakesValues: [0, 5], maxEdits }, questions: [{ id: 'one', answer }],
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

async function typeText(el: HTMLElement, value: string) {
  const input = el.querySelector('input')!
  await act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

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

it.each(['test_stop', 'stakes_free', 'stakes_unique'])('свёрнутый %s показывает букву рядом с квитанцией, учитывает замену и стирание', async mechanic => {
  const { render, el } = mount()
  io.playerSheet.mockResolvedValue({ rows: [{ ...row, answer_text: 'Б' }], counts: [] })
  await render(form(mechanic, choice))
  const click = (selector: string) => act(async () => { el.querySelector<HTMLElement>(selector)!.click() })
  const toggle = () => click('.pl-card-head')
  const letter = () => el.querySelector('.pl-choice-receipt strong')?.textContent
  expect(letter()).toBeUndefined()
  await toggle()
  expect(letter()).toBe('Б')
  expect(el.querySelectorAll('.pl-choice-receipt [data-state="saved"] path')).toHaveLength(2)
  await toggle()
  await click('.pl-choices button')
  await toggle()
  expect(letter()).toBe('А')
  await toggle()
  await click('.pl-erase')
  await toggle()
  expect(letter()).toBeUndefined()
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
  await typeText(el, 'Париж')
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
  localStorage.setItem('qp-answers-g-r', JSON.stringify({ teamId: team.id, answers: { 0: 'Рим' }, stakes: {}, edits: {} }))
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

it.each([0, 5])('перезагрузка, отправка из очереди, запоздалый GET и следующая правка сохраняют ставку %i', async stake => {
  const { render, el } = mount()
  localStorage.setItem('qp-answer-queue', JSON.stringify([{ ...row, answer_text: 'Париж', stake }]))
  const old = { ...row, stake: 5 - stake, updated_at: new Date(Date.now() - 15000).toISOString() }
  let finish = () => {}
  io.playerSheet.mockImplementationOnce(() => new Promise(resolve => {
    finish = () => resolve({ rows: [old], counts: [] })
  }))
  await render(form('stakes_unique'))
  await act(async () => { await flush() })
  expect(localStorage.getItem('qp-answer-queue')).toBeNull()
  await act(async () => { finish() })
  expect(el.querySelector('input')!.value).toBe('Париж')
  expect(el.querySelector('.pl-stakes .sel')?.textContent).toBe(String(stake))
  await typeText(el, 'Лондон')
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-send')!.click() })
  expect(io.submitAnswer).toHaveBeenLastCalledWith(expect.objectContaining({ answer_text: 'Лондон', stake }))
})

it('свежая ведомость обновляет кеш и текст для ставки, сохраняя несданный черновик', async () => {
  const { render, el } = mount()
  localStorage.setItem('qp-answers-g-r', JSON.stringify({
    teamId: team.id, answers: { 0: 'Москва' }, stakes: { 0: 5 }, edits: { 0: 1 },
  }))
  io.playerSheet.mockResolvedValueOnce({ rows: [{ ...row, stake: 0 }], counts: [] })
    .mockResolvedValue({ rows: [{ ...row, answer_text: 'Париж', stake: 0, updated_at: new Date().toISOString() }], counts: [] })
  await render(form('stakes_unique'))
  expect(el.querySelector('input')!.value).toBe('Рим')
  expect(el.querySelector('.pl-stakes .sel')?.textContent).toBe('0')
  await typeText(el, 'Лондон')
  await act(async () => { await vi.advanceTimersByTimeAsync(4000) })
  expect(el.querySelector('input')!.value).toBe('Лондон')
  expect(el.querySelector('.pl-draft')).not.toBeNull()
  expect(el.querySelector('.pl-sent')?.textContent).toContain('1/2')
  expect(io.submitAnswer).not.toHaveBeenCalled()
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-stakes button:last-child')!.click() })
  expect(io.submitAnswer).toHaveBeenCalledWith(expect.objectContaining({ answer_text: 'Париж', stake: 5 }))
  expect(el.querySelector('input')!.value).toBe('Лондон')
})

it('после своей правки принимает более новую правку другого телефона и её нулевую ставку', async () => {
  const { render, el } = mount()
  io.playerSheet.mockResolvedValueOnce({ rows: [{ ...row, stake: 5 }], counts: [] })
    .mockResolvedValue({ rows: [{ ...row, answer_text: 'Берлин', stake: 0,
      updated_at: new Date(Date.now() + 1500).toISOString() }], counts: [] })
  await render(form('stakes_unique'))
  await typeText(el, 'Париж')
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-send')!.click() })
  expect(io.submitAnswer).toHaveBeenCalledWith(expect.objectContaining({ answer_text: 'Париж', stake: 5 }))
  await act(async () => { await vi.advanceTimersByTimeAsync(4000) })
  expect(el.querySelector('input')!.value).toBe('Берлин')
  expect(el.querySelector('.pl-stakes .sel')?.textContent).toBe('0')
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-stakes button:last-child')!.click() })
  expect(io.submitAnswer).toHaveBeenLastCalledWith(expect.objectContaining({ answer_text: 'Берлин', stake: 5 }))
})

it('до первого GET изменение ответа не отправляет ставку из старого кеша', async () => {
  const { render, el } = mount()
  localStorage.setItem('qp-answers-g-r', JSON.stringify({
    teamId: team.id, answers: { 0: 'Рим' }, stakes: { 0: 5 }, edits: {},
  }))
  let finish = () => {}
  io.playerSheet.mockImplementationOnce(() => new Promise(resolve => {
    finish = () => resolve({ rows: [{ ...row, stake: 0 }], counts: [] })
  }))
  await render(form('stakes_unique'))
  await typeText(el, 'Париж')
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-send')!.click() })
  expect(io.submitAnswer.mock.calls[0][0]).not.toHaveProperty('stake')
  await act(async () => { finish() })
  expect(el.querySelector('input')!.value).toBe('Париж')
  expect(el.querySelector('.pl-stakes .sel')?.textContent).toBe('0')
})

it('стирание из очереди не воскрешается старой ведомостью при следующей ставке', async () => {
  const { render, el } = mount()
  const old = { ...row, stake: 0, updated_at: new Date(Date.now() - 15000).toISOString() }
  io.playerSheet.mockResolvedValue({ rows: [old], counts: [] })
  localStorage.setItem('qp-answer-queue', JSON.stringify([{ ...row, answer_text: '', stake: 0 }]))
  await render(form('stakes_unique'))
  await act(async () => { await flush(); await vi.advanceTimersByTimeAsync(4000) })
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-stakes button:last-child')!.click() })
  expect(io.submitAnswer).toHaveBeenLastCalledWith(expect.objectContaining({ answer_text: '', stake: 5 }))
})

it.each([{}, { teamId: 'old' }, { teamId: 't', roundNumber: 2 }])(
  'чужая или неподписанная копия %j, очередь и чужие строки не влияют на форму', async identity => {
    const { render, el } = mount()
    localStorage.setItem('qp-answers-g-r', JSON.stringify({
      ...identity, answers: { 0: 'Москва' }, stakes: { 0: 5 }, edits: { 0: 2 },
    }))
    const foreign = [{ ...row, game_id: 'old', stake: 5 }, { ...row, round_number: 2, stake: 0 },
      { ...row, team_id: 'old', stake: 5 }]
    localStorage.setItem('qp-answer-queue', JSON.stringify(foreign))
    io.playerSheet.mockResolvedValue({ rows: foreign, counts: [] })
    await render(form('stakes_unique'))
    expect(el.querySelector('input')!.value).toBe('')
    expect(el.querySelector('.pl-sent')?.textContent).toContain('0/2')
    expect(el.querySelector('.pl-stakes .sel, .qp-checks')).toBeNull()
    expect(io.submitAnswer).not.toHaveBeenCalled()
  },
)

it('явное стирание удаляет сохранённый ответ и черновик, сохраняя ставку ноль', async () => {
  const { render, el } = mount()
  io.playerSheet.mockResolvedValue({ rows: [{ ...row, stake: 0 }], counts: [] })
  await render(form('stakes_unique'))
  await typeText(el, 'Париж')
  expect(el.querySelector('input')!.value).toBe('Париж')
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-erase')!.click() })
  expect(el.querySelector('input')!.value).toBe('')
  expect(el.querySelector('.pl-draft')).toBeNull()
  expect(io.submitAnswer).toHaveBeenLastCalledWith(expect.objectContaining({ answer_text: '', stake: 0 }))
})

it('запоздавшее чтение первой правки после доставки второй не заменяет текст следующей ставки', async () => {
  const { render, el } = mount()
  let releaseRead = () => {}
  let releaseWrite = () => {}
  io.playerSheet.mockResolvedValueOnce({ rows: [{ ...row, stake: 5 }], counts: [] })
    .mockImplementationOnce(() => new Promise(resolve => {
      const updated_at = new Date().toISOString()
      releaseRead = () => resolve({ rows: [{ ...row, answer_text: 'Милан', stake: 5, updated_at }], counts: [] })
    }))
  io.submitAnswer.mockImplementationOnce(() => new Promise(resolve => {
    releaseWrite = () => resolve(true)
  }))
  await render(form('stakes_unique'))
  for (const city of ['Милан', 'Париж']) {
    await typeText(el, city)
    await act(async () => { el.querySelector<HTMLButtonElement>('.pl-send')!.click() })
  }
  await act(async () => { await vi.advanceTimersByTimeAsync(4000) })
  await act(async () => { releaseWrite() })
  expect(io.submitAnswer).toHaveBeenLastCalledWith(expect.objectContaining({ answer_text: 'Париж' }))
  await act(async () => { releaseRead() })
  expect(el.querySelector('input')!.value).toBe('Париж')
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-stakes button')!.click() })
  expect(io.submitAnswer).toHaveBeenLastCalledWith(expect.objectContaining({ answer_text: 'Париж', stake: 0 }))
})

it.each(['test_stop', 'crossword', 'sprint'])('без правок в %s разрешён первый ответ, после стирания второй не появляется', async mechanic => {
  const { render, el } = mount()
  io.playerSheet.mockResolvedValue({ rows: [], counts: [] })
  await render(form(mechanic, mechanic === 'crossword' ? { mode: 'crossword_word', word: 'РИМ' } : undefined, 0))
  const input = () => el.querySelector('input')!
  const click = (selector: string) => act(async () => { el.querySelector<HTMLButtonElement>(selector)!.click() })
  expect(input().disabled).toBe(false)
  await typeText(el, 'Рим')
  await click('.pl-send')
  expect(input().disabled).toBe(true)
  expect(el.querySelectorAll('.qp-checks[data-state="saved"] path')).toHaveLength(2)
  expect(io.submitAnswer).toHaveBeenLastCalledWith(expect.objectContaining({ answer_text: 'Рим' }))
  await click('.pl-erase')
  expect(input().value).toBe('')
  expect(input().disabled).toBe(true)
  expect(io.submitAnswer).toHaveBeenLastCalledWith(expect.objectContaining({ answer_text: '' }))
  io.playerSheet.mockResolvedValue({ rows: [{ ...row, answer_text: '' }], counts: [] })
  await render(null)
  await render(form(mechanic, mechanic === 'crossword' ? { mode: 'crossword_word', word: 'РИМ' } : undefined, 0))
  expect(input().disabled).toBe(true)
  expect(io.submitAnswer).toHaveBeenCalledTimes(2)
})

it('без правок ставка 0 не блокирует первый выбор, ставку можно изменить отдельно', async () => {
  const { render, el } = mount()
  io.playerSheet.mockResolvedValue({ rows: [{ ...row, answer_text: '', stake: 0 }], counts: [] })
  await render(form('stakes_unique', choice, 0))
  const opts = el.querySelectorAll<HTMLButtonElement>('.pl-choices button')
  await act(async () => { opts[0].click() })
  expect(io.submitAnswer).toHaveBeenCalledWith(expect.objectContaining({ answer_text: 'А', stake: 0 }))
  expect(opts[1].disabled).toBe(true)
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-stakes button:last-child')!.click() })
  expect(io.submitAnswer).toHaveBeenLastCalledWith(expect.objectContaining({ answer_text: 'А', stake: 5 }))
  expect(el.querySelector('.qp-checks')?.getAttribute('data-state')).toBe('saved')
})

it('без правок новый телефон ждёт свою ведомость и сохраняет ранее сданный выбор', async () => {
  const { render, el } = mount()
  let finish = () => {}
  io.playerSheet.mockImplementationOnce(() => new Promise(resolve => {
    finish = () => resolve({ rows: [{ ...row, answer_text: 'Б' }], counts: [] })
  }))
  await render(form('test_stop', choice, 0))
  const first = () => el.querySelector<HTMLButtonElement>('.pl-choices button')!
  expect(first().disabled).toBe(true)
  await act(async () => { finish() })
  expect(el.querySelector('.pl-choices .sel')?.textContent).toBe('Б')
  expect(first().disabled).toBe(true)
  expect(io.submitAnswer).not.toHaveBeenCalled()
})

it('порядок собирается до конца, повтор той же цепочки бесплатен, другая цепочка стоит одну правку', async () => {
  const { render, el } = mount()
  io.playerSheet.mockResolvedValue({ rows: [], counts: [] })
  await render(form('test_stop', { ...choice, mode: 'order' }, 1))
  const tap = (n: number) => act(async () => { el.querySelectorAll<HTMLButtonElement>('.pl-choices button')[n].click() })
  const clear = () => act(async () => { el.querySelector<HTMLButtonElement>('.pl-erase')!.click() })
  await tap(0)
  await tap(1)
  await clear()
  await tap(0)
  await tap(1)
  expect(el.querySelector('.pl-sent')?.textContent).toContain('0/1')
  await clear()
  await tap(1)
  expect(el.querySelector('.pl-sent')?.textContent).toContain('0/1')
  await tap(0)
  expect(el.querySelector('.pl-sent')?.textContent).toContain('1/1')
  expect(io.submitAnswer).toHaveBeenLastCalledWith(expect.objectContaining({ answer_text: 'БА' }))
  await clear()
  expect(el.querySelectorAll('.pl-choices button:disabled')).toHaveLength(2)
})

it('сопоставление без правок допускает частичный набор и блокируется только на последней паре', async () => {
  const { render, el } = mount()
  io.playerSheet.mockResolvedValue({ rows: [], counts: [] })
  await render(form('test_stop', { mode: 'match', left: ['1', '2'], right: ['А', 'Б'] }, 0))
  const tap = (n: number) => act(async () => { el.querySelectorAll<HTMLButtonElement>('.pl-match button')[n].click() })
  for (const n of [0, 3, 1, 2]) await tap(n)
  expect(io.submitAnswer).toHaveBeenLastCalledWith(expect.objectContaining({ answer_text: '1Б,2А' }))
  expect(el.querySelectorAll('.pl-match button:disabled')).toHaveLength(4)
})

it('без правок повторяем только неподтверждённое значение, не получаем лишнюю попытку', async () => {
  const { render, el } = mount()
  io.playerSheet.mockResolvedValue({ rows: [], counts: [] })
  io.submitAnswer.mockResolvedValueOnce(false)
  await render(form('test_stop', choice, 0))
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-choices button')!.click() })
  expect(el.querySelector('.qp-checks')?.getAttribute('data-state')).toBe('error')
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-retry')!.click() })
  expect(io.submitAnswer.mock.calls.map(([r]) => r.answer_text)).toEqual(['А', 'А'])
  expect(el.querySelector('.pl-retry')).toBeNull()
  expect(el.querySelector('.qp-checks')?.getAttribute('data-state')).toBe('saved')
  expect(el.querySelectorAll('.pl-choices button:disabled')).toHaveLength(2)
})
