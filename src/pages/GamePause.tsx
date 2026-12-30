import { useEffect, useRef, useState } from 'react'
import { getRoomId } from '../lib/room'
import { stopShared } from '../lib/sharedAudio'
import { room } from '../lib/transport'
import type { GameState } from '../types/quiz'
import { RemotePauseButton, RemotePauseScreen } from './admin/RemoteParts'
import './gamePause.css'

// Повтор PATCH после потери подтверждения вернёт конфликт версий.
// Проверяем достигнутое состояние, не отправляем команду с новой версией.
async function changePause(game: GameState) {
  const id = getRoomId()
  const rev = game.state_rev
  if (!id || rev == null || game.paused_at === undefined) return false
  const matches = (state: GameState | null) =>
    !!state && state.id === game.id && state.game_id === game.game_id && id === getRoomId() &&
    state.pack_id === game.pack_id && state.round_number === game.round_number &&
    state.question_index === game.question_index && state.phase === game.phase
  const reached = (state: GameState | null) =>
    !!state && matches(state) && state.state_rev === rev + 1 &&
    (game.paused_at ? state.paused_at === null : !!state.paused_at)

  const current = await room.readSession(id)
  if (reached(current)) return true
  if (!current || !matches(current) || current.state_rev !== rev || current.paused_at !== game.paused_at) return false
  try {
    const result = await room.casSession(id, rev, { paused_at: game.paused_at ? null : new Date().toISOString() })
    return result.ok ? id === getRoomId() : reached(result.current)
  } catch {
    // Если пропали оба ответа транспорта, допустимо только контрольное чтение.
    return id === getRoomId() && reached(await room.readSession(id))
  }
}

export function PauseButton({ game }: { game: GameState }) {
  const busy = useRef(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'confirmed' | 'error'>('idle')
  const paused = !!game.paused_at
  const available = game.paused_at !== undefined && game.state_rev != null
  const pending = status === 'sending' || status === 'confirmed'
  useEffect(() => {
    // При смене режима пульт заменяет эту кнопку. Если опрос не обновил
    // экран после записи, не оставляем ведущего с заблокированной кнопкой.
    if (status !== 'confirmed') return
    const timeout = window.setTimeout(() => {
      busy.current = false
      setStatus('error')
      window.dispatchEvent(new Event('qp-session-refresh'))
    }, 5000)
    return () => window.clearTimeout(timeout)
  }, [status])
  const toggle = async () => {
    if (busy.current || !available) return
    busy.current = true
    setStatus('sending')
    const confirmed = await changePause(game).catch(() => false)
    busy.current = confirmed
    setStatus(confirmed ? 'confirmed' : 'error')
    window.dispatchEvent(new Event('qp-session-refresh'))
  }
  return <RemotePauseButton paused={paused} pending={pending} disabled={!available}
    onClick={toggle} error={status === 'error'} />
}

export function GamePause({ admin }: { admin?: GameState }) {
  useEffect(() => {
    stopShared()
    const stop = () => document.querySelectorAll<HTMLMediaElement>('audio,video').forEach(el => el.pause())
    stop()
    document.addEventListener('play', stop, true)
    return () => document.removeEventListener('play', stop, true)
  }, [])
  return <RemotePauseScreen admin={!!admin}>
    {admin && <PauseButton key={admin.game_id} game={admin} />}
  </RemotePauseScreen>
}
