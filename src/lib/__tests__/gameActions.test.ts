// ═══ Тесты починки: resetGame/finishGame идут через room.setPackStatus ═══
//
// Раньше эти две функции дёргали supabase.from('packs')... напрямую, в
// обход RoomTransport — в локальном режиме (без сети до облака) это тихо
// падало необработанным промисом (см. HANDOFF §3aq/§7 шага 7). Проверяем:
//  - packId-путь идёт через room.setPackStatus (уже было починено в шаге 4
//    для finishGame/selectPackAndStart — тест защищает от регресса);
//  - оставшиеся прямые вызовы supabase (resetGame: сброс ВСЕХ active-пакетов
//    по условию, не по id; finishGame: last_game_id) в локальном режиме НЕ
//    выполняются вовсе — не пытаются достучаться до недоступного облака.
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../stakesPenaltyActions', () => ({ stakesPenaltyPossible: () => false, stakesBeforeNav: async () => {} }))

const roomMock = {
  patchSession: vi.fn().mockResolvedValue(undefined),
  setPackStatus: vi.fn().mockResolvedValue(undefined),
  readSession: vi.fn().mockResolvedValue({ game_id: 'g1', pack_id: 'pack1', phase: 'counting' }),
  markQuestionShown: vi.fn().mockResolvedValue(undefined),
}

let localMode = false
vi.mock('../transport', () => ({ room: roomMock }))
vi.mock('../transport/mode', () => ({ isLocalMode: () => localMode }))
vi.mock('../room', () => ({ getRoomId: () => 'room-1' }))

const fromMock = vi.fn()
vi.mock('../supabase', () => ({ supabase: { from: (...args: unknown[]) => fromMock(...args) } }))

const { resetGame, finishGame, gotoQuestionShown } = await import('../gameActions')

function chainable() {
  const chain = {
    update: vi.fn(() => chain),
    upsert: vi.fn().mockResolvedValue({ error: null }),
    eq: vi.fn(() => Promise.resolve({ error: null })),
  }
  return chain
}

beforeEach(() => {
  vi.clearAllMocks()
  localMode = false
  fromMock.mockImplementation(() => chainable())
})

describe('finishGame', () => {
  it('переводит статус пакета через room.setPackStatus, не напрямую', async () => {
    await finishGame('pack1', false)
    expect(roomMock.setPackStatus).toHaveBeenCalledWith('pack1', 'played')
  })

  it('в облаке пишет last_game_id напрямую (вне 13 операций транспорта)', async () => {
    await finishGame('pack1', false)
    expect(fromMock).toHaveBeenCalledWith('packs')
  })

  it('в локальном режиме НЕ трогает supabase.from — packs недоступны локально', async () => {
    localMode = true
    await finishGame('pack1', false)
    expect(roomMock.setPackStatus).toHaveBeenCalledWith('pack1', 'played')
    expect(fromMock).not.toHaveBeenCalled()
  })
})

describe('resetGame', () => {
  it('в облаке сбрасывает статус активных пакетов напрямую', async () => {
    await resetGame()
    expect(fromMock).toHaveBeenCalledWith('packs')
  })

  it('в локальном режиме пропускает шаг с packs и не падает', async () => {
    localMode = true
    await expect(resetGame()).resolves.toBeUndefined()
    expect(fromMock).not.toHaveBeenCalled()
    expect(roomMock.patchSession).toHaveBeenCalled()
  })
})

describe('gotoQuestionShown («Скрэмбл»: назад к показанному вопросу, ревью 9.74)', () => {
  it('ответ остаётся показанным, таймер не запускается, question_shown не трогается', async () => {
    await gotoQuestionShown(2)
    expect(roomMock.patchSession).toHaveBeenCalledTimes(1)
    expect(roomMock.patchSession).toHaveBeenCalledWith('room-1', {
      phase: 'question', question_index: 2, timer_started_at: null, reveal: true,
    })
    expect(roomMock.markQuestionShown).not.toHaveBeenCalled()
  })
})


it.each([['other','pack1'], ['g1','other']])('совпадение шага чужого финала %s/%s не меняет историю', async (game_id, pack_id) => {
  roomMock.readSession.mockResolvedValueOnce({ game_id, pack_id, phase: 'finale', question_index: 0, reveal: true })
  await expect(finishGame('pack1', true, { game_id: 'g1', phase: 'counting' })).rejects.toThrow('экран')
  expect(roomMock.setPackStatus).not.toHaveBeenCalled()
  expect(fromMock).not.toHaveBeenCalled()
})

it('история относится к игре на момент перехода, комната повторно не читается', async () => {
  const upsert = vi.fn()
  fromMock.mockImplementation(() => ({ ...chainable(), upsert }))
  await finishGame('pack1', false, { game_id: 'g1', phase: 'counting' })
  expect(roomMock.readSession).toHaveBeenCalledTimes(1)
  expect(upsert).toHaveBeenCalledWith({ pack_id: 'pack1', game_id: 'g1' }, expect.anything())
})
