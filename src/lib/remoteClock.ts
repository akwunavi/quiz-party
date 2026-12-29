import { breakSeconds, intermissionSecondsLeft } from './intermission'
import type { GameState } from '../types/quiz'
import type { LoadedPack, LoadedRound } from './roundMeta'
import { navFrom, navMatches } from './navGuard'
import { getRoomId } from './room'
import { serverNow } from './serverClock'
import { sprintClock } from './sprintClock'
import { sameStart } from './remoteTiming'
import { room } from './transport'

export interface RemoteClockProps {
  pack: LoadedPack
  round: LoadedRound
  gameState: GameState
}

// Перерыв может унаследовать reveal от последнего ответа. Его часы независимы.
export function readClock({ pack, round, gameState: gs }: RemoteClockProps, now: number) {
  if (!gs.timer_started_at || !gs.game_id || pack.id !== gs.pack_id ||
      pack.rounds[gs.round_number]?.id !== round.id) return null
  const settings = round.settings as { answerTimeSeconds?: number; bg_music?: string }
  let duration: number
  let reason = ''
  if (gs.phase === 'break') duration = breakSeconds(round)
  else if (gs.phase === 'answer_time') duration = settings.answerTimeSeconds ?? 60
  else if (gs.phase === 'question' && !gs.reveal) {
    duration = round.timer_seconds
    switch (round.mechanic) {
      case 'sprint':
        if (settings.bg_music ?? pack.settings?.bg_music) reason = 'Изменение времени перезапустит музыку.'
        break
      case 'anagram':
        reason = 'От времени зависит появление подсказок.'
        break
      case 'standard': case 'test_stop': case 'rebus': case 'stakes_unique':
      case 'stakes_free': case 'thematic_x2': case 'crossword':
        if (!round.questions[gs.question_index]) return null
        break
      default: return null // отдельные часы механики
    }
  } else return null

  const start = Date.parse(gs.timer_started_at)
  const elapsed = now - start
  const remaining = duration * 1000 - elapsed
  if (!(duration > 0) || !Number.isFinite(remaining)) return null
  const seconds = gs.phase === 'break' ? intermissionSecondsLeft(remaining) : Math.max(0, Math.ceil(remaining / 1000))
  if (typeof gs.state_rev !== 'number') reason = 'В этой комнате доступен только просмотр.'
  if (remaining <= 3000) reason = seconds ? 'Последние 3 секунды. Время уже нельзя изменить.' : 'Время вышло.'
  // Оставляем запас на опрос проектора. Не переносим старт в будущее.
  return { seconds, start, reason, plus: !reason && elapsed >= 5000, minus: !reason && remaining > 8000 }
}

// Только один CAS. Повтор по новой версии может дважды сдвинуть тот же отсчёт.
export async function shiftClock(props: RemoteClockProps, delta: 5 | -5) {
  const id = getRoomId()
  const before = props.gameState
  const current = await room.readSession(id)
  const conflict = 'Состояние игры изменилось. Проверьте таймер.'
  if (!current || getRoomId() !== id || !before.game_id || !navMatches(current, navFrom(before)) ||
      before.pack_id !== current.pack_id || before.reveal !== current.reveal ||
      before.timer_started_at !== current.timer_started_at || typeof current.state_rev !== 'number' ||
      before.state_rev !== current.state_rev) throw new Error(conflict)
  const clock = readClock({ ...props, gameState: current }, serverNow())
  if (!clock || !(delta === 5 ? clock.plus : delta === -5 && clock.minus)) {
    throw new Error('Время уже нельзя изменить на 5 секунд.')
  }
  // Если новые настройки отложены до следующего старта, сдвиг на ±5 с
  // обязан сохранить прежнюю длительность. Переносим отметку тем же CAS.
  const started = new Date(clock.start + delta * 1000).toISOString()
  const timing = current.melody?.remoteTiming
  const hold = timing?.hold
  const moveHold = timing && timing.game === current.game_id && hold?.id === props.round.id && sameStart(hold.started, current.timer_started_at)
  const sprint = props.round.mechanic === 'sprint' ? sprintClock(current) : undefined
  const melody = { ...current.melody }
  if (moveHold) melody.remoteTiming = { ...timing, hold: { ...hold, started } }
  if (sprint) {
    melody.sprintShift = {
      game: current.game_id, round: current.round_number,
      origin: sprint.origin, adjusted: Date.parse(started) - (current.pause_ms ?? 0),
    }
  }
  const result = await room.casSession(id, current.state_rev, {
    timer_started_at: started,
    ...(moveHold || sprint ? { melody } : {}),
  })
  if (!result.ok) throw new Error(conflict)
}
