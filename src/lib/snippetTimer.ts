import type { SnippetStatus } from '../types/quiz'
import { AUDIO_BLOCKED } from './audioSource'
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
  onFailure: (reason: Exclude<SnippetStatus, 'pending' | 'playing'>) => void,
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

  function fail(reason: Parameters<typeof onFailure>[0]) {
    if (closed || started) return
    cancel()
    onFailure(reason)
  }

  // Даже успешный play() без события playing не запускает приём ответов.
  let timer = window.setTimeout(() => fail(playback ? 'timeout' : 'missing'), playback ? duration + 8000 : 0)
  void playback?.result.then(result => {
    if (!result.ok) fail(result.reason === AUDIO_BLOCKED ? 'blocked' : 'failed')
  }, () => fail('failed'))
  const unsubscribe = playback?.on('playing', () => {
    if (started || closed) return
    started = true
    clearTimeout(timer)
    timer = window.setTimeout(finish, duration)
    onPlaying(serverNow() + duration)
  })
  return cancel
}
