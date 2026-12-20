// ═══ «120 СЕКУНД»: все вопросы на одном слайде ═══
// Поток: слайд → пауза startDelaySec → таймер + фоновая музыка →
// таймер вышел → пауза afterTimerSec → фаза разбора (по одному вопросу).
import { isPackPicture } from '../../lib/packMediaKind'
import { useEffect, useState } from 'react'
import { mediaUrl, lenClass } from '../../lib/media'
import { startTimer, gotoAnswers } from '../../lib/gameActions'
import { navFrom, quietStale } from '../../lib/navGuard'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { GameState, SprintSettings, Question } from '../../types/quiz'
import { createAudio } from '../../lib/audioSource'
import type { PreviewCtx } from '../../lib/previewState'
import { isForestTheme } from '../../forest/config'
import { TheatreSprintBoard } from '../../theatre/speed/Speed'
import { ForestSprintBoard } from '../../forest/rounds/ForestRounds'
import { serverNow } from '../../lib/serverClock'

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

  useEffect(() => {
    if (preview || manualStart || gameState.timer_started_at || document.hidden) return
    const t = setTimeout(() => { void startTimer() }, startDelay * 1000)
    return () => clearTimeout(t)
  }, [preview, gameState.timer_started_at, manualStart])

  useEffect(() => {
    if (preview || !gameState.timer_started_at || !bgMusic || document.hidden) return
    let cancelled = false
    const a = createAudio(); a.src = mediaUrl(bgMusic)
    a.loop = true; a.volume = .6
    // play() асинхронный: пауза до его старта ничего не делает, а трек всё
    // равно заиграет — уже поверх экрана разбора (та же гонка, что и с
    // озвучкой вопроса, см. HostScreen.tsx/QuestionAudio).
    a.play().then(() => {
      if (cancelled) { try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
    }).catch(() => {})
    return () => { cancelled = true; try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
  }, [preview, gameState.timer_started_at, bgMusic])

  useEffect(() => {
    if (preview || !gameState.timer_started_at || document.hidden) return
    const endsAt = new Date(gameState.timer_started_at).getTime() + round.timer_seconds * 1000
    const ms = endsAt - serverNow() + afterTimer * 1000
    // 9.78: только если игра всё ещё на спринте — таймер мог пережить уход с пульта
    const from = navFrom(gameState)
    const t = setTimeout(() => { void gotoAnswers(0, false, from).catch(quietStale) }, Math.max(0, ms))
    return () => clearTimeout(t)
  }, [preview, gameState.timer_started_at])

  const [countdown, setCountdown] = useState(startDelay)
  useEffect(() => {
    if (preview || manualStart || gameState.timer_started_at) return
    const t = setInterval(() => setCountdown(c => Math.max(0, c - 1)), 1000)
    return () => clearInterval(t)
  }, [preview, gameState.timer_started_at, manualStart])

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
