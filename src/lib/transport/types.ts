// ═══ RoomTransport — узкий интерфейс над «связью с комнатой» ═══
//
// Шаг 4 плана офлайн-устойчивости (issue #4/#5). Единственная цель этого
// файла и его реализаций — собрать в одном месте ВСЕ обращения к Supabase,
// которые происходят во время живой игры (проектор/админка/телефон), чтобы
// шаг 6 мог подставить вторую реализацию (локальный сервер бара) не трогая
// вызывающий код. Сегодня это НЕ меняет поведение приложения — сюда просто
// перенесён сегодняшний код без изменений (см. supabaseTransport.ts).
//
// Список операций (14, а не 13 — 9.60 добавила casSession, миграция 0014):
//   readSession, patchSession, casSession — game_sessions одной комнаты
//   listTeams, upsertTeam, patchTeam, deleteTeam — teams
//   listAnswers, upsertAnswers, patchAnswer, deleteAnswers — answers
//   readBlitz, writeBlitz — blitz_state
//   markQuestionShown — question_shown (запись; аналитика)
//   setPackStatus — packs.status (единственное поле packs, нужное в игре)
//
// СОЗНАТЕЛЬНО ВНЕ АДАПТЕРА (редакторские/административные операции —
// локальный сервер бара их не поддерживает и не обязан):
//   src/lib/editorApi.ts   — CRUD пакетов/раундов/вопросов в редакторе
//   src/lib/mediaUpload.ts — загрузка картинок/аудио в Storage
//   src/lib/aiReview.ts    — ИИ-ревью вопросов
//   src/lib/auth.ts        — вход редакторов, роли
//   src/lib/ratings.ts     — оценки вопросов командами (question_ratings)
//   gameActions.ts — история пакета, облачный сброс и очистка лобби
//   listPacks / чтение содержимого пакета (packLoader.ts) — список и состав
//     пакетов сам по себе, не игровое состояние комнаты
// Если после этого шага «пропала оценка» или «не грузится пак» — это НЕ
// баг адаптера, эти пути и не должны были через него идти.
import type { Answer, GameState, Team } from '../../types/quiz'
import type { BlitzState } from '../blitzState'

/** game_sessions хранит и поля, не описанные в типе GameState (random_groups,
 *  jeopardy_opened, name...) — существующий код пишет их через `as never`.
 *  Патч транспорта такой же «дырявый» намеренно, чтобы не плодить каскад
 *  правок типов в этом страховочном шаге. */
export type SessionPatch = Partial<GameState> & Record<string, unknown>

/** Результат защищённой (compare-and-swap) записи состояния сессии —
 *  9.60, миграция 0014 (HANDOFF §3bw). `ok:true` — запись прошла, вернулась
 *  новая версия. `ok:false` — версия на сервере уже другая (кто-то
 *  записал раньше нас); `current` — свежее состояние, если удалось его
 *  прочитать, чтобы вызывающий мог пересчитать и попробовать снова. */
export type CasResult =
  | { ok: true; stateRev: number }
  | { ok: false; current: GameState | null }

export type TeamUpsert = {
  /** Идентичность команды (10.80): задаёт клиент один раз при регистрации,
   *  повтор с тем же id обновляет ту же строку; БЕЗ id — всегда новая команда.
   *  По имени команды больше не склеиваются (две «Красные» — две команды). */
  id?: string
  name: string
  color: string
  icon?: string | null
  game_id: string | null
  last_seen_at?: string | null
}

export type TeamPatch = Partial<Omit<Team, 'id'>>

export type AnswerUpsert = {
  team_id: string
  game_id: string
  question_ref: string
  round_number: number
  answer_text: string
  stake?: number | null
  is_correct?: boolean | null
  updated_at: string
}

/** accepted_at исключён намеренно: его ставит ТОЛЬКО сервер (триггер 0015,
 *  время гонки «Скрэмбла»). Не «чинить» — contract.test.ts держит это
 *  ожидаемой ошибкой типов (ts-expect-error). */
export type AnswerPatch = Partial<Omit<Answer, 'id' | 'team_id' | 'game_id' | 'accepted_at'>>

/** Критерии удаления ответов — оба места, где это сегодня нужно:
 *  полная очистка игры (по game_id) и очистка сида-репетиции (по списку
 *  team_id). */
export type DeleteAnswersBy =
  | { game_id: string }
  | { team_id_in: string[] }

export interface RoomTransport {
  readSession(roomId: string | null): Promise<GameState | null>
  patchSession(roomId: string | null, patch: SessionPatch): Promise<void>
  /** Защищённая запись: применяется, только если версия на сервере всё ещё
   *  `expectedRev` (иначе кто-то уже записал новее — см. lib/sessionBag.ts).
   *  `patch` НИКОГДА не должен содержать `state_rev` — версией управляет
   *  триггер БД, клиент не имеет права её подделать. Поле `melody` в
   *  `patch` заменяет мешок ЦЕЛИКОМ на ОБОИХ транспортах (облако и
   *  локальный сервер — см. server.mjs, 9.60), не сливается по ключам. */
  casSession(roomId: string | null, expectedRev: number, patch: SessionPatch): Promise<CasResult>
  /** Время базы (мс от эпохи) — для поправки часов устройств, src/lib/serverClock.ts (миграция 0016). */
  serverNow(): Promise<number>

  listTeams(gameId: string): Promise<Team[]>
  upsertTeam(row: TeamUpsert): Promise<Team>
  patchTeam(id: string, patch: TeamPatch): Promise<void>
  deleteTeam(id: string): Promise<void>

  playerSheet(game: string, round: number, team: string, race: boolean): Promise<{ rows: Answer[]; counts: number[] }>
  /** teamId — только строки одной команды (телефон игрока: не качать ответы всех, 10.85) */
  listAnswers(gameId: string, roundNumber?: number, teamId?: string): Promise<Answer[]>
  /** Один ответ игрока. false означает, что подтверждающей строки нет. */
  submitAnswer(row: AnswerUpsert): Promise<boolean>
  /** Для одной ручной правки expected задаёт исходную строку, null означает первый ввод. */
  upsertAnswers(rows: AnswerUpsert[], guard?: { expected: Answer | null }): Promise<void>
  /** Автопроверка заполняет пустой вердикт, ручная правка сверяет снимок пульта. */
  patchAnswer(id: string, patch: AnswerPatch, options?: { onlyUngraded?: boolean; expected?: Answer }): Promise<void>
  /** Число оставшихся строк после удаления с учётом RLS. */
  deleteAnswers(by: DeleteAnswersBy): Promise<number>

  readBlitz(gameId: string, roundNumber: number): Promise<BlitzState | null>
  writeBlitz(gameId: string, roundNumber: number, state: BlitzState, createOnly?: boolean): Promise<void>

  markQuestionShown(row: {
    gameId: string; roundNumber: number; questionRef: string; shownAt: string
  }): Promise<void>

  setPackStatus(packId: string, status: 'active' | 'ready' | 'played'): Promise<void>
}
