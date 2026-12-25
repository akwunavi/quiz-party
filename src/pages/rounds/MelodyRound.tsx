import { melodyTransition } from '../../lib/melodyTransition'
import { bidSchedule } from '../../lib/liveWindow'
import { useNow } from '../../hooks/useNow'
import { HostActions } from '../../components/screens/ProjectorControls'
import { Board, Wave, useBoardPage } from '../../theatre/boards/Board'
import { Stage } from '../../theatre/Stage'
import { nyNavEnabled } from '../../ny/config'
// ═══ «УГАДАЙ МЕЛОДИЮ»: аукцион секунд ═══
// Состояние — в game_state.melody, единый автомат с ДЕДЛАЙНАМИ (не setTimeout),
// поэтому проектор и телефоны всегда в одной стадии, даже после перезагрузки.
//
// spinning (барабан по плиткам, БЕЗ модалки) → listen (1 сек трека, со
// случайной точки m.startSec — см. lib/melody.ts:melodyPreviewCeiling)
// → bidding (ставки 2–10) → bids (показ, кто играет) → snippet (интервал
// играет С ТОЙ ЖЕ точки m.startSec, не с начала) → answering (ответ +
// фоновая музыка) → passed (вторая слушает трек целиком, с начала)
// → done (трек закрыт)
import { updateBoardAudio } from '../../lib/sessionBag'
import { quietStale } from '../../lib/navGuard'
import { createAudio, preloadAudio, preloadAudioAll } from '../../lib/audioSource'
import { loudStartFor, watchTracks } from '../../lib/loudAnalysis'
import { unlockAudio, playShared, stopShared, type SharedPlayback } from '../../lib/sharedAudio'
import { watchMelodyPreview } from '../../lib/melodyPreviewTimer'
import { usePlaybackActive } from '../../lib/playbackActive'
import { BookMelodyCovers } from '../../ny/book/BookMelody'
import { BookTeamCard } from '../../ny/book/BookTeamCard'
import { nameText } from '../../lib/fitName'
import { bidCardHeight } from '../../ny/book/answersColumn'
import { afterRoundPlan } from '../../lib/afterRound'
import { ModalAnswer, ModalTimer, modalTextSize } from '../../components/screens/RoundModalParts'
import { ScrollModal } from '../../ny/book/ScrollModal'
import { TileCard } from '../../components/TileCard'
import { MelStar } from '../../components/MelStar'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { mediaUrl } from '../../lib/media'
// Переходы стадий — общие с пультом ведущего в админке (8.86). Раньше жили
// здесь inline; пульт писал бы свои копии тех же объектов и рано или поздно
// разошёлся бы с проектором.
import { updateMelody, melodyClick, gradeMelody, passMelody } from '../../lib/melodyActions'
import { useMelodyAutoJudge } from '../../hooks/useMelodyAutoJudge'
import { judgeAnswerLate } from '../../lib/melodyJudge'
import { autoMissOf, currentJudge, judgeScopeOf } from '../../lib/melodyJudgeFlow'
import {
  melodySpin, melodyPick, melodyPlaySnippetIfFresh, melodyAcceptAnswer, melodyRevealMiss, melodyPass, melodySpinPath, melodySpinAt, melodySpinSeed,
  melodyToBoard, melodyIdle, melodyFree, melodyKeys, guardMelody, melodyBidSec,
  melodyEmergencyClose, MELODY_MAX_BID_SEC, melodyStageMaxSec, melodyRebaseDeadline,
} from '../../lib/melody'
import { useAudioUnlock } from '../../components/AudioGate'
import { useAnswers } from '../../hooks/useAnswers'
import { useTeams } from '../../hooks/useTeams'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { GameState, MelodySettings, MelodyState, MelodyTheme, ThemeKey } from '../../types/quiz'
import type { PreviewCtx } from '../../lib/previewState'
import gsap from 'gsap'
import { isForestTheme } from '../../forest/config'
import { useEntrance } from '../../forest/stage1/common'
import { MelodyScene, MelPanel, melBuild, MEL_STAGE, type MelView, type MelPanelData, type MelTeamV } from '../../forest/stage2/Melody'
import { melLayout, melBellPos } from '../../forest/stage2/layout'
import { melodyPoints } from '../../lib/melody'
import { MELODY_LISTEN_SEC, listenLeadLeft, playListenCue, cueStageId, cueFirstSeenAt } from '../../lib/melodyCue'
import { starsOn, starMultFor, starPoints, starVisible, withStarsOnStart } from '../../lib/melodyStars'
import { applyAuction, withTopOnStart, resolveTopLimits, currentTopLimits, bidView, melodyRuleLines, melodyVoidNote, MELODY_POINTS_LINE, type AuctionCtx } from '../../lib/melodyAuction'
import { useEnsureMelodyStars } from '../../hooks/useEnsureMelodyStars'
import { room } from '../../lib/transport'
import { serverNow } from '../../lib/serverClock'

/** Завершение раунда мелодии: дальше по пакету или в финал. */
async function finishMelodyRound(gameState: GameState, pack: LoadedPack) {
  await afterRoundPlan(pack, gameState).run().catch(quietStale)
}

// Единый аудио-элемент и его поколение — вынесены в lib/sharedAudio.ts
// (HANDOFF.md §3bu), чтобы regression-тест гонки импортировал РЕАЛЬНЫЙ код,
// а не копию.

const inSec = (s: number) => new Date(serverNow() + s * 1000).toISOString()

/** Длина трека на показе ответа — одно число на RevealTrack и на автопереход
 *  дальше, к доске. Раньше было продублировано как магическая константа
 *  15_000 в двух местах — не расходится, потому что теперь оно одно. */
const REVEAL_TRACK_MS = 15_000

/** Трек на показе ответа: ровно 15 секунд с начала.
 *  Длину держим фиксированной, а не «до конца файла»: полноразмерная песня
 *  растянула бы раунд, а короткий отрывок доиграет и остановится сам.
 *  Отсчёт от появления ответа, поэтому музыка и текст идут вместе. */
function RevealTrack({ src }: { src: string }) {
  useEffect(() => {
    const a = createAudio()
    a.src = src
    a.currentTime = 0
    let cancelled = false
    // play() асинхронный: pause() до его старта не делает ничего,
    // и трек заиграл бы уже на следующем экране.
    a.play().then(() => {
      if (cancelled) { try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
    }).catch(() => {})
    const t = setTimeout(() => { try { a.pause() } catch { /* уже мёртв */ } }, REVEAL_TRACK_MS)
    return () => {
      cancelled = true
      clearTimeout(t)
      try { a.pause(); a.src = '' } catch { /* уже мёртв */ }
    }
  }, [src])
  return <div className="mel-reveal-track">♪ играет 15 секунд</div>
}

type BoardProps = {
  pack: LoadedPack; round: LoadedRound; gameState: GameState
  /** Предпросмотр в редакторе: все эффекты, пишущие в игру (переходы стадий,
   *  звук, начисление баллов), выключены — экран показывает готовую
   *  фиктивную стадию и ничего не меняет в живой сессии (HANDOFF.md). */
  preview?: PreviewCtx
}

/** «Угадай мелодию». Тема «Волшебный лес» на проекторе — утверждённая композиция «Колокольчики» (src/forest/stage2),
 *  остальные темы — прежняя доска с модалкой. Автомат стадий, звук, таймеры и запись — общие (useMelodyBoard ниже),
 *  различается только отрисовка. Предпросмотр редактора — всегда прежний вид. */
export function MelodyBoard(props: BoardProps) {
  if (props.pack.theme === 'theatre') return <TheatreMelodyBoard {...props} />
  return isForestTheme(props.pack.theme) && !props.preview ? <ForestMelodyBoard {...props} /> : <ClassicMelodyBoard {...props} />
}

/** Весь автомат стадий мелодии на проекторе: эффекты переходов, звук, предзагрузка, действия ведущего.
 *  Перенесено из MelodyBoard как есть — обе отрисовки вызывают ровно эту функцию. */
function useMelodyBoard({ pack, round, gameState, preview }: BoardProps) {
  const s = round.settings as MelodySettings
  const themes = s.themes ?? []
  const m: MelodyState = gameState.melody ?? {}
  // Хуки вызываются БЕЗУСЛОВНО (React #310) — меняется только аргумент.
  const liveTeams = useTeams(preview ? null : gameState.game_id)
  const liveAnswers = useAnswers(preview ? null : gameState.game_id, gameState.round_number)
  const teams = preview ? preview.teams : liveTeams
  const answers = preview ? preview.answers : liveAnswers
  const played = m.played ?? []
  // «Звёздные плитки» (10.88): выбор — один раз при входе на доску; в раундах со звёздами ручного выбора нет
  useEnsureMelodyStars(gameState, s, !preview)
  const starsActive = starsOn(m, gameState.round_number, gameState.game_id, s.starCount)
  // Звезда видна только после закрытия ставок (10.91): на доске/рулетке/приёме её нет, у сыгранных — есть
  const starOf = (key: string) => {
    if (!starVisible(m, gameState.round_number, gameState.game_id, key)) return 0
    const k = starMultFor(m, gameState.round_number, gameState.game_id, key); return k > 1 ? k : 0
  }
  const curMult = starOf(m.key ?? '')
  const bgMusic = (round.settings as { bg_music?: string }).bg_music ?? pack.settings?.bg_music
  const now = useNow(200)
  // (проигрыватель/пластинка из модалки убраны по ТЗ 13.11; usePlaybackActive остаётся — на него подписаны play-эффекты)
  // прежнее назначение: пластинка крутилась только пока трек РЕАЛЬНО играет (события SharedPlayback)
  const vinyl = usePlaybackActive()

  // Дедлайн записал ДРУГОЙ экран (пульт) по своим часам — сверяем с нашими (ADM-03, 10.27).
  const rawDeadline = m.deadline ? new Date(m.deadline).getTime() : 0
  const maxSec = melodyStageMaxSec(m, s)
  const dlSeen = useRef<{ sig: string; adj: number } | null>(null)
  const mounted = useRef(false)
  useEffect(() => { mounted.current = true }, [])
  const dlSig = `${m.key}|${m.stage}|${m.deadline}`
  if (!rawDeadline || maxSec == null || (m.stage === 'bidding' && m.bidOpensAt)) dlSeen.current = null
  else if (dlSeen.current?.sig !== dlSig) {
    dlSeen.current = { sig: dlSig, adj: melodyRebaseDeadline(rawDeadline, serverNow(), maxSec, mounted.current) }
  }
  const deadline = dlSeen.current ? dlSeen.current.adj : rawDeadline
  // Вкладка проектора вернулась из фона: эффекты ниже на скрытой вкладке молчат и сами
  // не просыпаются — стадия застревала. Тик заставляет их перепроверить условия.
  // Перезапускаем ТОЛЬКО эффекты, которые молча пропустили запуск из-за скрытой вкладки (ревью 10.39: общий тик
  // перезапускал уже игравший отрывок — команда слышала его дважды). `skipped` пополняют сами эффекты.
  const skipped = useRef(new Set<string>())
  const [vt, setVt] = useState<Record<string, number>>({})
  useEffect(() => {
    const on = () => {
      if (document.hidden || skipped.current.size === 0) return
      const keys = [...skipped.current]; skipped.current.clear()
      setVt(prev => { const n = { ...prev }; keys.forEach(k => { n[k] = (n[k] ?? 0) + 1 }); return n })
    }
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])
  // До общего старта софит держит полное время, без прибавки за синхронизацию.
  const bidStart = m.stage === 'bidding' && m.bidOpensAt ? Date.parse(m.bidOpensAt) : 0
  const left = deadline ? Math.max(0, Math.ceil((deadline - Math.max(now, bidStart || 0)) / 1000)) : 0
  // максимум, который видели в этой фазе → доля остатка для песочных часов
  const phaseMax = useRef(0)
  useEffect(() => { phaseMax.current = 0 }, [m.stage, m.key])
  if (left > phaseMax.current) phaseMax.current = left
  const total = phaseMax.current
  const expired = !!deadline && now >= deadline

  const [ti, i] = (m.key ?? '0-0').split('-').map(Number)
  const track = themes[ti]?.tracks[i]
  const bidRef = `q-mel-${m.key}-bid`
  const ansRef = `q-mel-${m.key}`
  const bids = answers.filter(a => a.question_ref === bidRef)

  // ставки, дошедшие ПОСЛЕ дедлайна (полинг ~2 сек), пересобирают очередь,
  // пока трек ещё не запущен кнопкой «Играем N сек».
  // 9.61 (HANDOFF §3bw): раньше защиту от отката «клик уже перевёл в
  // snippet, а устаревшая пересборка order прилетела следом» держал
  // ref-guard, работавший ТОЛЬКО на проекторе (пульт в админке не был
  // защищён вовсе). Теперь условие проверяется CAS-записью на СВЕЖЕМ
  // состоянии (guardMelody) — работает одинаково для обоих экранов,
  // отдельный ref не нужен.
  // 10.91: разбор ставок — `applyAuction` (топ-ставки, гашение одинаковых, скорость); пересборка идемпотентна.
  // игра в баре на бумаге: ставок с телефонов нет — правила ставок не действуют (10.91)
  const paper = pack.settings?.play_mode === 'paper'
  const autoJudgeOn = !paper && !!s.autoJudge
  const currentTeams = teams, currentBids = bids
  const auctionCtx = (teams = currentTeams, bids = currentBids): AuctionCtx => ({
    bids, teamIds: teams.map(t => t.id), round: gameState.round_number, game: gameState.game_id,
    ...(() => { const l = paper ? { n2: 0, n4: 0 } : resolveTopLimits(s, melodyKeys(themes).length, teams.length); return { topN: Math.max(l.n2, l.n4), topN2: l.n2, topN4: l.n4 } })(),
    voidTies: !paper && !!s.voidTies,
    bidSec: s.bidSec ?? 10, allKeys: melodyKeys(themes),
  })
  // ── snippet: интервал играет от РЕАЛЬНОГО старта звука ровно bid секунд ──
  // Сторож стадии snippet. Переход был завязан ТОЛЬКО на событие окончания
  // звука: если аудио не загрузилось, вкладка была скрыта или браузер не дал
  // автовоспроизведение — экран замирал навсегда, и выйти было нельзя.
  useEffect(() => {
    if (preview || m.stage !== 'snippet') return
    const sec = m.snippetSec ?? 5
    const next = melodyTransition(gameState, guardMelody(
      { key: m.key, stage: 'snippet', turn: m.turn ?? 0 },
      cur => cur.deadline === m.deadline ? melodyAcceptAnswer(cur, s.answerSec ?? 30) : null,
    ))
    const t = window.setTimeout(next.run,
      m.deadline ? Math.max(0, Date.parse(m.deadline) - serverNow()) : (sec + 10) * 1000)
    return () => { clearTimeout(t); next.cancel() }
  }, [preview, m.stage, m.key, m.snippetSec, m.deadline, m.turn, gameState.game_id, gameState.round_number])

  useEffect(() => {
    if (document.hidden && !preview && m.stage === 'snippet' && track?.audio) skipped.current.add('snippet')
    if (preview || m.stage !== 'snippet' || !track?.audio || document.hidden) return
    const sec = m.snippetSec ?? 5
    // та же точка старта, что была на «слушаем 1 секунду» (m.startSec) —
    // не с начала трека, а именно оттуда, где уже был сюрприз-отрывок
    const remaining = m.deadline ? Math.min(sec, (Date.parse(m.deadline) - serverNow()) / 1000) : sec
    if (remaining <= 0) return
    const h = playShared(mediaUrl(track.audio), {
      startAt: (m.startSec ?? 0) + sec - remaining, keepTail: remaining,
    })
    const unbindVinyl = vinyl.bind(h)
    let stop: number | undefined
    let advanced = false
    const next = melodyTransition(gameState, guardMelody(
      { key: m.key, stage: 'snippet', turn: m.turn ?? 0 },
      cur => cur.deadline && Date.parse(cur.deadline) > serverNow() ? null : melodyAcceptAnswer(cur, s.answerSec ?? 30),
    ))
    const advance = () => {
      if (advanced) return
      advanced = true
      h.stop()
      unbindVinyl()
      void next.run()
    }
    const offPlaying = h.on('playing', () => {
      // с этого момента и тикает счётчик на экране. Тот же соседний баг:
      // если ведущий уже нажал «Принимаем ответ →» на этом же экране (или
      // «Закрыть трек»), а playing-событие только сейчас долетело — не
      // затираем стадию 'answering'/'done' обратно в 'snippet' устаревшим
      // спредом {...m}. guardMelody + доп. проверка "дедлайн ещё не стоит"
      // делает запись идемпотентной, если событие всё же долетит повторно.
      void updateMelody(gameState, guardMelody(
        { key: m.key, stage: 'snippet' },
        cur => (cur.deadline ? null : { ...cur, deadline: inSec(sec) }),
      )).catch(() => { /* Окончание отрывка и страховка не зависят от записи времени. */ })
      clearTimeout(stop)
      stop = window.setTimeout(advance, m.deadline ? Math.max(0, Date.parse(m.deadline) - serverNow()) : sec * 1000)
      // звук пошёл — дальше отрывок закрывает обычный таймер на sec секунд;
      // страховка нужна только на «так и не заиграло», иначе при долгой
      // буферизации (>8 с) она обрезала бы отрывок посередине (ревью 9.85)
      clearTimeout(guard)
    })
    // метаданные файла ждутся до 6 с (audioSource.seekSafely) — страховка
    // с запасом на них, как у «слушаем 1 секунду» (ревью 9.83)
    const guard = window.setTimeout(advance, (sec + 8) * 1000)
    return () => {
      next.cancel()
      if (stop) clearTimeout(stop)
      clearTimeout(guard)
      // Подписка привязана к ЭТОЙ операции (SharedPlayback.on) — событие от
      // чужой/устаревшей операции сюда не долетит (см. lib/sharedAudio.ts).
      // Явная отписка на случай, если эффект размонтируется раньше, чем
      // событие произошло.
      offPlaying()
      unbindVinyl()
      h.stop()
    }
  }, [preview, m.stage, m.key, m.turn, gameState.game_id, gameState.round_number, vt.snippet])

  // ── единственный обработчик переходов: сработал дедлайн — двигаем стадию ──
  useEffect(() => {
    if (document.hidden && !preview && expired) skipped.current.add('expired')
    if (preview || !expired || document.hidden) return
    if (m.stage === 'spinning') {
      const next = melodyTransition(gameState, guardMelody(
        { key: m.key, stage: 'spinning' }, cur => cur.deadline === m.deadline
          ? { ...cur, stage: 'listen', deadline: inSec(MELODY_LISTEN_SEC) } : null,
      ))
      void next.run()
      return next.cancel
    }
  }, [preview, expired, m.stage, m.key, m.deadline, gameState.game_id, gameState.round_number, vt.expired])

  useEffect(() => {
    const rebuild = m.stage === 'bids'
    if (preview || (!rebuild && (!expired || m.stage !== 'bidding'))) return
    if (rebuild && (!teams.length || !bids.length || applyAuction(m, auctionCtx(), 'rebuild') === null)) return
    if (document.hidden) { skipped.current.add('expired'); return }
    let cancelled = false
    let retry: ReturnType<typeof setTimeout> | undefined
    async function close() {
      try {
        const [roster, rows] = await Promise.all([
          room.listTeams(gameState.game_id), room.listAnswers(gameState.game_id, gameState.round_number),
        ])
        if (cancelled) return
        if (document.hidden) { skipped.current.add('expired'); return }
        const ctx = auctionCtx(roster, rows.filter(a => a.question_ref === bidRef))
        await updateMelody(gameState, guardMelody(
          { key: m.key, stage: rebuild ? 'bids' : 'bidding' },
          cur => cur.deadline === m.deadline ? applyAuction(cur, ctx, rebuild ? 'rebuild' : 'close') : null,
        ))
      } catch {
        if (!cancelled) retry = setTimeout(close, 1000)
      }
    }
    void close()
    return () => { cancelled = true; clearTimeout(retry) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview, expired, gameState.game_id, gameState.round_number, m.stage, m.key, m.deadline, vt.expired,
    teams.map(t => t.id).join('|'), bids.map(b => [b.team_id,b.answer_text,b.updated_at].join(':')).join('|')])

  // После продолжения локальный список может ещё быть пуст. Перед передачей
  // хода проверяем лист на сервере. Ошибка чтения не означает пропуск.
  useEffect(() => {
    const { stage, key, deadline, order, turn = 0 } = m
    if (preview || !expired || document.hidden || (stage !== 'answering' && stage !== 'passed')) return
    const checkedStage = stage
    const team = order?.[turn]
    let cancelled = false
    let retry: ReturnType<typeof setTimeout> | undefined
    async function check() {
      try {
        const rows = await room.listAnswers(gameState.game_id, gameState.round_number, team)
        if (cancelled) return
        if (document.hidden) { skipped.current.add('expired'); return }
        const answer = rows.find(a => a.team_id === team && a.question_ref === `q-mel-${key}`)
        if (answer?.is_correct != null) return
        // После обрыва проектор может впервые увидеть ответ уже за пределами
        // окна автопроверки. Сброс срока сделал бы его допустимым при перезагрузке.
        const submitted = !!answer?.answer_text?.trim() &&
          (!autoJudgeOn || !judgeAnswerLate(answer.accepted_at, deadline))
        if (!submitted) stopShared()
        await updateMelody(gameState, guardMelody({ key, stage: checkedStage, turn }, cur => {
          if (cur.deadline !== deadline || cur.order?.[turn] !== team) return null
          return submitted ? { ...cur, deadline: undefined } : melodyPass(cur)
        }))
      } catch {
        if (!cancelled) retry = setTimeout(check, 1000)
      }
    }
    void check()
    return () => { cancelled = true; clearTimeout(retry) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview, expired, gameState.game_id, gameState.round_number, m.stage, m.key, m.turn, m.order?.[m.turn ?? 0], m.deadline, autoJudgeOn, vt.expired])

  const loudPick = useRef<{ key?: string; start: number | null } | null>(null)
  const cueSeen = useRef<{ id: string; at: number } | null>(null)
  // ── 1 секунда трека на стадии listen — со случайной точки m.startSec ──
  useEffect(() => {
    if (document.hidden && !preview && m.stage === 'listen' && track?.audio) skipped.current.add('listen')
    if (preview || m.stage !== 'listen' || !track?.audio || document.hidden) return
    // 10.74: если трек уже проанализирован — случайная точка только среди
    // ЗВУЧАЩИХ участков (lib/loudAnalysis.ts); нет анализа — как раньше,
    // m.startSec. Выбор запоминается на трек: перезапуск эффекта посреди
    // стадии не должен бросать кубик заново.
    const url = mediaUrl(track.audio)
    let pick = loudPick.current
    if (!pick || pick.key !== `${m.key}|${url}`) {
      pick = { key: `${m.key}|${url}`, start: loudStartFor(url, MELODY_MAX_BID_SEC) }
      loudPick.current = pick
    }
    const requested = pick.start ?? m.startSec ?? 0
    // keepTail: после точки старта должно остаться место под самый длинный
    // отрывок по ставке. Точка подрезается по РЕАЛЬНОЙ длине файла ДО
    // запуска звука (audioSource.seekSafely, 9.83): раньше подрезка шла
    // через 400 мс после старта — если файл короче номинальной длины,
    // браузер успевал прыгнуть в конец и остановиться, и «1 секунда»
    // проходила в тишине (HANDOFF §3cf).
    // 10.83: сначала «старт» в три счёта (тики + «го»), и только потом сама
    // секунда трека — зал успевает замолчать. Отсчёт идёт от начала стадии,
    // а не от перезапуска эффекта, чтобы повторный запуск не растягивал паузу.
    // Ревью 10.84: отсчёт — от момента, когда ЭТОТ проектор впервые увидел ключ (опрос отстаёт от записи на 0,5–3 с), часы БД — только при
    // перезагрузке посреди стадии (listenLeadLeft). Трек заранее просим у кеша: к «го» он обычно уже в памяти.
    const seen = cueSeen.current
    const lead = listenLeadLeft({
      now: serverNow(), dbStageStart: deadline ? deadline - MELODY_LISTEN_SEC * 1000 : null,
      firstSeenAt: cueFirstSeenAt(seen, cueStageId(m.key, m.deadline)),
    })
    cueSeen.current = { id: cueStageId(m.key, m.deadline), at: lead.seenAt }
    const leadLeft = lead.leadLeft
    preloadAudio(url)
    const cancelCue = leadLeft > 0 ? playListenCue(leadLeft) : () => {}
    let h: SharedPlayback | null = null
    let unbindVinyl = () => {}
    let cancelPreview = () => {}
    // Исправленная точка копится ЗДЕСЬ и уходит в ту же запись, что и
    // переход стадии (HANDOFF §3bu, F9) — отрывок по ставке стартует
    // с той же, уже проверенной точки.
    let correctedStart: number | undefined
    const next = melodyTransition(gameState, guardMelody(
      { key: m.key, stage: 'listen' },
      cur => cur.deadline !== m.deadline ? null : ({
        ...cur,
        ...(correctedStart != null ? { startSec: correctedStart } : {}),
        ...bidSchedule(serverNow(), s.bidSec ?? 10, paper),
      }),
    ))
    const advance = () => {
      h?.stop()
      unbindVinyl()
      void next.run()
    }
    const begin = () => {
      const hh = playShared(url, { startAt: requested, keepTail: MELODY_MAX_BID_SEC })
      h = hh
      unbindVinyl = vinyl.bind(hh)
      void hh.result.then(r => {
        // итоговая точка (после подрезки по реальной длине файла) уходит в
        // мешок, если она не совпала с тем, что там лежит (m.startSec), —
        // и громкая точка 10.74, и подрезка 9.83 едут одним путём
        const finalStart = r.ok && r.startAt != null ? r.startAt : requested
        if (Math.abs(finalStart - (m.startSec ?? 0)) > 0.01) correctedStart = finalStart
      })
      cancelPreview = watchMelodyPreview(hh, advance)
    }
    const beginTimer = window.setTimeout(begin, leadLeft)
    return () => {
      next.cancel()
      clearTimeout(beginTimer)
      cancelCue()
      cancelPreview()
      unbindVinyl()
      // защита на будущее: штатно звук останавливает advance() ДО записи
      // новой стадии, но если эффект размонтируется/перезапустится другим
      // путём, трек не должен утечь в следующую стадию (bidding).
      h?.stop()
    }
  }, [preview, m.stage, m.key, m.deadline, gameState.game_id, gameState.round_number, vt.listen])


  // ── фоновая музыка на время размышления ──
  useEffect(() => {
    // stopAfterTimer: по истечении времени музыка играет ещё 3 сек и глохнет
    if (document.hidden && !preview && (m.stage === 'answering' || m.stage === 'bidding') && bgMusic) skipped.current.add('bg')
    if (preview || (m.stage !== 'answering' && m.stage !== 'bidding') || !bgMusic || document.hidden) return
    const h = playShared(mediaUrl(bgMusic), { loop: true, volume: .45 })
    return () => h.stop()
  }, [preview, m.stage, bgMusic, vt.bg])

  // ── вторая команда: трек целиком, по окончании — окно на ответ ──
  useEffect(() => {
    if (document.hidden && !preview && m.stage === 'passed' && !m.deadline && track?.audio) skipped.current.add('passed')
    if (preview || m.stage !== 'passed' || m.deadline || !track?.audio || document.hidden) return
    const h = playShared(mediaUrl(track.audio))
    const unbindVinyl = vinyl.bind(h)
    const next = melodyTransition(gameState, guardMelody(
      { key: m.key, stage: 'passed', turn: m.turn ?? 0 },
      cur => cur.deadline ? null : { ...cur, deadline: inSec(s.passAnswerSec ?? 10) },
    ))
    const off = h.on('ended', next.run)
    return () => { next.cancel(); off(); unbindVinyl(); h.stop() }
  }, [preview, m.stage, m.key, m.turn, gameState.game_id, gameState.round_number, vt.passed])

  // ── предзагрузка: трек качается ЗАРАНЕЕ, до того как он реально понадобится ──
  // spinning/listen — самый ранний момент, когда ключ трека уже известен, но
  // звук ещё не запускается (spinning вообще без звука, listen — 1 секунда).
  // audioSource.preloadAudio сам гарантирует «ровно один раз на трек».
  useEffect(() => {
    if (preview || (m.stage !== 'spinning' && m.stage !== 'listen') || !track?.audio) return
    preloadAudio(mediaUrl(track.audio))
  }, [preview, m.key, m.stage])

  // ── ВСЕ треки раунда — в память при первом входе на доску (9.85) ──
  // Раньше трек качался только когда рулетка его выбрала: за 5 секунд
  // вращения на слабом Wi-Fi бара он мог не успеть. Теперь ведущий видит
  // прогресс «♪ треки 12/20» и может потянуть время, пока не скачается всё.
  const [loadState, setLoadState] = useState<{ done: number; failed: number; total: number } | null>(null)
  const trackUrls = themes.flatMap(t => t.tracks.map(tr => tr.audio)).filter(Boolean).map(a => mediaUrl(a))
  const trackSig = trackUrls.join('|')
  useEffect(() => {
    if (preview || trackUrls.length === 0) return
    // анализ громкости по мере скачивания — в фоне, по одному (10.74)
    const stopWatch = watchTracks(trackUrls)
    const stopLoad = preloadAudioAll(trackUrls, setLoadState)
    return () => { stopWatch(); stopLoad() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview, trackSig])

  // ── Состояние звука проектора → общий мешок, пульт его показывает (ADM-03, 10.27) ──
  // Пишет ТОЛЬКО проектор и только когда значение изменилось. Мешок стирают
  // Подпись — БЕЗ счётчика скачанных (он менялся каждую секунду и давал поток CAS-записей, ревью 10.39): «скачивает» пишется
  // один раз, итог (готово/ошибка с числом упавших) — один раз. Несколько вкладок проектора не перезаписывают друг друга:
  // если в мешке чужая подпись, а свою эта вкладка уже писала — молчим (иначе вечный пинг-понг).
  const unlocked = useAudioUnlock()
  const audioNow: NonNullable<MelodyState['audio']> =
    loadState && loadState.total > 0 && loadState.done + loadState.failed < loadState.total
      ? { state: 'loading', total: loadState.total }
      : loadState && loadState.failed > 0
        ? { state: 'error', failed: loadState.failed, total: loadState.total }
        : !unlocked ? { state: 'locked' } : { state: 'ready' }
  const sigOf = (a?: MelodyState['audio']) => a ? `${a.state}|${a.failed ?? ''}|${a.total ?? ''}` : ''
  const audioSig = sigOf(audioNow)
  const storedSig = sigOf(m.audio)
  const wroteSig = useRef<string | null>(null)
  useEffect(() => {
    if (document.hidden && !preview) skipped.current.add('audio')
    if (preview || document.hidden || audioSig === storedSig) return
    if (storedSig && wroteSig.current === audioSig) return      // чужая подпись поверх нашей — не воюем
    let cancelled = false
    let timer: number
    const send = async () => {
      wroteSig.current = audioSig
      try {
        await updateBoardAudio(gameState, cur => sigOf(cur.audio) === audioSig ? null : { ...cur, audio: audioNow })
      } catch {
        if (cancelled) return
        wroteSig.current = null
        timer = window.setTimeout(send, 4000)
      }
    }
    timer = window.setTimeout(send, 600)
    return () => { cancelled = true; clearTimeout(timer) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview, audioSig, storedSig, gameState.game_id, gameState.round_number, vt.audio])

  // фоновая музыка размышления — прогреваем при монтировании доски, не ждём стадии
  useEffect(() => {
    if (preview || !bgMusic) return
    preloadAudio(mediaUrl(bgMusic))
  }, [preview, bgMusic])

  // ── разбор: закрыть модалку самой, когда трек доиграл (15 сек) ──
  // Кнопка «К доске →» остаётся — ведущий может закрыть раньше (трек не
  // воспроизвёлся, он торопится). Оба пути идемпотентны: melodyToBoard
  // просто выставляет stage:'done', повторный вызов ничего не ломает.
  const revealAdvancedRef = useRef<string | undefined>(undefined)
  useEffect(() => {
    if (preview || m.stage !== 'reveal') return
    const key = m.key
    revealAdvancedRef.current = undefined
    const next = melodyTransition(gameState, guardMelody({ key, stage: 'reveal' }, cur => melodyToBoard(cur)))
    const t = window.setTimeout(() => {
      if (revealAdvancedRef.current === key) return
      revealAdvancedRef.current = key
      void next.run()
    }, REVEAL_TRACK_MS)
    return () => { clearTimeout(t); next.cancel() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview, m.stage, m.key])

  // Хук стоит ВЫШЕ раннего выхода намеренно. Пока он был ниже, раунд без
  // тем рендерился с другим набором хуков — React #310 на проекторе в тот
  // момент, когда темы приезжают из пакета и заглушка сменяется доской.
  const [manualPick, setManualPick] = useState(false)

  const freeKeys = melodyFree(themes, played)
  const idle = melodyIdle(m)

  /** Аудио выбранного трека по ключу «тема-трек» — для предзагрузки ДО записи
   *  стадии: ключ известен локально, сеть на него ждать не нужно. */
  const preloadTrack = (key: string) => {
    const [pti, pi] = key.split('-').map(Number)
    const audio = themes[pti]?.tracks[pi]?.audio
    if (audio) preloadAudio(mediaUrl(audio))
  }

  // Клик ведущего (Р2, HANDOFF §3bw): устаревшая кнопка не молчит. На
  // проекторе нет отдельного статус-бара (в отличие от AdminPage/runAction),
  // поэтому здесь — предупреждение в консоль; сама кнопка не виснет.
  const click = (fn: () => Promise<void>) => { void fn().catch(err => console.warn(err instanceof Error ? err.message : err)) }

  /** Счётчик топ-ставок раунда пишется вместе со стартом трека (10.91). */
  const topStart = (_cur: MelodyState) => {
    const l = paper ? { n2: 0, n4: 0 } : resolveTopLimits(s, melodyKeys(themes).length, teams.length)
    return { round: gameState.round_number, game: gameState.game_id, limit2: l.n2, limit4: l.n4 }
  }

  /** Открыть выбранную плитку без рулетки. */
  const pickManually = (key: string) => {
    setManualPick(false)
    preloadTrack(key)
    click(() => melodyClick(gameState, cur => (
      melodyIdle(cur) && !(cur.played ?? []).includes(key)
        && !starsOn(cur, gameState.round_number, gameState.game_id, s.starCount)     // со звёздами выбирает только рулетка
        ? withTopOnStart(cur, melodyPick(cur, key, s.trackSec ?? 30), topStart(cur)) : null
    )))
  }

  const startSpin = () => {
    const initialTarget = freeKeys[Math.floor(Math.random() * freeKeys.length)]
    preloadTrack(initialTarget)
    click(() => melodyClick(gameState, cur => {
      if (!melodyIdle(cur)) return null
      // пересчитать свободные плитки на момент реальной записи — если
      // изначально выбранная уже занята (гонка с другим экраном), взять
      // случайную из АКТУАЛЬНО свободных, не с устаревшего снимка.
      const free = melodyFree(themes, cur.played ?? [])
      const target = free.includes(initialTarget) ? initialTarget : free[Math.floor(Math.random() * free.length)]
      if (!target) return null
      return withTopOnStart(cur, withStarsOnStart(cur, melodySpin(cur, target, free.length, s.spinSec ?? 5, s.trackSec ?? 30), {
        round: gameState.round_number, game: gameState.game_id, allKeys: melodyKeys(themes), count: s.starCount, mult: s.starMult }), topStart(cur))
    }))
  }

  const currentId = m.order?.[m.turn ?? 0]
  const currentTeam = teams.find(t => t.id === currentId)
  const bidSec = melodyBidSec(bids, m)
  const ans = answers.find(a => a.question_ref === ansRef && a.team_id === currentId)

  // не закрываем модалку: показываем результат, закрытие — кнопкой
  const grade = async (correct: boolean) => {
    if (!ans) return
    await gradeMelody(gameState, ans, correct, bidSec)
  }
  // Автопроверка ответов с телефонов (10.114): по умолчанию выключена, на бумаге не бывает. Эффекты — в хуке (общий с пультом).
  useMelodyAutoJudge({ gameState, settings: s, track, answers, enabled: !preview && autoJudgeOn, who: 'projector' })
  // вердикт по ТЕКУЩЕМУ ответу рисуется и в предпросмотре (там он фиктивный): «проверяем» (maybe) и явный промах
  // (ещё до того, как ход ушёл), только пока ведущий сам не оценил
  const jNow = autoJudgeOn && ans?.is_correct == null ? currentJudge(m, judgeScopeOf(gameState)) : null
  const judgeChecking = jNow?.verdict === 'maybe'
  const judgeMiss = autoJudgeOn && ans?.is_correct == null && !!autoMissOf(m, judgeScopeOf(gameState))
  const ruleLines = paper ? [] : melodyRuleLines(
    currentTopLimits(m, gameState.round_number, gameState.game_id, s, melodyKeys(themes).length, teams.length), !!s.voidTies)
  const voidNote = melodyVoidNote(m)
  return { playbackActive: vinyl.active, s, themes, m, teams, answers, played, deadline, left, total, ti, i, track, bids, loadState, manualPick, setManualPick,
    freeKeys, idle, click, pickManually, startSpin, currentId, currentTeam, bidSec, ans, grade, starsActive, starOf, curMult,
    ruleLines, voidNote, judgeChecking, judgeMiss }
}

const EmptyMelody = () => (
  <div className="host-screen grid-bg">
    <div className="mono-tag">УГАДАЙ МЕЛОДИЮ</div>
    <p>Темы не заполнены — добавь их в редакторе раунда</p>
  </div>
)

function ClassicMelodyBoard(props: BoardProps) {
  const { pack, gameState, preview } = props
  const { s, themes, m, teams, played, deadline, left, total, ti, i, track, bids, manualPick, setManualPick,
    freeKeys, idle, click, pickManually, startSpin, currentId, currentTeam, bidSec, ans, grade,
    starsActive, starOf, curMult, ruleLines, voidNote, judgeChecking, judgeMiss } = useMelodyBoard(props)
  if (themes.length === 0) return <EmptyMelody />

  return (
    <div className="host-screen grid-bg mel-screen" onPointerDown={preview ? undefined : unlockAudio}>
      <MelodyGrid themes={themes} played={played} spinning={m.stage === 'spinning'}
        spinKey={m.key} spinDeadline={deadline} spinTotalMs={m.spinMs ?? Math.min(s.spinSec ?? 5, 8) * 1000}
        onPick={preview ? undefined : (manualPick && !starsActive ? pickManually : undefined)} theme={pack.theme}
        starOf={starOf} />

      {/* Кнопки этого блока запускают рулетку/спин — реальная запись в
          живую сессию. В предпросмотре не рендерятся вовсе (HANDOFF.md). */}
      {!preview && idle && (
        <HostActions>
          {/* прогресс скачивания треков с проектора убран (10.34): статус звука — только на пульте (melody.audio) */}
          {freeKeys.length > 0
            ? (manualPick
                ? <>
                    <div className="mono-tag">ВЫБЕРИТЕ ПЛИТКУ НА ЭКРАНЕ</div>
                    <button className="ghost" onClick={() => setManualPick(false)}>Отмена</button>
                  </>
                : <>
                    <button onClick={startSpin}>
                      {played.length === 0 ? 'Стартуем!' : 'Рулетка'}
                    </button>
                    {/* Второй путь: ведущий сам решает, какой трек следующий.
                        Иногда нужно подвести к теме или подстроиться под зал,
                        и ждать рулетку ради этого незачем. */}
                    {!starsActive && <button className="ghost" onClick={() => setManualPick(true)}>
                      Выбрать вручную
                    </button>}
                  </>)
            : <>
                <div className="mono-tag">ВСЕ ТРЕКИ ОТЫГРАНЫ</div>
                <button onClick={() => void finishMelodyRound(gameState, pack)}>
                  Завершить раунд →</button>
              </>}
        </HostActions>
      )}

      {/* модалка появляется только с момента прослушивания, на барабане её нет */}
      {/* ПОРТАЛ в document.body: модалка физически не может стать «частью страницы»,
          какие бы transform/overflow ни появились у предков */}
      {m.stage && !idle && m.stage !== 'spinning' && (
        <ScrollModal theme={pack.theme} kind="mel" load={teams.length > 6 ? 'l' : 'm'}>
            <div className="mel-modal-head">
              <div className="mel-modal-theme">{themes[ti]?.name} · трек {i + 1}</div>
              {/* На listen дедлайн декоративный (не синхронизирован с
                  реальным стартом звука) — ведущий прямо попросил убрать
                  тут таймер совсем, не пытаться сделать его точным. */}
              {!!deadline && m.stage !== 'listen' && (
                <ModalTimer kind="melody" theme={pack.theme} left={left} total={total} running />
              )}
            </div>

            {/* «Книга» (прототип этапа 2): проигрыватель — пластинка крутится только пока трек реально играет */}

            {m.stage === 'listen' && <div className="mel-big">СЛУШАЕМ 1 СЕКУНДУ…</div>}

            {m.stage === 'bidding' && (<>
              <div className="mel-big">ЗА СКОЛЬКО СЕКУНД УГАДАЕТЕ?</div>
              <div className="mel-points-hint">{MELODY_POINTS_LINE}</div>
              {ruleLines.map(l => <div key={l} className="mel-points-hint mel-rule">{l}</div>)}
              <div className="mel-bids">
                {[...teams].sort((a, b) => a.name.localeCompare(b.name)).map(t => {
                  const b = bids.find(x => x.team_id === t.id)
                  return <div key={t.id} className={`mel-bid-row${b ? ' win' : ''}`}>
                    {pack.theme === 'ny_book' ? <BookTeamCard name={t.name} icon={t.icon} color={t.color} ch={bidCardHeight(teams.length)} /> : <span style={{ color: t.color }}>{t.name}</span>}
                    <b>{b ? 'ставка принята ✓' : '…'}</b><span /></div>
                })}
              </div>
            </>)}

            {m.stage === 'bids' && (<>
              <div className="mono-tag">СТАВКИ КОМАНД</div>
              {curMult > 1 && <div className="mel-star-note"><MelStar mult={curMult} /> Звёздная плитка: все баллы ×{curMult}</div>}
              <div className="mel-bids">
                {(m.order ?? []).map((id, pos) => {
                  const t = teams.find(x => x.id === id)
                  const bv = bidView(m, bids, id)
                  return (
                    <div key={id} className={`mel-bid-row${pos === 0 ? ' win' : ''}`}>
                      {pack.theme === 'ny_book' ? <BookTeamCard name={t?.name ?? '—'} icon={t?.icon} color={t?.color} ch={bidCardHeight((m.order ?? []).length)} /> : <span style={{ color: t?.color }}>{t?.name}</span>}
                      <b className={bv.was ? 'mel-capped' : undefined}>{bv.was ? <><s>{bv.was}</s> {bv.sec} сек</> : `${bv.sec ?? '—'} сек`}</b>
                      {pos === 0 ? <span className="mel-win-tag">ИГРАЕТ</span>
                        : bv.void ? <span className="mel-void-tag">СОВПАЛА</span> : <span />}
                    </div>
                  )
                })}
                {(m.order ?? []).length === 0 && <div style={{ opacity: .6 }}>ставок нет</div>}
              </div>
              {voidNote && <div className="mel-void-note">{voidNote}</div>}
              {!preview && <div className="mel-actions">
                {/* 9.61: CAS + guardMelody защищает от отката «эффект
                    пересборки order прилетел ПОСЛЕ клика» на ОБОИХ экранах
                    (проектор и пульт) — отдельный ref-guard (F10, §3bv)
                    больше не нужен, пересчёт секунд — по СВЕЖИМ bids/cur
                    в момент записи (Р3). 9.62 (находка 4): melodyPlaySnippetIfFresh
                    ДОПОЛНИТЕЛЬНО не пишет вовсе, если ЛОКАЛЬНЫЕ bids этого
                    экрана ещё не знают лидера свежего cur.order — секунды
                    иначе посчитались бы по чужой/устаревшей ставке. */}
                <button disabled={!currentId}
                  onClick={() => click(() => melodyClick(gameState, guardMelody(
                    { key: m.key, stage: 'bids' }, cur => melodyPlaySnippetIfFresh(cur, bids),
                  )))}>
                  Играем {bidSec || 5} сек →
                </button>
                <button className="ghost dark"
                  onClick={() => click(() => melodyClick(gameState,
                    guardMelody({ key: m.key, stage: 'bids' }, cur => melodyRevealMiss(cur))))}>Пропустить трек</button>
              </div>}
            </>)}

            {m.stage === 'snippet' && (<>
              {pack.theme === 'ny_book'
                ? <>
                    <div className="mel-big bk-sm-main">{nameText(currentTeam?.name ?? '', true)}</div>
                    <div className="bk-sm-sub">♪ играет {bidSec} сек</div>
                  </>
                : <div className="mel-big" style={{ color: currentTeam?.color }}>
                    {currentTeam?.name} · играет {bidSec} сек
                  </div>}
              {/* если звук не пошёл — ведущий переводит стадию руками */}
              {!preview && <div className="mel-actions">
                <button onClick={() => click(() => melodyClick(gameState, guardMelody(
                  { key: m.key, stage: 'snippet' }, cur => melodyAcceptAnswer(cur, s.answerSec ?? 30),
                )))}>
                  Принимаем ответ →</button>
              </div>}
            </>)}

            {m.stage === 'reveal' && (<>
              <ModalAnswer kind="melody" answer={track?.correct} points={m.wonTeam ? m.wonPts ?? 0 : undefined} />
              {/* Дослушать трек: 15 секунд с начала, вместе с показом ответа.
                  Раньше музыка обрывалась в момент угадывания, и зал не
                  успевал узнать песню. В предпросмотре звук НЕ запускаем —
                  play() асинхронный, «запустить и заглушить» не работает
                  (HANDOFF.md), а надпись про 15 секунд не нужна редактору. */}
              {!preview && track?.audio && <RevealTrack src={mediaUrl(track.audio)} />}
              {pack.theme === 'ny_book'
                ? <div className="mel-big bk-sm-winner" data-n={modalTextSize(teams.find(t => t.id === m.wonTeam)?.name)}>
                    {m.wonTeam
                      ? <><span className="nm">{nameText(teams.find(t => t.id === m.wonTeam)?.name ?? '—', true)}</span><span className="lab">забирает баллы</span></>
                      : <span className="nm">Никто не угадал</span>}
                  </div>
                : <div className="mel-big" style={{ color: teams.find(t => t.id === m.wonTeam)?.color }}>
                    {m.wonTeam ? `${teams.find(t => t.id === m.wonTeam)?.name ?? '—'} забирает баллы`
                      : 'Никто не угадал'}
                  </div>}
              {!preview && <div className="mel-actions">
                <button onClick={() => click(() => melodyClick(gameState,
                  guardMelody({ key: m.key, stage: 'reveal' }, cur => melodyToBoard(cur))))}>К доске →</button>
              </div>}
            </>)}

            {(m.stage === 'answering' || m.stage === 'passed') && (<>
              {pack.theme === 'ny_book'
                ? <>
                    {m.stage === 'passed' && <div className="bk-stamp is-pass">ХОД ПЕРЕДАН</div>}
                    <div className="mel-big bk-sm-main">{nameText(currentTeam?.name ?? '—', true)}</div>
                  </>
                : <div className="mel-big" style={{ color: currentTeam?.color }}>
                    {m.stage === 'passed' ? 'ХОД ПЕРЕДАН · ' : ''}{currentTeam?.name ?? '—'}
                  </div>}
              <div className="mel-points-hint">
                {m.stage === 'passed' ? `за верный ответ — ${starPoints(0.5, curMult)} балла`
                  : `ставка ${bidSec} сек → за верный ответ ${starPoints(melodyPoints(bidSec, true), curMult)} балла`}
                {curMult > 1 && ` · ★ ×${curMult}`}
              </div>
              <div className="mel-answer">
                {ans?.answer_text ? <>Ответ: <b>{ans.answer_text}</b></>
                  : <span style={{ opacity: .6 }}>ждём ответ…</span>}
              </div>
              {ans?.is_correct === true && (
                <ModalAnswer kind="correct" answer={track?.correct} />
              )}
              {/* автопроверка (10.114): «проверяем» — спорный ответ ждёт решения ведущего; явный промах — тот же штамп «НЕВЕРНО», ход уйдёт сам */}
              {judgeChecking && (pack.theme === 'ny_book'
                ? <div className="bk-sm-sub mel-checking">ПРОВЕРЯЕМ ОТВЕТ…</div>
                : <div className="mel-points-hint mel-checking">ПРОВЕРЯЕМ ОТВЕТ…</div>)}
              {(ans?.is_correct === false || judgeMiss) && (() => {
                const passNext = (m.turn ?? 0) === 0 && (m.order?.length ?? 0) > 1
                const tail = judgeMiss
                  ? (passNext ? 'ход переходит второй команде' : 'дальше — правильный ответ')
                  : (passNext ? 'ответ не раскрываем — передайте ход второй команде' : 'дальше — правильный ответ')
                return pack.theme === 'ny_book'
                  ? <>
                      <div className="mel-wrong is-stamp no">✗ НЕВЕРНО</div>
                      <div className="bk-sm-sub">{tail}</div>
                    </>
                  : <div className="mel-wrong">✗ НЕВЕРНО · {passNext && !judgeMiss ? 'ответ не раскрываем — передайте ход второй команде' : tail}</div>
              })()}
              {/* 9.62 (находка 6): grade/passMelody теперь тоже могут бросить
                  «кнопка устарела» (Р2, updateMelodyBag) — обёрнуты через
                  click(), как остальные кнопки на этом экране, а не голым
                  void, иначе двойной тап/гонка с пультом дают необработанное
                  отклонение промиса в консоли браузера. */}
              {!preview && <div className="mel-actions">
                <button disabled={!ans} onClick={() => click(() => grade(true))}>✓ Верно</button>
                <button className="ghost" onClick={() => click(() => passMelody(gameState, ans))}>
                  {(m.turn ?? 0) === 0 && (m.order?.length ?? 0) > 1 ? '✗ Передать ход →' : '✗ Показать ответ →'}
                </button>
              </div>}
            </>)}
            {/* Аварийный выход. Доступен на любой стадии: интернет у команд
                отваливается, ответы не долетают, и ведущему нужен способ
                двигаться дальше, не перезапуская игру. Не рендерится в
                предпросмотре — как и остальные кнопки, пишущие в игру. */}
            {!preview && m.stage !== 'reveal' && m.stage !== 'done' && (
              <button className="mel-escape" onClick={async () => {
                if (!confirm('Закрыть трек и вернуться к доске?\n\n'
                  + 'Баллы за него никто не получит.')) return
                // 9.62 (находка 5): условие — ЛЮБАЯ активная стадия ТОГО ЖЕ
                // трека, не конкретно та, что была на момент клика. confirm()
                // может провисеть несколько секунд, за которые короткая
                // цепочка автостадий (spinning→listen→bidding) переключится
                // сама — проверка «та же стадия» после этого никогда бы не
                // совпала, и кнопка молчала бы «устарела» вместо закрытия.
                const keyNow = m.key
                click(() => melodyClick(gameState, melodyEmergencyClose(keyNow)))
              }}>Закрыть</button>
            )}
        </ScrollModal>
      )}
    </div>
  )
}

/** Подсветка барабана по времени (общая для прежней доски и Леса): путь — чистая melodySpinPath с зерном из ключа
 *  трека и дедлайна (одинаковый на всех экранах), время — от дедлайна стадии. `landed` — подсветка уже встала на
 *  выбранный трек последним прыжком (дальше она не сдвинется). Перенесено из MelodyGrid как есть. */
function useMelodySpin(themes: MelodyTheme[], played: string[], spinning: boolean, spinKey: string | undefined,
  spinDeadline: number, spinTotalMs: number) {
  const keys = themes.flatMap((t, ti) => t.tracks.map((_, i) => `${ti}-${i}`))
  const free = keys.filter(k => !played.includes(k))
  const [cursor, setCursor] = useState(-1)
  const [landed, setLanded] = useState(false)

  const freeSig = free.join(',')
  useEffect(() => {
    if (!spinning || !spinKey || free.length === 0) { setCursor(-1); setLanded(false); return }
    const target = free.indexOf(spinKey)
    if (target < 0) { setCursor(-1); setLanded(false); return }
    const end = spinDeadline || serverNow() + spinTotalMs
    const start = end - spinTotalMs
    const spin = melodySpinPath(free.length, target, spinTotalMs, melodySpinSeed(`${spinKey}|${end}`))
    const lastJump = spin.times[spin.times.length - 1] ?? 0
    let raf = 0
    const tick = () => {
      const elapsed = serverNow() - start
      setCursor(melodySpinAt(spin, elapsed))
      setLanded(elapsed >= lastJump)
      if (elapsed < spinTotalMs) raf = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spinning, spinKey, spinDeadline, spinTotalMs, freeSig])

  const highlighted = spinning && cursor >= 0 ? free[cursor] : undefined
  return { highlighted, landed: spinning && landed && highlighted === spinKey }
}

/** Барабан: подсветка прыгает по случайным свободным плиткам, плавно
 *  замедляется и последним прыжком встаёт на выбранный трек. Путь — чистая
 *  melodySpinPath с зерном из ключа трека и дедлайна (одинаковый на всех
 *  экранах), время — от дедлайна стадии, длительность — та, что записал
 *  melodySpin (`spinMs`), поэтому экран, открытый посреди вращения,
 *  подхватывает его с нужного места. */
function MelodyGrid({ themes, played, spinning, spinKey, spinDeadline, spinTotalMs, onPick, theme, starOf }: {
  themes: MelodyTheme[]; played: string[]
  spinning: boolean; spinKey?: string
  /** конец стадии spinning (мс), 0 — неизвестен */
  spinDeadline: number
  /** полная длительность барабана, мс — та же, что заложил melodySpin */
  spinTotalMs: number
  /** Ручной выбор плитки. Не задан — плитки не кликабельны. */
  onPick?: (key: string) => void
  /** Только для маркера-огонька Magic (шаг 11) — остальным темам не нужен. */
  theme?: ThemeKey
  /** «Звёздные плитки» (10.88): множитель плитки по ключу (0 — обычная) */
  starOf?: (key: string) => number
}) {
  const { highlighted, landed } = useMelodySpin(themes, played, spinning, spinKey, spinDeadline, spinTotalMs)

  // ── Magic: блуждающий огонёк, физически перелетающий на "горячую"
  // плитку барабана. Карта key→элемент — обычный ref (не state): позиции
  // плиток не влияют на рендер, только на позиционирование маркера.
  // Хук стоит здесь, ВЫШЕ любых ранних return — в этом компоненте их и
  // нет вовсе, но правило то же, что и везде в проекте (React #310).
  const tileRefs = useRef(new Map<string, HTMLElement>())
  const boardRef = useRef<HTMLDivElement>(null)
  const markerRef = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    if (theme !== 'potter' || !spinning || !highlighted) return
    const board = boardRef.current, tile = tileRefs.current.get(highlighted), marker = markerRef.current
    if (!board || !tile || !marker) return
    const b = board.getBoundingClientRect(), t = tile.getBoundingClientRect()
    const x = t.left - b.left + t.width / 2, y = t.top - b.top + t.height / 2
    marker.style.transform = `translate(${x}px, ${y}px)`
  }, [theme, spinning, highlighted])
  const nearEnd = spinning && !!spinDeadline && serverNow() >= spinDeadline - 1000

  return (
    <div className={`mel-board${spinning ? ' spinning' : ''}`} ref={boardRef} style={{
      gridTemplateColumns: `repeat(${themes.length}, minmax(0,1fr))`,
      // строки с гарантированной высотой: плитки делят место и НЕ наезжают
      gridTemplateRows: `auto repeat(${Math.max(...themes.map(t => t.tracks.length), 1)}, minmax(0, 1fr))`,
    }}>
      {theme === 'potter' && spinning && (
        <span ref={markerRef} className={`mg-wisp mel-marker${nearEnd ? ' flare' : ''}`} aria-hidden />
      )}
      {/* «Книга»: три объёмные обложки (утверждённый ассет) — вместо цветных колонок; плитки и названия внутри (BookMelodyCovers) */}
      {theme === 'ny_book' && <BookMelodyCovers themes={themes} played={played} highlighted={highlighted ?? null} onPick={onPick} spinning={spinning} landed={landed} starOf={starOf}
        setRef={(key, el) => { if (el) tileRefs.current.set(key, el); else tileRefs.current.delete(key) }} />}
      {theme !== 'ny_book' && themes.map((t, ti) => (
        <div key={`h${ti}`} className="mel-theme" style={undefined}>{t.name || `Тема ${ti + 1}`}</div>
      ))}
      {theme !== 'ny_book' && themes.map((t, ti) => t.tracks.map((_, i) => {
        const key = `${ti}-${i}`
        const done = played.includes(key)
        const hot = highlighted === key
        const interactive = !!onPick && !done
        // Разворот по ховеру — только в режиме «Выбрать вручную» (Р2), и
        // НЕ на «горячей» плитке барабана: во время spin она уже дымится/
        // пульсирует (chipPulse/mgGemHot/ballSwing), разворот поверх этого
        // дал бы визуальный конфликт двух одновременных эффектов на одном
        // узле — см. разбор в HANDOFF. Р2 про выбор ДО старта спина, не
        // про сам процесс спина, поэтому запрет только на `.spin` не
        // нарушает решение пользователя.
        const flip = interactive && !hot
        return (
          <TileCard key={key} kind="melody" done={done} hot={hot} colorIndex={ti % 4}
            interactive={interactive} flip={flip} star={starOf?.(key) || undefined}
            label={done ? '' : i + 1}
            onClick={onPick ? () => onPick(key) : undefined}
            elRef={el => { if (el) tileRefs.current.set(key, el); else tileRefs.current.delete(key) }}
            style={{ gridColumn: ti + 1, gridRow: i + 2 }} />
        )
      }))}
    </div>
  )
}

// ═══ «Волшебный лес»: «Колокольчики» на настоящем автомате стадий ═══
// Стадия, очередь, ставки, ответы — из общего состояния игры и тех же хуков, что у прежней доски (useMelodyBoard).
// Сцена добавляет только два коротких перехода-картинки: «неверно — ход второй» (~2,2 с, когда ведущий передал ход)
// и «назад к доске» (~1,7 с, когда трек закрыт). Звук, дедлайны и запись от них не зависят. Обновили страницу
// посреди трека — сразу текущая стадия.
const MEL_WRONG_MS = 2200, MEL_BACK_MS = 1700
const ACTIVE = new Set(['listen', 'bidding', 'bids', 'snippet', 'answering', 'passed', 'reveal'])
const WRONG_PASS = '✗ Неверно · ответ не раскрываем — ход переходит второй команде'

function ForestMelodyBoard(props: BoardProps) {
  const { pack, round, gameState } = props
  const b = useMelodyBoard(props)
  const { s, themes, m, teams, answers, played, deadline, left, total, ti, i, track, bids, idle, currentTeam, bidSec, ans, starsActive, starOf, curMult, ruleLines, voidNote, judgeChecking, judgeMiss } = b
  const layout = useMemo(() => melLayout(themes.map(t => t.tracks.length)), [themes])
  const spinTotalMs = m.spinMs ?? Math.min(s.spinSec ?? 5, 8) * 1000
  const { highlighted: hot, landed } = useMelodySpin(themes, played, m.stage === 'spinning', m.key, deadline, spinTotalMs)

  let target: MelView = 'idle'
  if (!idle && m.stage) {
    if (m.stage === 'answering') target = ans?.is_correct === false || judgeMiss ? 'wrong' : 'answering'
    else if (m.stage === 'reveal') target = m.wonTeam ? 'reveal' : 'miss'
    else target = m.stage as MelView
  }
  const [view, setView] = useState<MelView>(target)
  const targetRef = useRef(target); targetRef.current = target
  const prev = useRef({ stage: m.stage, key: m.key })
  const lastKey = useRef(m.key)
  if (!idle && m.key) lastKey.current = m.key
  useEffect(() => {
    const p = prev.current
    prev.current = { stage: m.stage, key: m.key }
    let t: number | undefined
    if (idle && p.key === m.key && p.stage && ACTIVE.has(p.stage)) { setView('back'); t = window.setTimeout(() => setView(targetRef.current), MEL_BACK_MS) }
    else if (m.stage === 'passed' && p.stage === 'answering' && p.key === m.key) { setView('wrong'); t = window.setTimeout(() => setView(targetRef.current), MEL_WRONG_MS) }
    else setView(targetRef.current)
    return () => { if (t) clearTimeout(t) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m.stage, m.key])
  // внутри стадии (ответ пришёл, ведущий отметил промах) — сразу; переход «назад/неверно» прерывает только новая стадия
  useEffect(() => {
    setView(v => ((v === 'back' && target === 'idle') || (v === 'wrong' && target === 'passed') ? v : target))
  }, [target])

  const key = lastKey.current ?? '0-0'
  const [kti, ki] = key.split('-').map(Number)
  const sel = layout[kti] ? melBellPos(layout[kti], ki) : { x: 0, y: 0 }
  const intro = useRef(true)
  const { root } = useEntrance(a => a.tl.play(), (tl, q) => {
    melBuild(tl, q, view, sel, { intro: intro.current })
    intro.current = false
  }, null, [view, themes.length])
  // рулетка встала на итог — колокол вспыхивает (в лаборатории это момент таймлайна, здесь — настоящего времени)
  useEffect(() => {
    if (!landed || !m.key || !root.current) return
    const el = root.current.querySelector(`.ml2a-t[data-k="${m.key}"] .ml2a-sway`)
    if (el) gsap.fromTo(el, { '--g': 1 }, { '--g': 1.2, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' })
  }, [landed, m.key, root])

  if (themes.length === 0) return <EmptyMelody />

  const tv = (id?: string): MelTeamV | null => {
    if (!id) return null
    const t = teams.find(x => x.id === id)
    return { id, name: t?.name ?? '—', color: t?.color }
  }
  // таймер — там же, где у прежней доски (есть дедлайн, кроме «слушаем 1 секунду»); полный срок — из настроек раунда
  const full = m.stage === 'bidding' ? (s.bidSec ?? 10) : m.stage === 'answering' ? (s.answerSec ?? 30)
    : m.stage === 'passed' ? (s.passAnswerSec ?? 10) : m.stage === 'snippet' ? (m.snippetSec ?? 5) : total
  const wrongView = view === 'wrong' && m.stage === 'passed'
  const timer = deadline && m.stage !== 'listen' && !wrongView ? { n: left, total: Math.max(full, left, 1), seeds: m.stage === 'answering' ? 30 : 10 } : null
  const firstId = m.order?.[0]
  const firstAns = answers.find(a => a.question_ref === `q-mel-${m.key}` && a.team_id === firstId)
  const firstBid = bidView(m, bids, firstId ?? '').sec ?? 0
  const pass = (m.turn ?? 0) === 0 && (m.order?.length ?? 0) > 1
  const d: MelPanelData = {
    themeName: themes[ti]?.name ?? '', trackNo: i + 1, timer,
    bidding: [...teams].sort((a, c) => a.name.localeCompare(c.name)).map(t => ({ team: { id: t.id, name: t.name, color: t.color }, has: bids.some(x => x.team_id === t.id) })),
    bids: (m.order ?? []).map(id => { const bv = bidView(m, bids, id); return { team: tv(id) ?? { id, name: '—' }, sec: bv.sec, was: bv.was, void: bv.void } }),
    rules: ruleLines, voidNote, starNote: curMult > 1 ? curMult : 0,
    cur: wrongView ? tv(firstId) : currentTeam ? { id: currentTeam.id, name: currentTeam.name, color: currentTeam.color } : tv(m.order?.[m.turn ?? 0]),
    bidSec: wrongView ? firstBid : bidSec,
    winPts: starPoints(melodyPoints(wrongView ? firstBid : bidSec, true), curMult),
    answer: wrongView ? (firstAns?.answer_text || null) : (ans?.answer_text || null),
    wrong: wrongView ? WRONG_PASS : (ans?.is_correct === false || judgeMiss) ? (pass ? WRONG_PASS : '✗ Неверно · дальше — правильный ответ') : null,
    checking: judgeChecking,
    correctNow: !wrongView && ans?.is_correct === true && (m.stage === 'answering' || m.stage === 'passed'),
    correct: track?.correct ?? '', wonTeam: tv(m.wonTeam), wonPts: m.wonPts ?? 0,
  }
  const remain = melodyFree(themes, played).length
  const preview = props.preview
  const stOf = (k: string) => {
    if (k === key && MEL_STAGE.has(view)) return 'taken'
    if (played.includes(k)) return `done${k === key && view === 'back' ? ' just' : ''}`
    if (view === 'spinning' && hot === k) return landed ? 'won' : 'hot'
    return 'av'
  }
  return (
    <div style={{ display: 'contents' }} onPointerDown={preview ? undefined : unlockAudio}>
      <MelodyScene rootRef={root} cls={view} view={view} title={round.title_lines.join(' ') || 'Угадай мелодию'}
        sub={remain === 0 ? ' · все треки отыграны' : ` · осталось треков: ${remain}`}
        themes={themes.map(t => ({ name: t.name || '', tracks: t.tracks.length }))} layout={layout} stOf={stOf}
        pickNo={ki + 1} hot={view === 'spinning' ? hot ?? null : null} landed={landed} n={timer ? timer.n : null}
        panel={<MelPanel view={view} d={d} />} starOf={starOf} onPick={!preview && idle && b.manualPick && !starsActive ? b.pickManually : undefined}>
        {/* дослушать трек на разборе: тот же RevealTrack и в тех же условиях, что в модалке прежней доски; надпись не видна */}
        {!preview && m.stage === 'reveal' && track?.audio && <div hidden><RevealTrack src={mediaUrl(track.audio)} /></div>}
        <ForestMelodyActions b={b} pack={pack} gameState={gameState} />
      </MelodyScene>
    </div>
  )
}

/** Кнопки ведущего — те же действия, что у прежней доски и её модалки. На проекторе Леса скрыты стилем (?nav=1 — вернуть);
 *  основной пульт — телефон ведущего (AdminPage). */
function ForestMelodyActions({ b, pack, gameState }: { b: ReturnType<typeof useMelodyBoard>; pack: LoadedPack; gameState: GameState }) {
  const { m, idle, played, freeKeys, manualPick, setManualPick, loadState, click, startSpin, currentId, bidSec, bids, ans, grade } = b
  if (idle) return (<>
    {/* прогресс скачивания — сведения, а не управление: остаётся видимым, даже когда кнопки проектора скрыты */}
    {loadState && loadState.total > 0 && (
      <span className={`ml2-load ml2-chip${loadState.failed ? ' warn' : ''}`}>
        {loadState.done + loadState.failed < loadState.total ? `♪ треки ${loadState.done}/${loadState.total}…`
          : loadState.failed ? `♪ ${loadState.done}/${loadState.total} · не скачалось ${loadState.failed}` : '♪ все треки загружены'}
      </span>
    )}
    <HostActions className="ml2-actions">
      {freeKeys.length > 0
        ? (manualPick
            ? <><span className="ml2-load">выберите колокольчик на экране</span><button className="ghost" onClick={() => setManualPick(false)}>Отмена</button></>
            : <><button onClick={startSpin}>{played.length === 0 ? 'Стартуем!' : 'Рулетка'}</button>
                {!b.starsActive && <button className="ghost" onClick={() => setManualPick(true)}>Выбрать вручную</button>}</>)
        : <button onClick={() => void finishMelodyRound(gameState, pack)}>Завершить раунд →</button>}
    </HostActions>
  </>)
  return (
    <HostActions className="ml2-actions">
      {m.stage === 'bids' && <>
        <button disabled={!currentId} onClick={() => click(() => melodyClick(gameState, guardMelody(
          { key: m.key, stage: 'bids' }, cur => melodyPlaySnippetIfFresh(cur, bids))))}>Играем {bidSec || 5} сек →</button>
        <button className="ghost dark" onClick={() => click(() => melodyClick(gameState,
          guardMelody({ key: m.key, stage: 'bids' }, cur => melodyRevealMiss(cur))))}>Пропустить трек</button>
      </>}
      {m.stage === 'snippet' && <button onClick={() => click(() => melodyClick(gameState, guardMelody(
        { key: m.key, stage: 'snippet' }, cur => melodyAcceptAnswer(cur, b.s.answerSec ?? 30))))}>Принимаем ответ →</button>}
      {(m.stage === 'answering' || m.stage === 'passed') && <>
        <button disabled={!ans} onClick={() => click(() => grade(true))}>✓ Верно</button>
        <button className="ghost" onClick={() => click(() => passMelody(gameState, ans))}>
          {(m.turn ?? 0) === 0 && (m.order?.length ?? 0) > 1 ? '✗ Передать ход →' : '✗ Показать ответ →'}
        </button>
      </>}
      {m.stage === 'reveal' && <button onClick={() => click(() => melodyClick(gameState,
        guardMelody({ key: m.key, stage: 'reveal' }, cur => melodyToBoard(cur))))}>К доске →</button>}
      {m.stage !== 'spinning' && m.stage !== 'reveal' && m.stage !== 'done' && (
        <button className="ghost dark" onClick={() => {
          if (!confirm('Закрыть трек и вернуться к доске?\n\nБаллы за него никто не получит.')) return
          const keyNow = m.key
          click(() => melodyClick(gameState, melodyEmergencyClose(keyNow)))
        }}>Закрыть</button>
      )}
    </HostActions>
  )
}

type MelodyBoardData = ReturnType<typeof useMelodyBoard>
const theatreLabels = {
  idle: 'Выбор трека', spinning: 'Рулетка', listen: 'Слушаем', bidding: 'Ставки',
  bids: 'Ставки команд', snippet: 'Отрывок', answering: 'Время на ответ',
  passed: 'Вторая попытка', reveal: 'Ответ', done: 'Выбор трека',
}

function TheatreMelodyBoard(props: BoardProps) {
  const b = useMelodyBoard(props)
  const { pack, round, gameState, preview } = props
  const { themes, m, s, idle, deadline, played, left, total, track } = b
  const spin = m.stage === 'spinning'
  const { highlighted, landed } = useMelodySpin(themes, played, spin, m.key, deadline, m.spinMs ?? Math.min(s.spinSec ?? 5, 8) * 1000)
  const nav = !preview && nyNavEnabled()
  const full = m.stage === 'bidding' ? s.bidSec ?? 10 : m.stage === 'answering' ? s.answerSec ?? 30
    : m.stage === 'passed' ? s.passAnswerSec ?? 10 : m.stage === 'snippet' ? m.snippetSec ?? 5 : total
  return <div style={{ display: 'contents' }} onPointerDown={preview ? undefined : unlockAudio}>
    <Stage title={round.title_lines.join(' ') || 'Угадай мелодию'} label={theatreLabels[m.stage ?? 'idle']}
      seconds={!idle && !spin && deadline && m.stage !== 'listen' ? left : null} total={Math.max(1, full, left)}>
      {idle || spin ? <Board themes={themes.map(t => ({ name: t.name, labels: t.tracks.map((_, i) => i + 1) }))}
        played={played} hot={highlighted} landed={landed} starOf={b.starOf}
        pick={nav && idle && b.manualPick && !b.starsActive ? b.pickManually : undefined} /> :
        m.stage === 'bidding' || m.stage === 'bids' ? <TheatreBids key={`${m.key}-${m.stage}`} b={b} /> :
          <TheatreSong key={`${m.key}-${m.stage}`} b={b} />}
      {!preview && m.stage === 'reveal' && track?.audio && <div hidden><RevealTrack key={m.key} src={mediaUrl(track.audio)} /></div>}
      {nav && <div className="theatre-board-actions"><ForestMelodyActions b={b} pack={pack} gameState={gameState} /></div>}
    </Stage>
  </div>
}

function TheatreMeta({ b }: { b: MelodyBoardData }) {
  return <div className="boards-meta">
    <span>{b.themes[b.ti]?.name}</span><b>Трек {b.i + 1}</b>
    {b.curMult > 1 && <span className="boards-star">★ ×{b.curMult}</span>}
  </div>
}

function TheatreBids({ b }: { b: MelodyBoardData }) {
  const { m, teams, bids, ruleLines, voidNote } = b
  const receiving = m.stage === 'bidding'
  const ids = receiving ? [...teams].sort((a, c) => a.name.localeCompare(c.name)).map(t => t.id) : m.order ?? []
  const lead = ids[0]
  const cast = receiving ? ids : ids.slice(1)
  const name = (id: string) => teams.find(t => t.id === id)?.name ?? '—'
  const sent = (id: string) => bids.some(a => a.team_id === id)
  const dense = cast.some(id => name(id).length > 32) || ruleLines.length > 0
  const { start, end, note } = useBoardPage(cast.length, dense ? 5 : 8)
  const bid = (id: string) => {
    const value = bidView(m, bids, id)
    return <>{value.was ? <><s>{value.was}</s> </> : null}{value.sec ?? '—'} с{value.void && id !== lead ? ' · совпала' : ''}</>
  }
  return <div className="rev-bids solo">
    <TheatreMeta b={b} />
    <div className="rev-interior">
      {ids.length ? <>
        <div className="rev-solo">
          <small>{receiving ? 'Ставки приняты' : 'Играет'}</small>
          <strong>{receiving ? `${ids.filter(sent).length} из ${ids.length}` : name(lead)}</strong>
          <b>{receiving ? 'За сколько секунд угадаете?' : bid(lead)}</b>
        </div>
        <div className="rev-cast" data-dense={dense}>
          {cast.slice(start, end).map(id => <div key={id} className={`rev-line${!receiving && bidView(m, bids, id).void ? ' boards-muted' : ''}`}>
            <span>{name(id)}</span><b>{receiving ? sent(id) ? '✓ Принята' : '…' : bid(id)}</b>
          </div>)}
        </div>
      </> : receiving ? 'Ждём ставки' : 'Ставок нет'}
    </div>
    <div className="rev-note">{receiving ? [MELODY_POINTS_LINE, ...ruleLines].join(' · ') : voidNote}{note}</div>
  </div>
}

function TheatreSong({ b }: { b: MelodyBoardData }) {
  const { m, track, ans, currentTeam, bidSec, curMult, teams, judgeMiss, judgeChecking } = b
  const reveal = m.stage === 'reveal'
  const passed = m.stage === 'passed'
  const listen = m.stage === 'listen'
  const passNext = (m.turn ?? 0) === 0 && (m.order?.length ?? 0) > 1
  const points = starPoints(passed ? 0.5 : melodyPoints(bidSec, true), curMult)
  return <div className={`boards-open boards-mel-open${reveal ? ' boards-reveal' : ''}`}>
    <div className="boards-scenery" aria-hidden><div className="boards-ear" /></div>
    <section className={`boards-sheet${b.playbackActive ? ' boards-playing' : ''}`}>
      <TheatreMeta b={b} />
      {listen || m.stage === 'snippet' ? <>
        <Wave /><h2>{listen ? '1 секунда' : `${bidSec} с`}</h2>
        {!listen && <p className="boards-hero-name">{currentTeam?.name}</p>}
      </> : reveal ? <>
        <div className={`boards-verdict${m.wonTeam ? ' boards-positive' : ''}`}>
          {m.wonTeam ? `✓ Верно · +${(m.wonPts ?? 0).toLocaleString('ru')}` : 'Правильный ответ'}
        </div>
        <h2 className="boards-answer" data-dense={(track?.correct?.length ?? 0) > 38}>{track?.correct}</h2>
        {m.wonTeam ? <p className="boards-hero-name">{teams.find(t => t.id === m.wonTeam)?.name ?? '—'}</p> :
          <p className="boards-note">Никто не угадал</p>}
      </> : <>
        <h2 className="boards-hero-name">{currentTeam?.name ?? '—'}</h2>
        <p className="boards-note">{passed ? 'Ход передан' : `Ставка ${bidSec} с`} · за верный ответ +{points.toLocaleString('ru')}</p>
        {ans?.answer_text ? <p className="boards-phrase">{ans.answer_text}</p> : <p className="boards-note">Ждём ответ</p>}
        {judgeChecking && <div className="boards-verdict">Проверяем ответ…</div>}
        {ans?.is_correct === true && <div className="boards-verdict boards-positive">✓ Верно · {track?.correct}</div>}
        {(ans?.is_correct === false || judgeMiss) && <div className="boards-verdict boards-negative">
          ✗ Неверно · {passNext ? 'Ход переходит второй команде' : 'Дальше — правильный ответ'}
        </div>}
      </>}
    </section>
  </div>
}
