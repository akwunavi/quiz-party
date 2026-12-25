import { compareAcceptance, isoMicros } from './anagram'
// ═══ Заливка локальной игры (шаг 6/Part B) обратно в облако ═══
//
// Шаг 7 плана офлайн-устойчивости (issue #4/#5). Локальный сервер бара
// отдаёт весь прогон игры одним снимком (`GET /api/export` на
// `local-server/server.mjs`, скачивается со страницы `/local` как файл).
// Здесь — приёмная сторона: облачная админка читает этот файл и
// воспроизводит его в Supabase через тот же `RoomTransport`, что и обычная
// игра (см. `src/lib/transport/types.ts`).
//
// Заливка ОДНОСТОРОННЯЯ и РУЧНАЯ: ведущий сам выбирает файл, видит сводку
// и подтверждает. Автомерджа нет — если в облаке параллельно что-то
// записалось, разбирается ведущий глазами, не код.
//
// ВАЖНО про id команд (10.80). Команды заливаются с ЛОКАЛЬНЫМ id — повторная
// заливка того же файла идемпотентна (та же строка), а две команды с одним
// названием не склеиваются. Карта локальный id → облачный id оставлена на
// случай, если облако вернёт другой id; ею перекладываются `team_id` в
// ответах и результатах блица.
import type { Answer, GameState, Team } from '../types/quiz'
import type { BlitzState } from './blitzState'
import type { AnswerUpsert } from './transport/types'
import { room } from './transport'
import { isLocalMode } from './transport/mode'
import { getRoomId } from './room'

export type LocalExportTeam = Pick<Team, 'name' | 'color' | 'icon'> & {
  id: string
  game_id?: string | null
  last_seen_at?: string | null
}

export type LocalExportAnswer = {
  game_id?: string | null
  team_id: string
  question_ref: string
  round_number: number
  answer_text: string
  stake?: number | null
  is_correct?: boolean | null
  accepted_at?: string | null
  updated_at?: string
}

export type LocalExportBlitz = {
  round_number: number
  state: BlitzState
}

/** Форма файла, отдаваемого `GET /api/export` (см. `local-server/server.mjs`). */
export type LocalExport = {
  session: Partial<GameState> & { game_id: string }
  teams: LocalExportTeam[]
  answers: LocalExportAnswer[]
  blitz: LocalExportBlitz[]
}

/** Разбор файла: понятная ошибка вместо необработанного исключения, если
 *  файл битый или это не экспорт локальной игры (правило проекта — объяснять,
 *  а не молчать). */
export function parseLocalExport(text: string): LocalExport {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('Файл повреждён: это не JSON.')
  }
  if (!data || typeof data !== 'object') {
    throw new Error('Файл повреждён: ожидался объект экспорта.')
  }
  const d = data as Record<string, unknown>
  const session = d.session
  if (!session || typeof session !== 'object' || typeof (session as Record<string, unknown>).game_id !== 'string'
    || !(session as Record<string, unknown>).game_id) {
    throw new Error('В файле нет сессии игры (session.game_id) — это не экспорт с /local.')
  }
  if (!Array.isArray(d.teams)) throw new Error('В файле нет списка команд (teams).')
  if (!Array.isArray(d.answers)) throw new Error('В файле нет списка ответов (answers).')
  if (d.blitz != null && !Array.isArray(d.blitz)) throw new Error('Повреждены результаты блица.')
  return validateExport({
    session: session as LocalExport['session'],
    teams: d.teams as LocalExportTeam[],
    answers: d.answers as LocalExportAnswer[],
    blitz: Array.isArray(d.blitz) ? d.blitz as LocalExportBlitz[] : [],
  })
}

// Сначала проверяем весь файл. Запросы к облаку идут по очереди без общей транзакции.
function validateExport(data: LocalExport): LocalExport {
  const valid = (value: unknown) => typeof value === 'string' && value.trim().length > 0
  if (data.session.paused_at) throw new Error('Снимите паузу в локальной игре и выгрузите файл заново.')
  const game = data.session.game_id
  if (!valid(game)) throw new Error('Нет номера игры.')
  const checkGame = (id?: string | null) => {
    if (id != null && id !== game) throw new Error('В файле несколько игр. Выгрузите текущую игру отдельно.')
  }
  const teams = new Set<string>()
  for (const team of data.teams) {
    if (!valid(team?.id) || !valid(team.name) || teams.has(team.id)) throw new Error('Повреждён список команд.')
    checkGame(team.game_id)
    teams.add(team.id)
  }
  const answers = new Set<string>()
  for (const row of data.answers) {
    if (!teams.has(row?.team_id)) throw new Error('Ответ ссылается на неизвестную команду.')
    checkGame(row.game_id)
    const key = JSON.stringify([row.team_id, row.question_ref])
    if (!valid(row.question_ref) || !Number.isSafeInteger(row.round_number) || answers.has(key)
      || typeof row.answer_text !== 'string' || (row.stake != null && !Number.isFinite(row.stake))
      || (row.is_correct != null && typeof row.is_correct !== 'boolean')) throw new Error('Повреждён список ответов.')
    answers.add(key)
  }
  const rounds = new Set<number>()
  for (const b of data.blitz) {
    if (!Number.isSafeInteger(b?.round_number) || rounds.has(b.round_number)
      || !Array.isArray(b.state?.order)) throw new Error('Повреждены результаты блица.')
    rounds.add(b.round_number)
  }
  return data
}

type ImportTarget = { roomId: string; rev: number; gameId: string }

function assertRoom(roomId: string) {
  if (isLocalMode() || getRoomId() !== roomId) throw new Error('Откройте исходную комнату в облаке и выберите файл заново.')
}

async function readTarget(roomId: string | null, gameId: string): Promise<ImportTarget> {
  if (!roomId) throw new Error('Сначала откройте комнату в облаке.')
  assertRoom(roomId)
  const session = await room.readSession(roomId)
  assertRoom(roomId)
  if (session?.paused_at) throw new Error('Сначала снимите паузу в облачной комнате.')
  const rev = session?.state_rev
  if (typeof rev !== 'number' || !Number.isSafeInteger(rev)) throw new Error('Не удалось проверить версию комнаты.')
  return { roomId, rev, gameId }
}

export type ImportSummary = {
  target: ImportTarget
  blitzOverwritten: number
  teamsCount: number
  answersCount: number
  blitzRoundsCount: number
  /** Совпадения по id команды и паре team_id + question_ref. */
  teamsOverwritten: number
  answersOverwritten: number
}

/** Сводка «что будет перезаписано» — читает облако (без записи), чтобы
 *  показать ведущему перед подтверждением. */
export async function summarizeLocalImport(data: LocalExport, roomId = getRoomId()): Promise<ImportSummary> {
  const gameId = validateExport(data).session.game_id
  const target = await readTarget(roomId, gameId)
  const [existingTeams, existingAnswers, blitz] = await Promise.all([
    room.listTeams(gameId),
    room.listAnswers(gameId),
    Promise.all(data.blitz.map(b => room.readBlitz(gameId, b.round_number))),
  ])
  assertRoom(target.roomId)
  // 10.80: команды совпадают по id (заливка идёт с локальным id), не по имени
  const existingIds = new Set(existingTeams.map(t => t.id))
  const teamsOverwritten = data.teams.filter(t => existingIds.has(t.id)).length

  const existingAnswerKeys = new Set(existingAnswers.map((a: Answer) => `${a.team_id}|${a.question_ref}`))
  const answersOverwritten = data.answers.filter(a =>
    existingAnswerKeys.has(`${a.team_id}|${a.question_ref}`)).length

  return {
    target, blitzOverwritten: blitz.filter(Boolean).length,
    teamsCount: data.teams.length,
    answersCount: data.answers.length,
    blitzRoundsCount: data.blitz.length,
    teamsOverwritten,
    answersOverwritten,
  }
}

/** Текст для confirm() — коротко, числами, как просит CLAUDE.md. */
export function summaryText(s: ImportSummary): string {
  const lines = [
    `Команд: ${s.teamsCount}`,
    `Ответов: ${s.answersCount}`,
  ]
  if (s.blitzRoundsCount > 0) lines.push(`Раундов блица: ${s.blitzRoundsCount}`)
  const overwritten = s.teamsOverwritten + s.answersOverwritten + s.blitzOverwritten
  lines.push(overwritten > 0
    ? `Перезапишет уже существующих записей: ${overwritten} (команд: ${s.teamsOverwritten}, ответов: ${s.answersOverwritten}, блиц: ${s.blitzOverwritten})`
    : 'Совпадений с уже существующим в облаке не найдено — новая запись.')
  return lines.join('\n')
}

/** Собственно заливка. Порядок важен: команды первыми (нужна карта id),
 *  затем ответы одним upsertAnswers, затем блиц, затем сессия — чтобы
 *  обновление комнаты не указывало на игру, для которой ещё нет ни команд, ни
 *  ответов, если что-то из середины упадёт. */
function orderedAnswers(rows: LocalExportAnswer[]) {
  return rows.map(a => ({ ...a, accepted_at: a.accepted_at ?? undefined, updated_at: a.updated_at ?? a.accepted_at ?? '' }))
    .sort(compareAcceptance)
}

// 0015 сохраняет метку старых неизменённых ответов и назначает новые
// всем остальным. Повтор безопасен, когда сохранённые идут первыми.
function checkPriorOrder(rows: ReturnType<typeof orderedAnswers>, existing: Answer[]) {
  const prior = new Map(existing.map(a => [JSON.stringify([a.team_id, a.question_ref]), a]))
  const last = new Map<string, Answer | null>()
  for (const row of rows) {
    if (!row.accepted_at) continue
    if (!Number.isFinite(isoMicros(row.accepted_at))) throw new Error('Повреждено время приёма ответа.')
    const ref = row.question_ref
    const saved = prior.get(JSON.stringify([row.team_id, ref]))
    const previous = last.get(ref)
    if (saved && saved.answer_text === row.answer_text) {
      if (previous === null || (previous && compareAcceptance(previous, saved) > 0)) {
        throw new Error('В облаке другой порядок приёма ответов. Проверьте результаты перед переносом.')
      }
      last.set(ref, saved)
    } else last.set(ref, null)
  }
}

let importing = false

export async function importLocalGame(data: LocalExport, target: ImportTarget): Promise<void> {
  if (importing) throw new Error('Загрузка уже идёт.')
  const gameId = validateExport(data).session.game_id
  if (gameId !== target.gameId) throw new Error('Выберите файл заново.')
  importing = true
  try {
    assertRoom(target.roomId)
    const ordered = orderedAnswers(data.answers)
    if (ordered.some(a => a.accepted_at)) {
      checkPriorOrder(ordered, await room.listAnswers(gameId))
    }
    const current = await readTarget(target.roomId, gameId)
    if (current.rev !== target.rev) throw new Error('Комната изменилась. Выберите файл заново.')
    await writeImport({ ...data, answers: ordered }, target)
  } finally {
    importing = false
  }
}

// Ответ на запись может потеряться уже после её выполнения.
async function sendPart<T>(roomId: string, part: string, send: () => Promise<T>): Promise<T> {
  assertRoom(roomId)
  try {
    return await send()
  } catch {
    throw new Error(`Нет подтверждения на этапе «${part}». Часть данных могла сохраниться. Перед повтором проверьте игру в облаке.`)
  }
}

async function writeImport(data: LocalExport, { roomId, rev, gameId }: ImportTarget) {
  assertRoom(roomId)

  const teamIdMap = new Map<string, string>()
  for (const t of data.teams) {
    const cloud = await sendPart(roomId, 'Команды', () => room.upsertTeam({
      id: t.id, name: t.name, color: t.color, icon: t.icon ?? null,
      game_id: gameId, last_seen_at: t.last_seen_at ?? null,
    }))
    teamIdMap.set(t.id, cloud.id)
  }

  const answerRows: AnswerUpsert[] = data.answers.map(a => {
    const cloudTeamId = teamIdMap.get(a.team_id)
    if (!cloudTeamId) {
      throw new Error(`Ответ ссылается на неизвестную команду (team_id=${a.team_id}) — файл повреждён.`)
    }
    return {
      team_id: cloudTeamId, game_id: gameId,
      question_ref: a.question_ref, round_number: a.round_number,
      answer_text: a.answer_text, stake: a.stake ?? null, is_correct: a.is_correct ?? null,
      updated_at: a.updated_at || new Date().toISOString(),
    }
  })
  if (answerRows.length > 0) await sendPart(roomId, 'Ответы', () => room.upsertAnswers(answerRows))

  for (const b of data.blitz) {
    await sendPart(roomId, 'Блиц', () => room.writeBlitz(gameId, b.round_number, b.state))
  }

  // id — идентичность строки game_sessions в облаке (роль/номер комнаты),
  // не переносим его с локального сервера; updated_at обновит сам транспорт.
  // state_rev (9.60, миграция 0014) — версия ОБЛАЧНОЙ строки, управляется
  // триггером БД; чужая версия с локального сервера сюда не переносится.
  const { id: _id, updated_at: _updatedAt, state_rev: _stateRev, ...sessionPatch } = data.session
  void _id; void _updatedAt; void _stateRev
  const result = await sendPart(roomId, 'Переключение игры', () =>
    room.casSession(roomId, rev, { ...sessionPatch, game_id: gameId }))
  if (!result.ok) throw new Error('Комната изменилась или запись недоступна. Проверьте игру и загруженные данные перед повтором.')
}
