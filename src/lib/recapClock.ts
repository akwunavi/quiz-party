/** После срока слайда даём озвучке доиграть. Если позиция застыла,
 * ждём не более трёх секунд с последней проверки, на которой был прогресс. */
const STALL_MS = 3000

export function startRecapClock(ms: number, voice: HTMLAudioElement | null, advance: () => void) {
  let stopped = false
  let timer: ReturnType<typeof setTimeout>
  let position = 0

  function cancel() {
    stopped = true
    clearTimeout(timer)
    voice?.removeEventListener('ended', finish)
  }

  function finish() {
    if (stopped) return
    cancel()
    advance()
  }

  function check() {
    if (!voice || voice.paused || voice.ended || voice.error || voice.currentTime <= position) {
      finish()
      return
    }
    position = voice.currentTime
    timer = setTimeout(check, STALL_MS)
  }

  timer = setTimeout(check, ms)
  voice?.addEventListener('ended', finish)
  return cancel
}
