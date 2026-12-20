import { HostActions } from '../../components/screens/ProjectorControls'
import { Maze as TheatreMaze } from '../../theatre/special/Maze'
// ═══ «ЛАБИРИНТ»: экран проектора (10.136, этап 3, HANDOFF §3he) ═══
// Утверждённый макет: docs-dev/plans/2026-12-09-maze-holo-mockup.html (голографический стол). Концепт: у каждой команды свой лабиринт, зал видит
// только туман вокруг головы и цифры-монеты над дверями; команда выбирает дорогу, дальше всё происходит в модалке (пауза → отрывок → время на
// ответ → вердикт), а на карте остаётся только путь. Экран ничего не объясняет текстом: цвет, свет, движение, значки.
// Состояние — `melody.maze` (читать ТОЛЬКО через `mazeOf`), запись — ТОЛЬКО через `lib/mazeActions.ts` (CAS, повтор при сбое сети), модель — `lib/mazeView.ts`.
// Проектор пишет: сев (`useEnsureMazeSeed`), конец показа карты, свёртку выбора с телефонов, «отрывок пошёл/кончился», «Пас» по истёкшему
// времени, переход к следующему ходу по `nextAt`; автопроверка и починка итогов — `useMazeAutoJudge`. Ввод выбора вслух и ✓/✗ — пульт (этап 4).
// Вне Театра используется классика: сцена обёрнута в `.theme-classic`, модалка получает `theme="classic"`.
// Хореография (рост модалки, нить, раскрытие, «+0,5», медаль) играет только на переходе, увиденном ЭТОЙ вкладкой; перезагрузка показывает состояние сразу.
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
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
import { useModalPresence } from '../../hooks/useModalPresence'
import { useEnsureMazeSeed } from '../../hooks/useEnsureMazeSeed'
import { useMazeAutoJudge } from '../../hooks/useMazeAutoJudge'
import { TeamMark } from '../../components/TeamMark'
import { MazeTable, type MazeFxEvent, type MazeTableHandle } from '../../components/maze/MazeTable'
import { MazeModal } from './maze/MazeModal'
import { duelAnswerText, duelTrackOf } from '../../lib/duelView'
import { mazeMoveRef, mazeOf, mazePickListen, mazeSettingsOf } from '../../lib/maze'
import { buildMaze } from '../../lib/mazeGen'
import { mazeBeaconDoors, mazeDisplayMoves, mazeScreen, mazeViewTeam, mazeVisible } from '../../lib/mazeView'
import {
  finishMazePreview, finishMazeRound, foldPhoneDoor, mazeDeadline, mazeListenDoneAt, mazeScopeOf, openMazeTurn, openMazeTurnQuiet, passMaze,
  startMazeListen, type MazeCtx,
} from '../../lib/mazeActions'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { PreviewCtx } from '../../lib/previewState'
import type { Answer, GameState, Team } from '../../types/quiz'

/** После дедлайна ответа ждём ещё столько: ответ, отправленный в последнюю секунду, доезжает по опросу (~2 с). */
const ANSWER_GRACE_MS = 6000
/** Сколько ✓/✗ висит в модалке, прежде чем она свернётся в цифру и дорога откроется (из 6 с `nextAt`). */
const VERDICT_SHOW_MS = 1700
const SHRINK_MS = 520
const POINTS_FAIL_SAFE_MS = 5200

const fmt = (n: number) => String(Math.round(n * 100) / 100).replace('.', ',')

/** Режим «лёгкий» (план §6): `?lite=1` — всегда, `?lite=0` — никогда; иначе авто — первые 2 с средний кадр > 40 мс. */
function useLite(): boolean {
  const flag = (() => {
    const m = /[?&]lite=(\d)/.exec(window.location.href)
    return m ? m[1] : null
  })()
  const [lite, setLite] = useState(flag === '1')
  useEffect(() => {
    if (flag != null || lite) return
    let raf = 0, n = 0, t0 = 0, cancelled = false
    const tick = (now: number) => {
      if (cancelled) return
      if (document.hidden) { t0 = 0; n = 0; raf = requestAnimationFrame(tick); return }
      if (!t0) t0 = now
      n++
      if (now - t0 >= 2000) { if ((now - t0) / n > 40) setLite(true); return }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelled = true; cancelAnimationFrame(raf) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return lite
}

interface CardV { id: string; pts: number; active: boolean; exited: boolean; place: number | null }
function MazeCard({ c, team, popKey, cardRef, showMedal, finished }: {
  c: CardV; team: Team | undefined; popKey: number; cardRef: (el: HTMLDivElement | null) => void; showMedal: boolean; finished: boolean
}) {
  const name = team?.name ?? '—'
  const fit = useFitText<HTMLDivElement>([name])
  // имя в две строки: числа ряда по центру, а не на базовой линии первой строки (CLAUDE.md, «baseline ряда»)
  const rowRef = useRef<HTMLDivElement>(null)
  const markRef = useRef(() => {})
  markRef.current = () => {
    const n = fit.current, row = rowRef.current
    if (!n || !row) return
    const lh = parseFloat(getComputedStyle(n).lineHeight) || n.offsetHeight
    row.dataset.two = n.offsetHeight > lh * 1.5 ? '1' : '0'
  }
  useLayoutEffect(() => {
    markRef.current()
    void document.fonts?.ready.then(() => markRef.current())
  }, [name])
  useLayoutEffect(() => {
    const on = () => markRef.current()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return (
    <div ref={cardRef} className={`mz-tc${c.active ? ' on' : ''}${!c.active && !finished ? ' dim' : ''}${showMedal ? ' won' : ''}`}
      data-team={c.id} style={{ '--c': team?.color || 'var(--accent2)' } as CSSProperties}>
      <TeamMark icon={team?.icon} color={team?.color} className="mz-mark" />
      <div ref={rowRef} className="mz-tc-line" data-two="0">
        <div className="mz-nm-box"><div ref={fit} className="mz-nm">{name}</div></div>
        <div className={`mz-pts${popKey ? ' pop' : ''}`} key={popKey}><b>{fmt(c.pts)}</b></div>
      </div>
      <div className="mz-medal" aria-hidden="true">{finished && c.place ? c.place : '★'}</div>
    </div>
  )
}

/** `preview` — предпросмотр редактора (этап 6): тот же экран на подставном состоянии; ни звука, ни записи, ни опроса базы —
 *  каждый эффект ниже, который что-то пишет или играет, начинается с `if (preview || …) return`. */
export function MazeBoard({ pack, round, gameState, preview }: { pack: LoadedPack; round: LoadedRound; gameState: GameState; preview?: PreviewCtx }) {
  const theatre = pack.theme === 'theatre'
  const scope = mazeScopeOf(gameState)
  const d = mazeOf(gameState.melody, scope)
  const paper = pack.settings?.play_mode === 'paper'
  const cfg = mazeSettingsOf(round.settings, d?.over, paper)
  const tracks = round.questions.length
  const ctx: MazeCtx = useMemo(() => ({ settings: round.settings, tracks, paper }), [round.settings, tracks, paper])
  const liveTeams = useTeams(preview ? null : gameState.game_id)
  const liveAnswers = useAnswers(preview ? null : gameState.game_id, gameState.round_number)
  const teams = preview ? preview.teams : liveTeams
  const answers = preview ? preview.answers : liveAnswers
  const stage = d?.stage
  const cur = d?.cur
  const q = cur?.track != null ? round.questions[cur.track] : undefined
  const url = q?.media.question?.[0] ? mediaUrl(q.media.question[0]) : null
  const lite = useLite()

  const gsRef = useRef(gameState); gsRef.current = gameState
  const answersRef = useRef<Answer[]>(answers); answersRef.current = answers
  const cfgRef = useRef(cfg); cfgRef.current = cfg
  useAudioUnlock()
  useEnsureMazeSeed({ pack, gameState, teams, enabled: !preview })
  useMazeAutoJudge({ gameState, cfg, ctx, track: q ? duelTrackOf(q) : undefined, answers, enabled: !preview && !paper && !!cfg.autoJudge, who: 'projector', readOnly: !!preview })

  const [vis, setVis] = useState(0)
  useEffect(() => {
    const on = () => { if (!document.hidden) setVis(v => v + 1) }
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])
  const [now, setNow] = useState(serverNow())
  useEffect(() => { const t = setInterval(() => setNow(serverNow()), 250); return () => clearInterval(t) }, [])
  const [live, setLive] = useState(false)
  useEffect(() => { setLive(true) }, [])

  // ── все треки раунда — в память при входе; анализ громкости — в фоне ──
  const trackUrls = round.questions.map(x => x.media.question?.[0]).filter((a): a is string => !!a).map(mediaUrl)
  const trackSig = trackUrls.join('|')
  useEffect(() => {
    if (preview || trackUrls.length === 0) return
    const stopWatch = watchTracks(trackUrls)
    const stopLoad = preloadAudioAll(trackUrls, () => {})
    return () => { stopWatch(); stopLoad() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackSig])

  // ── показ карты: время вышло → туман закрывается, ход команды начинается (повтор при сбое сети) ──
  const previewKey = d && stage === 'preview' && cur?.previewUntil ? `${cur.turn}-${cur.previewUntil}` : ''
  useEffect(() => {
    if (preview || !previewKey || !cur?.previewUntil || document.hidden) return
    const until = new Date(cur.previewUntil).getTime(), turn = cur.turn
    let cancelled = false, retryT: number | undefined
    const attempt = (n: number) => {
      if (cancelled) return
      finishMazePreview(gsRef.current)
        .then(r => {
          // `skipped` при снимке, который всё ещё на показе этого хода, — таймер сработал на мс раньше `previewUntil` или опрос отстал: повтор
          const again = r.status === 'conflict' || (r.status === 'skipped' && mazeOf(gsRef.current.melody, mazeScopeOf(gsRef.current))?.stage === 'preview'
            && mazeOf(gsRef.current.melody, mazeScopeOf(gsRef.current))?.cur?.turn === turn)
          if (again && n < 30) retryT = window.setTimeout(() => attempt(n + 1), r.status === 'skipped' ? 1000 : 2000)
        })
        .catch(() => { if (n < 30) retryT = window.setTimeout(() => attempt(n + 1), 2000) })
    }
    const t = window.setTimeout(() => attempt(0), Math.max(0, until - serverNow()))
    return () => { cancelled = true; clearTimeout(t); clearTimeout(retryT) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [previewKey, vis])

  // ── выбор двери с телефона: строки `…-door` сворачиваются в состояние (повтор ничего не пишет) ──
  const doorSig = answers.filter(a => a.question_ref.endsWith('-door')).map(a => `${a.team_id}:${a.answer_text}`).join('|')
  useEffect(() => {
    if (preview || !d || cfg.chooseMode !== 'phones' || stage !== 'choose' || paper) return
    void foldPhoneDoor(gsRef.current, answersRef.current, ctx).catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, cur?.turn, doorSig])

  // ── отрывок: пауза → (по `pauseUntil`) старт → играет → конец → приём ответа до дедлайна. Играет проектор ──
  // Один эффект на обе стадии (pause и listen): переход pause→listen по опросу не перезапускает звук. Точка старта и длина пишутся ОДИН раз
  // (`startMazeListen`); перезагрузка посреди отрывка берёт их из состояния.
  const soundEnd = useRef<number | undefined>(undefined)
  const inClip = !!d && (stage === 'pause' || stage === 'listen')
  const clipKey = inClip && cur ? `${cur.turn}-${cur.track}` : ''
  useEffect(() => {
    if (preview || !clipKey || document.hidden) return
    let cancelled = false, advanced = false, started = false
    let h: ReturnType<typeof playShared> | null = null
    let stopT: number | undefined, guard: number | undefined, retryT: number | undefined
    let offPlaying = () => {}
    let startSec = 0, listenSec = 0, wrote = false
    const turn0 = cur?.turn
    const finish = () => {
      if (advanced) return
      advanced = true
      h?.stop()
      const attempt = (n: number) => {
        if (cancelled) return
        mazeListenDoneAt(gsRef.current, mazeDeadline(cfgRef.current), wrote ? null : { startSec, listenSec })
          .then(r => {
            // `skipped` не значит «готово»: снимок мог отстать, а запись — отклониться. Пока снимок всё ещё на отрывке ЭТОГО хода — повтор
            const c = mazeOf(gsRef.current.melody, mazeScopeOf(gsRef.current))
            const still = !!c && (c.stage === 'pause' || c.stage === 'listen') && c.cur?.turn === turn0
            if ((r.status === 'conflict' || (r.status === 'skipped' && still)) && n < 30) retryT = window.setTimeout(() => attempt(n + 1), 2000)
          })
          .catch(() => { if (n < 30) retryT = window.setTimeout(() => attempt(n + 1), 2000) })
      }
      attempt(0)
    }
    const go = () => {
      if (cancelled) return
      const cs = mazeOf(gsRef.current.melody, mazeScopeOf(gsRef.current))
      const c = cs?.cur
      if (!cs || !c || (cs.stage !== 'pause' && cs.stage !== 'listen')) return
      listenSec = c.listenSec ?? mazePickListen(cfgRef.current, Math.random)
      startSec = c.startSec ?? ((url ? loudStartFor(url, listenSec) : null) ?? Math.floor(Math.random() * 30))
      wrote = cs.stage === 'listen'
      if (!wrote) {
        const write = (n: number) => {
          if (cancelled) return
          startMazeListen(gsRef.current, startSec, listenSec)
            .then(r => { if (r.status === 'written' || r.status === 'skipped') wrote = true; else if (n < 10) retryT = window.setTimeout(() => write(n + 1), 1500) })
            .catch(() => { if (n < 10) retryT = window.setTimeout(() => write(n + 1), 1500) })
        }
        write(0)
      }
      // нет файла у трека — «отрывок» 1,5 с без звука, а не зависание на `listen`
      h = url ? playShared(url, { startAt: startSec, keepTail: listenSec }) : null
      if (!h) { stopT = window.setTimeout(finish, 1500); return }
      void h.result.then(r => { if (r.ok && r.startAt != null) startSec = r.startAt })
      offPlaying = h.on('playing', () => {
        if (started) return
        started = true
        soundEnd.current = serverNow() + listenSec * 1000
        stopT = window.setTimeout(finish, listenSec * 1000)
        clearTimeout(guard)
      })
      guard = window.setTimeout(finish, (listenSec + 8) * 1000)   // звук так и не пошёл — не зависаем
    }
    const c0 = cur
    const wait = stage === 'pause' && c0?.pauseUntil ? new Date(c0.pauseUntil).getTime() - serverNow() : 0
    const startT = window.setTimeout(go, Math.max(0, wait))
    return () => {
      cancelled = true
      soundEnd.current = undefined
      clearTimeout(startT); clearTimeout(stopT); clearTimeout(guard); clearTimeout(retryT)
      offPlaying()
      h?.stop()                                      // КОНКРЕТНОЙ операции, а не глобальный stopShared (CLAUDE.md §5)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clipKey, vis])

  // ── время на ответ вышло, а ответа нет — ход уходит сам (+6 с запаса). На бумаге часы не решают — решает ведущий ──
  const answerKey = d && stage === 'answering' && cur?.deadline ? `${cur.turn}-${cur.deadline}` : ''
  useEffect(() => {
    if (preview || paper || !d || !answerKey || !cur?.deadline || document.hidden) return
    const dl = new Date(cur.deadline).getTime()
    let cancelled = false, retryT: number | undefined
    const attempt = async (n: number) => {
      if (cancelled) return
      const gs = gsRef.current
      const cs = mazeOf(gs.melody, mazeScopeOf(gs))
      const team = cs?.cur?.team
      const ref = cs?.cur ? mazeMoveRef(gs.round_number, cs.cur.turn) : ''
      let rows = answersRef.current
      try { rows = await room.listAnswers(gs.game_id, gs.round_number) } catch { /* остаёмся на опросе */ }
      const mine = rows.find(a => a.team_id === team && a.question_ref === ref)
      if (mine?.is_correct != null || mine?.answer_text?.trim()) return   // есть ответ — судит автомат/ведущий
      try { await passMaze(gs, mine, ctx) } catch (e) {
        if (!(e instanceof Error && /устарела|перешёл/.test(e.message)) && n < 20 && !cancelled) retryT = window.setTimeout(() => void attempt(n + 1), 2500)
      }
    }
    const t = window.setTimeout(() => void attempt(0), Math.max(0, dl + ANSWER_GRACE_MS - serverNow()))
    return () => { cancelled = true; clearTimeout(t); clearTimeout(retryT) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answerKey, vis])

  // ── вердикт висит до `nextAt`, затем следующий ход (повтор при сбое сети; устаревшая попытка ничего не пишет) ──
  const nextKey = d && stage === 'verdict' && cur?.nextAt ? `${cur.turn}-${cur.nextAt}` : ''
  useEffect(() => {
    if (preview || !nextKey || !cur?.nextAt || document.hidden) return
    const at = new Date(cur.nextAt).getTime()
    let cancelled = false, retryT: number | undefined
    const attempt = (n: number) => {
      if (cancelled) return
      openMazeTurnQuiet(gsRef.current, ctx)
        .then(r => { if (r.status === 'conflict' && n < 30) retryT = window.setTimeout(() => attempt(n + 1), 2000) })
        .catch(() => { if (n < 30) retryT = window.setTimeout(() => attempt(n + 1), 2000) })
    }
    const t = window.setTimeout(() => attempt(0), Math.max(0, at - serverNow()))
    return () => { cancelled = true; clearTimeout(t); clearTimeout(retryT) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nextKey, vis])

  // ── хореография вердикта: ✓/✗ в модалке → модалка сворачивается в цифру → дорога открывается (только если переход увидела эта вкладка) ──
  const verdictTurn = d && stage === 'verdict' && cur ? cur.turn : null
  // на перезагрузке посреди вердикта — сразу «свёрнуто»; в предпросмотре — наоборот: показываем всю хореографию (✓/✗ → дорога), состояния боевого экрана это не меняет
  const [collapsedTurn, setCollapsedTurn] = useState<number | null>(preview ? null : verdictTurn)
  useEffect(() => {
    if (verdictTurn == null || collapsedTurn === verdictTurn) return
    const t = window.setTimeout(() => setCollapsedTurn(verdictTurn), VERDICT_SHOW_MS)
    return () => clearTimeout(t)
  }, [verdictTurn, collapsedTurn])
  const collapsed = verdictTurn != null && collapsedTurn === verdictTurn

  const scr = d ? mazeScreen(d, cfg) : null
  const modalWanted = !!scr?.modal && !collapsed
  const wasOpen = useRef(modalWanted)
  const growOk = useRef(false)
  if (modalWanted !== wasOpen.current) { if (modalWanted) growOk.current = true; wasOpen.current = modalWanted }
  const presence = useModalPresence(modalWanted, growOk.current ? SHRINK_MS : 0)

  // ── карта: чья, что видно ──
  const viewTeam = d ? mazeViewTeam(d) : null
  const hideCur = !!d && stage === 'verdict' && !collapsed
  const moves = d && viewTeam ? mazeDisplayMoves(d, viewTeam, hideCur) : []
  const movesSig = moves.map(m => `${m.turn}${m.outcome}${m.door}`).join(',')
  const teamSeed = d && viewTeam ? d.teamSeeds[viewTeam] ?? 0 : 0
  const maze = useMemo(() => (d && viewTeam ? buildMaze(d.seed, teamSeed, cfg.pathLen) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [d?.seed, teamSeed, cfg.pathLen, viewTeam])
  const mazeKey = d && viewTeam ? `${d.seed}|${teamSeed}|${cfg.pathLen}` : ''
  const mvis = useMemo(() => (maze ? mazeVisible(maze, moves) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [maze, movesSig])
  const mode = stage === 'preview' ? 'preview' : 'play'
  const teamColor = (id: string | null) => teams.find(t => t.id === id)?.color || 'var(--accent2)'
  const color = teamColor(viewTeam)

  const tableRef = useRef<MazeTableHandle | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const cardEls = useRef<Record<string, HTMLDivElement | null>>({})

  // маяки: до выбора — все; с выбором — выбранный ярко, остальные тусклее; после вердикта дорога открывается — маяки гаснут (кроме промаха)
  const bd = maze && viewTeam && d ? mazeBeaconDoors(maze, moves) : null
  const phaseBeacons = stage === 'choose' || stage === 'pause' || stage === 'listen' || stage === 'answering' || (stage === 'verdict' && (!collapsed || scr?.outcome === 'miss'))
  const beacons = bd && phaseBeacons ? bd.doors : null
  const digit = scr?.digit ?? (stage === 'verdict' ? cur?.door ?? null : null)
  const selected = stage === 'choose' || digit == null ? null : (collapsed && scr?.outcome === 'miss' ? null : digit)
  const missDigit = stage === 'verdict' && collapsed && scr?.outcome === 'miss' && cur ? cur.door ?? null : null
  const pulse = missDigit != null && cur ? { digit: missDigit, key: `m${cur.turn}`, kind: 'shake' as const } : null

  // ── очки: «+0,5» не прибавляется, пока дорога не открылась (и не долетела монета) ──
  const holdRef = useRef<{ team: string; amt: number; key: string; medal: boolean } | null>(null)
  const seenVerdict = useRef(verdictTurn)
  const [released, setReleased] = useState<string>('')
  if (verdictTurn != null && verdictTurn !== seenVerdict.current) {
    seenVerdict.current = verdictTurn
    const last = d?.moves[d.moves.length - 1]
    if (live && last && last.ok && cfg.perCorrect > 0) holdRef.current = { team: last.team, amt: cfg.perCorrect, key: `${verdictTurn}`, medal: d?.exits?.[last.team] === last.turn }
  }
  const held = holdRef.current && holdRef.current.key !== released && stage === 'verdict' ? holdRef.current : null
  useEffect(() => {
    if (!held) return
    const k = held.key
    const t = window.setTimeout(() => setReleased(k), POINTS_FAIL_SAFE_MS)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [held?.key])
  const [pop, setPop] = useState<{ team: string; n: number }>({ team: '', n: 0 })
  const land = (team: string, key: string) => { setReleased(key); setPop(p => ({ team, n: p.n + 1 })) }
  const [flash, setFlash] = useState(0)

  /** «+0,5» вылетает из конца тупика и летит в карточку команды (WAAPI, как монета дуэли). */
  const fly = (from: { x: number; y: number } | null, team: string, key: string) => {
    const st = stageRef.current, card = cardEls.current[team]?.querySelector('.mz-pts b') ?? cardEls.current[team]
    if (!st || !card || !from || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { land(team, key); return }
    const sr = st.getBoundingClientRect(), cr = card.getBoundingClientRect()
    const el = document.createElement('div')
    el.className = 'mz-fly'; el.textContent = `+${fmt(cfg.perCorrect)}`
    st.appendChild(el)
    const sx = from.x - sr.left, sy = from.y - sr.top, ex = cr.left - sr.left + cr.width / 2, ey = cr.top - sr.top + cr.height / 2
    const anim = el.animate([
      { transform: `translate(${sx}px,${sy}px) translate(-50%,-50%) scale(.6)`, opacity: 0, offset: 0 },
      { transform: `translate(${sx}px,${sy - sr.width * 0.03}px) translate(-50%,-50%) scale(1.2)`, opacity: 1, offset: 0.25 },
      { transform: `translate(${ex}px,${ey}px) translate(-50%,-50%) scale(.8)`, opacity: 1, offset: 1 },
    ], { duration: 1100, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' })
    anim.onfinish = () => { el.remove(); land(team, key) }
    anim.oncancel = () => el.remove()
  }
  const onFx = (e: MazeFxEvent) => {
    const hk = holdRef.current
    if (e.kind === 'dead') { if (hk) fly(tableRef.current?.cellPoint(e.cell.x, e.cell.y) ?? null, hk.team, hk.key) }
    else if (e.kind === 'forward') { if (hk && !hk.medal) land(hk.team, hk.key) }
    else if (e.kind === 'exit') { setFlash(n => n + 1); if (hk) land(hk.team, hk.key) }
  }

  const click = (fn: () => Promise<void>) => { void fn().catch(err => console.warn(err instanceof Error ? err.message : err)) }

  // хуки выше — безусловно (React #310)
  if (!d || !scr || !maze || !mvis || !viewTeam) return <div className="host-screen grid-bg mz-screen"><div className="mz-board theme-classic" /></div>

  const n = scr.cards.length
  const teamOf = (id: string | null) => teams.find(t => t.id === id)
  const answerStr = q ? duelAnswerText(q.answer) : ''
  const prevRing = (() => {
    if (stage !== 'preview' || !cur?.previewUntil) return null
    const total = Math.max(1, cfg.previewSec)
    const left = Math.min(total, Math.max(0, (new Date(cur.previewUntil).getTime() - serverNow()) / 1000))
    return { total, left, key: cur.previewUntil }
  })()
  const cards: CardV[] = scr.cards.map(c => {
    const hold = held && held.team === c.team ? held.amt : 0
    return { id: c.team, pts: c.pts - hold, active: c.active, exited: c.exited && !(held && held.medal && held.team === c.team), place: c.place }
  })
  const origin = () => (growOk.current && digit != null ? tableRef.current?.beaconOrigin(digit) ?? null : null)
  const modalStage = stage === 'pause' || stage === 'listen' || stage === 'answering' || stage === 'verdict' ? stage : null
  const viewing = teamOf(viewTeam)

  return (
    <div className={theatre ? 'th-special-host' : 'host-screen grid-bg mz-screen'} onPointerDown={preview ? undefined : unlockAudio}>
      {theatre ? <TheatreMaze d={d} cfg={cfg} scr={scr} maze={maze} vis={mvis} viewTeam={viewTeam} teams={teams}
        now={now} answer={answerStr} collapsed={collapsed} soundEnd={soundEnd.current} />
        : <div className="mz-board theme-classic">
        <div ref={stageRef} className="mz-stage" data-n={n} data-phase={stage} data-mode={mode} data-lite={lite ? 1 : 0}>
          <MazeTable key={mazeKey + viewTeam} maze={maze} mazeKey={mazeKey} color={color} vis={mvis} mode={mode}
            beacons={beacons} selected={selected} hideSelected={presence.mounted && selected != null} pulse={pulse}
            animate={live} lite={lite} handle={tableRef} onFx={onFx} />
          <div className="mz-vig" /><div className="mz-scan" />
          {flash > 0 && <div key={flash} className="mz-flash" />}
          {prevRing && (
            <div className="mz-prev" style={{ '--c': color } as CSSProperties}>
              <TeamMark icon={viewing?.icon} color={viewing?.color} className="mz-mark" />
              <span className="mz-prev-nm">{viewing?.name}</span>
              <svg className="mz-prev-ring" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="44" className="mz-rtrack" />
                <circle key={prevRing.key} cx="50" cy="50" r="44" className="mz-rprog"
                  style={{ stroke: color, strokeDasharray: 2 * Math.PI * 44, animationDuration: `${prevRing.total}s`, animationDelay: `-${Math.max(0, prevRing.total - prevRing.left)}s` }} />
              </svg>
            </div>
          )}
          <div className="mz-teams" data-n={n} style={{ opacity: mode === 'preview' ? 0 : 1 }}>
            {cards.map(c => (
              <MazeCard key={c.id} c={c} team={teamOf(c.id)} finished={scr.finished}
                popKey={pop.team === c.id ? pop.n : 0} showMedal={c.exited || (scr.finished && c.place === 1)}
                cardRef={el => { cardEls.current[c.id] = el }} />
            ))}
          </div>
        </div>
      </div>}

      {!theatre && presence.mounted && modalStage && digit != null && (
        <MazeModal stage={modalStage} closing={presence.closing} digit={digit} color={color} name={viewing?.name ?? ''}
          pauseUntil={cur?.pauseUntil} pauseSec={cfg.pauseSec} deadline={cur?.deadline} answerSec={cfg.answerSec}
          outcome={scr.outcome} answer={answerStr} origin={origin} turnKey={`${cur?.turn}`} now={now} paper={paper}
          container={preview ? document.querySelector<HTMLElement>('.pv-backdrop') : null} />
      )}

      {/* Кнопки ведущего: «Старт» (idle), «Завершить раунд» (done). В предпросмотре — те же, но заморожены (`pv-actions-frozen`) */}
      <HostActions frozen={!!preview}>
        {stage === 'idle' && <button onClick={preview ? undefined : () => click(() => openMazeTurn(gameState, ctx))}>Старт →</button>}
        {stage === 'done' && <button onClick={preview ? undefined : () => click(() => finishMazeRound(gameState, pack))}>Завершить раунд →</button>}
      </HostActions>
    </div>
  )
}
