// ═══ Финал с раскрытием: запись шага и флага «автоматически» (10.84, HANDOFF §3gm) ═══
// Шаг лежит в `question_index` (как у остальных сценариев финала), флаг — в jsonb-мешке `melody.fin` (отдельного поля/миграции нет).
// Переход пишется «откуда жали» (lib/navGuard.ts): замороженный телефон не откатит и не перепрыгнет шаг; повтор уже прошедшего перехода — успех.
import { finaleRetryDelayMs } from './finalePlan'
import { getRoomId } from './room'
import { room } from './transport'
import { navMatches, StaleNavError, type NavFrom } from './navGuard'
import { updateMelodyBag } from './sessionBag'
import type { GameState } from '../types/quiz'

/** Перейти на шаг `to` финала, только если игра всё ещё в `from` (фаза/игра/шаг). Уже на `to` — ничего не пишет и не ошибка. */
export async function finaleGoto(from: NavFrom, to: number, maxAttempts = 3): Promise<void> {
  const roomId = getRoomId()
  let cur: GameState | null = await room.readSession(roomId)
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (!cur) throw new StaleNavError()
    if (cur.phase === 'finale' && cur.question_index === to && (from.game_id == null || cur.game_id === from.game_id)) return
    if (!navMatches(cur, from)) throw new StaleNavError()
    const patch = { question_index: to }
    if (typeof cur.state_rev !== 'number') { await room.patchSession(roomId, patch); return }   // миграция 0014 не прогнана
    const r = await room.casSession(roomId, cur.state_rev, patch)
    if (r.ok) return
    cur = r.current ?? await room.readSession(roomId)
  }
  throw new StaleNavError()
}

/** Чекбокс «Раскрытие: автоматически через 15 с». Пишет только свой ключ мешка, чужие (голос, мелодия) не трогает; повтор того же значения — «нечего писать». */
export async function setFinaleAuto(base: GameState | null, on: boolean): Promise<void> {
  await updateMelodyBag(base, cur => ((cur.fin?.auto ?? false) === on ? null : { ...cur, fin: { ...cur.fin, auto: on } }))
}

/** Автопереход проектора: повторяет запись при ЛЮБОЙ ошибке, кроме «экран ушёл дальше» (она значит, что писать уже не нужно). Иначе обрыв сети на секунду
 *  вешал финал на гонке (ревью 10.84). `cancelled` — эффект размонтирован/шаг сменился: тихо выходим. */
export async function finaleGotoRetry(from: NavFrom, to: number, cancelled: () => boolean, sleep: (ms: number) => Promise<void> = ms => new Promise(r => setTimeout(r, ms))): Promise<void> {
  for (let attempt = 1; ; attempt++) {
    if (cancelled()) return
    try { await finaleGoto(from, to); return } catch (e) {
      if (e instanceof StaleNavError) throw e
      const d = finaleRetryDelayMs(attempt)
      if (d == null) throw e
      await sleep(d)
    }
  }
}
