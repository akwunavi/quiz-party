import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../stakesPenaltyActions', () => ({ stakesPenaltyPossible: () => false, stakesBeforeNav: async () => {} }))

const roomMock = {
  casSession: vi.fn().mockResolvedValue({ ok: true }),
  patchSession: vi.fn().mockResolvedValue(undefined),
  setPackStatus: vi.fn().mockResolvedValue(undefined),
  readSession: vi.fn().mockResolvedValue({ game_id: 'g1', pack_id: 'pack1', phase: 'counting' }),
  markQuestionShown: vi.fn().mockResolvedValue(undefined),
}

let localMode = false
vi.mock('../transport', () => ({ room: roomMock }))
vi.mock('../transport/mode', () => ({ isLocalMode: () => localMode }))
vi.mock('../room', () => ({ getRoomId: () => 'room-1' }))

const rpc = vi.fn()
const fromMock = vi.fn()
vi.mock('../supabase', () => ({ supabase: { rpc, from: (...args: unknown[]) => fromMock(...args) } }))

const { recordFinal, clearLobby, resetGame, finishGame, gotoQuestionShown } = await import('../gameActions')

beforeEach(() => {
  vi.clearAllMocks()
  localMode = false
  rpc.mockResolvedValue({ data: true })
})

describe('finishGame', () => {
  it('записывает историю и статус одной операцией', async () => {
    await finishGame('pack1', false)
    expect(rpc).toHaveBeenCalledTimes(1)
    expect(roomMock.setPackStatus).not.toHaveBeenCalled()
    expect(fromMock).not.toHaveBeenCalled()
  })

  it('повтор после отказа доступа не перезапускает финал', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    rpc.mockResolvedValueOnce({ error: { message: 'denied' } })
    await finishGame('pack1')
    expect(log).toHaveBeenCalled()
    log.mockRestore()
    await recordFinal('room-1', 'g1', 'pack1')
    expect(roomMock.patchSession).toHaveBeenCalledTimes(1)
    expect(rpc).toHaveBeenCalledTimes(2)
  })

  it('в локальном режиме НЕ трогает supabase.from — packs недоступны локально', async () => {
    localMode = true
    await finishGame('pack1', false)
    expect(roomMock.setPackStatus).toHaveBeenCalledWith('pack1', 'played')
    expect(fromMock).not.toHaveBeenCalled()
    expect(rpc).not.toHaveBeenCalled()
  })
})

describe('resetGame', () => {
  it('в облаке передаёт конкретную игру и ревизию', async () => {
    roomMock.readSession.mockResolvedValueOnce({ game_id: 'g1', state_rev: 5 })
    await resetGame()
    expect(rpc).toHaveBeenCalledWith('new_room_game', { p_room: 'room-1', p_game: 'g1', p_rev: 5 })
  })

  it('в локальном режиме пропускает шаг с packs и не падает', async () => {
    localMode = true
    roomMock.readSession.mockResolvedValueOnce({ game_id:'g1', state_rev:7 })
    await expect(resetGame('g1')).resolves.toBeUndefined()
    expect(fromMock).not.toHaveBeenCalled()
    expect(roomMock.casSession).toHaveBeenCalledWith('room-1', 7, expect.objectContaining({ phase:'lobby' }))
    expect(roomMock.patchSession).not.toHaveBeenCalled()
  })

  it('старый пульт не сбрасывает новую локальную игру, включая гонку между чтением и записью', async () => {
    localMode = true
    roomMock.readSession.mockResolvedValueOnce({ game_id:'new', state_rev:9 })
    await expect(resetGame('old')).rejects.toThrow('экран')
    expect(roomMock.casSession).not.toHaveBeenCalled()
    roomMock.readSession.mockResolvedValueOnce({ game_id:'old', state_rev:8 })
    roomMock.casSession.mockResolvedValueOnce({ ok:false })
    await expect(resetGame('old')).rejects.toThrow('экран')
    expect(roomMock.casSession).toHaveBeenCalledTimes(1)
    expect(roomMock.patchSession).not.toHaveBeenCalled()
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
  await finishGame('pack1', false, { game_id: 'g1', phase: 'counting' })
  expect(roomMock.readSession).toHaveBeenCalledTimes(1)
  expect(rpc).toHaveBeenCalledWith('record_final', { p_room: 'room-1', p_pack: 'pack1', p_game: 'g1' })
})

it.each([null, 0, 1])('не подтверждает очистку двух команд при результате %s', async data => {
  rpc.mockResolvedValueOnce({ data })
  await expect(clearLobby('g1', ['A', 'B'])).rejects.toThrow('Очистка')
  expect(rpc).toHaveBeenCalledWith('clear_lobby', { p_room: 'room-1', p_game: 'g1', p_teams: ['A', 'B'] })
  expect(fromMock).not.toHaveBeenCalled()
})

it('не отправляет очистку локальной игры в облако', async () => {
  localMode = true
  await expect(clearLobby('g1', ['A'])).rejects.toThrow()
  expect(rpc).not.toHaveBeenCalled()
})

it('устаревший пульт не сбрасывает новую игру', async () => {
  await expect(resetGame('previous')).rejects.toThrow('экран')
  expect(rpc).not.toHaveBeenCalled()
})
