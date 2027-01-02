// ═══ ПЕРЕХОДЫ ПО ИГРЕ «ОТКУДА ЖМУТ» (9.78) ═══
// Симптом с живой игры: на последнем вопросе раунда ведущий жмёт «Далее»
// (ждёт экран «Отвечайте»), а открывается 7-й/8-й/9-й вопрос — раунд
// откатывается назад.
//
// Причина: пульт на телефоне знает, где игра, только по опросу раз в 2 с,
// а телефон в кармане/с погасшим экраном этот опрос замораживает. Ведущий
// листает вопросы на проекторе, потом берёт телефон и жмёт «Далее» — а
// пульт всё ещё думает, что открыт, скажем, 6-й вопрос, и пишет «перейти
// на 7-й». Та же беда у автопролистывания проектора, если его таймер
// сработал на устаревшем снимке.
//
// Лечение: переход пишется, только если СВЕЖЕЕ состояние в базе всё ещё
// там, откуда жали (та же фаза, тот же раунд, тот же вопрос). Иначе запись
// не делается вовсе, а ведущему говорится, что экран уже ушёл дальше —
// пульт подтянет актуальное состояние за пару секунд. Проверка и запись —
// одной защищённой (CAS) записью по state_rev (миграция 0014): между
// «прочитал» и «записал» никто не успеет вклиниться. Без миграции —
// перечитывание прямо перед записью (окно гонки — доли секунды, а не
// минуты замороженного телефона).
import { getRoomId } from './room'
import { room } from './transport'
import type { GameState } from '../types/quiz'
import type { SessionPatch } from './transport/types'

/** Где была игра, когда ведущий нажал кнопку. Поля, которых нет, не
 *  сравниваются. */
export interface NavFrom {
  /** 10.80: вкладка от ПРОШЛОЙ игры (раунд/вопрос могут совпасть по номерам)
   *  не должна проходить проверку. */
  game_id?: string | null
  pack_id?: string | null
  raceSnapshot?: { stage?: string; seed?: number }
  phase: string
  round_number?: number
  question_index?: number
  reveal?: boolean
  timer_started_at?: string | null
  pause_ms?: number
  expectedRev?: number
  /** Удаляем данные сыгранной мелодии вместе с переходом, только с того же трека. */
  clearMelody?: Pick<NonNullable<GameState['melody']>, 'key' | 'stage' | 'turn'>
}

export function navMatches(s: Pick<GameState, 'phase' | 'round_number' | 'question_index' | 'game_id'> & Partial<Pick<GameState, 'reveal' | 'timer_started_at' | 'melody' | 'pack_id' | 'pause_ms' | 'paused_at' | 'state_rev'>>,
  from: NavFrom): boolean {
  const m = from.clearMelody
  const race = from.raceSnapshot
  return s.phase === from.phase
    && (from.expectedRev === undefined || from.expectedRev === s.state_rev)
    && !s.paused_at && (from.pause_ms === undefined || from.pause_ms === s.pause_ms)
    && (!race || (race.stage === s.melody?.race?.stage && race.seed === s.melody?.race?.seed))
    && (from.reveal === undefined || from.reveal === s.reveal)
    && (from.timer_started_at === undefined || s.timer_started_at === from.timer_started_at)
    && (!m || (s.melody?.stage === m.stage && s.melody?.key === m.key && s.melody?.turn === m.turn))
    && (from.pack_id === undefined || s.pack_id === from.pack_id)
    && (from.game_id == null || s.game_id === from.game_id)
    && (from.round_number == null || s.round_number === from.round_number)
    && (from.question_index == null || s.question_index === from.question_index)
}

/** Снимок экрана → «откуда жмём». */
export function navFrom(gs: Pick<GameState, 'phase' | 'round_number' | 'question_index' | 'game_id'> & Partial<Pick<GameState, 'melody' | 'pause_ms'>>): NavFrom {
  const from: NavFrom = { game_id: gs.game_id, phase: gs.phase, round_number: gs.round_number, question_index: gs.question_index }
  // После продолжения номер вопроса прежний, но старое нажатие уже недействительно.
  if (gs.pause_ms != null) from.pause_ms = gs.pause_ms
  // Открытие ставок и старт забега не меняют номер вопроса.
  if (gs.phase === 'question' && 'melody' in gs) {
    const race = gs.melody?.race
    from.raceSnapshot = { stage: race?.stage, seed: race?.seed }
  }
  return from
}

/** Повтор и ручное раскрытие меняют показ даже при том же номере вопроса.
 * Для явных действий с экрана сверяем и эти поля. */
export function screenFrom(state: GameState): NavFrom {
  const from = navFrom(state)
  from.pack_id = state.pack_id
  if (state.phase === 'question' || state.phase === 'answer_time' || state.phase === 'show_answers') {
    from.timer_started_at = state.timer_started_at
    from.reveal = state.reveal
  }
  return from
}

/** Во время обычного перехода проектор может впервые запустить таймер
 * раньше ближайшего опроса пульта. Уже видимый отсчёт защищаем от повтора.
 * Для раскрытия ответа и прерывания остаётся строгая проверка. */
export function forwardFrom(state: GameState): NavFrom {
  const from = screenFrom(state)
  if (state.phase === 'question' && state.timer_started_at === null) delete from.timer_started_at
  return from
}

// Для прерывания игры, смены пакета и выхода из механики проверяем и
// ревизию. Ход внутри раунда меняется без смены номера вопроса.
export function exactScreen(state: GameState): NavFrom {
  return { ...screenFrom(state), expectedRev: state.state_rev }
}

/** Свежее состояние уже совпадает с целью перехода. Время старта таймера
 *  не сравниваем — оно у каждого вызова своё. */
export function targetReached(cur: GameState, patch: SessionPatch): boolean {
  const keys = Object.keys(patch).filter(k => k !== 'timer_started_at' && k !== 'updated_at')
  if (!keys.includes('phase') && !keys.includes('reveal')) return false
  const c = cur as unknown as Record<string, unknown>
  return keys.every(k => JSON.stringify(c[k] ?? null) === JSON.stringify(patch[k] ?? null))
}

export class StaleNavError extends Error {
  constructor() {
    super('экран уже ушёл дальше — подожди пару секунд, пока пульт обновится, и проверь, где игра')
    this.name = 'StaleNavError'
  }
}

/** Записать переход, только если игра всё ещё в `from`. Бросает
 *  StaleNavError, если нет (запись не сделана). */
export async function patchSessionFrom(
  from: NavFrom, patch: SessionPatch, maxAttempts = 3,
  /** вызывается ОДИН раз после прохода проверки и до записи (необратимые побочные эффекты — только здесь) */
  before?: (cur: GameState, patch: SessionPatch) => Promise<void | (() => Promise<void>)>,
): Promise<void> {
  const roomId = getRoomId()
  let cur = await room.readSession(roomId)
  // У действий без снимка пульта защищаем хотя бы интервал от чтения до повтора.
  const pauseMs = cur?.pause_ms
  let beforeDone = false
  let undo: (() => Promise<void>) | undefined
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    // Игра уже ровно там, куда ведёт этот переход, — значит, он уже прошёл:
    // повтор после потерянного ответа (слабый Wi-Fi, ретрай по таймауту)
    // или второй тап той же кнопки. Это успех, а не «экран ушёл дальше»:
    // иначе ведущий, поверив надписи, нажал бы ещё раз и перескочил
    // вопрос (ревью 9.78, находка 1).
    if (cur && (from.game_id == null || cur.game_id === from.game_id)
        && (from.pack_id === undefined || cur.pack_id === from.pack_id)
        && targetReached(cur, patch)) return
    if (!cur || cur.pause_ms !== pauseMs || !navMatches(cur, from)) {
      await undo?.().catch(() => {})     // побочный эффект `before` относился к переходу, который не состоялся
      throw new StaleNavError()
    }
    if (before && !beforeDone) { beforeDone = true; undo = (await before(cur, patch)) || undefined }
    // После конфликта читаем оперативные настройки заново из актуальной версии.
    const update = from.clearMelody ? { ...patch, melody: {
      remoteTiming: cur.melody?.remoteTiming, projectorMute: cur.melody?.projectorMute,
    } } : patch
    if(update.melody && (!update.game_id || update.game_id===cur.game_id)){
      if(cur.melody?.wagers)update.melody.wagers=cur.melody.wagers
      if(cur.melody?.lastBoard)update.melody.lastBoard=cur.melody.lastBoard
    }
    if (typeof cur.state_rev !== 'number') {        // миграция 0014 не прогнана
      await room.patchSession(roomId, update)
      return
    }
    const r = await room.casSession(roomId, cur.state_rev, update)
    if (r.ok) return
    // между чтением и записью кто-то писал (старт таймера, показ ответа…) —
    // если игра всё ещё там же, пробуем на свежей версии
    cur = r.current
  }
  await undo?.().catch(() => {})
  throw new StaleNavError()
}

/** Для кнопок проектора и авто-переходов: устаревший переход просто не
 *  делается (экран сам подтянет актуальное через пару секунд), прочие
 *  ошибки — в консоль, как раньше. */
export function quietStale(err: unknown): void {
  if (err instanceof StaleNavError) return
  console.warn(err instanceof Error ? err.message : err)
}
