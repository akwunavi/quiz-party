import { useEffect, useRef, useState } from 'react'
import { pausePatch } from '../lib/gamePause'
import { getRoomId } from '../lib/room'
import { stopShared } from '../lib/sharedAudio'
import { room } from '../lib/transport'
import type { GameState } from '../types/quiz'
import './gamePause.css'

function PauseIcon({ play = false }: { play?: boolean }) {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
    {play ? <path d="M6 3L21 12L6 21Z" /> : <>
      <rect x="5" y="3" width="5" height="18" rx="1.5" />
      <rect x="14" y="3" width="5" height="18" rx="1.5" />
    </>}
  </svg>
}

export function PauseButton({ game }: { game: GameState }) {
  const busy = useRef(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const paused = !!game.paused_at
  const toggle = async () => {
    if (busy.current || game.state_rev == null) return
    busy.current = true
    setPending(true)
    setError('')
    try {
      const id = getRoomId()
      if (!id) throw Error()
      const current = await room.readSession(id)
      if (!current || current.game_id !== game.game_id || current.state_rev !== game.state_rev ||
          current.id !== game.id || current.paused_at !== game.paused_at) throw Error()
      const now = await room.serverNow()
      if (id !== getRoomId()) throw Error()
      const result = await room.casSession(id, game.state_rev, pausePatch(game, now))
      if (!result.ok) throw Error()
      window.dispatchEvent(new Event('qp-session-refresh'))
    } catch {
      setError('Проверьте связь и состояние игры. Повторите при необходимости.')
      window.dispatchEvent(new Event('qp-session-refresh'))
    } finally {
      busy.current = false
      setPending(false)
    }
  }
  return <>
    <button className="game-pause-button" disabled={pending || game.state_rev == null}
      onClick={toggle} aria-label={paused ? 'Продолжить игру' : 'Пауза'}>
      <PauseIcon play={paused} />{paused ? 'Продолжить игру' : 'Пауза'}
    </button>
    {error && <div role="alert" className="game-pause-error">{error}</div>}
  </>
}

export function GamePause({ admin }: { admin?: GameState }) {
  useEffect(() => {
    stopShared()
    const stop = () => document.querySelectorAll<HTMLMediaElement>('audio,video').forEach(el => el.pause())
    stop()
    document.addEventListener('play', stop, true)
    return () => document.removeEventListener('play', stop, true)
  }, [])
  return <main className="game-pause-screen">
    <div aria-hidden="true"><PauseIcon /></div>
    <h1>Пауза</h1>
    <p role="status">{admin ? 'Таймеры и медиа остановлены. Команды могут отвечать.' : 'Игра продолжится по команде ведущего'}</p>
    {admin && <PauseButton game={admin} />}
  </main>
}
