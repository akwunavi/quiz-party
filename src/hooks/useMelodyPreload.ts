import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import { useAudioUnlock } from '../components/AudioGate'
import { preloadAudioAll } from '../lib/audioSource'
import { watchTracks } from '../lib/loudAnalysis'
import { mediaUrl } from '../lib/media'
import { updateBoardAudio } from '../lib/sessionBag'
import type { GameState, MelodyState, MelodyTheme } from '../types/quiz'

type LoadState = { done: number; failed: number; total: number }
type AudioStatus = NonNullable<MelodyState['audio']>
const signature = (a?: AudioStatus) => a ? [a.state, a.failed ?? '', a.total ?? ''].join('|') : ''

// Вкладки публикуют только начало и конец загрузки. Чужой отчёт не
// перезаписываем по кругу, даже если на двух проекторах разный кеш.
export function useMelodyPreload(game: GameState, themes: MelodyTheme[], preview: boolean,
  skipped: MutableRefObject<Set<string>>, wake?: number) {
  const session = useRef(game)
  useLayoutEffect(() => { session.current = game }, [game])
  // Один путь после прогрева локального кеша может получить другой blob URL.
  // Сравниваем именно адреса, в том числе при замене пакета на той же доске.
  const list = JSON.stringify(themes.flatMap(t => t.tracks.map(tr => tr.audio)).filter(Boolean).map(a => mediaUrl(a)))
  const [last, setLast] = useState<{ list: string; stats: LoadState } | null>(null)
  const stats = !preview && last?.list === list ? last.stats : null
  useEffect(() => {
    if (preview) return
    const urls: string[] = JSON.parse(list)
    if (!urls.length) return
    let cancelled = false
    const stopWatch = watchTracks(urls)
    const stopLoad = preloadAudioAll(urls, value => {
      if (!cancelled) setLast({ list, stats: value })
    })
    return () => { cancelled = true; stopWatch(); stopLoad() }
  }, [preview, list])

  const unlocked = useAudioUnlock()
  const total = stats?.total ?? 0
  const loading = !!stats && stats.done + stats.failed < total
  const failed = loading ? 0 : stats?.failed ?? 0
  const audio = useMemo<AudioStatus>(() => {
    if (loading) return { state: 'loading', total }
    if (failed) return { state: 'error', failed, total }
    return { state: unlocked ? 'ready' : 'locked' }
  }, [loading, total, failed, unlocked])
  const stored = signature(game.melody?.audio)
  const board = JSON.stringify([game.id, game.game_id, game.pack_id, game.round_number])
  const wrote = useRef<string | null>(null)
  useEffect(() => {
    if (preview) return
    if (document.hidden) { skipped.current.add('audio'); return }
    const sig = signature(audio)
    const report = board + sig
    if (sig === stored || (stored && wrote.current === report)) return
    const t = window.setTimeout(() => {
      if (document.hidden) { skipped.current.add('audio'); return }
      wrote.current = report
      void updateBoardAudio(session.current, cur => signature(cur.audio) === sig ? null : { ...cur, audio })
        .catch(() => { if (wrote.current === report) wrote.current = null })
    }, 600)
    return () => clearTimeout(t)
  }, [preview, audio, stored, board, skipped, wake])
  return stats
}
