// ═══ Защищённая (CAS) запись мешка `melody` в game_sessions ═══
// (9.61, HANDOFF §3bw). Пока бо́льшая часть логики мелодии писала состояние
// слепым `patchSession({ melody: next })`: если два места (проектор и
// пульт, или два автоперехода) читали ОДИН снимок и оба решали писать —
// выживал тот, чья сетевая запись долетела последней, а не тот, чьё
// решение было актуальнее. Здесь вместо этого — read-modify-CAS-retry:
// решение (`fn`) пересчитывается заново на каждой попытке из СВЕЖЕГО
// снимка, поэтому устаревшее решение просто не пишется повторно (см.
// lib/melody.ts:guardMelody — условие внутри `fn` обязано быть
// идемпотентным).
import { getRoomId } from './room'
import { room } from './transport'
import type { GameState, MelodyState } from '../types/quiz'

/** Пересчитать следующее состояние мешка мелодии из ТЕКУЩЕГО. Вернуть
 *  `null`, если при этом состоянии писать уже нечего (переход неприменим —
 *  кто-то другой уже увёл игру дальше). Обязана быть идемпотентной. */
export type BagFn = (cur: MelodyState) => MelodyState | null

export type BagResult =
  | { status: 'written'; next: MelodyState }
  | { status: 'skipped' }
  | { status: 'conflict' }

/** Миграция 0014 ещё не прогнана на этой базе — `state_rev` в GameState
 *  просто нет. Деградация до старого поведения (слепая запись), не ошибка. */
export function casEnabled(gs: GameState | null): boolean {
  return typeof gs?.state_rev === 'number'
}

let warnedNoCas = false

/** Условие на всю СЕССИЮ (раунд, игра…), а не на мешок: проверяется на КАЖДОЙ попытке по свежему снимку, до `fn`.
 *  `false` — `skipped`, ничего не пишется (10.126, «Дуэль мелодий»: пульт другого раунда не должен писать в мешок). */
export type SessionGuard = (snap: GameState) => boolean

export async function updateMelodyBag(
  base: GameState | null, fn: BagFn, maxAttempts = 3, guardSession?: SessionGuard,
): Promise<BagResult> {
  const roomId = getRoomId()
  let snap = base ?? await room.readSession(roomId)

  // Миграция 0014 не прогнана — деградация до старого поведения (слепая
  // запись), НО ПЕРЕД записью перечитываем сессию, а не доверяем `base`:
  // он часто приходит из замыкания ЭФФЕКТА (например `gameState` в
  // MelodyRound.tsx), которое могло быть захвачено сколько угодно давно,
  // пока эффект ждал сети/таймера — само по себе оно ничем не свежее
  // старого допотопного `patchSession`. Без этого перечитывания защита
  // без миграции была бы СЛАБЕЕ, чем в 9.58 (freshMelodyOrAbort/
  // bidsAdvancingRef, удалены в 9.61) — см. HANDOFF §3bx, находка 2.
  if (!casEnabled(snap)) {
    if (!warnedNoCas) {
      warnedNoCas = true
      console.warn(
        'защита от гонки записи не активна — прогоните миграцию 0014 в SQL Editor '
        + '(supabase/migrations/0014_session_state_rev.sql)',
      )
    }
    const fresh = await room.readSession(roomId)
    if (guardSession && (!fresh || !guardSession(fresh))) return { status: 'skipped' }
    const next = fn(fresh?.melody ?? {})
    if (next === null) return { status: 'skipped' }
    await room.patchSession(roomId, { melody: next })
    return { status: 'written', next }
  }

  const pauseMs = snap?.pause_ms
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (snap?.paused_at || snap?.pause_ms !== pauseMs) return { status: 'skipped' }
    if (guardSession && (!snap || !guardSession(snap))) return { status: 'skipped' }
    const next = fn(snap?.melody ?? {})
    if (next === null) return { status: 'skipped' }

    const r = await room.casSession(roomId, snap!.state_rev as number, { melody: next })
    if (r.ok) return { status: 'written', next }

    snap = r.current ?? await room.readSession(roomId)
  }

  return { status: 'conflict' }
}

/** Асинхронный отчёт о загрузке аудио нужен только на доске текущего раунда.
 * После конфликта не возвращаем статус на табло, в финал или в чужую игру. */
export function updateBoardAudio(base: GameState, fn: BagFn) {
  return updateMelodyBag(base, fn, 3, current => current.phase === 'question'
    && current.game_id === base.game_id && current.round_number === base.round_number)
}
