// ═══ Тесты заливки локальной игры в облако (шаг 7) ═══
//
// room — мок: интересует не то, как работает supabaseTransport (это уже
// покрыто contract.test.ts), а то, что importLocalGame.ts правильно
// разбирает файл, честно считает пересечения и вызывает транспорт с
// правильно переложенными id команд.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Team, Answer } from '../../types/quiz'

const roomMock = {
  listTeams: vi.fn<(gameId: string) => Promise<Team[]>>(),
  listAnswers: vi.fn<(gameId: string) => Promise<Answer[]>>(),
  upsertTeam: vi.fn(),
  upsertAnswers: vi.fn(),
  writeBlitz: vi.fn(),
  readBlitz: vi.fn(),
  readSession: vi.fn(),
  casSession: vi.fn(),
}

vi.mock('../transport', () => ({ room: roomMock }))
const getRoomId = vi.fn(() => 'room-1')
const isLocalMode = vi.fn(() => false)
vi.mock('../transport/mode', () => ({ isLocalMode }))
vi.mock('../room', () => ({ getRoomId }))
const target = { roomId: 'room-1', rev: 8, gameId: 'local-game-1' }

const {
  parseLocalExport, summarizeLocalImport, summaryText, importLocalGame,
} = await import('../importLocalGame')

function team(over: Partial<Team> = {}): Team {
  return { id: 't1', name: 'Орлы', color: '#f00', icon: null, game_id: null, last_seen_at: null, ...over }
}

beforeEach(() => {
  vi.clearAllMocks()
  getRoomId.mockReturnValue('room-1')
  isLocalMode.mockReturnValue(false)
  roomMock.readSession.mockResolvedValue({ state_rev: 8 })
  roomMock.readBlitz.mockResolvedValue(null)
  roomMock.casSession.mockResolvedValue({ ok: true, stateRev: 9 })
  roomMock.listTeams.mockResolvedValue([])
  roomMock.listAnswers.mockResolvedValue([])
  roomMock.upsertTeam.mockImplementation(async (row: { name: string }) => team({ id: `cloud-${row.name}`, name: row.name }))
})

const exportFixture = {
  session: { game_id: 'local-game-1', pack_id: 'pack1', phase: 'finale', round_number: 2, question_index: 0, id: 1 as const, updated_at: 'x' },
  teams: [
    { id: 'local-1', name: 'Орлы', color: '#f00', icon: '🦅' },
    { id: 'local-2', name: 'Совы', color: '#00f', icon: '🦉' },
  ],
  answers: [
    { team_id: 'local-1', question_ref: 'q-1', round_number: 0, answer_text: '42', is_correct: true },
    { team_id: 'local-2', question_ref: 'q-1', round_number: 0, answer_text: '7', is_correct: false },
  ],
  blitz: [{ round_number: 1, state: { order: [] } as never }],
}

describe('parseLocalExport', () => {
  it('парсит валидный файл', () => {
    const parsed = parseLocalExport(JSON.stringify(exportFixture))
    expect(parsed.teams).toHaveLength(2)
    expect(parsed.answers).toHaveLength(2)
    expect(parsed.session.game_id).toBe('local-game-1')
  })

  it('бросает понятную ошибку на не-JSON', () => {
    expect(() => parseLocalExport('не json{')).toThrow(/не JSON/)
  })

  it('бросает понятную ошибку без session.game_id', () => {
    expect(() => parseLocalExport(JSON.stringify({ teams: [], answers: [] })))
      .toThrow(/session/)
  })

  it('бросает понятную ошибку без teams/answers', () => {
    expect(() => parseLocalExport(JSON.stringify({ session: { game_id: 'g1' } })))
      .toThrow(/команд/)
  })

  it('blitz необязателен — по умолчанию пустой массив', () => {
    const parsed = parseLocalExport(JSON.stringify({ session: { game_id: 'g1' }, teams: [], answers: [] }))
    expect(parsed.blitz).toEqual([])
  })
})

describe('summarizeLocalImport', () => {
  it('на свежий game_id пересечений нет', async () => {
    const s = await summarizeLocalImport(exportFixture)
    expect(s.teamsCount).toBe(2)
    expect(s.answersCount).toBe(2)
    expect(s.blitzRoundsCount).toBe(1)
    expect(s.teamsOverwritten).toBe(0)
    expect(s.answersOverwritten).toBe(0)
  })

  it('находит пересечение по имени команды и team_id+question_ref', async () => {
    roomMock.listTeams.mockResolvedValue([team({ id: 'local-1', name: 'Орлы' })])
    roomMock.listAnswers.mockResolvedValue([
      { id: 'a1', team_id: 'local-1', game_id: 'local-game-1', question_ref: 'q-1', round_number: 0,
        answer_text: 'старое', stake: null, is_correct: null, updated_at: 'x', created_at: 'x' } as Answer,
    ])
    const s = await summarizeLocalImport(exportFixture)
    expect(s.teamsOverwritten).toBe(1)
    expect(s.answersOverwritten).toBe(1)
  })

  it('summaryText упоминает числа', async () => {
    const s = await summarizeLocalImport(exportFixture)
    const text = summaryText(s)
    expect(text).toContain('Команд: 2')
    expect(text).toContain('Ответов: 2')
    expect(text).toMatch(/новая запись/)
  })
})

describe('importLocalGame', () => {
  it('заливает команды первыми, перекладывает team_id в ответах, пишет блиц и сессию', async () => {
    await importLocalGame({ ...exportFixture, session: { ...exportFixture.session, state_rev: 125 } }, target)

    expect(roomMock.upsertTeam).toHaveBeenCalledTimes(2)
    expect(roomMock.upsertTeam).toHaveBeenNthCalledWith(1, {
      id: 'local-1', name: 'Орлы', color: '#f00', icon: '🦅', game_id: 'local-game-1', last_seen_at: null,
    })

    expect(roomMock.upsertAnswers).toHaveBeenCalledTimes(1)
    const rows = roomMock.upsertAnswers.mock.calls[0][0]
    expect(rows).toHaveLength(2)
    expect(rows[0].team_id).toBe('cloud-Орлы')
    expect(rows[0].game_id).toBe('local-game-1')
    expect(rows[1].team_id).toBe('cloud-Совы')

    expect(roomMock.writeBlitz).toHaveBeenCalledWith('local-game-1', 1, { order: [] })

    expect(roomMock.casSession).toHaveBeenCalledTimes(1)
    const [roomId, rev, patch] = roomMock.casSession.mock.calls[0]
    expect(roomId).toBe('room-1')
    expect(rev).toBe(8)
    expect(patch).not.toHaveProperty('state_rev')
    expect(patch.game_id).toBe('local-game-1')
    expect(patch.phase).toBe('finale')
    expect(patch).not.toHaveProperty('id')
    expect(patch).not.toHaveProperty('updated_at')
  })

  it('бросает понятную ошибку, если ответ ссылается на неизвестную команду', async () => {
    const broken = {
      ...exportFixture,
      answers: [{ team_id: 'ghost', question_ref: 'q-1', round_number: 0, answer_text: 'x' }],
    }
    await expect(importLocalGame(broken, target)).rejects.toThrow(/неизвестную команду/)
  })

  it('не вызывает upsertAnswers, если ответов нет', async () => {
    await importLocalGame({ ...exportFixture, answers: [] }, target)
    expect(roomMock.upsertAnswers).not.toHaveBeenCalled()
  })
})

it.each([
  { teams: [{ ...exportFixture.teams[0], game_id: 'other' }] },
  { answers: [{ ...exportFixture.answers[0], game_id: 'other' }] },
  { teams: [...exportFixture.teams, exportFixture.teams[0]] },
  { answers: [...exportFixture.answers, exportFixture.answers[0]] },
  { answers: [{ ...exportFixture.answers[0], team_id: 'ghost' }] },
  { blitz: [...exportFixture.blitz, exportFixture.blitz[0]] },
])('отклоняет смешанный или повреждённый файл до обращения к облаку %#', async patch => {
  const data = { ...exportFixture, ...patch }
  await expect(importLocalGame(data, target)).rejects.toThrow()
  expect(roomMock.upsertTeam).not.toHaveBeenCalled()
  await expect(summarizeLocalImport(data)).rejects.toThrow()
  expect(roomMock.listTeams).not.toHaveBeenCalled()
  expect(() => parseLocalExport(JSON.stringify(data))).toThrow()
})

describe('защита импорта', () => {
  it('учитывает совпадение только по блицу', async () => {
    roomMock.readBlitz.mockResolvedValue({ order: [] })
    const summary = await summarizeLocalImport(exportFixture)
    expect(summary.target).toEqual(target)
    expect(summaryText(summary)).toContain('блиц: 1')
    expect(summaryText(summary)).not.toContain('новая запись')
  })

  it('в локальном режиме не обращается к транспорту', async () => {
    isLocalMode.mockReturnValue(true)
    await expect(summarizeLocalImport(exportFixture)).rejects.toThrow(/облаке/)
    await expect(importLocalGame(exportFixture, target)).rejects.toThrow(/облаке/)
    expect(roomMock.readSession).not.toHaveBeenCalled()
  })

  it('отклоняет устаревшее подтверждение до первой записи', async () => {
    const summary = await summarizeLocalImport(exportFixture)
    roomMock.readSession.mockResolvedValue({ state_rev: 9 })
    await expect(importLocalGame(exportFixture, summary.target)).rejects.toThrow(/изменилась/)
    expect(roomMock.upsertTeam).not.toHaveBeenCalled()
  })

  it('не продолжает загрузку в другой комнате', async () => {
    roomMock.upsertTeam.mockImplementationOnce(async () => {
      getRoomId.mockReturnValue('room-2')
      return team()
    })
    await expect(importLocalGame(exportFixture, target)).rejects.toThrow(/исходную/)
    expect(roomMock.upsertTeam).toHaveBeenCalledTimes(1)
    expect(roomMock.upsertAnswers).not.toHaveBeenCalled()
    expect(roomMock.casSession).not.toHaveBeenCalled()
  })

  it('при конфликте после загрузки не повторяет переключение', async () => {
    roomMock.casSession.mockResolvedValue({ ok: false })
    await expect(importLocalGame(exportFixture, target)).rejects.toThrow(/Проверьте/)
    expect(roomMock.casSession).toHaveBeenCalledTimes(1)
  })

  it('блокирует параллельный импорт, после обрыва разрешает повтор', async () => {
    roomMock.upsertAnswers.mockRejectedValueOnce(new Error('offline'))
    const first = importLocalGame(exportFixture, target)
    await expect(importLocalGame(exportFixture, target)).rejects.toThrow(/уже идёт/)
    await expect(first).rejects.toThrow(/Ответы.*могла сохраниться/)
    expect(roomMock.casSession).not.toHaveBeenCalled()
    await importLocalGame(exportFixture, target)
    expect(roomMock.casSession).toHaveBeenCalledTimes(1)
  })
})

it.each([
  ['upsertTeam', 'Команды'],
  ['writeBlitz', 'Блиц'],
  ['casSession', 'Переключение игры'],
] as const)('при потере подтверждения %s сообщает этап без вывода данных сервера', async (method, label) => {
  roomMock[method].mockRejectedValueOnce({ message: 'server details' })
  await expect(importLocalGame(exportFixture, target)).rejects.toThrow(
    `Нет подтверждения на этапе «${label}». Часть данных могла сохраниться. Перед повтором проверьте игру в облаке.`,
  )
  if (method !== 'casSession') expect(roomMock.casSession).not.toHaveBeenCalled()
})

it('не отправляет другой файл с подтверждением от первой игры', async () => {
  await expect(importLocalGame(exportFixture, { ...target, gameId: 'other' })).rejects.toThrow(/заново/)
  expect(roomMock.upsertTeam).not.toHaveBeenCalled()
})

it('не принимает отсутствие версии комнаты за нулевую ревизию', async () => {
  roomMock.readSession.mockResolvedValue({})
  await expect(summarizeLocalImport(exportFixture)).rejects.toThrow(/версию комнаты/)
  expect(roomMock.listAnswers).not.toHaveBeenCalled()
})

it('не записывает команды при паузе в файле или в комнате', async () => {
  const paused_at = '2026-01-01T10:00:00Z'
  await expect(importLocalGame({ ...exportFixture, session: { ...exportFixture.session, paused_at } }, target)).rejects.toThrow(/паузу/)
  roomMock.readSession.mockResolvedValue({ state_rev: 8, paused_at })
  await expect(importLocalGame(exportFixture, target)).rejects.toThrow(/паузу/)
  expect(roomMock.upsertTeam).not.toHaveBeenCalled()
})

it('после исправления первого ответа переносит команды в порядке приёма без подмены времени сервера', async () => {
  const answers = exportFixture.answers.map((a, i) => ({ ...a, answer_text: '42',
    accepted_at: '2026-01-01T10:00:00.00000' + (2 - i) + 'Z' }))
  await importLocalGame({ ...exportFixture, answers }, target)
  const rows = roomMock.upsertAnswers.mock.calls[0][0]
  expect(rows[0].team_id).toBe('cloud-Совы')
  expect(rows[0]).not.toHaveProperty('accepted_at')
  expect(answers[0].team_id).toBe('local-1')
  roomMock.listAnswers.mockResolvedValue([answers[0] as Answer])
  roomMock.upsertTeam.mockClear()
  await expect(importLocalGame({ ...exportFixture, answers }, target)).rejects.toThrow(/порядок/)
  expect(roomMock.upsertTeam).not.toHaveBeenCalled()
})

it('импортирует прежний формат с пустой серверной меткой по updated_at', async () => {
  const answers = exportFixture.answers.map((a, i) => ({
    ...a, accepted_at: null, updated_at: '2026-01-01T10:00:0' + (2 - i) + 'Z',
  }))
  await importLocalGame({ ...exportFixture, answers }, target)
  expect(roomMock.upsertAnswers.mock.calls[0][0][0].team_id).toBe('cloud-Совы')
})
