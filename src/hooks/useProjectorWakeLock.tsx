import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { GameState } from '../types/quiz'

type Problem = 'unsupported' | 'blocked' | null
const RETRY_MS = [2_000, 10_000]

async function release(lock: WakeLockSentinel) {
  // A concurrent page hide or OS power decision may already have released it.
  try { await lock.release() } catch { /* Already released. */ }
}

/** One visible interval. A late request from a previous interval owns only its own sentinel. */
function keepAwake(report: (problem: Problem) => void) {
  let active = true
  let pending = false
  let lock: WakeLockSentinel | undefined
  let timer: number | undefined
  let attempts = 0

  function lost() {
    lock = undefined
    if (!active || document.visibilityState !== 'visible') return
    report('blocked')
    // Some devices grant and immediately revoke. Cap even successful reacquisitions.
    if (attempts < RETRY_MS.length) timer = window.setTimeout(acquire, RETRY_MS[attempts++])
  }

  async function acquire() {
    if (!active || pending || lock || document.visibilityState !== 'visible') return
    window.clearTimeout(timer)
    pending = true
    try {
      if (!navigator.wakeLock?.request || window.isSecureContext === false) {
        report('unsupported')
        return
      }
      const sentinel = await navigator.wakeLock.request('screen')
      if (!active || document.visibilityState !== 'visible') {
        void release(sentinel)
        return
      }
      if (sentinel.released) {
        lost()
        return
      }
      lock = sentinel
      lock.addEventListener('release', lost, { once: true })
      report(null)
    } catch (error) {
      // Do not immediately repeat a browser permission prompt.
      if (error instanceof DOMException && error.name === 'NotAllowedError') attempts = RETRY_MS.length
      lost()
    } finally {
      pending = false
    }
  }

  void acquire()
  return {
    retry: () => { void acquire() },
    stop() {
      active = false
      window.clearTimeout(timer)
      if (lock) {
        lock.removeEventListener('release', lost)
        void release(lock)
      }
    },
  }
}

/** Real projector only. Neither player pages nor editor previews mount HostScreen. */
export function useProjectorWakeLock(roomId: string | null, game: Pick<GameState, 'game_id' | 'pack_id' | 'phase' | 'paused_at'> | null) {
  const gameId = roomId && game?.pack_id && game.phase !== 'finale' ? game.game_id : null
  const [problem, setProblem] = useState<Problem>(null)
  const current = useRef<ReturnType<typeof keepAwake> | null>(null)

  useEffect(() => {
    setProblem(null)
    if (!gameId) return
    let suspended = false
    const stop = () => {
      current.current?.stop()
      current.current = null
    }
    const sync = () => {
      if (suspended || document.visibilityState !== 'visible') {
        stop()
        setProblem(null)
      } else {
        current.current ??= keepAwake(setProblem)
      }
    }
    const hide = () => { suspended = true; sync() }
    const show = () => { suspended = false; sync() }
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('pagehide', hide)
    window.addEventListener('pageshow', show)
    sync()
    return () => {
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pagehide', hide)
      window.removeEventListener('pageshow', show)
      stop()
    }
  }, [roomId, gameId])

  const lobby = game?.phase === 'lobby'
  useEffect(() => {
    if (!problem || !gameId) return
    const title = document.title
    const warning = '⚠ Возможен сон экрана · ' + title
    document.title = warning
    // Outside the lobby a local gesture can retry without putting controls over the game.
    const retry = () => { current.current?.retry() }
    if (!lobby && problem === 'blocked') {
      window.addEventListener('pointerup', retry, { once: true })
      window.addEventListener('keydown', retry, { once: true })
    }
    return () => {
      if (document.title === warning) document.title = title
      window.removeEventListener('pointerup', retry)
      window.removeEventListener('keydown', retry)
    }
  }, [problem, gameId, lobby])

  if (!lobby || !gameId || !problem) return null
  return createPortal(
    <div role="status" style={{
      position: 'fixed', top: 6, left: '50%', transform: 'translateX(-50%)', zIndex: 30,
      maxWidth: '80vw', background: '#17151ded', color: '#ffe6ad', borderRadius: 6,
      padding: '4px 9px', font: '500 14px/1.3 system-ui, sans-serif', textAlign: 'center',
    }}>
      {problem === 'unsupported' ? 'Проверьте настройки сна ноутбука' : <>
        Экран может погаснуть.{' '}
        <button type="button" onClick={() => current.current?.retry()}
          style={{ all: 'revert', cursor: 'pointer', color: 'inherit', font: 'inherit', background: 'none',
            border: 'none', padding: '2px 4px', textDecoration: 'underline' }}>Повторить</button>
      </>}
    </div>,
    document.body,
  )
}
