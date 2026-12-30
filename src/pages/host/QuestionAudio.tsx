import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { questionMediaStart } from '../../lib/questionMedia'
import { createAudio, stopAllAudio } from '../../lib/audioSource'
import { watchStalls } from '../../lib/audioStall'
import { quietStale } from '../../lib/navGuard'
import { startTimer } from '../../lib/gameActions'
import { mediaUrl } from '../../lib/media'
import { updateMelody } from '../../lib/melodyActions'
import { isPackAudioVideo, isQuestionAudio } from '../../lib/packMediaKind'
import { playReversedQuestionAudio } from '../../lib/reversePlay'
import type { LoadedPack } from '../../lib/roundMeta'
import { serverNow } from '../../lib/serverClock'
import { voiceSrc, fallbackToStream, loadFailedFromMemory } from '../../lib/voicePreload'

/** «Наоборот» (10.88): звук вопроса задом наперёд — развёрнутая копия, при неудаче тишина (оригинал НЕ играет);
 *  итог пишется в melody.reverse, пульт показывает пометку. Таймер от подготовки звука не зависит. */
function startReversedOwn(qid: string, ownAudio: string,
  isCancelled: () => boolean, onAudio: (a: HTMLAudioElement) => void) {
  void playReversedQuestionAudio({
    path: ownAudio, src: voiceSrc(ownAudio), isCancelled, onAudio,
    report: r => {
      const next = r.state === 'ok' ? { qid, state: 'ok' as const } : { qid, state: 'failed' as const, reason: r.reason }
      // «ок» пишем только поверх старой пометки об ошибке (лишних записей на каждый вопрос не плодим)
      void updateMelody(null, cur => {
        const have = cur.reverse
        if (r.state === 'ok' && !(have && have.state === 'failed')) return null
        return have && have.qid === next.qid && have.state === next.state && have.reason === (next as { reason?: string }).reason
          ? null : { ...cur, reverse: next }
      }).catch(() => {})
    },
  })
}

function release(audio: HTMLAudioElement | null) {
  if (!audio) return
  audio.onended = null
  audio.onerror = null
  audio.pause()
  audio.removeAttribute('src')
  audio.load()
}

/** HostScreen монтирует новый экземпляр для каждой игры, раунда, вопроса и режима.
 * Уже идущий при подключении таймер не должен перезапускать озвучку. */
export function QuestionAudio({ q, round, timerRunning, revealed = false, pack, startedAt, seconds, manual = false, gameId, roundNumber, questionIndex, onCountdown }: {
  /** Для доски с собственным общим дедлайном. Тот же вызов используется при повторе. */
  onCountdown?: () => Promise<void>
  revealed?: boolean
  startedAt?: string | null
  seconds?: number
  q: LoadedPack['rounds'][number]['questions'][number]
  round: LoadedPack['rounds'][number]
  timerRunning: boolean
  pack?: LoadedPack
  /** игра на бумаге: ничего не звучит и время не идёт, пока ведущий не
   *  нажмёт «ЗАПУСТИТЬ» в админке — он сначала читает вопрос залу вслух */
  manual?: boolean
  gameId?: string
  roundNumber?: number
  questionIndex: number
}) {
  const hasOwnAV = (q.media.question ?? []).some(isPackAudioVideo)
  const voiceRef = useRef<HTMLAudioElement | null>(null)
  // При входе на уже показанный ответ отсчёта может не быть вовсе.
  const [restoring] = useState(timerRunning || revealed)
  const [resumeFrom] = useState(() => !revealed && timerRunning && startedAt
    ? questionMediaStart(startedAt, seconds ?? round.timer_seconds ?? 60) : null)
  const waitForHost = manual && !hasOwnAV
  // Получение собственного timer_started_at не должно оборвать трек.
  const own = q.media.question?.find(isQuestionAudio)
  const resume = !!own && resumeFrom != null
  const enabled = restoring ? resume : !waitForHost || timerRunning
  const voice = resume ? undefined : q.media.voice
  const reverse = !!q.media.reverse

  // В «Театре» видео стоит до effectsSlot. Останавливаем старые плееры
  // до любых эффектов play(), иначе сбросим и только что открытый ролик.
  useLayoutEffect(() => { stopAllAudio() }, [q.id])

  useEffect(() => {
    if (!enabled) return
    let cancelled = false
    let started = false
    let track: HTMLAudioElement | null = null
    let unwatch: (() => void) | undefined

    function attach(a: HTMLAudioElement) {
      track = a
      if (resumeFrom != null) a.currentTime = resumeFrom
    }

    function runQuestion() {
      // Ошибка элемента и отказ play() могут прийти для одной озвучки.
      if (cancelled || started) return
      started = true
      // На доске звук вопроса запустится по подтверждённому времени, как и видео.
      if (onCountdown && !restoring) {
        void onCountdown().catch(quietStale)
        return
      }
      if (own && reverse) {
        startReversedOwn(q.id, own, () => cancelled, attach)
      } else if (own) {
        const a = createAudio()
        a.src = voiceSrc(own)
        attach(a)
        void a.play().then(() => { if (cancelled) release(a) }).catch(() => {})
      }
      if (!waitForHost && !restoring) {
        void startTimer(gameId && roundNumber != null
          ? { gameId, roundNumber, questionIndex, questionRef: `q-${q.id}` } : undefined).catch(quietStale)
      }
    }

    if (voice) {
      const v = createAudio()
      voiceRef.current = v
      v.src = voiceSrc(voice)
      unwatch = watchStalls(v, 'озвучка вопроса')
      v.onended = runQuestion
      v.onerror = () => { if (!cancelled && !fallbackToStream(v, voice)) runQuestion() }
      const wasBlob = v.src.startsWith('blob:')
      void v.play().then(() => {
        if (cancelled) release(v)
      }).catch(e => { if (!cancelled && !loadFailedFromMemory(v, e, wasBlob)) runQuestion() })
    } else {
      runQuestion()
    }

    // Очистка нужна и без озвучки, включая отложенную подготовку «Наоборот».
    return () => {
      cancelled = true
      unwatch?.()
      release(voiceRef.current)
      voiceRef.current = null
      release(track)
    }
  }, [enabled, waitForHost, restoring, resumeFrom, voice, own, reverse, q.id, gameId, roundNumber, questionIndex, onCountdown])

  // ── Страховка: таймер обязан пойти ──
  // Запрос на старт мог не дойти (у команд и проектора связь рвётся), а
  // повторить его было некому: эффект выше срабатывает один раз на вопрос.
  // Здесь проверяем результат и повторяем попытку, пока таймер не пошёл.
  useEffect(() => {
    if (timerRunning || revealed) return
    // В баре таймер запускает ведущий — страховке тут делать нечего,
    // иначе она сама пустит время через две секунды после показа вопроса.
    if (manual) return
    // Пока озвучка РЕАЛЬНО играет — не вмешиваемся, сколько бы она ни длилась.
    // Фиксированный лимит был ошибкой: озвучки длиннее его обрывались таймером.
    const t = setInterval(() => {
      if (timerRunning) return
      const v = voiceRef.current
      const voicePlaying = !!v && !v.paused && !v.ended
      if (voicePlaying) return          // ждём дальше, время не идёт
      void (onCountdown ? onCountdown() : startTimer(gameId && roundNumber != null
        ? { gameId, roundNumber, questionIndex, questionRef: `q-${q.id}` } : undefined)).catch(quietStale)
    }, 2000)
    return () => clearInterval(t)
  }, [q.id, timerRunning, revealed, manual, gameId, roundNumber, questionIndex, onCountdown])

  // фоновая музыка раунда, пока тикает таймер
  const background = useRef<HTMLAudioElement | null>(null)
  const bg = (round.settings as { bg_music?: string }).bg_music ?? pack?.settings?.bg_music
  useEffect(() => {
    if (!timerRunning || !bg || hasOwnAV || own || (restoring && resumeFrom == null)) return
    let cancelled = false
    const a = createAudio(); a.src = mediaUrl(bg)
    a.loop = true; a.volume = 0.6
    // Фон бывает короче вопроса. Восстанавливаем позицию внутри его цикла.
    if (resumeFrom != null && resumeFrom > 0) {
      a.onloadedmetadata = () => {
        a.onloadedmetadata = null
        if (!cancelled && Number.isFinite(a.duration) && a.duration > 0) a.currentTime = resumeFrom % a.duration
      }
    }
    // play() асинхронный — та же гонка, что и с озвучкой вопроса: пауза до
    // реального старта ничего не делает, и трек всё равно заиграет уже над
    // следующим вопросом.
    a.play().then(() => {
      if (cancelled) { try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
    }).catch(() => {})
    background.current = a
    return () => {
      cancelled = true
      a.onloadedmetadata = null
      background.current = null
      try { a.pause(); a.src = '' } catch { /* уже мёртв */ }
    }
  }, [timerRunning, q.id, bg, hasOwnAV, own, restoring, resumeFrom])

  // Сдвиг отсчёта с пульта меняет момент затухания без перезапуска трека.
  useEffect(() => {
    const a = background.current
    if (!a) return
    // по истечении таймера музыка играет ЕЩЁ 3 СЕК и мягко глохнет
    let fade: number | undefined
    const total = (seconds ?? round.timer_seconds ?? 60) * 1000
    const msLeft = startedAt ? total - (serverNow() - new Date(startedAt).getTime()) : total
    const stop = window.setTimeout(() => {
      fade = window.setInterval(() => {
        a.volume = Math.max(0, a.volume - 0.1)
        if (a.volume <= 0.01) { if (fade) clearInterval(fade); a.pause() }
      }, 80)
    }, Math.max(0, msLeft) + 3000)
    return () => {
      clearTimeout(stop); if (fade) clearInterval(fade)
    }
  }, [timerRunning, q.id, startedAt, seconds, round.timer_seconds, bg, hasOwnAV, own])

  return null
}
