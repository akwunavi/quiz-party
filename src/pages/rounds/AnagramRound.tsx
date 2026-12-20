// ═══ «СКРЭМБЛ» (anagram): доска плиток на проекторе ═══
//
// Механика — «обычный раунд со своей доской» (HANDOFF §3ca): состояние в
// уже существующих полях сессии (question_index, timer_started_at,
// reveal), в мешок `melody` НЕ пишется ничего. Этот компонент вообще ничего
// не пишет в сеть — звук вопроса, автопоказ ответа, автопролистывание и
// кнопки ведущего приходят слотами из HostScreen.tsx (как у QuestionScreen),
// а подсказки и победитель гонки — чистые функции lib/anagram.ts от
// (timer_started_at, now, q.id) и answers, одинаковые на всех экранах.
//
// Разметка — та же вложенность, что у обычного вопроса (host-topbar →
// контент → host-actions), иначе не сработают проверенные правила высот.
import { QuestionNumber } from '../../components/screens/ProjectorControls'
import { isPackPicture } from '../../lib/packMediaKind'
import type { CSSProperties } from 'react'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { TheatreScramble } from '../../theatre/puzzles'
import { AudioGate } from '../../components/AudioGate'
import { BookTeamCard } from '../../ny/book/BookTeamCard'
import { bookUnit } from '../../ny/book/adaptive/safeArea'
import { BookNoteStatic } from '../../ny/book/BookNote'
import { FitImg } from '../../components/FitImg'
import { useFitText } from '../../hooks/useFitText'
import { useNameHyphen } from '../../hooks/useNameHyphen'
import { NAME_FLOOR_U } from '../../lib/fitName'
import { useAnswers } from '../../hooks/useAnswers'
import { useTeams } from '../../hooks/useTeams'
import { useQuestionShown } from '../../hooks/useQuestionShown'
import { displayRoundNumber } from '../../lib/roundMeta'
import { mediaScaleVar, mediaUrl } from '../../lib/media'
import {
  anagramQuestion, anagramHintOrder, anagramHintsOpen, anagramHintTile, anagramMaxHints,
  anagramWinner, anagramStartIso, anagramElapsedMs, formatRaceTime, isAnagramCorrect, hashStr,
  anagramFlightPlan, anagramTeamRows, anagramBookPlan, anagramWordSpecs, anagramPoolScramble, anagramBookCellPlan,
} from '../../lib/anagram'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { AnagramSettings, Answer, GameState, Question, Team } from '../../types/quiz'
import { isForestTheme } from '../../forest/config'
import { ScrambleGame } from '../../forest/stage3/ScrambleGame'
import { useRealTimer } from '../../forest/useTimer'
import { hueOf, tcol } from '../../forest/util'
import type { PreviewCtx } from '../../lib/previewState'
import { serverNow } from '../../lib/serverClock'
import { TeamMark } from '../../components/TeamMark'

/** Страховка посадки плитки, если `transitionend` не придёт (вкладка в
 *  фоне, переход отключён чужим правилом). Отсчёт — от `transitionstart`
 *  (+ длительность перехода + запас), а НЕ от установки transform: на
 *  тяжёлой сцене (декор темы, 3840, слабый ТВ) переход реально стартует
 *  через 400–600 мс после установки — замерено в headless Chromium, и
 *  таймер «от установки» сажал плитку на полпути (HANDOFF §3ca). */
const LAND_AFTER_START_MS = 400
const LAND_NO_START_MS = 2500

/** '0.7s, 0s' → 700 (максимум из списка длительностей). */
function transitionMs(el: HTMLElement): number {
  return Math.max(0, ...getComputedStyle(el).transitionDuration.split(',').map(x => {
    const v = parseFloat(x)
    return Number.isFinite(v) ? (x.trim().endsWith('ms') ? v : v * 1000) : 0
  }))
}

function motionReduced(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    && !document.documentElement.classList.contains('fx-force-motion')
}

type BoardProps = {
  pack: LoadedPack
  round: LoadedRound
  roundIdx: number
  q: Question
  qIndex: number
  qCount: number
  gameState: GameState
  timerSlot?: ReactNode
  effectsSlot?: ReactNode
  actionsSlot?: ReactNode
  /** Предпросмотр в редакторе: ни одного сетевого запроса (хуки получают
   *  null), команды/ответы — фиктивные. Записей в сеть тут нет и в бою. */
  preview?: PreviewCtx
}

/** «Волшебный лес» на проекторе — утверждённая сцена «Семена над поляной» (src/forest/stage3); «Книга» (ny_book, и в
 *  предпросмотре редактора) — перепутанные буквы прямо в клетках слов, без кучи плиток (AnagramBoardBook); остальные темы
 *  и предпросмотр леса — прежняя доска с плитками. Хуков здесь нет: выбор только между компонентами. */
export function AnagramBoard(props: BoardProps) {
  if (isForestTheme(props.pack.theme) && !props.preview) return <ForestAnagramBoard {...props} />
  if (props.pack.theme === 'ny_book' || props.pack.theme === 'theatre') return <AnagramBoardBook {...props} />
  return <AnagramBoardClassic {...props} />
}

/** Тик подсказок и их число — общие для обеих досок: считается от timer_started_at, после показа ответа замирает. */
function useAnagramHints(q: Question, round: LoadedRound, gameState: GameState) {
  const s = (round.settings ?? {}) as AnagramSettings
  const spec = q.answer.mode === 'anagram' ? q.answer : null
  const phrase = spec?.phrase ?? ''
  const orderKey = (spec?.order ?? []).join(',')
  const { template, letters, order, tiles } = useMemo(
    () => anagramQuestion(phrase, spec?.order ?? []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [phrase, orderKey])
  const hintOrder = useMemo(() => anagramHintOrder(letters, hashStr(q.id)), [letters, q.id])

  const startedAt = gameState.timer_started_at
  const reveal = gameState.reveal
  const timerSec = round.timer_seconds
  const intervalSec = s.hintIntervalSec ?? 10

  // Тик — только пока таймер идёт и ответ не показан: после этого экран
  // «успокаивается» (подсказки после конца таймера замирают сами).
  const [now, setNow] = useState(() => serverNow())
  useEffect(() => {
    setNow(serverNow())
    if (!startedAt || reveal) return
    const end = Date.parse(startedAt) + timerSec * 1000
    if (!(serverNow() < end)) return
    const t = setInterval(() => {
      const n = serverNow()
      setNow(n)
      if (n >= end) clearInterval(t)
    }, 250)
    return () => clearInterval(t)
  }, [startedAt, reveal, timerSec])

  const open = anagramHintsOpen({
    nowMs: now, startedAtIso: startedAt, intervalSec, timerSec,
    maxHints: anagramMaxHints(letters.length),
  })
  const hinted = hintOrder.slice(0, open)
  return { s, phrase, orderKey, template, letters, order, tiles, hinted }
}

/** Итог вопроса — общий для обеих досок: в гонке балл первому по серверному accepted_at, иначе — все угадавшие. */
function anagramOutcome(p: { rows: Answer[]; teams: Team[]; phrase: string; race: boolean; shown: ReadonlyMap<string, string>; qid: string; startedAt: string | null }) {
  const { rows, teams, phrase, race } = p
  const winner = race ? anagramWinner(rows, phrase) : null
  const winnerTeam = winner ? teams.find(t => t.id === winner) : undefined
  const start = anagramStartIso(p.shown, p.qid, p.startedAt)
  const winnerRow = winner ? rows.find(r => r.team_id === winner) : undefined
  const winnerMs = winnerRow ? anagramElapsedMs(winnerRow, start.iso) : NaN
  const rightTeams = race ? [] : rows
    .filter(a => (a.is_correct ?? isAnagramCorrect(a.answer_text, phrase)) === true)
    .map(a => teams.find(t => t.id === a.team_id))
    .filter((t): t is NonNullable<typeof t> => !!t)
  return { winnerTeam, start, winnerMs, rightTeams }
}


/** GAME-02 (10.30): панель команд справа от доски. До показа ответа — только название, статус («думает» /
 *  «ответил») и время ответа по СЕРВЕРНЫМ часам (accepted_at − shown_at); ТЕКСТ чужого ответа скрыт, чтобы
 *  зал не подсматривал. После показа — текст (длинные переносятся) и вердикт (когда доска собрана).
 *  Порядок — как у списка команд: строки не прыгают. Вне `.host-screen`: свой fixed, доску не двигает
 *  (экрану резервируется padding-right классом `.has-teams`). */
function AnagramTeamsPanel({ teams, rows, start, phrase, reveal, verdicts, book = false }: {
  teams: Team[]; rows: Answer[]; start: { iso: string | null; approx: boolean }
  phrase: string; reveal: boolean; verdicts: boolean
  /** «Книга»: строки — утверждённая карточка команды (BookTeamCard) вместо плоских плашек */
  book?: boolean
}) {
  const list = anagramTeamRows(teams, rows, start.iso, phrase)
  const sent = list.filter(r => r.sent).length
  return (
    <aside className={`an-teams${teams.length > 8 ? ' dense' : ''}`} aria-label="Команды">
      <div className="an-teams-head">КОМАНДЫ <b>{sent}</b> / {teams.length}</div>
      <ul className={book ? 'bk-an-list' : undefined}>
        {teams.map((t, i) => {
          const r = list[i]
          const mark = reveal && verdicts && r.sent && r.verdict != null ? (r.verdict ? 'ok' : 'no') : ''
          if (book) {
            const when = r.sent ? (Number.isFinite(r.ms) && r.ms >= 0 ? `${start.approx ? '≈ ' : ''}${formatRaceTime(r.ms)}` : 'ответил') : null
            return (
              <li key={t.id} className={`bk-an-row${r.sent ? ' sent' : ''}${mark ? ' ' + mark : ''}`}>
                <BookTeamCard name={t.name} icon={t.icon} color={t.color} ch={teams.length > 8 ? 46 : 60}
                  state={mark === 'ok' ? 'correct' : mark === 'no' ? 'wrong' : 'normal'} score={when ?? 'думает…'} />
                {reveal && r.sent && <div className="bk-an-text">{r.text}</div>}
              </li>
            )
          }
          return (
            <li key={t.id} className={`an-team${r.sent ? ' sent' : ''}${mark ? ' ' + mark : ''}`}
              style={{ borderLeftColor: t.color }}>
              <div className="an-team-top">
                <span className="an-team-name" style={{ color: t.color }}>{t.icon && <TeamMark icon={t.icon} color={t.color} />}{t.name}</span>
                <span className="an-team-st">
                  {r.sent
                    ? <>{Number.isFinite(r.ms) && r.ms >= 0 ? `${start.approx ? '≈ ' : ''}${formatRaceTime(r.ms)}` : 'ответил'}</>
                    : 'думает…'}
                </span>
              </div>
              {reveal && r.sent && <div className="an-team-text">{r.text}{mark && <b className="an-team-mark">{mark === 'ok' ? ' ✓' : ' ✗'}</b>}</div>}
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

/** Итог вопроса под доской (общий для прежней доски и «Книги»): в гонке — кто получает балл и за сколько, иначе — кто угадал. */
function AnagramResult({ book, race, winnerTeam, winnerMs, start, rightTeams, note }: {
  book: boolean; race: boolean; winnerTeam: Team | undefined; winnerMs: number
  start: { iso: string | null; approx: boolean }; rightTeams: Team[]; note?: string | null
}) {
  return (
        <div className="an-result">
          {book
            ? <BookResultLine race={race} winnerTeam={winnerTeam} rightTeams={rightTeams}
                time={Number.isFinite(winnerMs) && winnerMs >= 0 ? `${start.approx ? '≈ ' : ''}ЗА ${formatRaceTime(winnerMs)}` : null} />
            : race
            ? winnerTeam
              ? <div className="an-res-line">
                  <span className="an-res-label">БАЛЛ ПОЛУЧАЕТ</span>
                  <span className="an-res-team" style={{ color: winnerTeam.color }}>
                    {winnerTeam.icon && <TeamMark icon={winnerTeam.icon} color={winnerTeam.color} />}{winnerTeam.name}</span>
                  {Number.isFinite(winnerMs) && winnerMs >= 0 &&
                    <span className="an-res-time">{start.approx ? '≈ ' : ''}ЗА {formatRaceTime(winnerMs)}</span>}
                </div>
              : <div className="an-res-line"><span className="an-res-label">НИКТО НЕ УГАДАЛ</span></div>
            : rightTeams.length
              ? <div className="an-res-line wrap">
                  <span className="an-res-label">УГАДАЛИ</span>
                  {rightTeams.map(t => (
                      <span key={t.id} className="an-res-chip" style={{ color: t.color, borderColor: t.color }}>
                        {t.icon && <TeamMark icon={t.icon} color={t.color} />}{t.name}</span>
                    ))}
                </div>
              : <div className="an-res-line"><span className="an-res-label">НИКТО НЕ УГАДАЛ</span></div>}
          {note && (book ? <BookNoteStatic text={note} /> : <div className="an-res-note">{note}</div>)}
        </div>
  )
}

function AnagramBoardClassic({
  pack, round, roundIdx, q, qIndex, qCount, gameState, timerSlot, effectsSlot, actionsSlot, preview,
}: BoardProps) {
  // ── все хуки — до любого раннего return (React #310) ──
  const liveTeams = useTeams(preview ? null : gameState.game_id)
  const liveAnswers = useAnswers(preview ? null : gameState.game_id, gameState.round_number)
  const shown = useQuestionShown(preview ? null : gameState.game_id)
  const teams = preview ? preview.teams : liveTeams
  const answers = preview ? preview.answers : liveAnswers

  const { s, phrase, orderKey, template, letters, order, tiles, hinted } = useAnagramHints(q, round, gameState)
  const startedAt = gameState.timer_started_at
  const reveal = gameState.reveal
  const paperMode = pack.settings?.play_mode === 'paper'
  const book = pack.theme === 'ny_book'
  const race = (s.mode ?? 'standard') === 'race' && !paperMode

  const hintedKey = hinted.join(',')
  // Плитки, которые ДОЛЖНЫ оказаться в клетках: при показе ответа — все,
  // иначе — плитки открытых подсказок.
  const targets = useMemo(() => reveal
    ? tiles.map((_, p) => p)
    : hinted.map(i => anagramHintTile(order, i)).filter(p => p >= 0),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  [reveal, hintedKey, tiles.length, orderKey])
  const targetsKey = targets.join(',')

  // Севшие плитки: плитка спрятана (.used), буква видна в клетке.
  const [landed, setLanded] = useState<ReadonlySet<number>>(() => new Set())
  // Все плитки сели после показа ответа — пул убирается из раскладки
  // (.an-board.done), useFitText пересчитывает кегль под одни клетки.
  const allLanded = reveal && tiles.every((_, p) => landed.has(p))
  const boardRef = useFitText<HTMLDivElement>([q.id, reveal, letters.length, allLanded])
  const firstRun = useRef(true)
  // Реестр ТЕКУЩИХ полётов: плитка → клетка назначения + отмена (снять
  // .fly/transform, слушатели, страховочный таймер). Раньше очистка эффекта
  // отменяла только rAF, а таймеры посадки и слушатели жили дальше: ↻ повтор
  // или смена стадии посреди полёта «сажали» плитку в клетку без подсказки,
  // а показ ответа посреди полёта подсказки перезамерял плитку в полёте и
  // уводил мимо клетки (ревью 9.74).
  const flights = useRef(new Map<number, { cell: number; cancel: () => void }>())

  // ── FLIP-перелёт плитки в клетку ──
  // Только transform (раскладку не трогает — useFitText не сбивается).
  // Первый проход на этом вопросе (перезагрузка проектора посреди вопроса)
  // и reduced-motion — без полёта, сразу конечное состояние.
  useLayoutEffect(() => {
    const board = boardRef.current
    const want = new Map(targets.map(p => [p, order[p]] as [number, number]))
    const instant = firstRun.current || motionReduced() || !board
    firstRun.current = false
    const flyingCells = new Map([...flights.current].map(([p, f]) => [p, f.cell] as [number, number]))
    const plan = anagramFlightPlan(want, landed, flyingCells)
    // полёты, чья цель исчезла или сменилась, — отменить (плитка в пул)
    for (const p of instant ? [...flights.current.keys()] : plan.cancel) {
      flights.current.get(p)?.cancel()
      flights.current.delete(p)
    }
    // стоящие плитки, которые больше не цель, — обратно в пул
    if (board) {
      board.querySelectorAll<HTMLElement>('.an-tile').forEach(el => {
        const p = Number(el.dataset.p)
        if (!want.has(p) && !flights.current.has(p)) { el.style.transform = ''; el.classList.remove('fly') }
      })
    }
    setLanded(prev => {
      const kept = new Set([...prev].filter(p => want.has(p)))
      if (instant) targets.forEach(p => kept.add(p))
      return kept.size === prev.size && [...kept].every(p => prev.has(p)) ? prev : kept
    })
    if (instant || !board || !plan.start.length) return
    // после useFitText (он тоже в rAF) — меряем уже подогнанную раскладку
    const raf = requestAnimationFrame(() => {
      for (const p of plan.start) {
        if (flights.current.has(p)) continue
        const cellIdx = order[p]
        const tile = board.querySelector<HTMLElement>(`.an-tile[data-p="${p}"]`)
        const cell = board.querySelector<HTMLElement>(`.an-cell[data-i="${cellIdx}"]`)
        if (!tile || !cell) { setLanded(prev => new Set(prev).add(p)); continue }
        const a = tile.getBoundingClientRect(), b = cell.getBoundingClientRect()
        const dx = (b.left + b.width / 2) - (a.left + a.width / 2)
        const dy = (b.top + b.height / 2) - (a.top + a.height / 2)
        const sx = a.width ? b.width / a.width : 1
        const sy = a.height ? b.height / a.height : 1
        tile.classList.add('fly')
        tile.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`
        const durMs = transitionMs(tile)
        let timer = 0
        const detach = () => {
          clearTimeout(timer)
          tile.removeEventListener('transitionend', onEnd)
          tile.removeEventListener('transitionstart', onStart)
        }
        const land = () => {
          if (flights.current.get(p)?.cancel !== cancel) return
          detach()
          flights.current.delete(p)
          setLanded(prev => (prev.has(p) ? prev : new Set(prev).add(p)))
        }
        const cancel = () => {
          detach()
          tile.classList.remove('fly')   // без перехода — сразу в пул
          tile.style.transform = ''
        }
        const arm = (ms: number) => { clearTimeout(timer); timer = window.setTimeout(land, ms) }
        const onEnd = (e: TransitionEvent) => { if (e.propertyName === 'transform') land() }
        const onStart = (e: TransitionEvent) => {
          if (e.propertyName === 'transform') arm(durMs + LAND_AFTER_START_MS)
        }
        flights.current.set(p, { cell: cellIdx, cancel })
        tile.addEventListener('transitionend', onEnd)
        tile.addEventListener('transitionstart', onStart)
        // перехода нет вовсе (длительность 0) — садимся сразу
        arm(durMs > 0 ? LAND_NO_START_MS : 0)
      }
    })
    return () => cancelAnimationFrame(raf)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetsKey, q.id])

  // размонтирование — отменить все полёты (таймеры и слушатели)
  useEffect(() => {
    const f = flights.current
    return () => { f.forEach(x => x.cancel()); f.clear() }
  }, [])

  // ── вычисления для разметки (без хуков) ──
  const media = q.media.question ?? []
  const imgs = q.media.hidden ? [] : media.filter(isPackPicture).slice(0, 1)
  const clue = q.question_text.trim()
  const rows = answers.filter(a => a.question_ref === `q-${q.id}`)
  const hintedSet = new Set(hinted)
  const landedCells = new Map<number, number>()   // клетка → плитка
  landed.forEach(p => landedCells.set(order[p], p))
  const { winnerTeam, start, winnerMs, rightTeams } = anagramOutcome({ rows, teams, phrase, race, shown, qid: q.id, startedAt })
  // на бумаге ответов в базе нет — результат зачитывает ведущий по бланкам
  const showResult = allLanded && !paperMode

  const showTeams = !paperMode && !preview && teams.length > 0
  return (
    <>
    <div className={`host-screen grid-bg an-screen mode-${race ? 'race' : 'standard'}${
      imgs.length ? ' has-media' : ''}${clue ? '' : ' no-clue'}${showTeams ? ' has-teams' : ''}${teams.length > 6 ? ' many-teams' : ''}`}>
      <AudioGate />
      {effectsSlot}
      <div className="host-topbar">
        <QuestionNumber round={displayRoundNumber(pack, roundIdx)} index={qIndex} total={qCount}>{race && ' · ГОНКА'}</QuestionNumber>
        {timerSlot}
      </div>

      {clue && <div className="an-clue">{clue}</div>}
      {imgs.length > 0 && (
        <div className="q-media-grid n1" style={mediaScaleVar(q)}>
          {imgs.map((m, i) => <FitImg key={i} src={mediaUrl(m)} />)}
        </div>
      )}

      <div className="an-board-wrap">
        <div className={`an-board${allLanded ? ' done' : ''}`} ref={boardRef} style={{ ...(({ tw, cw }) => ({ '--tw': tw, '--cw': cw }))(anagramBookPlan(tiles.length, anagramWordSpecs(template.words))) } as CSSProperties}>
          <div className="an-tiles">
            {tiles.map((ch, p) => (
              <span key={p} data-p={p}
                className={`an-tile${landed.has(p) ? ' used' : ''}`}>{ch}</span>
            ))}
          </div>
          <div className="an-words">
            {template.words.map((w, wi) => (
              <span className="an-word" key={wi}>
                {w.map((c, ci) => {
                  if (c.kind === 'fixed') return <span key={ci} className="an-cell fixed">{c.ch}</span>
                  const p = landedCells.get(c.idx)
                  const on = p != null
                  const isHint = hintedSet.has(c.idx) && on
                  return <span key={ci} data-i={c.idx}
                    className={`an-cell${isHint ? ' hint' : ''}${on && !isHint ? ' filled' : ''}`}>
                    {on ? letters[c.idx] : ''}</span>
                })}
              </span>
            ))}
          </div>
        </div>
      </div>

      {showResult && <AnagramResult book={book} race={race} winnerTeam={winnerTeam} winnerMs={winnerMs} start={start}
        rightTeams={rightTeams} note={q.answer_note} />}

      {actionsSlot}
    </div>
    {showTeams && <AnagramTeamsPanel teams={teams} rows={rows} start={start} phrase={phrase}
      reveal={reveal} verdicts={allLanded} book={book} />}
    </>
  )
}

/** Имя команды в нижней панели итога «Книги»: чернилами, без плитки/рамки; кегль подгоняет useFitText (длинное имя — переносится по словам, максимум в две строки,
 *  потом уменьшается). Коробка `.bk-res-nbox` держит размер и предел высоты, сам текст — `.bk-res-name`. */
function BookResultName({ name }: { name: string }) {
  const { text, onFit } = useNameHyphen(name, () => NAME_FLOOR_U * bookUnit({ w: window.innerWidth, h: window.innerHeight }))   // 10.87: длинное слово — мягкие переносы после ужима
  const fit = useFitText<HTMLSpanElement>([text], { onFit, range: () => {
    const u = bookUnit({ w: window.innerWidth, h: window.innerHeight })
    return { min: 20 * u, max: 52 * u }
  } })
  return <span className="bk-res-nbox"><span ref={fit} className="bk-res-name">{text}</span></span>
}

/** Нижняя панель итога «Скрэмбла» в «Книге» (10.76): ОДНА строка на ОДНОЙ базовой линии — подпись · имя команды · время (или «УГАДАЛИ» · имена через широкий просвет).
 *  Никаких плиток в панели (плитка в плашке — дубль); выравнивание проверяет e2e/book/scramble-winner-check.cjs. */
function BookResultLine({ race, winnerTeam, rightTeams, time }: {
  race: boolean; winnerTeam: Team | undefined; rightTeams: Team[]; time: string | null
}) {
  const names = race ? (winnerTeam ? [winnerTeam] : []) : rightTeams
  if (!names.length) return <div className="bk-res-line"><span className="bk-res-label">НИКТО НЕ УГАДАЛ</span></div>
  return (
    <div className={`bk-res-line${race ? '' : ' multi'}`}>
      <span className="bk-res-label">{race ? 'БАЛЛ ПОЛУЧАЕТ' : 'УГАДАЛИ'}</span>
      {names.map(t => <span key={t.id} className="bk-res-item"><BookResultName name={t.name} /></span>)}
      {race && time && <span className="bk-res-time">{time}</span>}
    </div>
  )
}

/** «Книга»: перепутанные буквы ПРЯМО В КЛЕТКАХ слов, отдельной кучи плиток нет (решение ведущего 28.11.2026). Что за буква и когда
 *  открывается подсказкой — прежние функции (useAnagramHints), здесь только вид: anagramPoolScramble раскладывает общую кучу букв по клеткам, не привязывая к словам; было — по каждому
 *  слова в клетки, подсказка встаёт на место золотом и закрепляется, показ ответа — правильные буквы во всех клетках. Игровая
 *  логика (проверка, подсказки, гонка, очки) не тронута; ничего не пишется в сеть. */
function AnagramBoardBook({
  pack, round, roundIdx, q, qIndex, qCount, gameState, timerSlot, effectsSlot, actionsSlot, preview,
}: BoardProps) {
  // ── все хуки — до любого раннего return (React #310) ──
  const liveTeams = useTeams(preview ? null : gameState.game_id)
  const liveAnswers = useAnswers(preview ? null : gameState.game_id, gameState.round_number)
  const shown = useQuestionShown(preview ? null : gameState.game_id)
  const teams = preview ? preview.teams : liveTeams
  const answers = preview ? preview.answers : liveAnswers
  const { s, phrase, template, order, hinted } = useAnagramHints(q, round, gameState)
  const startedAt = gameState.timer_started_at
  const reveal = gameState.reveal
  const paperMode = pack.settings?.play_mode === 'paper'
  const race = (s.mode ?? 'standard') === 'race' && !paperMode
  const words = useMemo(() => anagramPoolScramble(template, order, hinted, reveal), [template, order, hinted, reveal])
  const plan = useMemo(() => anagramBookCellPlan(anagramWordSpecs(template.words)), [template])

  const media = q.media.question ?? []
  const imgs = q.media.hidden ? [] : media.filter(isPackPicture).slice(0, 1)
  const clue = q.question_text.trim()
  const rows = answers.filter(a => a.question_ref === `q-${q.id}`)
  const { winnerTeam, start, winnerMs, rightTeams } = anagramOutcome({ rows, teams, phrase, race, shown, qid: q.id, startedAt })
  const showTeams = !paperMode && !preview && teams.length > 0
  // The theatre uses the same pooled scramble, server hints, finish time and verdicts.
  if (pack.theme === 'theatre') {
    const list = paperMode ? [] : anagramTeamRows(teams, rows, start.iso, phrase).map((r, i) => {
      const elapsed = r.sent && Number.isFinite(r.ms) && r.ms >= 0
        ? (start.approx ? '≈ ' : '') + formatRaceTime(r.ms) : ''
      return { id: r.teamId, name: teams[i].name,
        text: reveal ? r.text : elapsed || (r.sent ? 'Принят' : '—'),
        verdict: reveal ? r.verdict : null }
    })
    const names = race ? (winnerTeam ? [winnerTeam] : []) : rightTeams
    const result = reveal && list.length > 0 && (names.length ? <>
      <small>{race ? 'Балл получает' : 'Угадали'}</small>
      <strong>{names.length > 2 ? `${names.length} / ${teams.length} команд` : names.map(t => t.name).join(' · ')}</strong>
      {race && Number.isFinite(winnerMs) && winnerMs >= 0 && <small>{start.approx ? '≈ ' : ''}за {formatRaceTime(winnerMs)}</small>}
    </> : <small>Никто не угадал</small>)
    return <>
      {!preview && <AudioGate />}{effectsSlot}
      <TheatreScramble title={round.title_lines.join(' ')} label={`Вопрос ${qIndex+1} из ${qCount}`} q={q}
        words={words} race={race} reveal={reveal} rows={list} result={result} startedAt={startedAt}
        total={round.timer_seconds} preview={!!preview}/>
      {actionsSlot}
    </>
  }
  return (
    <>
    <div className={`host-screen grid-bg an-screen an-inplace mode-${race ? 'race' : 'standard'}${
      imgs.length ? ' has-media' : ''}${clue ? '' : ' no-clue'}${showTeams ? ' has-teams' : ''}${teams.length > 6 ? ' many-teams' : ''}`}>
      <AudioGate />
      {effectsSlot}
      <div className="host-topbar">
        <QuestionNumber round={displayRoundNumber(pack, roundIdx)} index={qIndex} total={qCount}>{race && ' · ГОНКА'}</QuestionNumber>
        {timerSlot}
      </div>

      {clue && <div className="an-clue">{clue}</div>}
      {imgs.length > 0 && (
        <div className="q-media-grid n1" style={mediaScaleVar(q)}>
          {imgs.map((m, i) => <FitImg key={i} src={mediaUrl(m)} />)}
        </div>
      )}

      <div className="an-board-wrap">
        <div className={`bk-an-board${reveal ? ' revealed' : ''}`} style={{ '--cw': plan.cw } as CSSProperties}>
          {words.map((w, wi) => (
            <span className="bk-an-word" key={wi}>
              {w.map((c, ci) => c.kind === 'fixed'
                ? <span key={ci} className="bk-an-c fixed">{c.ch}</span>
                : <span key={ci} data-i={c.idx} style={{ '--k': c.idx } as CSSProperties}
                    className={`bk-an-c ${c.set ? 'set' : 'mix'}`}>{c.ch}</span>)}
            </span>
          ))}
        </div>
      </div>

      {reveal && !paperMode && <AnagramResult book race={race} winnerTeam={winnerTeam} winnerMs={winnerMs} start={start}
        rightTeams={rightTeams} note={q.answer_note} />}

      {actionsSlot}
    </div>
    {showTeams && <AnagramTeamsPanel teams={teams} rows={rows} start={start} phrase={phrase}
      reveal={reveal} verdicts={reveal} book />}
    </>
  )
}

/** «Скрэмбл» в «Волшебном лесу». Данные и правила — те же, что у прежней доски (useAnagramHints, anagramOutcome),
 *  звук/автопоказ/автопролистывание и кнопки — те же слоты из HostScreen. Таймер-одуванчик считает от того же
 *  timer_started_at; гонг играет он (кольцо timerSlot здесь не монтируется — иначе гонг прозвучал бы дважды). */
function ForestAnagramBoard({ pack, round, q, qIndex, qCount, gameState, effectsSlot, actionsSlot }: BoardProps) {
  const teams = useTeams(gameState.game_id)
  const answers = useAnswers(gameState.game_id, gameState.round_number)
  const shown = useQuestionShown(gameState.game_id)
  const { s, phrase, template, letters, order, hinted } = useAnagramHints(q, round, gameState)
  const startedAt = gameState.timer_started_at
  const reveal = gameState.reveal
  const paperMode = pack.settings?.play_mode === 'paper'
  const race = (s.mode ?? 'standard') === 'race' && !paperMode
  // возвращённый показанный вопрос (reveal без таймера) — таймера нет вовсе, как у прежней доски
  const timerOff = reveal && !startedAt
  const tm = useRealTimer(timerOff ? null : startedAt, round.timer_seconds, true)

  const media = q.media.question ?? []
  const img = q.media.hidden ? null : media.find(isPackPicture) ?? null
  const rows = answers.filter(a => a.question_ref === `q-${q.id}`)
  const { winnerTeam, start, winnerMs, rightTeams } = anagramOutcome({ rows, teams, phrase, race, shown, qid: q.id, startedAt })
  const col = (c: string) => tcol(hueOf(c))
  const chip = (t: Team) => <em key={t.id} style={{ color: col(t.color), borderColor: col(t.color) }}>{t.icon && <TeamMark icon={t.icon} color={t.color} />}{t.name}</em>
  const note = q.answer_note ? <span className="scA-note">{q.answer_note}</span> : null
  // на бумаге ответов в базе нет — результат зачитывает ведущий по бланкам
  const result = paperMode ? null : race
    ? winnerTeam
      ? <><span>балл получает</span>{chip(winnerTeam)}{Number.isFinite(winnerMs) && winnerMs >= 0 && <span className="scA-tm">{start.approx ? '≈ ' : ''}за {formatRaceTime(winnerMs)}</span>}{note}</>
      : <><span>никто не угадал</span>{note}</>
    : rightTeams.length
      ? <><span>угадали</span>{rightTeams.map(chip)}{note}</>
      : <><span>никто не угадал</span>{note}</>
  // сколько строк займёт результат (28px: ~13,5 px на знак, у плашки поля и зазор ~50 px; ширина строки 1460)
  const chars = (race ? [winnerTeam].filter(Boolean) as Team[] : rightTeams).reduce((a, t) => a + t.name.length * 13.5 + 50, race ? 420 : 130)
  const resultLines = Math.ceil(chars / 1460) + (q.answer_note ? Math.ceil(q.answer_note.length / 110) : 0)
  return (
    <>
      <AudioGate />
      {effectsSlot}
      <ScrambleGame title={round.title_lines.join(' ')} qn={qIndex + 1} qcount={qCount} race={race}
        clue={q.question_text.trim()} img={img ? mediaUrl(img) : null} template={template} letters={letters} order={order}
        hinted={hinted} reveal={reveal} n={timerOff || reveal ? null : startedAt ? tm.left : round.timer_seconds}
        total={round.timer_seconds} result={result} resultLines={resultLines} />
      {!paperMode && teams.length > 0 && <AnagramTeamsPanel teams={teams} rows={rows} start={start} phrase={phrase}
        reveal={reveal} verdicts={reveal} />}
      {actionsSlot}
    </>
  )
}
