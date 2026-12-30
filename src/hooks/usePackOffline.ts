import { useCallback, useEffect, useRef, useState } from 'react'
import {
  checkPackOfflineStatus, downloadPackForOffline, requestPersistentStorage,
  type OfflineStatus, type PreloadProgress, type PersistResult,
} from '../lib/packPreload'
import type { LoadedPack } from '../lib/packLoader'
import { needsProjectorGraphics } from '../lib/projectorGraphics'
import { warmServiceWorker } from '../lib/sw'
import { arenaUrls } from '../lib/bulldog/arena/prefetch'

type Session = { phase: 'idle' | 'checking' | 'ready' | 'downloading' }

/** Одна проверка кеша на выбранный пакет. Повторный опрос игры или
 *  смена настроек времени не должны сбрасывать ход загрузки. */
export function usePackOffline(pack: LoadedPack | null) {
  const packId = pack?.id ?? null
  const [status, setStatus] = useState<OfflineStatus | null>(null)
  const [progress, setProgress] = useState<PreloadProgress | null>(null)
  const [persist, setPersist] = useState<PersistResult | null>(null)

  // Запущенное скачивание может закончиться после выбора другого пакета.
  // Файлы останутся в кеше, но его прогресс не попадёт в новую панель.
  const current = useRef<Session>({ phase: 'idle' })
  useEffect(() => {
    setStatus(null)
    setProgress(null)
    return () => { current.current = { phase: 'idle' } }
  }, [packId])

  useEffect(() => {
    const session = current.current
    if (!pack || session.phase !== 'idle') return
    session.phase = 'checking'
    void checkPackOfflineStatus(pack).then(s => {
      if (current.current === session && session.phase === 'checking') {
        session.phase = 'ready'
        setStatus(s)
      }
    })
  }, [pack])

  const start = useCallback(async () => {
    const session = current.current
    if (!pack || session.phase === 'downloading') return
    session.phase = 'downloading'
    try {
      if (persist == null) {
        const protection = await requestPersistentStorage()
        if (current.current !== session) return
        setPersist(protection)
      }
      const graphics = needsProjectorGraphics(pack.theme, pack.settings?.show_intro, pack.settings?.show_final_cinematic)
      void warmServiceWorker(arenaUrls(import.meta.env.BASE_URL, pack.rounds), graphics)
      const result = await downloadPackForOffline(pack, p => {
        if (current.current === session) setProgress(p)
      })
      if (current.current === session) setStatus({ total: result.total, have: result.total - result.failed.length })
      return result
    } finally {
      session.phase = 'ready'
    }
  }, [pack, persist])

  return { status, progress, persist, start, running: progress?.running ?? false }
}
