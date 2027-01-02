import { updateMelody } from './melodyActions'
import { getRoomId } from './room'
import type { BagFn, SessionGuard } from './sessionBag'
import type { GameState } from '../types/quiz'

import { melodyGuard } from './melodyGuard'
export { melodyGuard }

/** При потере подтверждения повторяем только автоматический переход.
 * Воспроизведение, начисление очков и ручные решения через него не проходят. */
export function melodyTransition(base: GameState, change: BagFn) {
  const same = melodyGuard(base)
  let cancelled = false
  let busy = false
  let retry: ReturnType<typeof setTimeout> | undefined
  let delay = 1000
  const current: SessionGuard = s => !cancelled && same(s)
  async function run() {
    if (busy || !current(base)) return
    busy = true
    try {
      await updateMelody(base, change, current)
    } catch {
      busy = false
      if (!current(base)) return
      retry = setTimeout(run, delay)
      delay = Math.min(delay * 2, 4000)
    }
  }
  return { run, cancel() { cancelled = true; clearTimeout(retry) } }
}

// Вкладка хранит одну точку воспроизведения. Перезагрузка её теряет.
// Общий серверный дедлайн отрывка при этом остаётся в силе.
type Progress = {
  leadMs?: number
  startSec?: number
  heardMs: number
  position: number
  done?: boolean
}
let last: { key: string; pause: number; listenEnd: number; progress: Progress } | undefined

// Ревизия сессии и дедлайн уже звучащего отрывка не означают новый запуск.
export function melodyPlaybackScope(game: GameState, src?: string) {
  const m = game.melody ?? {}
  const pause = game.pause_ms ?? 0
  const key = JSON.stringify([getRoomId(), game.id, game.game_id, game.pack_id, game.round_number,
    game.phase, game.question_index, m.key, m.stage, m.turn, m.order?.[m.turn ?? 0], m.startSec, m.bidOpensAt, src])
  // При округлении интервала БД и ISO-меток до миллисекунд возможна разница в 1 мс.
  const listenEnd = m.stage === 'listen' && m.deadline ? Date.parse(m.deadline) - pause : 0
  return { key, pause, listenEnd }
}

export function melodyPlayback({ key, pause, listenEnd }: ReturnType<typeof melodyPlaybackScope>) {
  const progress: Progress = { heardMs: 0, position: 0 }
  return {
    progress,
    restore() {
      // Короткая пауза между опросами видна лишь по pause_ms. Во время
      // рендера прошлый звук ещё играет. После очистки эффектов позиция
      // уже сохранена, а новый трек ещё не запущен.
      if (last && last.key === key && pause > last.pause && Math.abs(last.listenEnd - listenEnd) <= 1) {
        Object.assign(progress, last.progress)
      }
      return () => { last = { key, pause, listenEnd, progress } }
    },
  }
}
