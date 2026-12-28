import type { SharedPlayback } from './sharedAudio'

const PREVIEW_MS = 1000
const GUARD_MS = 8000

/** Секунда до торга. Между waiting/pause и следующим playing звук не идёт.
 * Позиция файла может отставать от звука в выходном буфере браузера. */
export function watchMelodyPreview(
  playback: Pick<SharedPlayback, 'on' | 'isCurrent'>,
  advance: () => void,
  progress?: { heardMs: number },
) {
  let remaining = PREVIEW_MS - (progress?.heardMs ?? 0)
  let since: number | null = null
  let closed = false
  let stop: ReturnType<typeof setTimeout> | undefined
  // Сохраняем страховку от зависания. Если трек запустился перед самым
  // пределом, даём доиграть остаток секунды, пока он звучит непрерывно.
  let expired = false
  const guard = setTimeout(() => {
    expired = true
    if (since === null) finish()
  }, GUARD_MS)

  function cancel() {
    if (closed) return
    closed = true
    if (progress) {
      const elapsed = since === null ? 0 : performance.now() - since
      progress.heardMs = Math.min(PREVIEW_MS, PREVIEW_MS - remaining + elapsed)
    }
    clearTimeout(stop)
    clearTimeout(guard)
    unsubscribe.forEach(off => off())
  }
  function finish() {
    if (closed) return
    cancel()
    if (playback.isCurrent()) advance()
  }
  function pause() {
    if (closed || since === null) return
    remaining -= performance.now() - since
    since = null
    clearTimeout(stop)
    if (expired || remaining <= 0) finish()
  }
  function resume() {
    if (closed || since !== null) return
    since = performance.now()
    stop = setTimeout(finish, Math.ceil(remaining))
  }
  const unsubscribe = [
    playback.on('playing', resume),
    playback.on('waiting', pause),
    playback.on('pause', pause),
    playback.on('ended', finish),
  ]
  return cancel
}
