import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { setProjectorMediaMuted, syncProjectorMedia } from '../lib/audioSource'
import { confirmProjectorMute, projectorMuteOf, requestProjectorMute, type ProjectorMute } from '../lib/projectorMute'
import { casEnabled } from '../lib/sessionBag'
import type { GameState, MechanicKey } from '../types/quiz'

/** Пока проектор не получил локальный жест, приглушение не должно обходить
 *  браузерную проверку автозапуска следующего клипа. */
function useProjectorGesture() {
  const [activated, setActivated] = useState(() =>
    typeof navigator !== 'undefined' && !!navigator.userActivation?.hasBeenActive,
  )

  useEffect(() => {
    if (activated) return
    const onGesture = (ev: Event) => {
      if (ev.isTrusted && (navigator.userActivation?.hasBeenActive ?? true)) setActivated(true)
    }
    window.addEventListener('pointerup', onGesture)
    window.addEventListener('keydown', onGesture)
    return () => {
      window.removeEventListener('pointerup', onGesture)
      window.removeEventListener('keydown', onGesture)
    }
  }, [activated])

  return activated
}

/** Подключается на проекторе, раньше эффектов игрового воспроизведения. */
export function useRemoteAudio(gameState: GameState | null) {
  const activated = useProjectorGesture()
  const enabled = casEnabled(gameState)
  const command = gameState && enabled ? projectorMuteOf(gameState) : undefined
  const muted = !!(command?.muted && activated)
  const confirmId = command && command.applied !== command.id && (!command.muted || muted) ? command.id : undefined
  const gameStateRef = useRef(gameState)
  gameStateRef.current = gameState

  useLayoutEffect(() => {
    if (!muted) return
    setProjectorMediaMuted(true)
    const sync = () => syncProjectorMedia()
    const observer = new MutationObserver(records => {
      if (records.some(record => Array.from(record.addedNodes).some(node =>
        node instanceof Element && (node.matches('audio, video') || node.querySelector('audio, video')),
      ))) sync()
    })
    observer.observe(document.body, { childList: true, subtree: true })
    document.addEventListener('play', sync, true)
    document.addEventListener('volumechange', sync, true)
    return () => {
      observer.disconnect()
      document.removeEventListener('play', sync, true)
      document.removeEventListener('volumechange', sync, true)
      setProjectorMediaMuted(false)
    }
  }, [muted])

  useEffect(() => {
    if (!confirmId) return
    let disposed = false
    let retry: ReturnType<typeof setTimeout> | undefined
    const apply = async () => {
      const snap = gameStateRef.current
      const current = snap ? projectorMuteOf(snap) : undefined
      if (disposed || !snap || current?.id !== confirmId) return
      try {
        const result = await confirmProjectorMute(snap, current)
        if (result.status !== 'conflict') return
      } catch {
        // При восстановлении связи повторяем подтверждение той же команды.
      }
      if (!disposed) retry = setTimeout(() => void apply(), 2000)
    }
    void apply()
    return () => { disposed = true; clearTimeout(retry) }
  }, [confirmId])
}

function roundAudioStatus(gs: GameState, mechanic?: MechanicKey) {
  if (gs.phase !== 'question') return null
  if (mechanic === 'melody') {
    const audio = gs.melody?.audio
    if (!audio) return 'Угадай мелодию · отчёт о загрузке треков ещё не получен.'
    if (audio.state === 'locked') return 'Угадай мелодию · браузер ждёт нажатия на экране проектора.'
    if (audio.state === 'loading') return 'Угадай мелодию · проектор загружает треки.'
    if (audio.state === 'error') return `Угадай мелодию · не удалось загрузить треки (${audio.failed ?? '—'} из ${audio.total ?? '—'}).`
    return 'Угадай мелодию · браузер проектора разрешил звук.'
  }
  if (mechanic === 'jeopardy' && gs.melody?.jp?.tile != null) {
    return 'Своя игра · плитка открыта. Повтор фрагмента доступен в управлении раундом.'
  }
  return null
}

export function RemoteAudio({ gameState, mechanic }: { gameState: GameState; mechanic?: MechanicKey }) {
  const enabled = casEnabled(gameState)
  const command = projectorMuteOf(gameState)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState<{ command: ProjectorMute; rev: number | undefined } | null>(null)
  const [failed, setFailed] = useState(false)
  const sendingRef = useRef(false)
  const localPending = sent?.command.game === gameState.game_id && sent.command.round === gameState.round_number &&
    gameState.state_rev === sent.rev && command?.id !== sent.command.id
  const requested = localPending ? sent?.command : command
  const pending = requested && requested.applied !== requested.id
  const muted = requested?.muted ?? false
  const status = roundAudioStatus(gameState, mechanic)

  useEffect(() => { setFailed(false) }, [command?.id, gameState.game_id, gameState.round_number])

  const submit = async () => {
    if (!enabled || sendingRef.current || localPending) return
    sendingRef.current = true
    setSending(true)
    setFailed(false)
    try {
      const result = await requestProjectorMute(gameState, !muted)
      if (result.status === 'sent') setSent({ command: result.command, rev: gameState.state_rev })
      else setFailed(true)
    } catch {
      setFailed(true)
    } finally {
      sendingRef.current = false
      setSending(false)
    }
  }

  return (
    <section className="adm-pad" aria-label="Звук медиа проектора">
      <div className="adm-media-controls">
        <button type="button" className="adm-btn" disabled={!enabled || sending || localPending}
          onClick={() => void submit()}>
          {muted ? 'Вернуть звук медиа' : 'Приглушить медиа'}
        </button>
        <span className="adm-dim" role="status">
          {!enabled ? 'В этой комнате недоступна защищённая запись команд.' :
            sending ? 'Отправляем команду…' :
            pending ? 'Ждём подтверждения проектора. При необходимости нажмите на экране проектора.' :
            command ? muted ? 'Проектор подтвердил приглушение.' : 'Проектор подтвердил снятие приглушения.' :
            'Звук аудио и видео текущего раунда.'}
        </span>
      </div>
      {failed && <div className="adm-dim" role="alert">Запись команды не подтверждена. Проверьте связь и повторите.</div>}
      {status && <div className="adm-dim">{status}</div>}
      <div className="adm-dim">Команда действует на аудиозаписи и видео текущего раунда.</div>
    </section>
  )
}
