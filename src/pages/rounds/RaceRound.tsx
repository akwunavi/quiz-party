// ═══ «СКАЧКИ БУЛЬДОГОВ»: проектор ═══
// Гонка считается моделью Race V3 (lib/bulldog), собаки — из единой библиотеки (public/bulldog). Здесь — только данные раунда:
// ставки, часы от startedAt, начисление очков, навигация. Сцена (выбор → переход → отсчёт → гонка → финиш → пьедестал) — components/BulldogStage.
// Честность прежняя: сид рождается в момент «Старт» (raceActions.startRace) и пишется в game_state вместе с D; из (seed, D) детерминированно
// считается вся гонка, поэтому любой экран и перезагрузка страницы видят одну и ту же гонку.
import { useNow } from '../../hooks/useNow'
import { useEffect, useMemo, useRef, useState } from 'react'
import { room } from '../../lib/transport'
import type { AnswerUpsert } from '../../lib/transport'
import { openRaceBets, startRace, finishRace, beginRace, reportPrep } from '../../lib/raceActions'
import { AfterRoundNav } from '../../components/AfterRoundNav'
import { BulldogStage } from '../../components/BulldogStage'
import type { StageInput, StageStats } from '../../lib/bulldog/stage'
import { mediaUrl } from '../../lib/media'
import { quietStale } from '../../lib/navGuard'
import { getRoomId } from '../../lib/room'
import { useAnswers } from '../../hooks/useAnswers'
import { useTeams } from '../../hooks/useTeams'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { GameState, RaceSettings } from '../../types/quiz'
import { createRaceMusic, type RaceMusic, type MusicStatus } from '../../lib/bulldog/raceMusic'
import type { PreviewCtx } from '../../lib/previewState'
import { serverNow } from '../../lib/serverClock'
import { courseSeconds, dogNames, raceArenaId, T } from '../../lib/bulldog/config'
import { raceClock, gradeAt } from '../../lib/bulldog/phases'
import { countsByDog, gradingRows, raceOf, raceRef, scoreRows } from '../../lib/bulldog/bets'
import { raceFor } from '../../lib/bulldog/engine'
import type { RaceV3 } from '../../lib/bulldog/v3types'

const PREP_TEXT: Record<'loading' | 'audio_blocked' | 'error' | 'ready', (m?: string) => { title: string; sub?: string }> = {
  loading: m => ({ title: 'ГОТОВИМ ГОНКУ…', sub: m }), ready: () => ({ title: 'ВСЁ ГОТОВО', sub: 'запускаем' }),
  audio_blocked: () => ({ title: 'ЗВУК ЗАБЛОКИРОВАН', sub: 'Включите звук или начните без музыки' }), error: m => ({ title: 'НЕ УДАЛОСЬ ПОДГОТОВИТЬ', sub: m }),
}
type RaceBoardProps = {
  pack: LoadedPack; round: LoadedRound; gameState: GameState
  /** Предпросмотр в редакторе: музыка/начисление баллов/автооткрытие ставок выключены; часы остаются (сцена живая). */
  preview?: PreviewCtx
  /** Диагностика сцены (фаза, память, время кадра) — только для стенда e2e/bulldog */
  onStats?: (s: StageStats) => void
  /** Явная подмена для стенда. Редактор и проектор берут одну настройку раунда. */
  arena?: StageInput['arena']
}

// Пауза короче интервала опроса может быть видна только по pause_ms.
// В этом случае также отменяем старые попытки подготовки и начисления.
export function RaceBoard(props: RaceBoardProps) {
  const gs = props.gameState
  const key = JSON.stringify([gs.id, gs.game_id, gs.pack_id, gs.round_number, gs.pause_ms ?? 0])
  return <RaceView key={key} {...props} />
}

// Только эта вкладка знает, что успела подготовить и запланировать трек.
// При перезагрузке проектора или поздней первой загрузке допуск остаётся прежним.
let scheduledMusic: { key: string; target: number; pause: number } | undefined

function RaceView({ pack, round, gameState, preview, onStats, arena }: RaceBoardProps) {
  const s = round.settings as RaceSettings
  const names = dogNames(s)
  const race = raceOf(gameState.melody, gameState.round_number, gameState.game_id)
  const D = race.D ?? courseSeconds(s)
  const liveTeams = useTeams(preview ? null : gameState.game_id)
  const liveAnswers = useAnswers(preview ? null : gameState.game_id, gameState.round_number)
  const teams = preview ? preview.teams : liveTeams
  const answers = preview ? preview.answers : liveAnswers
  const bets = answers.filter(a => a.question_ref === raceRef(gameState.round_number))
  const counts = useMemo(() => countsByDog(bets), [bets])
  const latest = useRef(gameState)
  useEffect(() => { latest.current = gameState }, [gameState])
  // Флаг «хотя бы один опрос useAnswers реально вернулся». useAnswers стартует
  // с пустым массивом ДО первого сетевого ответа (hooks/useAnswers.ts) — если
  // страница проектора перезагружается, когда гонка уже логически завершилась
  // (allFinished=true), а stage в БД всё ещё 'running' (сеть оборвала запись
  // done — тот самый случай, который чинит retry-цикл ниже), эффект начисления
  // мог сработать на ПЕРВОМ рендере с bets=[] и записать stage:'done' без
  // единого upsert очков — команды навсегда получали 0 (HANDOFF §3bv). Ссылка
  // на исходный (ещё не заполненный) массив фиксируется один раз при монтаже;
  // как только useAnswers подставит НОВЫЙ массив (первый успешный опрос, даже
  // если ответов реально 0), считаем данные загруженными.
  const initialAnswersRef = useRef(answers)
  // «ответы загружены» и «вкладка видна» — СОСТОЯНИЕ (а не только ref/чтение document.hidden): эффект начисления зависит от них, поэтому после перезагрузки
  // проектора после финиша или возврата скрытой вкладки он перезапускается сам (раньше менялся только ref — эффект больше не запускался, очки терялись, HANDOFF §3em).
  const [answersLoaded, setAnswersLoaded] = useState(false)
  const [visible, setVisible] = useState(() => !document.hidden)
  useEffect(() => {
    if (answers !== initialAnswersRef.current) setAnswersLoaded(true)
  }, [answers])
  useEffect(() => { const f = () => setVisible(!document.hidden); document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f) }, [])

  // гонка из (seed, D): детерминированна, поэтому не хранится в БД
  const raceObj: RaceV3 | null = useMemo(() => {
    if (race.seed == null) return null
    try { return raceFor(race.seed, D) } catch { return null }
  }, [race.seed, D])
  const raceErr = race.seed != null && raceObj == null
  const running = race.stage === 'running' && !!raceObj
  const preparing = race.stage === 'preparing' && !!raceObj
  const done = race.stage === 'done'
  const startedMs = race.startedAt ? Date.parse(race.startedAt) : (done ? serverNow() - 1e7 : null)

  // тикер ТОЛЬКО для данных раунда (начисление, кнопка выхода); кадры сцены рисует свой rAF
  const now = useNow(500)
  const elapsed = startedMs != null ? (now - startedMs) / 1000 : 0
  const clock = raceObj && startedMs != null ? raceClock(elapsed, raceObj.end) : null
  const allFinished = !!raceObj && startedMs != null && elapsed >= gradeAt(raceObj.end)

  // ── подготовка проектора и музыка (этап `preparing`, без таймеров «через N секунд»): гонка стартует, только когда готовы ресурсы И музыка, либо ведущий решил сам
  const musicSrc = (round.settings as { race_music?: string }).race_music || pack.settings?.bg_music
  const active = !preview && gameState.phase === 'question' && !gameState.paused_at
  const projector = active && visible
  const [stageStats, setStageStats] = useState<StageStats | null>(null)
  const [prepTick, setPrepTick] = useState(0)
  const [musicStatus, setMusicStatus] = useState<MusicStatus>('none'); const [musicWhy, setMusicWhy] = useState('')
  const musicRef = useRef<RaceMusic | null>(null)
  const wantMusic = projector && !!musicSrc && !race.noMusic && (preparing || running) && race.seed != null
  useEffect(() => {
    if (!wantMusic || !musicSrc) { musicRef.current = null; setMusicStatus('none'); return }
    const m = createRaceMusic(true, { now: serverNow, fetchBuffer: async () => { const r = await fetch(mediaUrl(musicSrc)); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.arrayBuffer() } })
    musicRef.current = m; const sync = () => { setMusicStatus(m.status()); setMusicWhy(m.reason()) }; sync(); const off = m.onChange(sync)
    const gesture = () => { void m.resume() }; document.addEventListener('pointerdown', gesture, { once: true })       // жест на проекторе сам снимает блокировку звука
    return () => { off(); document.removeEventListener('pointerdown', gesture); m.destroy(); if (musicRef.current === m) musicRef.current = null }
  }, [wantMusic, musicSrc, race.seed, prepTick])
  const musicOk = !wantMusic || musicStatus === 'ready'
  const prepStatus: 'loading' | 'audio_blocked' | 'error' | 'ready' = wantMusic && musicStatus === 'error' ? 'error' : wantMusic && musicStatus === 'blocked' ? 'audio_blocked' : (stageStats?.raceReady && musicOk) ? 'ready' : 'loading'
  const prepMsg = prepStatus === 'error' ? musicWhy : prepStatus === 'audio_blocked' ? 'звук заблокирован браузером' : prepStatus === 'loading' ? (stageStats?.raceReady ? 'загружается музыка' : 'загружаются собаки и трасса') : undefined
  // Опрос каждые две секунды даёт новый объект сессии даже для того же
  // статуса. Для записи нужна свежая версия, повторять сам запрос не нужно.
  const reported = useRef<{ key: string }>()
  useEffect(() => {
    if (!preparing || !projector || gameState.paused_at || race.seed == null) {
      reported.current = undefined
      return
    }
    const key = JSON.stringify([gameState.id, gameState.game_id, gameState.pack_id,
      gameState.round_number, gameState.pause_ms, race.seed, prepStatus, prepMsg])
    if (reported.current?.key === key) return
    const attempt = { key }
    reported.current = attempt
    void reportPrep(gameState, race.seed, prepStatus, prepMsg).catch(() => {
      // После сетевого сбоя следующий опрос повторит лишь актуальный статус.
      if (reported.current === attempt) reported.current = undefined
    })
  }, [gameState, preparing, projector, race.seed, prepStatus, prepMsg])
  // Пока ставка открывается или старт уже отправлен, опросы и повторное
  // появление вкладки не должны отправлять ещё один запрос. При смене
  // этапа/сида отменяем и отложенные повторы предыдущего действия.
  const action = !active ? null : !race.stage ? 'open'
    : preparing && race.seed != null ? `start:${race.seed}` : null
  const request = useRef<{ timer?: number }>()
  const [retry, setRetry] = useState(0)
  useEffect(() => () => {
    clearTimeout(request.current?.timer)
    request.current = undefined
  }, [action])
  useEffect(() => {
    if (!action || !projector || request.current || (action !== 'open' && prepStatus !== 'ready')) return
    const task: { timer?: number } = {}
    request.current = task
    const seed = race.seed
    void Promise.resolve().then(() => {
      if (request.current !== task) return
      if (action === 'open') return openRaceBets(latest.current)
      if (seed != null) return beginRace(latest.current, seed)
    }).catch(() => {
      if (request.current !== task) return
      task.timer = window.setTimeout(() => {
        if (request.current !== task) return
        request.current = undefined
        setRetry(x => x + 1)
      }, 1500)
    })
  }, [action, projector, prepStatus, race.seed, retry])
  const pause = gameState.pause_ms ?? 0
  const musicKey = JSON.stringify([getRoomId(), gameState.id, gameState.game_id, gameState.pack_id,
    gameState.round_number, race.seed, D, musicSrc])
  const target = startedMs == null ? null : startedMs + (T.transition + T.countdown) * 1000
  // Первый старт и продолжение различаем по фактически запланированному звуку
  // и сдвигу серверной метки. pause_ms накапливается с начала игры.
  const resumeMusic = useMemo(() => {
    const prev = scheduledMusic
    return target != null && !!prev && prev.key === musicKey && pause > prev.pause &&
      Math.abs((target - prev.target) - (pause - prev.pause)) <= 1
  }, [target, musicKey, pause])
  const finishMs = target != null && raceObj ? target + raceObj.end * 1000 : null
  useEffect(() => {
    const m = musicRef.current
    if (!running || !m || musicStatus !== 'ready' || target == null || finishMs == null || race.noMusic) return
    const started = resumeMusic ? m.playAt(target, finishMs) : m.playAt(target)
    if (started) scheduledMusic = { key: musicKey, target, pause }
    return () => m.stop()
  }, [running, musicStatus, target, finishMs, race.noMusic, musicKey, pause, resumeMusic])

  // Считаем один раз на забег. Опрос не перезапускает долгий запрос.
  // При смене сида или остановке старый цикл не может отправить финиш.
  const graded = useRef<number>()
  useEffect(() => {
    const seed = race.seed
    if (!projector || !running || !allFinished || !answersLoaded || !raceObj ||
        seed == null || graded.current === seed) return
    let cancelled = false
    let timer: number
    const places = raceObj.places
    const grade = async (attempt: number) => {
      const current = latest.current
      const { game_id, round_number } = current
      const ref = raceRef(round_number)
      try {
        // Сервер закрыл ставки со старта. Повторно пишем только отличающиеся очки.
        const fresh = (await room.listAnswers(game_id, round_number)).filter(a =>
          a.game_id === game_id && a.round_number === round_number && a.question_ref === ref)
        if (cancelled) return
        const rows: AnswerUpsert[] = gradingRows(fresh, places).map(b => ({
          team_id: b.team_id, game_id, question_ref: ref, round_number,
          answer_text: b.answer_text, stake: b.stake, is_correct: true, updated_at: new Date().toISOString() }))
        if (rows.length > 0) await room.upsertAnswers(rows)
        if (cancelled) return
        await finishRace(current, seed)
        if (!cancelled) graded.current = seed
      } catch {
        if (cancelled) return
        timer = window.setTimeout(() => void grade((attempt + 1) % 3), [500, 1000, 2000][attempt])
      }
    }
    void grade(0)
    return () => { cancelled = true; clearTimeout(timer) }
  }, [projector, running, allFinished, answersLoaded, raceObj, race.seed])

  // Сама запись — в lib/raceActions.ts, общая с кнопкой «Начать скачки» в админке (8.62).
  const start = () => startRace(gameState, courseSeconds(s), raceArenaId(s))
  const betting = !race.stage || race.stage === 'betting'
  const scores = useMemo(() => raceObj && (done || allFinished) ? scoreRows(teams, bets, raceObj.places) : [], [raceObj, done, allFinished, teams, bets])

  // В игре сохраняется исходная арена. Меняется только оформление обычной
  // ночной трассы в Театре. Явный выбор зимней арены остаётся в силе.
  const id = raceArenaId(!preview && race.arenaId ? race : s)
  const scene: NonNullable<StageInput['arena']> = arena ?? {
    slotBase: `${import.meta.env.BASE_URL}arena/`,
    arenaId: pack.theme === 'theatre' && id === 'night' ? 'theatre' : id,
  }
  const theatre = scene.arenaId === 'theatre'
  const fullStage = (scene.arenaId === 'night' || theatre) && (running || done)
  const pausedMs = gameState.paused_at ? Date.parse(gameState.paused_at) : NaN
  const resumeBlocked = wantMusic && running && resumeMusic && !allFinished && musicStatus === 'blocked'
  const prepTrouble = preparing && (prepStatus === 'audio_blocked' || prepStatus === 'error')
  return (
    <div className={`host-screen grid-bg race-screen${fullStage ? ' race-night' : ''}${theatre && fullStage ? ' race-theatre' : ''}`}>
      <div className="host-topbar"><span className="qnum">{round.title_lines.join(' ') || 'СКАЧКИ БУЛЬДОГОВ'}</span></div>
      <BulldogStage onStats={st => { setStageStats(st); onStats?.(st) }} input={{
        race: race.seed != null && raceObj && (preparing || (startedMs != null && (running || done))) ? { seed: race.seed, D, startedMs: preparing ? null : startedMs } : null,
        frozenElapsed: theatre && startedMs != null && Number.isFinite(pausedMs) ? (pausedMs - startedMs) / 1000 : undefined,
        counts, names, scores, arena: scene,
        prep: preparing ? PREP_TEXT[prepStatus](prepMsg) : null,
      }} />
      {!preview && race.seed != null && (resumeBlocked || prepTrouble) && (
        <div className="host-actions">
          {(resumeBlocked || prepStatus === 'audio_blocked') && <button onClick={() => void musicRef.current?.resume()}>🔊 Включить звук</button>}
          {prepTrouble && prepStatus === 'error' && <button onClick={() => setPrepTick(x => x + 1)}>↻ Повторить подготовку</button>}
          {prepTrouble && <button onClick={() => void beginRace(gameState, race.seed as number, { noMusic: true }).catch(quietStale)}>▶ Играть без музыки</button>}
        </div>)}
      {raceErr && <div className="mono-tag" style={{ color: 'var(--danger)' }}>Не удалось построить забег для этого сида — нажмите «Назад» и запустите заново</div>}
      {betting && (
        <div className="race-betbar">
          {/* никто не видит, КТО на кого поставил — только счётчики по собакам и готовность команд */}
          <div className="mono-tag" style={{ color: bets.length === teams.length && teams.length > 0 ? 'var(--answer)' : undefined }}>
            ВЫБОР СДЕЛАЛИ: {bets.length} / {teams.length}
          </div>
          {/* Реальный запуск забега — не рендерится в предпросмотре. */}
          {!preview && <div className="host-actions">
            <button disabled={bets.length === 0} onClick={() => void start().catch(quietStale)}>
              🏁 Старт! (выбор закрывается)</button>
          </div>}
        </div>
      )}
      {/* кнопка выхода — только когда уже виден пьедестал (раньше «Дальше» мог случайно прервать финиш) */}
      {!preview && done && (clock?.phase === 'podium' || !clock) && <div className="host-actions"><AfterRoundNav pack={pack} gameState={gameState} /></div>}
    </div>
  )
}
