import { useContext, useEffect, useRef, useState } from 'react'
import { PreviewPlayback } from '../previewPlayback'
import { questionMediaStart } from '../../lib/questionMedia'
import { createAudio, disposeAudio } from '../../lib/audioSource'
import { voiceSrcFromUrl, loadFailedFromMemory } from '../../lib/voicePreload'
import { watchStalls } from '../../lib/audioStall'

/** Звук, приложенный к ОТВЕТУ, — играет на экране разбора целиком. */
export function AnswerAudio({ src }: { src: string }) {
  const preview = useContext(PreviewPlayback)
  useEffect(() => {
    if (preview || document.hidden) return
    let cancelled = false
    const a = createAudio()
    a.src = voiceSrcFromUrl(src)          // из памяти, если скачано заранее (10.75)
    a.loop = false
    const unwatch = watchStalls(a, 'звук ответа')
    a.play().then(() => {
      if (cancelled) a.pause()
    }).catch(e => {
      // blob из памяти не пошёл — один раз пробуем прямой адрес
      if (!cancelled && loadFailedFromMemory(a, e)) { a.src = src; a.play().catch(() => {}) }
    })
    return () => {
      cancelled = true
      unwatch()
      disposeAudio(a)
    }
  }, [src, preview])
  return null
}

/** Видео вопроса. Если у вопроса есть озвучка — ждём её окончания
 *  (признак: пошёл таймер), иначе играем сразу. Аудио вопроса здесь НЕ
 *  рендерим: им управляет эффект в effectsSlot, иначе трек играл бы дважды. */
export function QuestionVideo({ src, hidden, waitFor, go, startedAt, seconds, revealed }: {
  src: string; hidden: boolean; waitFor: boolean; go: boolean; revealed: boolean; startedAt?: string | null; seconds: number
}) {
  const ref = useRef<HTMLVideoElement | null>(null)
  const [offset] = useState(() => revealed ? null : questionMediaStart(startedAt, seconds))
  const preview = useContext(PreviewPlayback)
  const ready = !preview && (!waitFor || go)
  useEffect(() => {
    const video = ref.current
    if (!video || !ready || offset == null) return
    if (offset > 0) video.currentTime = offset
    void video.play().catch(() => {})
    return () => video.pause()
  }, [src, ready, offset])
  return (
    <video ref={ref} src={src} controls={!hidden}
      style={hidden
        ? { width: 1, height: 1, opacity: 0 }
        : { maxHeight: '46vh', borderRadius: 14 }} />
  )
}
