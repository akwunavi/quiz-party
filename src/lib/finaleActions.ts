// ═══ Финал с раскрытием: запись шага и флага «автоматически» (10.84, HANDOFF §3gm) ═══
// Шаг лежит в `question_index` (как у остальных сценариев финала), флаг — в jsonb-мешке `melody.fin` (отдельного поля/миграции нет).
// Переход пишется «откуда жали» (lib/navGuard.ts): замороженный телефон не откатит и не перепрыгнет шаг; повтор уже прошедшего перехода — успех.
import { finaleRetryDelayMs, finaleMode, finaleSettings, finaleFrom, type FinaleMode } from './finalePlan'
import { getRoomId } from './room'
import { room } from './transport'
import { navMatches, StaleNavError, type NavFrom } from './navGuard'
import { updateMelodyBag } from './sessionBag'
import type { GameState } from '../types/quiz'

type FinaleOrigin = NavFrom & { finaleEpoch?: number }

// Смена сценария сбрасывает шаг. Счётчик epoch защищает от записи
// запоздавшего таймера прежнего сценария, даже если у обоих шаг нулевой.
export async function chooseFinale(base: GameState, mode: FinaleMode): Promise<void> {
  const roomId = getRoomId()
  const from = finaleFrom(base)
  let cur = await room.readSession(roomId)
  for (let attempt = 0; attempt < 3; attempt++) {
    if (base.phase !== 'finale' || !cur || cur.phase !== 'finale' || cur.game_id !== base.game_id) throw new StaleNavError()
    if (finaleMode(cur) === mode) return
    const fin = finaleSettings(cur)
    if (!navMatches(cur, from) || (fin?.epoch ?? 0) !== from.finaleEpoch) throw new StaleNavError()
    const patch = {
      question_index: 0, reveal: mode === 'bar',
      melody: { ...cur.melody, fin: { ...fin, game: cur.game_id, scenario: mode, epoch: from.finaleEpoch + 1 } },
    }
    if (typeof cur.state_rev !== 'number') { await room.patchSession(roomId, patch); return }
    const result = await room.casSession(roomId, cur.state_rev, patch)
    if (result.ok) return
    cur = result.current ?? await room.readSession(roomId)
  }
  throw new StaleNavError()
}

/** Перейти на шаг `to` финала, только если игра всё ещё в `from` (фаза/игра/шаг). Уже на `to` — ничего не пишет и не ошибка. */
export async function finaleGoto(from: FinaleOrigin, to: number, maxAttempts = 3): Promise<void> {
  const roomId = getRoomId()
  let cur: GameState | null = await room.readSession(roomId)
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (!cur || (from.finaleEpoch !== undefined && from.finaleEpoch !== (finaleSettings(cur)?.epoch ?? 0))) throw new StaleNavError()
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
export async function setFinaleAuto(base: GameState | null, on: boolean, gapSec?: number): Promise<void> {
  if (!base) throw new StaleNavError()
  const from = finaleFrom(base)
  const result = await updateMelodyBag(base, cur => {
    const fin = finaleSettings({ game_id: base.game_id, melody: cur })
    if (gapSec !== undefined) {
      if (!Number.isInteger(gapSec) || gapSec < 1 || gapSec > 60) throw new RangeError('Интервал 1–60 с')
      return { ...cur, fin: { ...fin, game: base.game_id, gapSec } }
    }
    return (fin?.auto ?? false) === on ? null : { ...cur, fin: { ...fin, game: base.game_id, auto: on } }
  }, 3, snap => {
    if (!navMatches(snap, from) || (finaleSettings(snap)?.epoch ?? 0) !== from.finaleEpoch || finaleMode(snap) !== 'secret') throw new StaleNavError()
    return true
  })
  if (result.status === 'conflict') throw new StaleNavError()
}

/** Автопереход проектора: повторяет запись при ЛЮБОЙ ошибке, кроме «экран ушёл дальше» (она значит, что писать уже не нужно). Иначе обрыв сети на секунду
 *  вешал финал на гонке (ревью 10.84). `cancelled` — эффект размонтирован/шаг сменился: тихо выходим. */
export async function finaleGotoRetry(from: FinaleOrigin, to: number, cancelled: () => boolean, sleep: (ms: number) => Promise<void> = ms => new Promise(r => setTimeout(r, ms))): Promise<void> {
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
