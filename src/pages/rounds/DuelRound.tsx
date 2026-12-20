// ═══ «ДУЭЛЬ МЕЛОДИЙ»: экран проектора (10.127, этап 3, HANDOFF §3hd) ═══
// Макет утверждён ведущим: docs-dev/plans/2026-12-07-melody-duel-mockup.html. Экран ничего не объясняет текстом: состояние —
// цветом, анимацией и значками (баннер темы, две карточки по бокам циферблата, циферблат-секундомер, шкала отрывка).
// Состояние — `melody.duel` (читать только через `duelOf`), модель экрана — `lib/duelView.ts`, запись — ТОЛЬКО через `lib/duelActions.ts`
// (CAS). Проектор пишет: создание состояния (раз), разбор ставок с телефонов, переход «отрывок отыгран → приём ответа» (вместе с точкой
// старта), «Пас» по истёкшему времени без ответа, кнопки ведущего «дальше». Ввод ставок и ✓/✗ — пульт (`pages/admin/DuelControls.tsx`, этап 4), не здесь.
import { HostActions } from '../../components/screens/ProjectorControls'
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Duel } from '../../theatre/special/Duel'
import { loudStartFor, watchTracks } from '../../lib/loudAnalysis'
import { preloadAudioAll } from '../../lib/audioSource'
import { playShared, unlockAudio } from '../../lib/sharedAudio'
import { mediaUrl } from '../../lib/media'
import { room } from '../../lib/transport'
import { serverNow } from '../../lib/serverClock'
import { useAudioUnlock } from '../../components/AudioGate'
import { useAnswers } from '../../hooks/useAnswers'
import { useTeams } from '../../hooks/useTeams'
import { useFitText } from '../../hooks/useFitText'
import { useEnsureDuelSeed } from '../../hooks/useEnsureDuelSeed'
import { useDuelAutoJudge } from '../../hooks/useDuelAutoJudge'
import { TeamMark } from '../../components/TeamMark'
import { duelOf, duelRowRef, duelSettingsOf, type DuelScope } from '../../lib/duel'
import { answerLeft, duelAnswerText, duelTrackOf, duelView, type DuelTeamView, type DuelView } from '../../lib/duelView'
import {
  duelScopeOf as scopeOfState, duelSnippetDoneAt, finishDuelRound, foldPhoneBids, openDuelBids, openNextMatch, passDuel,
} from '../../lib/duelActions'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { PreviewCtx } from '../../lib/previewState'
import type { Answer, GameState, Team } from '../../types/quiz'

/** После дедлайна ответа ждём ещё столько: ответ, отправленный в последнюю секунду, доезжает по опросу (~2 с). */
const ANSWER_GRACE_MS = 6000   // запас на опрос и на письмо с телефона, отправленное на последней секунде (10.132)
const WAVE = Array.from({ length: 60 }, (_, i) => 18 + Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)) * 80)

const arc = (a0: number, a1: number, r: number) => {
  const pt = (a: number) => { const t = a * Math.PI / 180; return [50 + r * Math.sin(t), 50 - r * Math.cos(t)] }
  const [x0, y0] = pt(a0), [x1, y1] = pt(a1)
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`
}
/** Дуга внешнего кольца команды `i` из `n`: пара — левая/правая половины (как в макете), тройка — трети. */
const ringArc = (i: number, n: number) => (n === 2
  ? (i === 0 ? arc(182, 358, 48.5) : arc(2, 178, 48.5))
  : arc(180 + i * 120 + 2, 180 + (i + 1) * 120 - 2, 48.5))

function ResIcon({ kind }: { kind: 'ok' | 'bad' }) {
  const c = kind === 'ok' ? 'var(--ok)' : 'var(--danger)'
  return (
    <svg className={`dl-res ${kind}`} viewBox="0 0 24 24" aria-label={kind === 'ok' ? 'угадала' : 'не угадала'} role="img">
      <circle cx="12" cy="12" r="10.5" fill="none" stroke={c} strokeWidth="1.6" />
      {kind === 'ok'
        ? <path d="M6.8 12.6l3.6 3.6 7-7.4" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M8 8l8 8M16 8l-8 8" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" />}
    </svg>
  )
}

function Swords() {
  return (
    <svg className="dl-swords" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 19L18.5 5.5M19 19L5.5 5.5M4 15.5l4.5 4.5M20 15.5L15.5 20M3.5 7.5L7.5 3.5M16.5 3.5l4 4" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

/** Карточка команды. Имя вписывается замером (`useFitText`): родитель — фиксированная по высоте коробка. */
function DuelCard({ t, team, slot, cardRef, popKey }: {
  t: DuelTeamView; team: Team | undefined; slot: number
  cardRef: (el: HTMLDivElement | null) => void; popKey: number
}) {
  const name = team?.name ?? '—'
  const fit = useFitText<HTMLDivElement>([name])
  const bidChip = t.thinking
    ? <span className="dl-chip q"><b>?</b> с{t.was != null && <s className="dl-was">{t.was}</s>}</span>
    : t.bid != null ? <span className="dl-chip"><b>{t.bid}</b> с</span>
      : t.passed ? <span className="dl-chip pass">пас</span> : <span className="dl-dash">—</span>
  return (
    <div ref={cardRef} className={`dl-card${t.thinking ? ' wait' : ''}${t.on || t.thinking || t.res === 'ok' ? ' on' : ''}${t.dim ? ' dim' : ''}`}
      data-slot={slot} data-team={t.id} style={{ '--c': team?.color || 'var(--accent2)' } as CSSProperties}>
      <TeamMark icon={team?.icon} color={team?.color} className="dl-mark" />
      <div className="dl-nm-box"><div ref={fit} className="dl-nm">{name}</div></div>
      <div className={`dl-pts${popKey ? ' pop' : ''}`} key={popKey}><b>{t.pts}</b> <span>баллов</span></div>
      <div className="dl-brow">{bidChip}{t.res && <ResIcon kind={t.res} />}</div>
    </div>
  )
}

/** Тема мелодии и ответ на разборе — тексты, влезающие замером. */
function FitBox({ className, text, deps }: { className: string; text: string; deps?: unknown[] }) {
  const ref = useFitText<HTMLDivElement>([text, ...(deps ?? [])])
  return <div className={`${className}-box`}><div ref={ref} className={className}>{text}</div></div>
}

/** `preview` — предпросмотр редактора (HANDOFF §3hd, этап 6): тот же экран на подставном состоянии, фиктивные команды; ни звука, ни записи,
 *  ни опроса базы — каждый эффект ниже, который что-то пишет или играет, начинается с `if (preview) return`. */
export function DuelBoard({ pack, round, gameState, preview }: { pack: LoadedPack; round: LoadedRound; gameState: GameState; preview?: PreviewCtx }) {
  const theatre = pack.theme === 'theatre'
  const scope: DuelScope = scopeOfState(gameState)
  const d = duelOf(gameState.melody, scope)
  const paper = pack.settings?.play_mode === 'paper'
  const st = duelSettingsOf(round.settings, d?.over, paper)    // с переопределением на игре (пульт, стадия темы)
  const liveTeams = useTeams(preview ? null : gameState.game_id)
  const liveAnswers = useAnswers(preview ? null : gameState.game_id, gameState.round_number)
  const teams = preview ? preview.teams : liveTeams
  const answers = preview ? preview.answers : liveAnswers
  const stage = d?.stage
  const q = d && d.track >= 0 ? round.questions[d.track] : undefined
  const url = q?.media.question?.[0] ? mediaUrl(q.media.question[0]) : null

  const gsRef = useRef(gameState); gsRef.current = gameState
  const answersRef = useRef<Answer[]>(answers); answersRef.current = answers
  useAudioUnlock()
  useEnsureDuelSeed({ pack, gameState, teams, enabled: !preview })
  // автопроверка ответа (запасной путь — пульт, с задержкой); на бумаге и при выключенной настройке — только ✓/✗ ведущего
  useDuelAutoJudge({ gameState, settings: st, track: q ? duelTrackOf(q) : undefined, answers, enabled: !preview && !paper && !!st.autoJudge, who: 'projector', readOnly: !!preview })

  // вкладка проектора вернулась из фона: эффекты со звуком/таймерами молчат на скрытой вкладке — перезапускаем их
  const [vis, setVis] = useState(0)
  useEffect(() => {
    const on = () => { if (!document.hidden) setVis(v => v + 1) }
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])

  const [now, setNow] = useState(serverNow())
  useEffect(() => { const t = setInterval(() => setNow(serverNow()), 250); return () => clearInterval(t) }, [])

  // ── все треки раунда — в память при входе; анализ громкости — в фоне (как в «Угадай мелодии») ──
  const trackUrls = round.questions.map(x => x.media.question?.[0]).filter((a): a is string => !!a).map(mediaUrl)
  const trackSig = trackUrls.join('|')
  useEffect(() => {
    if (preview || trackUrls.length === 0) return
    const stopWatch = watchTracks(trackUrls)
    const stopLoad = preloadAudioAll(trackUrls, () => {})
    return () => { stopWatch(); stopLoad() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackSig])

  // ── отрывок: играет проектор (listen — победитель торга `win.sec` с, listen2 — вторая команда с ТОЙ ЖЕ точки) ──
  const [snip, setSnip] = useState<{ key: string; sec: number; until: number } | null>(null)
  const loudPick = useRef<{ key: string; start: number } | null>(null)
  const playKey = d && (stage === 'listen' || stage === 'listen2') ? `${d.track}-${stage}-${d.turn ?? 0}` : ''
  useEffect(() => {
    if (preview || !d || !playKey) return
    if (document.hidden) return                      // вернётся вкладка — `vis` перезапустит эффект
    const second = stage === 'listen2'
    const sec = second ? st.secondListenSec : (d.win?.sec ?? 1)
    // точка старта выбирается ОДИН раз: уже записана (перезагрузка/второй экран) — берём её; иначе случайная среди звучащих участков
    let requested = d.startSec
    if (requested == null) {
      if (!loudPick.current || loudPick.current.key !== playKey) {
        loudPick.current = { key: playKey, start: (url ? loudStartFor(url, st.maxBidSec) : null) ?? Math.floor(Math.random() * 30) }
      }
      requested = loudPick.current.start
    }
    // нет файла у трека (пустое аудио) — отрывок «отыгран» без звука через короткую паузу, а не зависание на `listen` (10.132)
    const h = url ? playShared(url, { startAt: requested, keepTail: second ? (d.win?.sec ?? sec) : sec }) : null   // вторая — с ТОЙ ЖЕ точки: тот же `keepTail`, что у первой
    let finalStart = requested
    let advanced = false
    let started = false
    let stopT: number | undefined
    let cancelled = false
    let retryT: number | undefined
    // запись «отрывок отыгран» повторяется с отступом, пока стадия не сменилась: сетевой сбой не должен оставлять матч в `listen` навсегда
    const finish = () => {
      if (advanced) return
      advanced = true
      h?.stop()
      const attempt = (n: number) => {
        if (cancelled) return
        const deadline = new Date(serverNow() + st.answerSec * 1000).toISOString()
        duelSnippetDoneAt(gsRef.current, deadline, second ? undefined : finalStart)
          .then(r => { if (r.status === 'conflict' && n < 30) retryT = window.setTimeout(() => attempt(n + 1), 2000) })
          .catch(() => { if (n < 30) retryT = window.setTimeout(() => attempt(n + 1), 2000) })
      }
      attempt(0)
    }
    if (!h) {
      const t = window.setTimeout(finish, 1500)
      return () => { cancelled = true; clearTimeout(t); clearTimeout(retryT); setSnip(null) }
    }
    void h.result.then(r => { if (r.ok && r.startAt != null) finalStart = r.startAt })
    // секунды считаются от РЕАЛЬНОГО начала звука; повторный `playing` (докачка) отсчёт не перезапускает
    const offPlaying = h.on('playing', () => {
      if (started) return
      started = true
      setSnip({ key: playKey, sec, until: serverNow() + sec * 1000 })
      stopT = window.setTimeout(finish, sec * 1000)
      clearTimeout(guard)
    })
    // страховка: звук так и не пошёл (нет файла, автоплей запрещён) — не зависаем; метаданные файла ждутся до 6 с
    const guard = window.setTimeout(finish, (sec + 8) * 1000)
    return () => {
      cancelled = true
      clearTimeout(retryT)
      clearTimeout(guard)
      if (stopT) clearTimeout(stopT)
      offPlaying()
      h.stop()                                       // КОНКРЕТНОЙ операции, а не глобальный stopShared (CLAUDE.md §5)
      setSnip(null)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playKey, url, vis])

  // ── время на ответ вышло, а ответа нет — ход уходит сам (ответ есть — судит ведущий/автомат, этап 4) ──
  // На бумаге (этап 7) ответа в базе не бывает вовсе: команда отвечает вслух, и решает ведущий (✓/✗ на пульте), а не часы —
  // автопас закрыл бы ход под рукой у ведущего, пока он слушает. Таймер просто доходит до нуля.
  const answerKey = d && (stage === 'answering' || stage === 'answering2') ? `${d.track}-${stage}-${d.turn ?? 0}-${d.deadline}` : ''
  useEffect(() => {
    if (preview || paper || !d || !answerKey || !d.deadline || document.hidden) return
    const dl = new Date(d.deadline).getTime()
    let cancelled = false
    let retryT: number | undefined
    // перед «Пасом» строка ответа ПЕРЕЧИТЫВАЕТСЯ с сервера (опрос отстаёт), а сбой записи повторяется, пока ход не ушёл
    const attempt = async (n: number) => {
      if (cancelled) return
      const gs = gsRef.current
      const cur = duelOf(gs.melody, scopeOfState(gs))
      const team = cur?.order?.[cur.turn ?? 0]
      const ref = duelRowRef(gs.round_number, cur?.track ?? -1)
      let rows = answersRef.current
      try { rows = await room.listAnswers(gs.game_id, gs.round_number) } catch { /* остаёмся на опросе */ }
      const mine = rows.find(a => a.team_id === team && a.question_ref === ref)
      if (mine?.is_correct != null || mine?.answer_text?.trim()) return
      try { await passDuel(gs) } catch (e) {
        // «кнопка устарела» = ход уже ушёл (не ошибка); сеть — повторяем
        if (!(e instanceof Error && /устарела|перешёл/.test(e.message)) && n < 20 && !cancelled) retryT = window.setTimeout(() => void attempt(n + 1), 2500)
      }
    }
    const t = window.setTimeout(() => void attempt(0), Math.max(0, dl + ANSWER_GRACE_MS - serverNow()))
    return () => { cancelled = true; clearTimeout(t); clearTimeout(retryT) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answerKey, vis])

  // ── ставки с телефонов (режим «с телефонов»): применяются по очереди хода, повтор ничего не пишет ──
  const bidSig = answers.filter(a => a.question_ref.endsWith('-bid')).map(a => `${a.team_id}:${a.answer_text}`).join('|')
  useEffect(() => {
    if (preview || !d || st.bidMode !== 'phones' || stage !== 'bidding' || paper) return
    void foldPhoneBids(gsRef.current, answersRef.current, st.maxBidSec).catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, d?.track, d?.bids.length, bidSig])

  // ── разбор: монета (сжатие циферблата → дуга в карточку победителя → счёт ++). Перезагрузка посреди разбора — без анимации ──
  const stageRef = useRef<HTMLDivElement | null>(null)
  const dialRef = useRef<HTMLDivElement | null>(null)
  const coinRef = useRef<HTMLDivElement | null>(null)
  const cardEls = useRef<Record<string, HTMLDivElement | null>>({})
  const prevSeen = useRef<{ stage?: string; track?: number } | null>(null)
  const [rs, setRs] = useState(3)                     // 0 циферблат, 1 сжатие+монета, 2 полёт, 3 долетела
  const [popKey, setPopKey] = useState(0)
  const winnerNow = d && stage === 'result' ? duelView(d, st).winner : null
  useEffect(() => {
    if (!d) return
    const was = prevSeen.current
    prevSeen.current = { stage, track: d.track }
    if (stage !== 'result') { setRs(3); setPopKey(0); return }
    const animate = !theatre && !!was && was.stage !== 'result' && !!winnerNow && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!animate) { setRs(3); return }
    setRs(0)
    const timers: number[] = []
    let anim: Animation | undefined
    timers.push(window.setTimeout(() => setRs(1), 1100))
    timers.push(window.setTimeout(() => {
      setRs(2)
      const coin = coinRef.current, card = winnerNow ? cardEls.current[winnerNow] : null
      if (coin && card) {
        const a = coin.getBoundingClientRect(), b = card.getBoundingClientRect()
        const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2)
        const lift = Math.min(a.width * 2.2, Math.abs(dx) * 0.4 + 40)
        anim = coin.animate([
          { transform: 'translate(0,0) scale(1)', offset: 0 },
          { transform: `translate(${dx * 0.5}px,${dy * 0.5 - lift}px) scale(1.15)`, offset: 0.5 },
          { transform: `translate(${dx}px,${dy}px) scale(.45)`, offset: 1 },
        ], { duration: 1000, easing: 'cubic-bezier(.45,0,.75,.6)', fill: 'forwards' })
      }
    }, 1900))
    timers.push(window.setTimeout(() => { setRs(3); setPopKey(k => k + 1) }, 2900))
    return () => { timers.forEach(clearTimeout); anim?.cancel() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, d?.track])

  const view: DuelView | null = useMemo(() => (d ? duelView(d, st, stage === 'result' && rs < 3) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [d, st.maxBidSec, st.secondListenSec, rs])

  // кольцо «время на ответ»: анимация стартует с нужного места (отрицательная задержка) и больше не пересчитывается тиками
  const ringAnim = useMemo(() => {
    if (!d?.deadline || (stage !== 'answering' && stage !== 'answering2')) return null
    const total = st.answerSec
    const { frac } = answerLeft(d.deadline, serverNow(), total)
    return { total, elapsed: Math.max(0, total * (1 - frac)), key: d.deadline }
  }, [d?.deadline, stage, st.answerSec])
  const ans = answerLeft(d?.deadline, now, st.answerSec)

  const click = (fn: () => Promise<void>) => { void fn().catch(err => console.warn(err instanceof Error ? err.message : err)) }

  // хуки выше — безусловно (React #310)
  if (!d || !view) return <div className="host-screen grid-bg duel-screen"><div className="duel-board" /></div>

  const n = view.teams.length
  const teamOf = (id: string | null) => teams.find(t => t.id === id)
  const colorOf = (id: string | null) => teamOf(id)?.color || 'var(--accent2)'
  const phase = view.phase
  const holderColor = view.holder ? colorOf(view.holder) : 'var(--muted)'
  const actorColor = view.actor ? colorOf(view.actor) : 'var(--accent2)'
  const showStrip = phase === 'idle' || phase === 'topic' || phase === 'bidding' || phase === 'play' || phase === 'answer'
  const showHand = phase === 'bidding' || phase === 'play' || phase === 'answer'
  const hand = view.hand ?? 0
  const lowPct = (hand / view.segs) * 100
  const thinking = view.teams.find(t => t.thinking)
  const circle = d.schedule[d.circle]
  const answerStr = q ? duelAnswerText(q.answer) : ''
  const dialHidden = phase === 'done' || (phase === 'result' && rs >= 1)
  const ticksStep = Math.max(1, Math.ceil(view.segs / 10))
  const playTurn = snip ? Math.min(1, snip.sec / view.segs) : 0
  const stakeNum = view.num != null ? String(view.num) : ''
  const lastTeams = Object.keys(d.pts)
  const finalRows = lastTeams.map(id => ({ id, pts: d.pts[id] ?? 0 })).sort((a, b) => b.pts - a.pts)

  const snippetLeft = snip?.key === playKey ? Math.min(snip.sec, Math.max(0, Math.ceil((snip.until - now) / 1000))) : view.playSec ?? undefined
  return (
    <div className={theatre ? 'th-special-host' : 'host-screen grid-bg duel-screen'} onPointerDown={preview ? undefined : unlockAudio}>
      {theatre ? <Duel view={view} d={d} teams={teams} topic={q?.question_text ?? ''} answer={answerStr} note={q?.answer_note}
        paper={paper} left={phase === 'answer' ? ans.left : snippetLeft} total={phase === 'answer' ? st.answerSec : view.playSec ?? undefined} />
        : <div className="duel-board">
        <div ref={stageRef} className="duel-stage" data-n={n} data-phase={phase} data-second={view.second ? 1 : 0}>
          <div className="dl-wash a" /><div className="dl-wash b" />
          <div className="dl-top">
            <span>Круг <b>{Math.min(d.circle + 1, d.circles)}</b> из {d.circles}{circle && circle.length > 1 ? <> · пара <b>{Math.min(d.match + 1, circle.length)}</b> из {circle.length}</> : null}</span>
            <span>Угадай мелодию · дуэль</span>
          </div>

          <div className={`dl-ban${phase === 'idle' || phase === 'done' ? ' off' : ''}`}>
            <div className="dl-tag">♪ ТЕМА МЕЛОДИИ</div>
            <FitBox className="dl-theme" text={q?.question_text ?? ''} />
          </div>

          {phase !== 'done' && view.teams.map((t, i) => (
            <DuelCard key={t.id} t={t} team={teamOf(t.id)} slot={i} popKey={rs === 3 && popKey && t.id === view.winner ? popKey : 0}
              cardRef={el => { cardEls.current[t.id] = el }} />
          ))}

          {phase === 'done' && (
            <div className="dl-final" data-n={finalRows.length}>
              {finalRows.map(r => {
                const tm = teamOf(r.id)
                return (
                  <div key={r.id} className="dl-final-row" style={{ '--c': tm?.color || 'var(--accent2)' } as CSSProperties}>
                    <TeamMark icon={tm?.icon} color={tm?.color} className="dl-mark" />
                    <span className="dl-final-nm">{tm?.name ?? '—'}</span>
                    <b className="dl-final-pts">{r.pts}</b>
                  </div>
                )
              })}
            </div>
          )}

          <div ref={dialRef} className={`dl-dial${dialHidden ? ' gone' : ''}`}
            data-think={thinking && phase === 'bidding' ? thinking.id : ''} data-who={phase === 'answer' ? view.actor ?? '' : ''}>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              {Array.from({ length: view.segs }, (_, i) => {
                const a0 = (i * 360) / view.segs, a1 = ((i + 1) * 360) / view.segs, gap = Math.min(2.5, 180 / view.segs / 2)
                const on = i < view.lit
                const color = phase === 'result' ? (view.winner ? colorOf(view.winner) : 'var(--danger)')
                  : phase === 'idle' || phase === 'topic' ? 'color-mix(in srgb, var(--fg) 14%, transparent)' : on ? holderColor : 'color-mix(in srgb, var(--danger) 35%, transparent)'
                return <path key={i} className="dl-seg" d={arc(a0 + gap, a1 - gap, 39)}
                  style={{ stroke: color, opacity: phase === 'answer' ? 0 : phase === 'result' && !view.winner ? 0.5 : 1 }} />
              })}
              <circle cx="50" cy="50" r="39" className="dl-ttrack" style={{ opacity: phase === 'answer' ? 1 : 0 }} />
              {ringAnim && phase === 'answer' && (
                <circle key={ringAnim.key} cx="50" cy="50" r="39" className="dl-tprog" transform="rotate(-90 50 50)"
                  style={{ stroke: ans.left <= 5 ? 'var(--danger)' : actorColor, animationDuration: `${ringAnim.total}s`, animationDelay: `-${ringAnim.elapsed}s` }} />
              )}
              {view.teams.map((t, i) => (
                <path key={t.id} className="dl-ring" d={ringArc(i, n)}
                  style={{ stroke: colorOf(t.id) }} data-on={t.thinking ? 'think' : (view.actor && view.actor !== t.id ? 'dim' : '')} />
              ))}
              {phase === 'play' && snip && (
                <g key={snip.key} className="dl-dg" style={{ ['--turn' as string]: `${playTurn * 360}deg`, animationDuration: `${snip.sec}s` }}>
                  <circle cx="50" cy="11" r="2.6" fill="#fff" />
                </g>
              )}
            </svg>
            <div className="dl-mid">
              {phase === 'answer'
                ? <div className="dl-num" style={{ color: ans.left <= 5 ? 'var(--danger)' : actorColor }}>{ans.left}</div>
                : view.num != null
                  ? <div className="dl-num" key={stakeNum}><span>{stakeNum}</span><small> с</small></div>
                  : phase === 'idle' || phase === 'topic' ? <Swords /> : null}
            </div>
          </div>

          <div ref={coinRef} className="dl-coin" style={{ opacity: phase === 'result' && view.winner && rs >= 1 && rs < 3 ? 1 : 0 }}>+{view.winPts}</div>

          <div className="dl-rev" style={{ opacity: phase === 'result' ? 1 : 0 }}>
            {phase === 'result' && <>
              <div className="dl-tag ok">верный ответ</div>
              <FitBox className="dl-ans" text={answerStr} />
              {q?.answer_note && <div className="dl-note">{q.answer_note}</div>}
            </>}
          </div>

          <div className="dl-strip" style={{ opacity: !showStrip ? 0 : phase === 'answer' ? 0.4 : 1 }}>
            <div className="dl-clip">
              <div className="dl-wave">{WAVE.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
              <div className="dl-zone" style={{ width: thinking && phase === 'bidding' ? `${lowPct}%` : 0,
                background: thinking ? `linear-gradient(90deg, transparent, ${colorOf(thinking.id)})` : 'none' }} />
              <div className="dl-lock" style={{ left: `${lowPct}%`, opacity: showHand ? 1 : 0 }} />
              {phase === 'play' && snip && (
                <div key={`w${snip.key}`} className="dl-wave br" style={{ ['--wc' as string]: holderColor, ['--to' as string]: `${playTurn * 100}%`, animationDuration: `${snip.sec}s` }}>
                  {WAVE.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
                </div>
              )}
            </div>
            {view.teams.map(t => {
              const q2 = t.thinking && phase === 'bidding'
              const v = t.bid
              return (
                <div key={t.id} className={`dl-flag${q2 ? ' q' : ''}`}
                  style={{ left: `${((v ?? 0) / view.segs) * 100}%`, opacity: showHand && phase === 'bidding' && (v != null || q2) ? 0.95 : 0, ['--c' as string]: colorOf(t.id) }}>
                  <em>{q2 ? '?' : v != null && v !== view.hand ? `${v} с` : ''}</em>
                </div>
              )
            })}
            {phase === 'play' && snip && <div key={`h${snip.key}`} className="dl-head" style={{ ['--to' as string]: `${playTurn * 100}%`, animationDuration: `${snip.sec}s` }} />}
            <div className="dl-hand" style={{ left: `${lowPct}%`, opacity: showHand ? 1 : 0, ['--c' as string]: holderColor }}><b>{hand} с</b></div>
          </div>
          <div className="dl-ticks" style={{ opacity: !showStrip ? 0 : phase === 'answer' ? 0.4 : 1 }}>
            {Array.from({ length: view.segs + 1 }, (_, i) => <span key={i} style={{ visibility: i % ticksStep === 0 ? 'visible' : 'hidden' }}>{i}</span>)}
          </div>
        </div>
      </div>}

      {/* Кнопки ведущего: следующий матч / к торгу / завершить раунд. В предпросмотре — те же кнопки, но заморожены (`pv-actions-frozen`) */}
      <HostActions frozen={!!preview}>
        {stage === 'idle' && <button onClick={preview ? undefined : () => click(() => openNextMatch(gameState, undefined, round.questions.length))}>Стартуем!</button>}
        {stage === 'topic' && <button onClick={preview ? undefined : () => click(() => openDuelBids(gameState))}>К торгу →</button>}
        {stage === 'result' && <button onClick={preview ? undefined : () => click(() => openNextMatch(gameState, undefined, round.questions.length))}>Дальше →</button>}
        {stage === 'done' && <button onClick={preview ? undefined : () => click(() => finishDuelRound(gameState, pack))}>Завершить раунд →</button>}
      </HostActions>
    </div>
  )
}
