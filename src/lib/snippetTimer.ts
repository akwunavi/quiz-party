import type { SnippetStatus } from '../types/quiz'
import { AUDIO_BLOCKED } from './audioSource'
import { serverNow } from './serverClock'
import type { SharedPlayback } from './sharedAudio'

type Failure = Exclude<SnippetStatus, 'pending' | 'playing'>
// Запас на докачку ограничен для всего отрывка. Пульт предлагает
// восстановление потерянного проектора через 8 с после ожидаемого конца.
const MEDIA_GRACE_MS = 6000

/** Таймер ответа открывается после прохождения заданного участка файла.
 * Локальный отсчёт можно корректировать без дополнительных записей в сеть.
 * Первоначальный until связывает сообщение о сбое с сообщением о запуске. */
export function watchSnippet(
  playback: SharedPlayback | null,
  seconds: number,
  onPlaying: (until: number) => void,
  onFinish: () => void,
  onFailure: (reason: Failure, until?: number) => void,
  onProgress?: (until: number) => void,
) {
  const duration = seconds * 1000
  let startSec: number | undefined
  let started = false
  let closed = false
  function cancel() {
    if (closed) return
    closed = true
    clearTimeout(timer)
    unsubscribe?.()
    playback?.stop()
  }
  function fail(reason: Failure) {
    if (closed || started) return
    cancel()
    onFailure(reason)
  }

  let timer = window.setTimeout(() => fail(playback ? 'timeout' : 'missing'), playback ? duration + 8000 : 0)
  void playback?.result.then(result => {
    if (result.ok) startSec = result.startAt
    else fail(result.reason === AUDIO_BLOCKED ? 'blocked' : 'failed')
  }, () => fail('failed'))
  const unsubscribe = playback?.on('playing', () => {
    if (started || closed) return
    started = true
    clearTimeout(timer)
    const firstPosition = playback.el.currentTime
    const limit = performance.now() + duration + MEDIA_GRACE_MS
    const until = serverNow() + duration
    let projected = until
    const check = () => {
      if (closed) return
      const el = playback.el
      const left = ((startSec ?? firstPosition) + seconds - el.currentTime) * 1000
      const budget = limit - performance.now()
      if (!playback.isCurrent() || !Number.isFinite(left) || el.error) {
        cancel()
        onFailure('interrupted', until)
      } else if (left <= 1 || (el.ended && left <= 50)) {
        cancel()
        onFinish()
      } else if (el.ended || budget <= 0) {
        cancel()
        onFailure('interrupted', until)
      } else {
        const estimate = serverNow() + left
        if (Math.abs(estimate - projected) >= 100) {
          projected = estimate
          onProgress?.(estimate)
        }
        timer = window.setTimeout(check, Math.min(150, budget, Math.max(10, Math.ceil(left))))
      }
    }
    timer = window.setTimeout(check, Math.min(150, duration))
    onPlaying(until)
  })
  return cancel
}
