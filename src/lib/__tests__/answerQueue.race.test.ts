// ═══ answerQueue.flush(): read-modify-write гонка (F2, HANDOFF.md §3bu) ═══
// Раньше flush() читал ВСЮ очередь в `q` один раз, отправлял q[0], а после
// успеха писал обратно `q.slice(1)` из УСТАРЕВШЕГО снимка `q`. Если
// параллельно enqueueAnswer() дописал что-то новое в localStorage, пока
// запрос летел по сети (игрок поменял ставку 2→4 прямо во время отправки
// первой ставки), слепой `.slice(1)` затирал эту новую запись обратно.
//
// Проверено вручную (независимая сверка, CLAUDE.md): вернуть
// `q = q.slice(1); write(q)` вместо перечитывания — тест ниже краснеет,
// потому что после флаша команда с новой ставкой (4) в очереди отсутствует
// (перезаписана устаревшим снимком без нового ответа).
import { describe, it, expect, vi, beforeEach } from 'vitest'

const submitAnswer = vi.fn()
const listAnswers = vi.fn()
vi.mock('../transport', () => ({ room: { playerSheet: async (g: string, r: number, t: string) => ({ rows: await listAnswers(g, r, t) }), submitAnswer: (...a: unknown[]) => submitAnswer(...a) } }))

function localStorageStub() {
  let store: Record<string, string> = {}
  return {
    getItem: (k: string) => store[k] ?? null,
    setItem: (k: string, v: string) => { store[k] = v },
    removeItem: (k: string) => { delete store[k] },
    clear: () => { store = {} },
  }
}

beforeEach(() => {
  vi.resetModules()
  submitAnswer.mockReset().mockResolvedValue(true)
  listAnswers.mockReset().mockResolvedValue([])
  vi.stubGlobal('localStorage', localStorageStub())
})

describe('answerQueue.flush(): не теряет запись, дописанную во время сетевого вызова', () => {
  it('ставка, изменённая ПОКА летит запрос на старую ставку, не пропадает', async () => {
    const { enqueueAnswer, flush } = await import('../answerQueue')

    let resolveFirst: () => void = () => {}
    submitAnswer
      .mockImplementationOnce(() => new Promise<boolean>(res => { resolveFirst = () => res(true) }))
      .mockImplementationOnce(() => Promise.resolve(true))

    const base = {
      team_id: 't1', game_id: 'g1', question_ref: 'q-race-0', round_number: 0,
    }
    await enqueueAnswer({ ...base, answer_text: '2', stake: null })

    // flush() уже стартовала (enqueueAnswer вызывает `void flush()`) и висит
    // на первом submitAnswer — команда успевает поменять ставку ДО ответа сети
    await enqueueAnswer({ ...base, answer_text: '4', stake: null })

    resolveFirst()
    // даём обеим цепочкам промисов раскрутиться
    await flush()
    await Promise.resolve(); await Promise.resolve(); await Promise.resolve()

    // Новая ставка (4) должна была уйти ВТОРЫМ вызовом submitAnswer —
    // без фикса она молча пропадает, и submitAnswer вызывается только раз
    expect(submitAnswer).toHaveBeenCalledTimes(2)
    expect(submitAnswer.mock.calls[0][0].answer_text).toBe('2')
    expect(submitAnswer.mock.calls[1][0].answer_text).toBe('4')

    const left = JSON.parse(localStorage.getItem('qp-answer-queue') ?? '[]')
    expect(left).toHaveLength(0)
  })
})

it('ошибка видна при повторной подписке до успешного повтора, чужой вопрос не затронут', async () => {
  const { enqueueAnswer, flush, hasPending, subscribeQueue } = await import('../answerQueue')
  submitAnswer.mockRejectedValueOnce(new Error('offline')).mockResolvedValue(true)
  await enqueueAnswer({ team_id: 'a', game_id: 'g', question_ref: 'q-1', round_number: 0, answer_text: 'Рим' })
  const listener = vi.fn()
  const stop = subscribeQueue(listener)
  expect(listener).toHaveBeenLastCalledWith({ pending: 1, lastError: true })
  expect(hasPending('a', 'q-1')).toBe(true)
  expect(hasPending('b', 'q-1')).toBe(false)
  expect(hasPending('a', 'q-2')).toBe(false)
  await flush()
  expect(listener).toHaveBeenLastCalledWith({ pending: 0, lastError: false })
  expect(hasPending('a', 'q-1')).toBe(false)
  stop()
})

it('отказ для одного вопроса не блокирует следующий и сохраняется до повтора', async () => {
  const { flush, subscribeQueue } = await import('../answerQueue')
  const rows = ['q-1', 'q-2'].map(question_ref => ({
    team_id: 'a', game_id: 'g', question_ref, round_number: 0, answer_text: 'Рим',
  }))
  localStorage.setItem('qp-answer-queue', JSON.stringify(rows))
  const listener = vi.fn()
  const stop = subscribeQueue(listener)
  submitAnswer.mockRejectedValueOnce(new Error('rejected')).mockResolvedValue(true)
  await flush()
  expect(submitAnswer).toHaveBeenCalledTimes(2)
  expect(JSON.parse(localStorage.getItem('qp-answer-queue')!)).toEqual([rows[0]])
  expect(listener).toHaveBeenLastCalledWith({ pending: 1, lastError: true })
  await flush()
  expect(listener).toHaveBeenLastCalledWith({ pending: 0, lastError: false })
  stop()
})

it('при общем отказе каждый вопрос пробуется один раз за проход', async () => {
  const { flush } = await import('../answerQueue')
  const rows = ['a', 'b'].map(team_id => ({
    team_id, game_id: 'g', question_ref: 'q-1', round_number: 0, answer_text: 'Рим',
  }))
  localStorage.setItem('qp-answer-queue', JSON.stringify(rows))
  submitAnswer.mockRejectedValue(new Error('offline'))
  await flush()
  expect(submitAnswer).toHaveBeenCalledTimes(2)
  expect(JSON.parse(localStorage.getItem('qp-answer-queue')!)).toEqual(rows)
})

it('переполненная память не теряет ответ и ставку до подтверждения сервера', async () => {
  const { enqueueAnswer, deliveryState, volatileQueue, flush } = await import('../answerQueue')
  const row = { team_id: 'a', game_id: 'g', question_ref: 'q-1', round_number: 0, answer_text: 'Рим' }
  const save = vi.spyOn(localStorage, 'setItem').mockImplementation(() => { throw new Error('quota') })
  submitAnswer.mockRejectedValue(new Error('offline'))
  await enqueueAnswer({ ...row, stake: 3 })
  await enqueueAnswer({ ...row, answer_text: 'Париж' })
  expect(deliveryState('a', 'q-1')).toBe('pending')
  expect(volatileQueue()).toBe(true)
  save.mockRestore()
  submitAnswer.mockResolvedValue(true)
  await flush()
  expect(submitAnswer).toHaveBeenLastCalledWith(expect.objectContaining({ answer_text: 'Париж', stake: 3 }))
  expect(deliveryState('a', 'q-1')).toBe('idle')
  expect(volatileQueue()).toBe(false)
})

it('просроченный спринт не уходит повторно и не блокирует следующий вопрос', async () => {
  const { enqueueAnswer, deliveryState, flush } = await import('../answerQueue')
  const row = { team_id: 'a', game_id: 'g', question_ref: 'q-1', round_number: 0, answer_text: 'Рим' }
  await enqueueAnswer({ ...row, expiresAt: 1 })
  expect(submitAnswer).not.toHaveBeenCalled()
  await vi.waitFor(() => expect(deliveryState('a', 'q-1')).toBe('expired'))
  submitAnswer.mockRejectedValueOnce(Object.assign(new Error(), { name: 'SprintClosed' }))
  await enqueueAnswer({ ...row, question_ref: 'q-2', expiresAt: Date.now() + 60000 })
  await flush()
  expect(submitAnswer).toHaveBeenCalledTimes(1)
  expect(submitAnswer.mock.calls[0][0]).not.toHaveProperty('expiresAt')
  await vi.waitFor(() => expect(deliveryState('a', 'q-2')).toBe('expired'))
})

it('перезагрузка после частичной отправки не возвращает предыдущую версию ответа', async () => {
  vi.stubGlobal('sessionStorage', localStorageStub())
  const { enqueueAnswer } = await import('../answerQueue')
  const rows = ['q-1', 'q-2'].map(question_ref => ({
    team_id: 'a', game_id: 'g', question_ref, round_number: 0, answer_text: 'старое',
  }))
  localStorage.setItem('qp-answer-queue', JSON.stringify(rows))
  const save = vi.spyOn(localStorage, 'setItem').mockImplementation(() => { throw new Error('quota') })
  submitAnswer.mockRejectedValueOnce(new Error('offline')).mockResolvedValue(true)
  await enqueueAnswer({ ...rows[1], answer_text: 'новое' })
  await vi.waitFor(() => expect(submitAnswer).toHaveBeenCalledTimes(2))
  save.mockRestore()
  vi.resetModules()
  const restored = await import('../answerQueue')
  expect(restored.hasPending('a','q-2')).toBe(false)
  expect(restored.hasPending('a','q-1')).toBe(true)
  await restored.flush()
  expect(submitAnswer.mock.calls.flat(2).map(row => row.answer_text)).toEqual(['старое','новое','старое'])
  expect(sessionStorage.getItem('qp-answer-queue')).toBeNull()
})

it('старт спринта назначает срок уже ожидающему ответу этой команды', async () => {
  const { enqueueAnswer, bindSprintDeadline, flush, deliveryState } = await import('../answerQueue')
  submitAnswer.mockRejectedValueOnce(new Error('offline'))
  await enqueueAnswer({ team_id: 'a', game_id: 'g', question_ref: 'q-1', round_number: 0, answer_text: 'Рим' })
  bindSprintDeadline('g', 'a', 0, 1)
  await flush()
  expect(deliveryState('a','q-1')).toBe('expired')
  expect(submitAnswer).toHaveBeenCalledTimes(1)
})

it('автоповтор виден только у недоставленного вопроса и исчезает после успеха', async () => {
  const { enqueueAnswer, receiptState, flush } = await import('../answerQueue')
  const row = { team_id: 't', game_id: 'g', question_ref: 'q', round_number: 1, answer_text: 'Рим' }
  submitAnswer.mockRejectedValueOnce(new Error('offline'))
  void enqueueAnswer(row)
  expect(receiptState('t', 'q')).toBe('pending')
  await vi.waitFor(() => expect(receiptState('t', 'q')).toBe('retry'))
  expect(receiptState('t', 'q2')).toBe('idle')
  expect(receiptState('t2', 'q')).toBe('idle')
  await flush()
  expect(receiptState('t', 'q')).toBe('idle')
})

const sample = { team_id: 'a', game_id: 'g', question_ref: 'q-1', round_number: 0, answer_text: 'Рим', stake: 2 }

it('только у «3 попыток» ведомость подтверждает более позднюю фазу без промежуточного отказа', async () => {
  const q = await import('../answerQueue')
  const states: string[] = []
  const stop = q.subscribeQueue(() => states.push(q.receiptState('a', 'q-1')))
  submitAnswer.mockResolvedValue(false)
  listAnswers.mockResolvedValue([{ ...sample, stake: 3 }])
  await q.enqueueAnswer({ ...sample, receiptKind: 'reveal' })
  await vi.waitFor(() => expect(q.lastReceipt('a', 'q-1')?.stake).toBe(3))
  stop()
  expect(states).not.toContain('unconfirmed')
  expect(q.receiptState('a', 'q-1')).toBe('idle')
  expect(submitAnswer).toHaveBeenCalledWith({ ...sample, updated_at: expect.any(String) })
  // Те же данные обычной ставки нельзя принять как совпадение.
  await q.enqueueAnswer(sample)
  await vi.waitFor(() => expect(q.receiptState('a', 'q-1')).toBe('unconfirmed'))
  expect(q.lastReceipt('a', 'q-1')).toBeUndefined()
})

it('«3 попытки» не принимают старую или неверную фазу и строки другого ответа', async () => {
  const q = await import('../answerQueue')
  submitAnswer.mockResolvedValue(false)
  const mismatches = [{ stake: 1 }, { stake: 2.5 }, { stake: 4 }, { stake: null }, { team_id: 'b' },
    { game_id: 'other' }, { round_number: 1 }, { question_ref: 'q-2' }, { answer_text: 'Минск' }]
  const later = { ...sample, stake: 3 }
  listAnswers.mockResolvedValue(mismatches.map(change => ({ ...later, ...change })))
  await q.enqueueAnswer({ ...sample, receiptKind: 'reveal' })
  await vi.waitFor(() => expect(q.receiptState('a', 'q-1')).toBe('unconfirmed'))
  expect(q.lastReceipt('a', 'q-1')).toBeUndefined()
})

it('нулевая запись после закрытия не подтверждает чужой или предыдущий ответ', async () => {
  const { enqueueAnswer, receiptState } = await import('../answerQueue')
  submitAnswer.mockResolvedValueOnce(false)
  listAnswers.mockResolvedValueOnce([{ ...sample, team_id: 'other' }, { ...sample, stake: 1 }, { ...sample, answer_text: 'Минск' }])
  await enqueueAnswer(sample)
  await vi.waitFor(() => expect(receiptState('a', 'q-1')).toBe('unconfirmed'))
  expect(listAnswers).toHaveBeenCalledWith('g', 0, 'a')
  await enqueueAnswer({ ...sample, answer_text: 'Прага' })
  await vi.waitFor(() => expect(receiptState('a', 'q-1')).toBe('idle'))
})

it('после потери подтверждения и истечения времени читает свой ответ без повторной записи', async () => {
  const { enqueueAnswer, receiptState, flush } = await import('../answerQueue')
  listAnswers.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce([sample])
  await enqueueAnswer({ ...sample, expiresAt: 1 })
  await vi.waitFor(() => expect(receiptState('a', 'q-1')).toBe('retry'))
  await flush()
  expect(receiptState('a', 'q-1')).toBe('idle')
  expect(submitAnswer).not.toHaveBeenCalled()
})

it('при обрыве сверки после пропущенной записи даже перезагрузка повторяет только чтение', async () => {
  const { enqueueAnswer, receiptState } = await import('../answerQueue')
  submitAnswer.mockResolvedValueOnce(false)
  listAnswers.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce([sample])
  await enqueueAnswer(sample)
  await vi.waitFor(() => expect(receiptState('a', 'q-1')).toBe('retry'))
  vi.resetModules()
  const restored = await import('../answerQueue')
  await restored.flush()
  expect(restored.receiptState('a', 'q-1')).toBe('idle')
  expect(submitAnswer).toHaveBeenCalledTimes(1)
  expect(listAnswers).toHaveBeenCalledTimes(2)
})

it('отозванное устройство не повторяет запись после передачи команды', async () => {
  const { enqueueAnswer, receiptState, flush } = await import('../answerQueue')
  submitAnswer.mockRejectedValueOnce({ code: 'QT403' })
  await enqueueAnswer(sample)
  await vi.waitFor(() => expect(receiptState('a','q-1')).toBe('unconfirmed'))
  await flush()
  expect(submitAnswer).toHaveBeenCalledTimes(1)
})

it('новая правка сбрасывает квитанцию, закрытый ход больше не записывается', async () => {
  const q = await import('../answerQueue')
  const row = { team_id: 'a', game_id: 'g', round_number: 1, question_ref: 'q-mel-0-1', answer_text: 'ABBA' }
  await q.enqueueAnswer(row)
  await vi.waitFor(() => expect(q.lastReceipt('a', row.question_ref)?.answer_text).toBe('ABBA'))
  submitAnswer.mockRejectedValueOnce(new Error('offline'))
  await q.enqueueAnswer({ ...row, answer_text: 'Queen' })
  expect(q.lastReceipt('a', row.question_ref)).toBeUndefined()
  await vi.waitFor(() => expect(q.receiptState('a', row.question_ref)).toBe('retry'))
  q.bindAnswerEnd('g','a',row.question_ref,-1)
  await q.flush()
  expect(q.deliveryState('a', row.question_ref)).toBe('expired')
  expect(submitAnswer).toHaveBeenCalledTimes(2)
})

it('восстанавливает отправку после перезагрузки и паузы дольше остатка времени', async () => {
  const { flush, syncQueueClock, hasPending } = await import('../answerQueue')
  const row = { team_id:'t', game_id:'g', question_ref:'q-one', round_number:2, answer_text:'Рим' }
  localStorage.setItem('qp-answer-queue', JSON.stringify([{ ...row, expiresAt:Date.now()-20000, pauseMs:3000 }]))
  await flush()
  expect(hasPending('t','q-one')).toBe(true)
  expect(submitAnswer).not.toHaveBeenCalled()
  syncQueueClock('g',2,33000)
  await vi.waitFor(() => expect(hasPending('t','q-one')).toBe(false))
  expect(submitAnswer).toHaveBeenCalledWith({ ...row, updated_at: expect.any(String) })
})

it('не переносит просроченную ставку в другой раунд', async () => {
  const { syncQueueClock, hasPending } = await import('../answerQueue')
  const row = { team_id:'t', game_id:'g', question_ref:'q-mel-0-0-bid', round_number:2, answer_text:'2' }
  localStorage.setItem('qp-answer-queue', JSON.stringify([{ ...row, expiresAt:Date.now()-20000, pauseMs:0 }]))
  syncQueueClock('g',3,30000)
  await vi.waitFor(() => expect(hasPending('t',row.question_ref)).toBe(false))
  expect(submitAnswer).not.toHaveBeenCalled()
})

describe('спринт после возврата в сеть', () => {
  it.each([
    { edit: 5000, pause: 0, left: -2000, sent: true },
    { edit: -5000, pause: 0, left: 2000, sent: false },
    { edit: 5000, pause: 10000, left: -12000, sent: true },
    { edit: 5000, pause: 10000, left: -18000, sent: false },
  ])('считает сдвиг $edit и паузу $pause ровно один раз', async ({ edit, pause, left, sent }) => {
    const clock = await import('../serverClock')
    const synced = vi.spyOn(clock, 'clockSynced').mockReturnValue(true)
    const { syncQueueClock, deliveryState } = await import('../answerQueue')
    const expiresAt = Date.now() + left
    const started = expiresAt - 120000
    const origin = started - 3000
    localStorage.setItem('qp-answer-queue', JSON.stringify([{
      ...sample, expiresAt, pauseMs: 3000, sprint: { origin, started },
    }]))
    syncQueueClock('g', 0, 3000 + pause, { origin, started: started + edit + pause })
    await vi.waitFor(() => expect(deliveryState('a','q-1')).toBe(sent ? 'idle' : 'expired'))
    expect(submitAnswer).toHaveBeenCalledTimes(sent ? 1 : 0)
    if (sent) expect(submitAnswer).toHaveBeenCalledWith({ ...sample, updated_at: expect.any(String) })
    synced.mockRestore()
  })

  it('ровно 5 с между стартами без метки правки не продлевают истёкший ответ при повторе', async () => {
    const { syncQueueClock, deliveryState } = await import('../answerQueue')
    const started = Date.now() - 122000
    localStorage.setItem('qp-answer-queue', JSON.stringify([{
      ...sample, expiresAt: started + 120000, pauseMs: 0, sprint: { origin: started, started },
    }]))
    syncQueueClock('g', 0, 0, { origin: started + 5000, started: started + 5000 })
    await vi.waitFor(() => expect(deliveryState('a', 'q-1')).toBe('expired'))
    expect(submitAnswer).not.toHaveBeenCalled()
    expect(listAnswers).toHaveBeenCalledOnce()
  })

  it('подхватывает +5 после сбоя отправки без перезагрузки', async () => {
    const { syncQueueClock, enqueueAnswer, receiptState } = await import('../answerQueue')
    const started = Date.now() - 118000
    const sprint = { started, origin: started }
    syncQueueClock('g', 0, 0, sprint)
    submitAnswer.mockRejectedValueOnce(new Error('offline'))
    await enqueueAnswer({ ...sample, sprint, expiresAt: started + 120000 })
    await vi.waitFor(() => expect(receiptState('a', 'q-1')).toBe('retry'))
    syncQueueClock('g', 0, 0, { origin: started, started: started + 5000 })
    await vi.waitFor(() => expect(receiptState('a', 'q-1')).toBe('idle'))
    expect(submitAnswer).toHaveBeenCalledTimes(2)
  })
})

it('при возвращении после обрыва ждёт свежую сессию до отправки и не переносит ответ на повтор', async () => {
  const events = new EventTarget()
  vi.stubGlobal('window', events)
  const interval = vi.spyOn(globalThis, 'setInterval').mockReturnValue(0 as unknown as ReturnType<typeof setInterval>)
  try {
    const { syncQueueClock, enqueueAnswer, receiptState } = await import('../answerQueue')
    interval.mockRestore()
    const started = Date.now() - 15000
    const sprint = { started, origin: started }
    syncQueueClock('g', 0, 0, sprint)
    events.dispatchEvent(new Event('offline'))
    await enqueueAnswer({ ...sample, sprint, expiresAt: started + 120000 })
    events.dispatchEvent(new Event('online'))
    expect(receiptState('a','q-1')).toBe('retry')
    expect(submitAnswer).not.toHaveBeenCalled()
    syncQueueClock('g', 0, 0, { started: started + 5000, origin: started + 5000 })
    await vi.waitFor(() => expect(receiptState('a', 'q-1')).toBe('expired'))
    expect(submitAnswer).not.toHaveBeenCalled()
  } finally {
    interval.mockRestore()
    vi.unstubAllGlobals()
  }
})

describe('приём мелодии при общей паузе', () => {
  const song = { team_id: 'a', game_id: 'g', round_number: 1, question_ref: 'q-mel-0-1', answer_text: 'ABBA' }

  it('пишет ответ в открытом окне и сохраняет реальную метку времени записи', async () => {
    const clock = await import('../playerClock')
    const q = await import('../answerQueue')
    const frozen = Date.now() - 30000
    clock.syncPlayerClock(new Date(frozen).toISOString())
    q.syncQueueClock('g', 1, 2000)
    await q.enqueueAnswer({ ...song, expiresAt: frozen + 1 })
    await vi.waitFor(() => expect(q.lastReceipt('a', song.question_ref)?.answer_text).toBe('ABBA'))
    expect(submitAnswer).toHaveBeenCalledWith({ ...song, updated_at: expect.any(String) })
    expect(Date.parse(submitAnswer.mock.calls[0][0].updated_at)).toBeGreaterThan(frozen + 1)
    expect(clock.playerNow()).toBe(frozen)
    clock.syncPlayerClock(null)
    expect(clock.playerClockPaused()).toBe(false)
    expect(clock.playerNow()).toBeGreaterThan(frozen + 1)
  })

  it('после закрытия даже с паузой только читает сохранённый ответ', async () => {
    const clock = await import('../playerClock')
    const q = await import('../answerQueue')
    const end = Date.now() - 30000
    clock.syncPlayerClock(new Date(end).toISOString())
    q.syncQueueClock('g', 1, 0)
    await q.enqueueAnswer({ ...song, expiresAt: end })
    await vi.waitFor(() => expect(q.deliveryState('a', song.question_ref)).toBe('expired'))
    expect(submitAnswer).not.toHaveBeenCalled()
    expect(listAnswers).toHaveBeenCalledOnce()
  })

  it('привязывает срок к ответу из фрагмента, затем учитывает паузу только один раз', async () => {
    const q = await import('../answerQueue')
    q.syncQueueClock('g', 1, 5000)
    submitAnswer.mockRejectedValueOnce(new Error('offline'))
    await q.enqueueAnswer(song)
    await vi.waitFor(() => expect(q.receiptState('a', song.question_ref)).toBe('retry'))
    const end = Date.now() - 20000
    q.bindAnswerEnd('g', 'a', song.question_ref, end)
    expect(q.pendingAnswer('a', song.question_ref)).toMatchObject({ expiresAt: end, pauseMs: 5000 })
    q.syncQueueClock('g', 1, 35000)
    q.bindAnswerEnd('g', 'a', song.question_ref, end + 30000)
    await vi.waitFor(() => expect(q.lastReceipt('a', song.question_ref)?.answer_text).toBe('ABBA'))
    expect(submitAnswer).toHaveBeenCalledTimes(2)
    expect(submitAnswer).toHaveBeenLastCalledWith({ ...song, updated_at: expect.any(String) })
  })

  it('смена хода окончательно закрывает запись при несверенных часах', async () => {
    const q = await import('../answerQueue')
    q.syncQueueClock('g', 1, 5000)
    submitAnswer.mockRejectedValueOnce(new Error('offline'))
    await q.enqueueAnswer({ ...song, expiresAt: Date.now() + 20000 })
    await vi.waitFor(() => expect(q.receiptState('a', song.question_ref)).toBe('retry'))
    q.bindAnswerEnd('g', 'a', song.question_ref, -1)
    q.syncQueueClock('g', 1, 35000)
    await vi.waitFor(() => expect(q.deliveryState('a', song.question_ref)).toBe('expired'))
    expect(submitAnswer).toHaveBeenCalledOnce()
  })
})

it('после закрытия без события online сразу сверяет ответ при первом свежем снимке той же ревизии', async () => {
  const clock = await import('../serverClock')
  const sync = vi.spyOn(clock, 'clockSynced').mockReturnValue(true)
  const player = await import('../playerClock')
  const now = vi.spyOn(player, 'playerNow').mockReturnValue(10000)
  try {
    const q = await import('../answerQueue')
    const sprint = { started: 1000, origin: 1000 }
    q.syncQueueClock('g', 0, 0, sprint)
    localStorage.setItem('qp-answer-queue', JSON.stringify([{ ...sample, sprint, pauseMs: 0, expiresAt: 12000 }]))
    now.mockReturnValue(15000)
    await q.flush()
    expect(listAnswers).not.toHaveBeenCalled()
    q.syncQueueClock('g', 0, 0, sprint)
    expect(listAnswers).toHaveBeenCalledOnce()
    await vi.waitFor(() => expect(q.deliveryState('a', 'q-1')).toBe('expired'))
    expect(submitAnswer).not.toHaveBeenCalled()
  } finally {
    now.mockRestore()
    sync.mockRestore()
  }
})
