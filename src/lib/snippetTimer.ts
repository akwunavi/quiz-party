import { serverNow } from './serverClock'
import type { SharedPlayback } from './sharedAudio'

/** Отсчёт проектора в «Дуэли» и «Лабиринте». Время идёт от первого
 * playing, включая паузы на докачку. Запись следующей стадии остаётся
 * у раунда. Возвращённая функция отменяет только этот отрывок. */
export function watchSnippet(
  playback: SharedPlayback | null,
  seconds: number,
  onPlaying: (until: number) => void,
  onFinish: () => void,
) {
  const duration = seconds * 1000
  let started = false
  let closed = false
  function cancel() {
    if (closed) return
    closed = true
    clearTimeout(timer)
    unsubscribe?.()
    playback?.stop()
  }
  function finish() {
    if (closed) return
    cancel()
    onFinish()
  }

  // Нет файла — короткая пауза. При запрете автозапуска сохраняем
  // прежний запас на загрузку метаданных и запуск звука.
  let timer = window.setTimeout(finish, playback ? duration + 8000 : 1500)
  const unsubscribe = playback?.on('playing', () => {
    if (started || closed) return
    started = true
    clearTimeout(timer)
    timer = window.setTimeout(finish, duration)
    onPlaying(serverNow() + duration)
  })
  return cancel
}
