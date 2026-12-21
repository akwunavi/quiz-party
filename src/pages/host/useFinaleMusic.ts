import { useEffect } from 'react'
import { createAudio, disposeAudio, onStopAll } from '../../lib/audioSource'
import { mediaUrl } from '../../lib/media'
import type { LoadedPack } from '../../lib/roundMeta'

/** Подсчёт и финал. Вкладка могла быть скрыта именно в момент смены фазы.
 * Уже звучащий трек оставляем в покое, в том числе при отключении звука пультом. */
export function useFinaleMusic(pack: LoadedPack, enabled = true) {
  const src = pack.settings?.finale_music ?? pack.settings?.bg_music
  useEffect(() => {
    if (!enabled || !src) return
    let player: HTMLAudioElement | undefined
    let stopped = false

    const resume = () => {
      if (stopped || document.hidden || (player && !player.paused)) return
      if (!player) {
        player = createAudio()
        player.src = mediaUrl(src)
        player.loop = true
        player.volume = .55
      }
      const audio = player
      void audio.play().then(() => {
        if (stopped) audio.pause()
      }).catch(() => {
        // При блокировке автозапуска следующая видимая вкладка сможет повторить запуск.
      })
    }

    // Глобальная остановка отменяет и ещё не начавшийся запуск.
    const unsubscribe = onStopAll(() => { stopped = true })
    document.addEventListener('visibilitychange', resume)
    resume()
    return () => {
      stopped = true
      document.removeEventListener('visibilitychange', resume)
      unsubscribe()
      if (player) disposeAudio(player)
    }
  }, [src, enabled])
}
