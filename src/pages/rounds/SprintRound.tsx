// ═══ «120 СЕКУНД»: все вопросы на одном слайде ═══
// Поток: слайд → пауза startDelaySec → таймер + фоновая музыка →
// таймер вышел → пауза afterTimerSec → фаза разбора (по одному вопросу).
import { isPackPicture } from '../../lib/packMediaKind'
import { useEffect, useRef, useState } from 'react'
import { mediaUrl, lenClass } from '../../lib/media'
import { gotoAnswers } from '../../lib/gameActions'
import { screenFrom, patchSessionFrom, quietStale, StaleNavError } from '../../lib/navGuard'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { GameState, SprintSettings, Question } from '../../types/quiz'
import { createAudio } from '../../lib/audioSource'
import type { PreviewCtx } from '../../lib/previewState'
import { isForestTheme } from '../../forest/config'
import { TheatreSprintBoard } from '../../theatre/speed/Speed'
import { ForestSprintBoard } from '../../forest/rounds/ForestRounds'
import { serverIso, serverNow } from '../../lib/serverClock'

interface SprintStart {
  key: string
  rev?: number
  pause: number
  due: number
}

// Проектор на паузе размонтирует экран. Храним только местную задержку
// активной вкладки, сам таймер всегда запускается защищённой записью.
let waiting: SprintStart | undefined

function useSprintStart(gs: GameState, delay: number, enabled: boolean) {
  const { game_id, pack_id, phase, round_number, question_index, state_rev, pause_ms } = gs
  const active = enabled && phase === 'question' && !gs.paused_at && !gs.timer_started_at && !gs.reveal
  const [countdown, setCountdown] = useState(delay)
  const mountedStart = useRef<SprintStart>()
  useEffect(() => {
    if (!active) { mountedStart.current = undefined; return }
    const key = JSON.stringify([game_id, pack_id, round_number, question_index, delay])
    const pause = pause_ms ?? 0
    const prior = mountedStart.current ?? waiting
    // Две ревизии подряд означают паузу и продолжение. При повторном
    // входе в раунд с другим состоянием начинаем полную задержку.
    const reuse = prior?.key === key && (
      (prior === mountedStart.current && prior.pause === pause) ||
      (prior.rev != null && state_rev === prior.rev + 2 && pause > prior.pause)
    )
    const due = prior && reuse ? prior.due + pause - prior.pause : Date.now() + delay * 1000
    mountedStart.current = waiting = { key, rev: state_rev, pause, due }
    const from = { game_id, pack_id, phase, round_number, question_index, pause_ms, reveal: false, timer_started_at: null }
    let timer: number
    let cancelled = false
    let sending = false
    const tick = () => {
      clearTimeout(timer)
      if (cancelled || sending) return
      const left = Math.max(0, due - Date.now())
      setCountdown(Math.ceil(left / 1000))
      if (document.hidden) return
      if (left > 0) {
        timer = window.setTimeout(tick, left % 1000 || 1000)
        return
      }
      sending = true
      // Единственная попытка по исходной ревизии. Если за время чтения
      // прошла пауза, новый экран самостоятельно запланирует свой старт.
      void patchSessionFrom(from, {}, 1, async (fresh, patch) => {
        if (cancelled || (state_rev != null && fresh.state_rev !== state_rev)) throw new StaleNavError()
        patch.timer_started_at = serverIso()
      }).catch(error => {
        quietStale(error)
        if (cancelled || error instanceof StaleNavError) return
        sending = false
        timer = window.setTimeout(tick, 1500)
      })
    }
    tick()
    document.addEventListener('visibilitychange', tick)
    return () => {
      cancelled = true
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [active, delay, game_id, pack_id, phase, round_number, question_index, pause_ms, state_rev])
  return countdown
}

export function SprintBoard({ pack, round, gameState, timerNode, preview }: {
  pack: LoadedPack; round: LoadedRound; gameState: GameState
  timerNode: React.ReactNode
  /** Предпросмотр в редакторе: автостарт таймера/музыка/автопереход к
   *  ответам/тикер обратного отсчёта выключены (HANDOFF.md). */
  preview?: PreviewCtx
}) {
  const s = round.settings as SprintSettings
  const startDelay = s.startDelaySec ?? 5
  const afterTimer = s.afterTimerSec ?? 5
  const questions = round.questions.filter(q => !q.hidden)
  const bgMusic = (round.settings as { bg_music?: string }).bg_music ?? pack.settings?.bg_music
  // В баре (игра на бумаге) слайд с вопросами открывает ведущий и сам решает,
  // когда пускать время: он ещё объясняет правила или ждёт, пока раздадут
  // бланки. Отсчёт «через 5 секунд поехали» тут неуместен — старт по кнопке
  // в админке, как и у обычных вопросов.
  const manualStart = pack.settings?.play_mode === 'paper'

  const countdown = useSprintStart(gameState, startDelay, !preview && !manualStart)

  // При каждом опросе приходит новый объект. Снимок для защиты перехода
  // обновляем отдельно, а таймер привязываем к конкретному показу спринта.
  const latest = useRef(gameState)
  useEffect(() => { latest.current = gameState }, [gameState])
  const { game_id, pack_id, round_number, question_index, timer_started_at, pause_ms } = gameState
  const autoReview = !preview && gameState.phase === 'question' && !gameState.paused_at && !gameState.reveal
  const due = autoReview && timer_started_at
    ? Date.parse(timer_started_at) + (round.timer_seconds + afterTimer) * 1000 : null

  useEffect(() => {
    if (due == null || !bgMusic) return
    let cancelled = false
    let timer: number
    let audio: HTMLAudioElement | undefined
    const sync = () => {
      clearTimeout(timer)
      const left = due - serverNow()
      if (document.hidden || left <= 0) {
        audio?.pause()
        return
      }
      if (!audio) {
        audio = createAudio()
        audio.src = mediaUrl(bgMusic)
        audio.loop = true
        audio.volume = .6
      }
      const track = audio
      // play() может завершиться после скрытия, перехода или дедлайна.
      void track.play().then(() => {
        if (cancelled || document.hidden || serverNow() >= due) track.pause()
      }).catch(() => {})
      timer = window.setTimeout(() => track.pause(), left)
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => {
      cancelled = true
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', sync)
      if (audio) { audio.pause(); audio.src = '' }
    }
  }, [due, bgMusic, game_id, pack_id, round_number, question_index, timer_started_at, pause_ms])

  useEffect(() => {
    if (due == null) return
    const from = screenFrom(latest.current)
    let timer: number
    let sent = false
    const schedule = () => {
      clearTimeout(timer)
      if (document.hidden || sent) return
      timer = window.setTimeout(() => {
        if (document.hidden || sent) return
        sent = true
        void gotoAnswers(0, false, from).catch(quietStale)
      }, Math.max(0, due - serverNow()))
    }
    schedule()
    document.addEventListener('visibilitychange', schedule)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [due, game_id, pack_id, round_number, question_index, timer_started_at, pause_ms])

  if (pack.theme === 'theatre') {
    return <TheatreSprintBoard title={round.title_lines.join(' ')} seconds={round.timer_seconds}
      startedAt={preview ? null : gameState.timer_started_at} delay={startDelay}
      countdown={manualStart ? null : countdown}
      questions={questions.map(q => ({ text: q.question_text, img: sprintImg(q) }))} />
  }

  // «Волшебный лес» (проектор): утверждённая поляна с одуванчиком; таймер рисунка — от того же timer_started_at,
  // все эффекты выше (автостарт, музыка, переход к разбору) — общие. В предпросмотре редактора — прежний экран.
  if (!preview && isForestTheme(pack.theme)) {
    return <ForestSprintBoard title={round.title_lines.join(' ')} seconds={round.timer_seconds} startedAt={gameState.timer_started_at}
      countdown={manualStart ? null : countdown}
      questions={questions.map(q => ({ text: q.question_text, img: sprintImg(q) }))} />
  }

  // нечётное число вопросов: первый — «герой» на всю ширину над таймером
  const hero = questions.length % 2 === 1 ? questions[0] : null
  const rest = hero ? questions.slice(1) : questions
  const half = Math.ceil(rest.length / 2)
  return (
    <div className={`sprint-screen${hero ? ' with-hero' : ''}${questions.length > 7 ? ' many' : ''}`}>
      {hero && (
        <div className={`sprint-hero sprint-card${lenClass(hero.question_text).trim()
          ? lenClass(hero.question_text) : ''}`}>
          <span className="sprint-num">1</span>
          <div className="sprint-text">{hero.question_text}</div>
        </div>
      )}
      <div className="host-topbar sprint-topbar">
        <span className="qnum">{round.title_lines.join(' ')}</span>
      </div>
      <div className="sprint-col">
        {rest.slice(0, half).map((q, i) => <SprintCard key={q.id} n={(hero ? 2 : 1) + i} q={q} />)}
      </div>
      <div className="sprint-center">
        {gameState.timer_started_at
          ? <div className="sprint-timer">{timerNode}</div>
          : <div className="sprint-pre">
              {/* в баре цифры обратного отсчёта нет: время пускает ведущий,
                  и «0» на экране висел бы неизвестно сколько */}
              {!manualStart && <div className="sprint-pre-num">{countdown}</div>}
              <div className="mono-tag">ЧИТАЕМ ВОПРОСЫ</div></div>}
      </div>
      <div className="sprint-col">
        {rest.slice(half).map((q, i) => <SprintCard key={q.id} n={(hero ? 2 : 1) + half + i} q={q} />)}
      </div>
    </div>
  )
}

/** Картинка вопроса на слайде — первая не-звуковая из медиа вопроса (та же выборка, что у карточки). */
function sprintImg(q: Question): string | undefined {
  const img = (q.media.question ?? []).find(isPackPicture)
  return img ? mediaUrl(img) : undefined
}

function SprintCard({ n, q }: { n: number; q: Question }) {
  const img = (q.media.question ?? []).find(isPackPicture)
  return (
    <div className="sprint-card">
      <span className="sprint-num">{n}</span>
      <div className="sprint-text">{q.question_text}</div>
      {img && <img src={mediaUrl(img)} alt="" className="sprint-img" />}
    </div>
  )
}
