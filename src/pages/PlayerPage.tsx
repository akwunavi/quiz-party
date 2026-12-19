import { useTimedPack } from '../lib/remoteTiming'
import { RoomPicker } from './RoomPicker'
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { useGameState } from '../hooks/useGameState'
import { loadPack, displayRoundNumber, type LoadedPack, type LoadedRound } from '../lib/packLoader'
import { registerTeam, heartbeat } from '../lib/gameActions'
import { rateQuestion, saveRoundComment } from '../lib/ratings'
import { useBlitz } from '../lib/blitzApi'
import { currentTeam, MAX_ATTEMPTS, SKIP_MARK, NEXT_DELAY_MS } from '../lib/blitzState'
import { effectiveBet, raceOf } from '../lib/bulldog/bets'
import { enqueueAnswer, dropPending, withStake, hasPending } from '../lib/answerQueue'
import { jeopardyRef } from '../lib/jeopardyRef'
import { ConnectionDot } from '../components/ConnectionDot'
import { ThemeLayer } from '../components/ThemeLayer'
import { lettersFromAnswers } from '../components/CrosswordView'
import { PlayerCrossword } from '../components/PlayerCrossword'
import { pickWordAt } from '../lib/crosswordFit'
import { supabase } from '../lib/supabase'
import { isLocalMode } from '../lib/transport/mode'
import { room } from '../lib/transport'
import { uuid } from '../lib/uuid'
import type { AnswerSpec, Team, CrosswordGrid, Answer, JeopardyTheme, RaceSettings, MelodySettings } from '../types/quiz'
import { revealPointsFor } from '../lib/scoring'
import { revealFormState, revealSentPhase } from '../lib/reveal'
import { spendsEdit } from '../lib/edits'
import {
  anagramQuestion, anagramHintOrder, anagramHintsOpen, anagramMaxHints, applyHints, placeTile,
  clearCell, clearBoard, boardText, boardComplete, hashStr, anagramLocalKey, readAnagramLocal,
  persistAnagramLocal, anagramPlayerVerdict, type AnagramBoardState, type AnagramLocal,
} from '../lib/anagram'
import { useAnswers } from '../hooks/useAnswers'
import { BulldogPicker } from '../components/BulldogPicker'
import { dogNames } from '../lib/bulldog/config'
import { countsByDog, raceRef } from '../lib/bulldog/bets'
import { TEAM_PALETTE } from '../lib/teamColors'
import { TEAM_EMOJI_GROUPS } from '../lib/teamEmoji'
import { BottomSheet } from '../components/BottomSheet'
import { Hint, useHint } from '../components/Hint'
import { ChoiceOption } from '../components/ChoiceOption'
import { choicesHaveText, orderPosition, choiceLayout } from '../lib/choiceOptions'
import { serverNow } from '../lib/serverClock'
import { starMultFor, starPoints, starVisible } from '../lib/melodyStars'
import { MELODY_BIDS, topFor, topLeft, topLimitsOf, topButtonState, normalizeBid, effSec } from '../lib/melodyAuction'
import { melodyPoints } from '../lib/melody'
import { currentJudge, judgeScopeOf } from '../lib/melodyJudgeFlow'
import { MelStar } from '../components/MelStar'
import { computeStakesPenalty, stakesPhoneSummary, resolveStake, answerTextForStake, clearedStillApplies } from '../lib/stakesPenalty'
import { TeamMark, TeamIcon } from '../components/TeamMark'
import { DuelPlayer } from './player/DuelPlayer'
import { MazePlayer } from './player/MazePlayer'

// ═══ Экран игрока — механика перенесена из старого проекта ═══
// Список ВСЕХ вопросов раунда карточками: открываются по мере зачитывания,
// ответы правятся весь раунд (лимит исправлений), ставки, локальный кеш.
// На фазе ответов — свой разбор с ✓/✗.

const TEAM_LS = 'qp-team'

/** Полная очистка следов прошлой игры в телефоне.
 *  Удалять одну лишь команду мало: рядом лежат неотправленная очередь
 *  ответов и черновики по каждому раунду (`qp-answers-<игра>-<раунд>`).
 *  Без них на новой игре всплывали старые ответы. */
function forgetPlayerData() {
  try {
    localStorage.removeItem(TEAM_LS)
    localStorage.removeItem('qp-answer-queue')
    for (const k of Object.keys(localStorage)) {
      if (k.startsWith('qp-answers-')) localStorage.removeItem(k)
    }
  } catch { /* приватный режим — не критично */ }
}

export function PlayerPage() {
  const { gameState, loading: gsLoading, roomId } = useGameState()
  const [sourcePack, setPack] = useState<LoadedPack | null>(null)
  const pack = useTimedPack(sourcePack, gameState)
  const [team, setTeam] = useState<Team | null>(() => {
    try { return JSON.parse(localStorage.getItem(TEAM_LS) ?? 'null') } catch { return null }
  })

  useEffect(() => {
    if (gameState?.pack_id) void loadPack(gameState.pack_id, false, false, true).then(setPack).catch(() => {})
    else setPack(null)
  }, [gameState?.pack_id])

  // Команда, сохранённая в телефоне, действительна только пока она ЕСТЬ в базе.
  // Раньше при новой игре телефон просто перепривязывал старую команду к новому
  // game_id — поэтому после полной очистки на экране снова всплывало старое
  // название, и помогал только сброс кеша браузера.
  useEffect(() => {
    if (!team || !gameState) return
    let alive = true
    let timer: ReturnType<typeof setTimeout> | undefined
    // 10.80 (ревью): «связи нет» ≠ «команды нет». На ошибке запроса ничего не
    // забываем и ПОВТОРЯЕМ проверку с нарастающей паузой, пока не придёт
    // определённый ответ — иначе телефон со старой командой молча доживал бы
    // игру, а его ответы никто не видел.
    const check = async (attempt: number) => {
      let row: { id: string; game_id: string | null } | null = null
      try {
        if (isLocalMode()) {
          // бар без облака: команды лежат на локальном сервере, а не в облаке
          row = (await room.listTeams(gameState.game_id)).find(t => t.id === team.id) ?? null
        } else {
          const { data, error } = await supabase.from('teams')
            .select('id, game_id').eq('id', team.id).maybeSingle()
          if (error) throw error
          row = data
        }
      } catch {
        if (alive) timer = setTimeout(() => { void check(attempt + 1) }, Math.min(30000, 2000 * 2 ** attempt))
        return
      }
      if (!alive) return
      if (!row) {
        // команду удалили вместе с игрой — забываем её и просим зайти заново
        forgetPlayerData()
        setTeam(null)
        return
      }
      if (row.game_id !== gameState.game_id) {
        // Идёт ДРУГАЯ игра: сохранённая команда действительна только для своей
        // игры — забываем её и просим зарегистрироваться заново.
        forgetPlayerData()
        setTeam(null)
      }
    }
    void check(0)
    return () => { alive = false; if (timer) clearTimeout(timer) }
  }, [team?.id, gameState?.game_id])

  useEffect(() => {
    if (!team) return
    void heartbeat(team.id)
    const t = setInterval(() => { void heartbeat(team.id) }, 5000)
    return () => clearInterval(t)
  }, [team?.id])


  if (!gsLoading && !roomId) return <RoomPicker route="/player" forPlayer />
  return (
    <ThemeLayer theme={pack?.theme ?? 'classic'}>
      <PlayerInner gameState={gameState} pack={pack} team={team} setTeam={t => {
        localStorage.setItem(TEAM_LS, JSON.stringify(t)); setTeam(t)
      }} />
    </ThemeLayer>
  )
}

function PlayerInner({ gameState, pack, team, setTeam }: {
  gameState: ReturnType<typeof useGameState>['gameState']
  pack: LoadedPack | null; team: Team | null; setTeam: (t: Team) => void
}) {
  if (!gameState) return <Waiting message="ЗАГРУЗКА…" />
  if (!team) return <Register onDone={setTeam} gameId={gameState.game_id} />

  const round = pack?.rounds[gameState.round_number]
  const phase = gameState.phase

  if (!pack || phase === 'lobby') return <Waiting team={team} message="ОЖИДАЕМ НАЧАЛА ИГРЫ" />
  if (phase === 'round_intro') return <Waiting team={team}
    message={`РАУНД ${pack ? displayRoundNumber(pack, gameState.round_number) : ''}`} sub="Слушай правила" />
  if (phase === 'scoreboard') return <Waiting team={team} message="ПОДВОДИМ ИТОГИ…" />
  if (phase === 'counting') return <Waiting team={team} message="СЧИТАЕМ БАЛЛЫ"
    sub="Ведущий сводит результаты — скоро объявим победителей" />
  if (phase === 'break') return <Waiting team={team} message="ПЕРЕРЫВ" sub="Разомнись, налей выпить :)" />
  if (phase === 'finale') return <Waiting team={team} message="ИГРА ЗАВЕРШЕНА" sub="Спасибо за игру! Смотри на проектор 🎉" />
  if (phase === 'show_answers' && round)
    return <PlayerReview team={team} round={round} roundNumber={gameState.round_number}
      label={displayRoundNumber(pack, gameState.round_number)} gameState={gameState} />
  if (phase === 'question' && round?.mechanic === 'race')
    return <RacePlayer key={`${gameState.game_id}-${gameState.round_number}`} team={team} gameState={gameState} round={round}
      roundLabel={displayRoundNumber(pack, gameState.round_number)} />
  if (phase === 'question' && round?.mechanic === 'melody')
    return <MelodyPlayer team={team} gameState={gameState} voidTies={!!(round.settings as MelodySettings).voidTies}
      autoJudge={!!(round.settings as MelodySettings).autoJudge}
      roundLabel={displayRoundNumber(pack, gameState.round_number)} />
  // «Дуэль мелодий» (10.129, HANDOFF §3hd): свой экран игрока; общий AnswerForm сюда пускать нельзя (у раунда нет «вопроса по порядку»)
  if (phase === 'question' && round?.mechanic === 'melody_duel')
    return <DuelPlayer key={`${gameState.game_id}-${gameState.round_number}`} team={team} gameState={gameState} round={round} />
  // «Лабиринт» (10.138, HANDOFF §3he): свой экран игрока; общий AnswerForm сюда пускать нельзя (у раунда нет «вопроса по порядку»)
  if (phase === 'question' && round?.mechanic === 'maze')
    return <MazePlayer key={`${gameState.game_id}-${gameState.round_number}`} team={team} gameState={gameState} round={round}
      paper={pack?.settings?.play_mode === 'paper'} />
  if (phase === 'question' && round?.mechanic === 'four_pics')
    return <RevealPlayer team={team} gameState={gameState} round={round}
      roundLabel={displayRoundNumber(pack, gameState.round_number)} />
  if (phase === 'question' && round?.mechanic === 'anagram')
    // key по вопросу: состояние доски не должно переживать смену вопроса
    // (ревью 9.74, блокер); вторая линия — ключ внутри самого состояния
    return <AnagramPlayer key={`${gameState.game_id}-${round.questions[gameState.question_index]?.id ?? 'none'}`}
      team={team} gameState={gameState} round={round}
      roundLabel={displayRoundNumber(pack, gameState.round_number)} />
  // «Скрэмбл» фазы «время ответов» не использует (ответ показывается после
  // каждого вопроса) — общий AnswerForm сюда пускать нельзя
  if (phase === 'answer_time' && round?.mechanic === 'anagram')
    return <Waiting team={team} message="СМОТРИ НА ЭКРАН" />
  if (phase === 'question' && round?.mechanic === 'jeopardy')
    return <JeopardyPlayer team={team} gameState={gameState} round={round}
      roundLabel={displayRoundNumber(pack, gameState.round_number)} />
  if (phase === 'question' && round?.mechanic === 'blitz')
    return <BlitzPlayer team={team} gameState={gameState} round={round} />
  if ((phase === 'question' || phase === 'answer_time') && round)
    return <AnswerForm team={team} round={round} gameState={gameState}
      roundLabel={displayRoundNumber(pack, gameState.round_number)} />
  return <Waiting team={team} message="СМОТРИ НА ЭКРАН" />
}

/** Своя игра у игрока: ведущий открывает плитку — команда пишет ответ.
 *  Ответ уходит с меткой плитки, которую ведущий видит в модалке по скорости. */
function JeopardyPlayer({ team, gameState, roundLabel, round }: {
  team: Team; roundLabel: string
  round?: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState<string | null>(null)
  // плитка считается открытой, когда ведущий её запустил (пошёл таймер).
  // Раньше поле ответа висело всегда — команда набирала ответ заранее,
  // ещё не услышав трек.
  const open = !!gameState.timer_started_at
  // стоимость открытой плитки: по сквозному номеру находим её в темах
  const themes = (round?.settings as { themes?: JeopardyTheme[] })?.themes ?? []
  let flat = gameState.question_index
  let value: number | null = null
  for (const t of themes) {
    if (flat < t.tiles.length) { value = t.tiles[flat]?.value ?? null; break }
    flat -= t.tiles.length
  }
  // при смене плитки очищаем поле, иначе уедет прошлый ответ
  useEffect(() => { setDraft(''); setSent(null) }, [gameState.question_index])

  if (!open) return (
    <div className="pl-root pl-calm">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        <div className="pl-notice acc">СВОЯ ИГРА</div>
        <div className="pl-card">
          <div className="pl-card-body" style={{ textAlign: 'center' }}>
            <div className="pl-wait">Ждём, пока ведущий откроет плитку</div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="pl-root">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        <div className="pl-notice acc">СВОЯ ИГРА · СЛУШАЙ ТРЕК НА ЭКРАНЕ</div>
        <div className="pl-card">
          <div className="pl-qlabel">
            ОТВЕТ НА ПЛИТКУ{value != null && <b className="pl-tile-value">{value}</b>}
          </div>
          <div className="pl-card-body">
            <div className="pl-input-col">
              <input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Ответ" />
              <button className="pl-send" disabled={!draft.trim() || draft.trim() === sent} onClick={() => {
                void enqueueAnswer({
                  team_id: team.id, game_id: gameState.game_id,
                  // ключ с номером раунда: два раунда «Своей игры» в одном
                  // паке иначе перетирали ответы друг друга (см. lib/jeopardyRef.ts)
                  question_ref: jeopardyRef(gameState.round_number, gameState.question_index),
                  round_number: gameState.round_number, answer_text: draft.trim(),
                })
                setSent(draft.trim())
              }}>{sent ? 'Изменить ответ' : 'Отправить'}</button>
            </div>
            {sent && <div className="pl-sent">Отправлено: {sent}</div>}
            <div className="ed-hint">Кто ответит быстрее — тот выше в списке у ведущего</div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** «3 попытки» у игрока: поле ответа. Внутри ОДНОЙ фазы ответ можно менять (лимит max_edits тут не при чём — у механики своя цена ответа по фазе);
 *  ответ, принятый в прошлой фазе, в следующих фазах менять нельзя — форма недоступна до разбора (`revealFormState`, lib/reveal.ts).
 *  Источник «уже отвечали» — своя отправка (она ещё может лететь в очереди) ИЛИ строка в базе (переживает перезагрузку страницы). */
function RevealPlayer({ team, gameState, round, roundLabel }: {
  team: Team; roundLabel: string
  round: LoadedRound
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const q = round.questions[gameState.question_index]
  const rawRv = gameState.melody?.rv ?? {}
  const rv = q && rawRv.qid === q.id ? rawRv : {}
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState<string | null>(null)
  const [sentPhase, setSentPhase] = useState<number | null>(null)
  const answers = useAnswers(gameState.game_id, gameState.round_number, 3000)
  // смена вопроса — сбрасываем черновик, иначе останется ответ на прошлый
  // (та же ловушка уже чинили в JeopardyPlayer)
  useEffect(() => { setDraft(''); setSent(null); setSentPhase(null) }, [q?.id])

  if (!q) return <Waiting team={team} message="СМОТРИ НА ЭКРАН" />

  if (!rv.phase) return (
    <div className="pl-root pl-calm">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        <div className="pl-notice acc">3 ПОПЫТКИ</div>
        <div className="pl-card"><div className="pl-card-body" style={{ textAlign: 'center' }}>
          <div className="pl-wait">Ждём начала</div>
        </div></div>
      </div>
    </div>
  )

  const mine = answers.find(a => a.team_id === team.id && a.question_ref === `q-${q.id}`)
  const prevPhase = revealSentPhase(sentPhase, mine)
  const shownAnswer = sent ?? (mine?.answer_text.trim() ? mine.answer_text : null)
  const form = revealFormState(rv.phase, prevPhase)

  const send = () => {
    void enqueueAnswer({
      team_id: team.id, game_id: gameState.game_id, question_ref: `q-${q.id}`,
      round_number: gameState.round_number, answer_text: draft.trim(),
      stake: typeof rv.phase === 'number' ? rv.phase : null,
    })
    setSent(draft.trim())
    setSentPhase(typeof rv.phase === 'number' ? rv.phase : null)
  }

  if (form === 'closed') {
    return (
      <div className="pl-root pl-calm">
        <PlayerHeader team={team} round={roundLabel} />
        <ConnectionDot />
        <div className="pl-list">
          <div className="pl-notice acc">3 ПОПЫТКИ · РАЗБОР</div>
          <div className="pl-card"><div className="pl-card-body">
            <div className="pl-sent">Ваш ответ: {shownAnswer ?? '—'}</div>
          </div></div>
        </div>
      </div>
    )
  }

  if (form === 'locked') {
    return (
      <div className="pl-root pl-calm">
        <PlayerHeader team={team} round={roundLabel} />
        <ConnectionDot />
        <div className="pl-list">
          <div className="pl-notice acc">3 ПОПЫТКИ · ФАЗА {rv.phase}</div>
          <div className="pl-card"><div className="pl-card-body" data-testid="reveal-locked">
            <div className="pl-sent">Ответ принят в фазе {prevPhase}: {shownAnswer ?? '—'}</div>
            <div className="ed-hint">Менять ответ в следующих фазах нельзя — ждём разбор</div>
          </div></div>
        </div>
      </div>
    )
  }

  return (
    <div className="pl-root">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        <div className="pl-notice acc">3 ПОПЫТКИ · ФАЗА {rv.phase}</div>
        <div className="pl-card">
          <div className="pl-qlabel">ЗА ВЕРНЫЙ ОТВЕТ — {revealPointsFor(typeof rv.phase === 'number' ? rv.phase : null)} БАЛЛА</div>
          <div className="pl-card-body">
            <div className="pl-input-col">
              <input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Слово" />
              <button className="pl-send" disabled={!draft.trim() || draft.trim() === shownAnswer}
                onClick={send}>{shownAnswer ? 'Изменить ответ' : 'Отправить'}</button>
            </div>
            {shownAnswer && <div className="pl-sent">Отправлено: {shownAnswer}</div>}
            <div className="ed-hint">Ответ можно менять, пока идёт эта фаза; в следующей фазе он будет закрыт</div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** «Скрэмбл» у игрока: плитки и клетки. Тап по плитке — в первую пустую
 *  клетку, тап по заполненной клетке — плитка обратно в пул (остальные не
 *  сдвигаются). Подсказки открываются сами по таймеру (та же функция, что
 *  на проекторе) и в клетке-подсказке не трогаются. «Стереть» — ТОЛЬКО
 *  локально (решение ведущего 30.09.2026): в гонке команда иначе потеряла
 *  бы уже принятое сервером время. До показа ответа — ни «верно», ни
 *  «неверно» (правило 8.59). HANDOFF §3ca. */
export function AnagramPlayer({ team, gameState, round, roundLabel }: {
  team: Team; roundLabel: string
  round: LoadedRound
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  // ── все хуки — до любого раннего return (React #310) ──
  const q = round.questions[gameState.question_index]
  const spec = q?.answer.mode === 'anagram' ? q.answer : null
  const phrase = spec?.phrase ?? ''
  const orderKey = (spec?.order ?? []).join(',')
  const { template, letters, order, tiles } = useMemo(
    () => anagramQuestion(phrase, spec?.order ?? []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [phrase, orderKey])
  const hintOrder = useMemo(() => anagramHintOrder(letters, hashStr(q?.id ?? '')), [letters, q?.id])
  const s = round.settings as { hintIntervalSec?: number; maxEdits?: number }
  const maxEdits = s.maxEdits ?? 2
  const startedAt = gameState.timer_started_at
  const endMs = startedAt ? Date.parse(startedAt) + round.timer_seconds * 1000 : NaN

  // Черновик хранит ключ, под которым загружен: пишем ТОЛЬКО под тот же
  // ключ (persistAnagramLocal), а на рендере с чужим ключом показываем
  // чистую доску, пока эффект не перечитал — доска и потраченные правки
  // вопроса N не переезжают на N+1 (ревью 9.74, блокер).
  const storageKey = anagramLocalKey(gameState.game_id, q?.id ?? 'none')
  const read = () => readAnagramLocal(k => localStorage.getItem(k), storageKey, letters.length)
  const [stRaw, setSt] = useState<AnagramLocal>(read)
  const st: AnagramLocal = stRaw.key === storageKey && stRaw.cells.length === letters.length ? stRaw : read()
  useEffect(() => {
    try { persistAnagramLocal((k, v) => localStorage.setItem(k, v), storageKey, stRaw, letters.length) } catch { /* приватный режим */ }
  }, [stRaw, storageKey, letters.length])
  // смена вопроса без размонтирования — перечитать под новый ключ
  // тот же ключ, но другая длина (фразу поправили посреди игры) — тоже перечитать
  useEffect(() => {
    if (stRaw.key !== storageKey || stRaw.cells.length !== letters.length) setSt(read())
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey, letters.length])

  const [now, setNow] = useState(() => serverNow())
  useEffect(() => {
    setNow(serverNow())
    if (!startedAt || gameState.reveal || !(serverNow() < endMs)) return
    const t = setInterval(() => {
      const n = serverNow()
      setNow(n)
      if (n >= endMs) clearInterval(t)
    }, 500)
    return () => clearInterval(t)
  }, [startedAt, gameState.reveal, endMs])

  const open = anagramHintsOpen({
    nowMs: now, startedAtIso: startedAt, intervalSec: (s.hintIntervalSec ?? 10),
    timerSec: round.timer_seconds, maxHints: anagramMaxHints(letters.length),
  })
  const hinted = useMemo(() => hintOrder.slice(0, open), [hintOrder, open])
  useEffect(() => {
    if (!hinted.length) return
    setSt(raw => {
      const prev = raw.key === storageKey ? raw : read()
      const next = applyHints({ cells: prev.cells }, letters, order, hinted)
      return next.cells === prev.cells ? prev : { ...prev, cells: next.cells }
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hinted, storageKey])
  // 10.83: плитка, которую только что забрала подсказка, не исчезает мгновенно
  // из-под пальца, а ~1,5 с мигает золотым и не нажимается; клетка подсказки
  // вспыхивает. Игрок видит, ЧТО произошло, а не «нажал — и буква уехала».
  const seenHints = useRef<Set<number> | null>(null)
  const [claimed, setClaimed] = useState<{ tiles: number[]; cells: number[] } | null>(null)
  useEffect(() => {
    if (!seenHints.current) { seenHints.current = new Set(hinted); return }   // вход посреди игры — без вспышки
    const fresh = hinted.filter(i => !seenHints.current!.has(i))
    if (!fresh.length) return
    fresh.forEach(i => seenHints.current!.add(i))
    const base = stRaw.key === storageKey ? stRaw : read()
    const nextCells = applyHints({ cells: base.cells }, letters, order, hinted).cells
    // мигают только плитки, которых до подсказки НЕ было на доске: поставленная игроком плитка в куче не появляется (ревью 10.84)
    const before = new Set(base.cells.filter((c): c is number => c != null))
    const tiles = fresh.map(i => nextCells[i]).filter((c): c is number => c != null && !before.has(c))
    setClaimed({ tiles, cells: fresh })
    const t = setTimeout(() => setClaimed(null), 1500)
    return () => clearTimeout(t)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hinted])
  const hint = useHint()
  // Вердикт — из строки в базе (как в totals), не из локального «отправлено».
  // Опрос ответов включается ТОЛЬКО после показа ответа — в игре телефону
  // он не нужен (лишний трафик у гостей).
  const liveAnswers = useAnswers(gameState.reveal ? gameState.game_id : null, gameState.round_number)
  const firstAnswers = useRef(liveAnswers)
  const answersLoaded = liveAnswers !== firstAnswers.current
  // показ ответа — старая подсказка («Заполни все клетки») больше не про то
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (gameState.reveal) hint.clear() }, [gameState.reveal])

  // ── ранние выходы — только после хуков ──
  if (!q || !spec) return <Waiting team={team} message="СМОТРИ НА ЭКРАН" />

  const board: AnagramBoardState = { cells: st.cells }
  const hintSet = new Set(hinted)
  const notStarted = !startedAt
  const over = gameState.reveal || (Number.isFinite(endMs) && now >= endMs)
  const playable = !notStarted && !over
  const onBoard = new Set(st.cells.filter((c): c is number => c != null))
  const text = boardText(board, template, letters, order)
  const editsLeft = maxEdits < 0 ? Infinity : maxEdits - st.edits

  // все обновления — от состояния ПОД ТЕКУЩИМ ключом
  const upd = (fn: (p: AnagramLocal) => AnagramLocal) =>
    setSt(raw => fn(raw.key === storageKey ? raw : read()))
  // вне игры кнопки не молчат, а объясняют (§3d)
  const notPlayable = () => hint.show(notStarted && !gameState.reveal
    ? 'Ждём старта: буквы можно ставить, когда пойдёт таймер' : 'Время вышло')
  const tapTile = (p: number) => {
    if (!playable) return notPlayable()
    upd(prev => ({ ...prev, cells: placeTile({ cells: prev.cells }, p, template, hintSet).cells }))
  }
  const tapCell = (i: number) => {
    if (!playable) return notPlayable()
    if (hintSet.has(i)) return hint.show('Это подсказка — её не убрать')
    upd(prev => ({ ...prev, cells: clearCell({ cells: prev.cells }, i, hintSet).cells }))
  }
  const erase = () => {
    if (!playable) return notPlayable()
    upd(prev => ({ ...prev, cells: clearBoard({ cells: prev.cells }, hintSet).cells }))
  }
  const send = () => {
    if (notStarted) return hint.show('Ждём старта')
    if (over) return hint.show('Время вышло — ответ уже не принимается')
    if (!boardComplete(board, template)) return hint.show('Заполни все клетки')
    if (text === st.sent) return hint.show('Этот ответ уже отправлен')
    const spend = spendsEdit(spec, st.sent ?? '', text)
    if (spend && editsLeft <= 0) return hint.show('Правок больше нет')
    void enqueueAnswer({
      team_id: team.id, game_id: gameState.game_id, question_ref: `q-${q.id}`,
      round_number: gameState.round_number, answer_text: text, stake: null,
    })
    upd(prev => ({ ...prev, sent: text, edits: prev.edits + (spend ? 1 : 0) }))
  }

  const myRow = liveAnswers.find(a => a.team_id === team.id && a.question_ref === `q-${q.id}`)
  // самое длинное слово фразы, в клетках — по нему ужимаются клетки (9.84)
  const anLongest = Math.max(1, ...template.words.map(w => w.length))
  const verdict = gameState.reveal
    ? anagramPlayerVerdict({ sent: st.sent, loaded: answersLoaded, row: myRow, phrase }) : null

  return (
    <div className="pl-root">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        <div className="pl-notice acc">СКРЭМБЛ · ВОПРОС {gameState.question_index + 1}</div>
        <div className="pl-card">
          <div className="pl-card-body">
            {q.question_text.trim() && <div className="pl-an-clue">{q.question_text}</div>}
            {notStarted && !gameState.reveal && <div className="pl-an-state">Ждём старта</div>}
            {over && !gameState.reveal && <div className="pl-an-state">Время вышло — смотри на экран</div>}
            {!gameState.reveal && (
              <div className="pl-an-tiles">
                {tiles.map((ch, p) => (
                  <button key={p} type="button"
                    className={`pl-an-tile${claimed?.tiles.includes(p) ? ' claimed' : onBoard.has(p) ? ' used' : ''}`}
                    disabled={onBoard.has(p)}
                    onClick={() => tapTile(p)}>{ch}</button>
                ))}
              </div>
            )}
            {/* --an-n — самое длинное слово (в клетках): по нему клетки
                ужимаются, чтобы слово целиком влезло в ширину телефона
                (переносим по словам, внутри слова не рвём — 9.84) */}
            <div className="pl-an-words"
              style={{ '--an-n': anLongest, '--an-g': anLongest >= 11 ? '2px' : '4px' } as CSSProperties}>
              {template.words.map((w, wi) => (
                <span className="pl-an-word" key={wi}>
                  {w.map((c, ci) => {
                    if (c.kind === 'fixed') return <span key={ci} className="pl-an-cell fixed">{c.ch}</span>
                    const p = st.cells[c.idx]
                    const isHint = hintSet.has(c.idx) && p != null
                    const ch = gameState.reveal ? letters[c.idx] : p != null ? letters[order[p]] : ''
                    return <button key={ci} type="button"
                      className={`pl-an-cell${isHint ? ' hint' : ''}${claimed?.cells.includes(c.idx) ? ' hint-new' : ''}${p != null && !isHint ? ' filled' : ''}`}
                      onClick={() => tapCell(c.idx)}>{ch}</button>
                  })}
                </span>
              ))}
            </div>
            <Hint text={hint.text} />
            {gameState.reveal ? (
              <div className="pl-an-result">
                <div className="pl-sent">Ваш ответ: {myRow?.answer_text || st.sent || '—'}</div>
                {verdict === 'ok' && <div className="pl-an-verdict ok">✓ ВЕРНО</div>}
                {verdict === 'wrong' && <div className="pl-an-verdict err">✗ НЕВЕРНО</div>}
                {verdict === 'lost' && <div className="pl-an-verdict err">ответ ещё не дошёл до сервера</div>}
                {verdict === 'checking' && <div className="pl-sent">проверяем…</div>}
              </div>
            ) : (
              <div className="pl-row-bottom">
                <button type="button" className="pl-send" onClick={send}>
                  {st.sent ? 'Изменить ответ' : 'Отправить'}</button>
                <button type="button" className="pl-erase" onClick={erase}>Стереть</button>
                {st.sent && <span className="pl-sent">Отправлено: {st.sent}</span>}
                {maxEdits >= 0 && <span className="pl-sent">правок: {st.edits}/{maxEdits}</span>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/** «Угадай мелодию» у игрока: понятное состояние на каждой стадии. */
function MelodyPlayer({ team, gameState, roundLabel, voidTies, autoJudge }: {
  team: Team; roundLabel: string; voidTies: boolean
  /** автопроверка включена в раунде (10.114): одна попытка на трек, вердикты «проверяем / не угадали» */
  autoJudge: boolean
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const m = gameState.melody ?? {}
  const [draft, setDraft] = useState('')
  const [bid, setBid] = useState<number | null>(null)
  const [sent, setSent] = useState<string | null>(null)
  // сбрасываем поля только при СМЕНЕ ТРЕКА (иначе ответ стирался при переходе стадии)
  useEffect(() => { setBid(null); setDraft(''); setSent(null) }, [m.key])
  // 10.91: хуки ниже — БЕЗУСЛОВНО (React #310); `useAnswers(null)` не опрашивает. Своя строка ставки читается с сервера:
  // после перезагрузки страницы выбранная ставка не пропадает, а со второго телефона команды — подхватывается
  const hint = useHint()
  const bidRef = `q-mel-${m.key}-bid`
  const stageNow = m.stage ?? 'idle'
  // при автопроверке своя строка ответа читается и на стадиях ответа: после перезагрузки поле остаётся заблокированным (10.114)
  const myRows = useAnswers((stageNow === 'bidding' || stageNow === 'bids' || (autoJudge && (stageNow === 'answering' || stageNow === 'passed')))
    ? gameState.game_id : null, gameState.round_number, 2000, team.id)
  const bidSetAt = useRef(0)
  const serverRow = myRows.find(a => a.question_ref === bidRef)
  const serverBid = serverRow ? normalizeBid(serverRow.answer_text) ?? undefined : undefined
  const myBid = resolveStake({
    local: bid ?? undefined, server: serverBid, pending: hasPending(team.id, bidRef),
    localAt: bidSetAt.current || undefined, serverAt: serverRow ? new Date(serverRow.updated_at).getTime() : undefined,
  })
  // ставки закрыты — отложенная в очереди ставка уже не нужна (она бы дописалась после закрытия приёма)
  useEffect(() => {
    if (m.key && ['snippet', 'answering', 'passed', 'reveal', 'done'].includes(stageNow)) dropPending(team.id, bidRef)
  }, [stageNow, m.key, team.id, bidRef])

  const send = (ref: string, text: string) => void enqueueAnswer({
    team_id: team.id, game_id: gameState.game_id, question_ref: ref,
    round_number: gameState.round_number, answer_text: text,
  })

  const stage = m.stage ?? 'idle'
  // «звёздная плитка» ×N (10.88); с 10.91 видна только после закрытия ставок
  const mult = starVisible(m, gameState.round_number, gameState.game_id, m.key) ? starMultFor(m, gameState.round_number, gameState.game_id, m.key) : 1
  const top = topFor(m, gameState.round_number, gameState.game_id)
  const lims = top ? topLimitsOf(top) : { n2: 0, n4: 0 }
  const lot = m.lot && m.lot.key === m.key ? m.lot : null
  const myEff = effSec(m, [], team.id) || (Number(myBid) || 10)
  const myTurn = m.order?.[m.turn ?? 0] === team.id
  // моя команда уже играла этот трек и провалила ход
  // одна попытка на трек при автопроверке (решение ведущего): отправили — поле заблокировано, судьба ответа решается сразу
  const ansRef = `q-mel-${m.key}`
  const myAnsRow = myRows.find(a => a.question_ref === ansRef)
  const sentText = sent ?? (autoJudge ? (myAnsRow?.answer_text?.trim() || null) : null)
  const locked = autoJudge && (sentText != null || hasPending(team.id, ansRef))
  const myJudge = autoJudge ? currentJudge(m, judgeScopeOf(gameState)) : null
  const myIdx = m.order?.indexOf(team.id) ?? -1
  const alreadyFailed = myIdx > -1 && myIdx < (m.turn ?? 0)

  const Wait = ({ text, sub }: { text: string; sub?: string }) => (
    <div className="mel-wait">
      <div className="pl-wait">{text}</div>
      {sub && <div className="pl-wait-sub">{sub}</div>}
    </div>
  )

  return (
    <div className="pl-root">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        {(<>
          {(stage === 'idle' || stage === 'done') && <Wait text="ЖДИТЕ СЛЕДУЮЩЕГО ТРЕКА" />}
          {stage === 'reveal' && (m.wonTeam === team.id
            ? <Wait text={`ВЫ УГАДАЛИ! +${m.wonPts ?? 0}`} sub="Баллы ваши — смотрите на экран" />
            : m.wonTeam
              ? <Wait text="ТРЕК УГАДАН" sub="Увы, не вами. Ждите следующего" />
              : <Wait text="НИКТО НЕ УГАДАЛ" sub="Ответ — на экране" />)}
          {stage === 'spinning' && <Wait text="ВЫБИРАЕМ ТРЕК" sub="Смотрите на экран" />}
          {stage === 'listen' && <Wait text="СЛУШАЕМ 1 СЕКУНДУ" sub="Приготовьтесь к ставке" />}

          {stage === 'bidding' && (
            <div className="pl-card"><div className="pl-qlabel">ЗА СКОЛЬКО СЕКУНД УГАДАЕТЕ?</div>
              <div className="pl-card-body">
                <div className="mel-keys">
                  {MELODY_BIDS.map(v => {
                    const st = topButtonState(top, team.id, m.key, v)
                    const left = st === 'off' ? 0 : topLeft(top, team.id, m.key, v)
                    return (
                      <button key={v} className={`${myBid === v ? 'sel' : ''}${st === 'spent' ? ' spent' : ''}`}
                        aria-disabled={st === 'spent' || undefined}
                        aria-label={st === 'off' ? `${v} секунд` : `${v} секунд, топ-ставка, осталось ${left}`}
                        tabIndex={st === 'spent' ? -1 : undefined}
                        onClick={() => {
                          // 10.100: кончившаяся топ-ставка недоступна (заблюрена, `pointer-events: none`, подпись «0 осталось»);
                          // страховка на случай клика мимо CSS — ставка не уходит. Сверх лимита всё равно засчитается как 6 (applyAuction)
                          if (st === 'spent') return
                          setBid(v); bidSetAt.current = serverNow(); send(bidRef, String(v))
                        }}>
                        <span className="mk-v">{v}</span>
                        <small className="mk-top">{st === 'off' ? null : <><b>{left}</b>{' '}<span>осталось</span></>}</small>
                      </button>
                    )
                  })}
                </div>
                <Hint text={hint.text} />
                <div className="mel-points-hint">2 и 4 сек → 2 балла · 6, 8, 10 сек → 1 балл</div>
                {top && (lims.n2 > 0 || lims.n4 > 0) && <div className="mel-points-hint mel-top-left">Топ-ставки осталось: 2 с — {lims.n2 > 0 ? `${topLeft(top, team.id, m.key, 2)} из ${lims.n2}` : 'нельзя'} · 4 с — {lims.n4 > 0 ? `${topLeft(top, team.id, m.key, 4)} из ${lims.n4}` : 'нельзя'}{voidTies ? ' · совпавшие ставки гасятся' : ''}</div>}
                {(!top || (lims.n2 <= 0 && lims.n4 <= 0)) && voidTies && <div className="mel-points-hint">Совпавшие ставки гасятся</div>}
                {myBid && <div className="pl-sent">Ставка отправлена: {myBid} сек · можно изменить</div>}
              </div>
            </div>
          )}

          {stage === 'bids' && (<>
            {myTurn
              ? <Wait text="ВЫ ИГРАЕТЕ!" sub="Ждите включения музыки" />
              : alreadyFailed
                ? <Wait text="ВЫ НЕ УГАДАЛИ" sub="Ждём другую команду" />
                : <Wait text="ЖДЁМ ДРУГУЮ КОМАНДУ" sub="Ход достанется следующей команде по ставке" />}
            {lot?.capped.includes(team.id) && <div className="mel-points-hint mel-note-me">Ваша ставка {lot.raw[team.id]} с засчитана как {lot.eff[team.id]} с — топ-ставки кончились</div>}
            {lot?.void.includes(team.id) && <div className="mel-points-hint mel-note-me">Ваша ставка совпала с другой командой — ход достанется по скорости</div>}
            {mult > 1 && <div className="mel-star-note"><MelStar mult={mult} /> Звёздная плитка: все баллы ×{mult}</div>}
          </>)}

          {(stage === 'snippet' || stage === 'answering' || stage === 'passed') && (myTurn ? (
            <div className="pl-card">
              <div className="pl-qlabel">ВАШ ХОД — НАЗОВИТЕ ТРЕК</div>
              <div className="mel-points-hint">
                {m.turn === 0 ? `за верный ответ — ${starPoints(melodyPoints(myEff, true), mult)} балла`
                  : `за верный ответ — ${starPoints(0.5, mult)} балла`}{mult > 1 && ` · ★ ×${mult}`}
              </div>
              <div className="pl-card-body">
                <div className="pl-input-col">
                  <input value={locked ? (sentText ?? draft) : draft} onChange={e => setDraft(e.target.value)} placeholder="Ответ"
                    disabled={locked} readOnly={locked} />
                  {!locked && <button className="pl-send" disabled={!draft.trim() || draft.trim() === sent}
                    onClick={() => { send(ansRef, draft.trim()); setSent(draft.trim()) }}>
                    {sent ? 'Изменить ответ' : 'Отправить'}
                  </button>}
                </div>
                {autoJudge && !locked && <div className="mel-points-hint">Регистр, ё и опечатки не важны. Ответ отправляется один раз.</div>}
                {!autoJudge && sent && <div className="pl-sent">Отправлено: {sent}</div>}
                {locked && !myJudge && <div className="pl-sent" role="status">Ответ принят: {sentText} — проверяем</div>}
                {locked && myJudge?.team === team.id && myJudge.verdict === 'maybe' && <div className="pl-sent" role="status">Ведущий проверяет ответ</div>}
                {locked && myJudge?.team === team.id && myJudge.verdict === 'miss' && <div className="pl-sent" role="status">✗ Не угадали</div>}
              </div>
            </div>
          ) : alreadyFailed
            ? <Wait text="ВЫ НЕ УГАДАЛИ" sub="Ждём вторую команду" />
            : <Wait text="ЖДЁМ ДРУГУЮ КОМАНДУ"
                sub={`Слушайте трек. Если не угадают, ход достанется следующей по ставке — за ${starPoints(0.5, mult)} балла`} />)}
        </>)}
      </div>
    </div>
  )
}

/** Скачки: команда жмёт номер бульдога 1–5, пока ставки открыты. */
function RacePlayer({ team, gameState, round, roundLabel }: {
  team: Team; roundLabel: string; round: LoadedRound
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const race = raceOf(gameState.melody, gameState.round_number, gameState.game_id)
  const names = dogNames(round.settings as RaceSettings)
  const ref = raceRef(gameState.round_number)
  // Ответы читаем всегда: пока выбор открыт — счётчики и своя ставка, дальше (бег, финиш) — только чтобы показать ставку, ЗАФИКСИРОВАННУЮ
  // на сервере (реже, 4 с). Локальная память телефона ставкой не считается после закрытия выбора: перезагрузка не «оживляет» выбор,
  // который до сервера не дошёл (сервер принимает ставку только до «Старта», миграция 0017).
  const stage = race.stage
  const betting = stage === 'betting'
  const answers = useAnswers(gameState.game_id, gameState.round_number, betting || !stage ? 2000 : 4000)
  const all = answers.filter(a => a.question_ref === ref)
  const mine = all.find(a => a.team_id === team.id)
  const lsKey = `qp-race-${gameState.game_id}-${ref}-${team.id}`
  const [local, setLocal] = useState<number | null>(() => { const n = Number(localStorage.getItem(lsKey)); return n >= 1 && n <= 5 ? n : null })
  const serverBet = mine ? Number(mine.answer_text) || null : null
  const bet = effectiveBet(stage, local, serverBet)
  const counts = countsByDog(all)
  useEffect(() => {
    if (stage && !betting) { dropPending(team.id, ref); try { localStorage.removeItem(lsKey) } catch { /* приватный режим */ } }
  }, [stage, betting, team.id, ref, lsKey])
  const pick = (n: number) => {
    if (!betting) return
    setLocal(n); localStorage.setItem(lsKey, String(n))
    void enqueueAnswer({
      team_id: team.id, game_id: gameState.game_id, question_ref: ref,
      round_number: gameState.round_number, answer_text: String(n),
    })
  }
  return (
    <div className="pl-root">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        {!stage && <div className="pl-wait" style={{ padding: 30 }}>ЖДЁМ ОТКРЫТИЯ ВЫБОРА</div>}
        {stage === 'betting' && (
          <div className="pl-card"><div className="pl-qlabel">ВЫБЕРИТЕ СВОЕГО БУЛЬДОГА</div>
            <div className="pl-card-body">
              <div className="mel-points-hint">1 место — 5 баллов · 2 — 4 · … · 5 — 1</div>
              <BulldogPicker names={names} counts={counts} selected={bet} locked={false} onPick={pick} />
            </div>
          </div>
        )}
        {stage === 'preparing' && <div className="pl-wait" style={{ padding: 30 }}>
          ГОТОВИМ ГОНКУ — ВЫБОР ЗАКРЫТ 🏁<div style={{ marginTop: 10, fontSize: '.7em' }}>{bet ? <>Ваш бульдог: №{bet} {names[bet - 1]}</> : 'Смотрите на экран'}</div></div>}
        {stage === 'running' && <div className="pl-wait" style={{ padding: 30 }}>
          БЕГУТ! СМОТРИТЕ НА ЭКРАН 🏁<div style={{ marginTop: 10, fontSize: '.7em' }}>{bet ? <>Ваш бульдог: №{bet} {names[bet - 1]}</> : all.length > 0 ? 'Ваш выбор не успел дойти до старта' : null}</div></div>}
        {stage === 'done' && <div className="pl-wait" style={{ padding: 30 }}>
          ЗАБЕГ ОКОНЧЕН — БАЛЛЫ НАЧИСЛЕНЫ
          {mine && Number(mine.stake) > 0 && <div style={{ marginTop: 10, fontSize: '.7em' }}>Ваш бульдог №{mine.answer_text} {names[Number(mine.answer_text) - 1]}: +{mine.stake}</div>}</div>}
      </div>
    </div>
  )
}

// ═══ Список вопросов раунда (перенос старой механики) ═══
interface LocalState { answers: Record<number, string>; stakes: Record<number, number>; edits: Record<number, number> }

function AnswerForm({ team, round, gameState, roundLabel }: {
  team: Team; round: LoadedRound; roundLabel: string
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const questions = round.questions.filter(q => !q.hidden)
  // Заглушка «в раунде нет вопросов» стоит НИЖЕ всех хуков — см. конец функции.
  // Здесь её быть не может: при скрытии последнего вопроса набор хуков менялся
  // бы между рендерами, а это падение React #310 прямо на телефоне игрока.
  const isStakes = round.mechanic === 'stakes_unique' || round.mechanic === 'stakes_free'
  const uniqueStakes = round.mechanic === 'stakes_unique'
  const stakeValues = (round.settings as { stakesValues?: number[] }).stakesValues ?? []
  const collapsible = (round.mechanic === 'test_stop' || isStakes || round.mechanic === 'crossword')
    && round.mechanic !== 'sprint'
  const isCrossword = round.mechanic === 'crossword'
  const grid = (round.settings as { grid?: CrosswordGrid }).grid ?? null

  // GAME-01 (10.29): в кроссворде «какой вопрос ведущий читает» (gameState.question_index — общее) и «какой открыт
  // у этой команды» (openIdx — локальное) — разные вещи. Пока команда сама ничего не выбирала — следуем за ведущим;
  // после первого её выбора смена вопроса ведущим выбор НЕ сбрасывает (и переживает обновление страницы).
  // Остальные механики с карточками (тест, ставки) ведут себя как раньше: открыта читаемая сейчас.
  const openKey = `qp-open-${gameState.game_id}-${round.id}`
  const readOpen = (): { idx: number | null; picked: boolean } | null => {
    if (!isCrossword) return null
    try { const v = JSON.parse(localStorage.getItem(openKey) ?? ''); return v && v.picked ? v : null } catch { return null }
  }
  const [openIdx, setOpenIdxRaw] = useState<number | null>(() => readOpen()?.idx ?? gameState.question_index)
  const picked = useRef<boolean>(!!readOpen())
  const pickOpen = (idx: number | null) => {
    setOpenIdxRaw(idx)
    if (!isCrossword) return
    picked.current = true
    try { localStorage.setItem(openKey, JSON.stringify({ idx, picked: true })) } catch { /* без хранилища — работает в памяти */ }
  }
  useEffect(() => {
    // новый раунд/игра — выбор команды начинается заново
    const saved = readOpen()
    picked.current = !!saved
    if (collapsible) setOpenIdxRaw(saved ? saved.idx : gameState.question_index)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openKey])
  useEffect(() => {
    if (collapsible && !picked.current) setOpenIdxRaw(gameState.question_index)
  }, [collapsible, gameState.question_index])

  const storageKey = `qp-answers-${gameState.game_id}-${round.id}`
  const [state, setState] = useState<LocalState>(() => {
    try { return JSON.parse(localStorage.getItem(storageKey) ?? '') } catch {
      return { answers: {}, stakes: {}, edits: {} }
    }
  })
  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(state)) }, [state, storageKey])
  // При смене раунда состояние ОБЯЗАНО перечитаться под новый ключ: без этого
  // на экране оставались ответы прошлого раунда, потому что useState с
  // инициализатором срабатывает только при первом монтировании.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      setState(saved ? JSON.parse(saved) : { answers: {}, stakes: {}, edits: {} })
    } catch { setState({ answers: {}, stakes: {}, edits: {} }) }
  }, [storageKey])

  // вопрос доступен, только если зачитан. В «120 секунд» — все сразу,
  // но после окончания таймера форма блокируется.
  const isSprint = round.mechanic === 'sprint'
  const sprintOver = isSprint && !!gameState.timer_started_at &&
    serverNow() > new Date(gameState.timer_started_at).getTime() + round.timer_seconds * 1000
  const unlocked = (i: number) =>
    isSprint ? !sprintOver
    : gameState.phase === 'answer_time' ? true : i <= gameState.question_index
  const maxEdits = (round.settings as { maxEdits?: number }).maxEdits ?? 2
  const locked = (i: number) => maxEdits >= 0 && (state.edits[i] ?? 0) >= maxEdits

  // Ставки команды ПО ДАННЫМ СЕРВЕРА (10.85): ответ можно внести с другого
  // телефона той же команды, и локальное состояние этого телефона о ставке
  // ничего не знает. Опрос — только для раундов со ставками.
  // только строки СВОЕЙ команды и не чаще раза в 4 с: опрос всех ответов раунда у каждого телефона нагружал сервер
  const serverRows = useAnswers(isStakes ? gameState.game_id : null, gameState.round_number, 4000, team.id)
  const serverStakes = useMemo(() => {
    const m: Record<number, number> = {}
    questions.forEach((q, i) => {
      const a = serverRows.find(x => x.team_id === team.id && x.question_ref === `q-${q.id}`)
      if (a?.stake != null) m[i] = Number(a.stake)
    })
    return m
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serverRows, team.id, round.id])
  // Ставка вопроса: серверные данные побеждают устаревшее локальное (ставку могли
  // сменить с другого телефона команды); локальное — пока не подтверждено (очередь
  // или только что поставлена и опрос ещё не принёс её), lib/stakesPenalty.ts:resolveStake
  const stakeSetAt = useRef<Record<string, number>>({})
  const serverRow = (i: number) =>
    serverRows.find(x => x.team_id === team.id && x.question_ref === `q-${questions[i]?.id}`)
  const stakeOf = (i: number): number | undefined => {
    const at = serverRow(i)?.updated_at
    return resolveStake({
      local: state.stakes[i], server: serverStakes[i],
      pending: hasPending(team.id, `q-${questions[i]?.id}`),
      // держим локальное, пока сервер не покажет его или не обновит строку позже клика
      localAt: stakeSetAt.current[`${gameState.round_number}:${i}`], serverAt: at ? new Date(at).getTime() : undefined,
    })
  }
  const serverText = (i: number): string | undefined => serverRow(i)?.answer_text
  // ответы, явно стёртые на этом телефоне: серверный текст (ещё не обновлённый опросом) не воскрешаем
  const clearedAns = useRef<Record<string, number>>({})
  const isCleared = (i: number) => {
    const r = serverRow(i)
    return clearedStillApplies(clearedAns.current[`${gameState.round_number}:${i}`],
      r ? { text: r.answer_text, at: r.updated_at ? new Date(r.updated_at).getTime() : undefined } : undefined)
  }

  const push = (qIdx: number, text: string, stake?: number | null) => {
    const q = questions[qIdx]
    // Ключ stake шлём ТОЛЬКО когда ставка известна. Раньше уходило `stake: null`,
    // и ответ, исправленный с другого телефона команды, затирал ставку (upsert
    // обновляет все присланные колонки; без ключа колонка не трогается).
    const st = stake ?? stakeOf(qIdx)
    void enqueueAnswer(withStake({
      team_id: team.id, game_id: gameState.game_id,
      question_ref: `q-${q.id}`, round_number: gameState.round_number,
      answer_text: text,
    }, st))
  }
  const setAnswer = (i: number, text: string) => {
    delete clearedAns.current[`${gameState.round_number}:${i}`]
    const spec = questions[i].answer
    setState(s => {
      // логика вынесена в lib/edits.ts и покрыта тестами
      const spend = spendsEdit(spec, s.answers[i] ?? '', text)
      return {
        ...s,
        answers: { ...s.answers, [i]: text },
        edits: spend ? { ...s.edits, [i]: (s.edits[i] ?? 0) + 1 } : s.edits,
      }
    })
    push(i, text)
  }
  // Стереть ответ можно ВСЕГДА, независимо от лимита правок (как в старом проекте)
  const clearAnswer = (i: number) => {
    clearedAns.current[`${gameState.round_number}:${i}`] = serverNow()
    setState(s => {
      const answers = { ...s.answers }; delete answers[i]
      return { ...s, answers }
    })
    push(i, '')
  }
  const setStake = (i: number, v: number) => {
    stakeSetAt.current[`${gameState.round_number}:${i}`] = serverNow()
    setState(s => ({ ...s, stakes: { ...s.stakes, [i]: v } }))
    // Ставка уходит на сервер СРАЗУ, даже если ответа ещё нет. Раньше
    // отправка была только при уже введённом ответе: команда сначала
    // ставила ставку, потом отвечала — и ставка терялась, раунд давал 0.
    // ответ, введённый с ДРУГОГО телефона команды, здесь не известен — берём серверный,
    // иначе ставка стёрла бы его пустой строкой (ставка без ответа = −ставка)
    push(i, answerTextForStake(state.answers[i], serverText(i), isCleared(i)), v)
  }
  const usedStakes = questions
    .map((_, i) => (i === openIdx ? undefined : stakeOf(i)))
    .filter((v): v is number => v != null)
  const penaltyOn = round.mechanic === 'stakes_unique'
    && (round.settings as { penalizeMissingStakes?: boolean }).penalizeMissingStakes === true
  const penaltySummary = penaltyOn ? stakesPhoneSummary(round, team.id, serverRows) : null

  // буквы кроссворда из своих ответов
  const cwLetters = useMemo(() => {
    if (!grid) return undefined
    const byWord: Record<string, string> = {}
    questions.forEach((q, i) => {
      if (q.answer.mode === 'crossword_word') byWord[q.answer.word.toUpperCase().replace(/Ё/g, 'Е')] = state.answers[i] ?? ''
    })
    return lettersFromAnswers(grid, byWord)
  }, [grid, state.answers])

  // Ранние выходы — только после последнего хука.
  if (questions.length === 0) return (
    <div className="pl-center"><ConnectionDot />
      <div className="pl-wait">В раунде нет вопросов</div>
      <div className="pl-wait-sub">Сообщите ведущему</div></div>
  )

  // подсвечиваем слово, ОТКРЫТОЕ этой командой (openIdx), а не то, что читает ведущий (GAME-01)
  const hlQ = openIdx != null ? questions[openIdx] : undefined
  const currentPlacement = grid && hlQ?.answer.mode === 'crossword_word'
    ? grid.words.find(w => w.word === (hlQ.answer as { word: string }).word
        .toUpperCase().replace(/Ё/g, 'Е').replace(/[^А-ЯA-Z0-9]/g, ''))
    : undefined

  return (
    <div className="pl-root">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      {gameState.phase === 'answer_time' &&
        <div className="pl-notice acc">ОЖИДАЮ ОТВЕТЫ — ПРОВЕРЬТЕ И ДОЗАПОЛНИТЕ</div>}
      {isCrossword && grid && (
        <PlayerCrossword grid={grid} letters={cwLetters} current={currentPlacement}
          onPickCell={(r, c) => {
            // тап по клетке открывает карточку её слова (на пересечении второй тап — второе слово)
            const w = pickWordAt(grid, r, c, currentPlacement)
            if (!w) return
            const qi = questions.findIndex(q => q.answer.mode === 'crossword_word' &&
              q.answer.word.toUpperCase().replace(/Ё/g, 'Е').replace(/[^А-ЯA-Z0-9]/g, '') === w.word)
            if (qi >= 0 && unlocked(qi)) pickOpen(qi)
          }} />
      )}
      <div className="pl-list">
        <div className="pl-notice">Ответы можно вносить и править весь раунд</div>
        {penaltySummary && (
          <div className="pl-stk-warn" role="note">
            <b>Штраф за ставки.</b> На каждый вопрос нужно и поставить ставку, и ответить:
            не поставленная ставка вычитается из баллов.
            <div className="pl-stk-sum">
              Сервер видит: ставки на {questions.length - penaltySummary.withoutStake.length} из {questions.length}
              , ответы на {questions.length - penaltySummary.withoutAnswer.length} из {questions.length}
              {penaltySummary.withoutStake.length > 0 &&
                <> · без ставки: {penaltySummary.withoutStake.map(i => i + 1).join(', ')}</>}
              {penaltySummary.withoutAnswer.length > 0 &&
                <> · без ответа: {penaltySummary.withoutAnswer.map(i => i + 1).join(', ')}</>}
            </div>
          </div>
        )}
        {questions.map((q, i) => {
          const isUnlocked = unlocked(i)
          const isLocked = locked(i)
          const isOpen = !collapsible || openIdx === i
          const placement = grid?.words.find(w => q.answer.mode === 'crossword_word' &&
            w.word === q.answer.word.toUpperCase().replace(/Ё/g, 'Е').replace(/[^А-ЯA-Z0-9]/g, ''))
          return (
            <div key={q.id} className={`pl-card${isCrossword && openIdx === i ? ' pl-card-open' : ''}`}
              style={{
                borderLeftColor: state.answers[i] ? 'var(--ok)' : isUnlocked ? 'var(--dim)' : 'transparent',
                opacity: isUnlocked ? 1 : .45,
              }}>
              <div className="pl-card-head"
                onClick={() => collapsible && isUnlocked && pickOpen(isOpen ? null : i)}>
                <span className="pl-qlabel">
                  {placement
                    ? <>№{placement.number} {placement.dir === 'across' ? 'ПО ГОРИЗОНТАЛИ' : 'ПО ВЕРТИКАЛИ'}</>
                    : <>ВОПРОС {i + 1}</>}
                  {!isUnlocked && <span className="dim"> · ещё не зачитан</span>}
                  {isLocked && <span className="err"> · 🔒</span>}
                </span>
                {collapsible && (
                  <span className="pl-preview">
                    {state.answers[i] && <b>{state.answers[i]}</b>}
                    {stakeOf(i) != null && <span className="acc"> · ст.{stakeOf(i)}</span>}
                    <span className="chev">{isOpen ? '▲' : '▼'}</span>
                  </span>
                )}
              </div>
              {isOpen && isUnlocked && (
                <div className="pl-card-body">
                  {q.question_text
                    ? <div className="pl-qtext">{q.question_text}</div>
                    : <div className="pl-qtext" style={{ opacity: .6 }}>Смотрите вопрос на экране</div>}
                  {/* картинки у игрока НЕ показываем: они на проекторе,
                      а на телефоне только съедали экран под формой ответа */}
                  <Picker spec={q.answer} value={state.answers[i] ?? ''} locked={isLocked}
                    onChange={text => setAnswer(i, text)} />
                  {/* Ставка идёт ПОСЛЕ поля ответа: сначала решаешь, ЧТО
                      ответить, и только потом — сколько на это поставить. */}
                  {isStakes && (uniqueStakes ? (<>
                    <div className="pl-stakes-label">
                      Ставка: сколько баллов ставишь на этот вопрос
                    </div>
                    <div className="pl-stakes">
                      {stakeValues.map(v => (
                        <button key={v} className={stakeOf(i) === v ? 'sel' : ''}
                          disabled={usedStakes.includes(v)}
                          onClick={() => setStake(i, v)}>{v}</button>
                      ))}
                    </div>
                  </>) : (
                    // свободные ставки бинарны: либо ×2, либо ничего.
                    // Ряд кнопок здесь только путал — оставили один переключатель.
                    <label className="pl-x2">
                      <input type="checkbox" checked={(state.stakes[i] ?? 0) > 0}
                        onChange={e => setStake(i, e.target.checked ? 2 : 0)} />
                      <span>Ставка ×2</span>
                      <i>верно — плюс 3, неверно — минус 2</i>
                    </label>
                  ))}
                  <div className="pl-row-bottom">
                    {state.answers[i] && <span className="pl-sent">Отправлено: {state.answers[i]}</span>}
                    {state.answers[i] && (
                      <button className="pl-erase" onClick={() => clearAnswer(i)}>Стереть</button>
                    )}
                    {maxEdits >= 0 && (
                      <span className="pl-sent">
                        правок: {state.edits[i] ?? 0}/{maxEdits}
                      </span>
                    )}
                  </div>
                  {/* Оценка ЭТОГО вопроса — прямо под полем ответа.
                      Раньше все оценки лежали общим списком внизу, и на
                      экране дублировались все вопросы раунда. */}
                  <QuestionRating team={team} gameState={gameState} questionId={q.id} />
                </div>
              )}
            </div>
          )
        })}
        {/* Внизу — только комментарий к раунду: оценки переехали в карточки */}
        <RoundComment team={team} gameState={gameState} />
      </div>
    </div>
  )
}

/** Ввод по типу ответа (перенос MatchPicker/OrderPicker/choices старого проекта). */
function Picker({ spec, value, locked, onChange }: {
  spec: AnswerSpec; value: string; locked: boolean; onChange: (v: string) => void
}) {
  const [draft, setDraft] = useState(value)
  useEffect(() => setDraft(value), [value])

  if (spec.mode === 'choice' && choicesHaveText(spec.choices)) {
    return (
      <div className="pl-opts" data-cols={choiceLayout(spec.choices).cols} data-size={choiceLayout(spec.choices).size}>
        {spec.choices.map(c => (
          <ChoiceOption key={c.key} badge={c.key} text={c.text} selected={value === c.key}
            disabled={locked} onClick={() => onChange(c.key)} />
        ))}
      </div>
    )
  }
  if (spec.mode === 'choice') {
    return (
      <div className="pl-choices">
        {spec.choices.map(c => (
          <button key={c.key} disabled={locked}
            className={value === c.key ? 'sel' : ''}
            onClick={() => onChange(c.key)}>{c.key}</button>
        ))}
      </div>
    )
  }
  if (spec.mode === 'order' && choicesHaveText(spec.choices)) {
    const seq = value.split('')
    return (
      <div>
        <div className="pl-slot">{seq.length ? seq.join(' → ') : 'Тапай по порядку'}</div>
        <div className="pl-opts" data-cols={choiceLayout(spec.choices).cols} data-size={choiceLayout(spec.choices).size}>
          {spec.choices.map(c => {
            const pos = orderPosition(value, c.key)
            return (
              <ChoiceOption key={c.key} badge={pos ? String(pos) : c.key} text={c.text} done={pos > 0}
                disabled={locked || pos > 0} onClick={() => onChange(value + c.key)} />
            )
          })}
        </div>
      </div>
    )
  }
  if (spec.mode === 'order') {
    const seq = value.split('')
    const left = spec.choices.map(c => c.key).filter(k => !seq.includes(k))
    return (
      <div>
        <div className="pl-slot">{seq.length ? seq.join(' → ') : 'Тапай по порядку'}</div>
        <div className="pl-choices">
          {left.map(k => <button key={k} disabled={locked} onClick={() => onChange(value + k)}>{k}</button>)}
        </div>
        {spec.choices.map(c => <div key={c.key} className="pl-legend"><b>{c.key}</b> {c.text}</div>)}
      </div>
    )
  }
  if (spec.mode === 'match') {
    return <MatchPicker spec={spec} value={value} locked={locked} onChange={onChange} />
  }
  // free_text / crossword_word / none
  return (
    <div className="pl-input-col">
      <input value={draft} disabled={locked} onChange={e => setDraft(e.target.value)}
        placeholder="Ответ" />
      <button className="pl-send" disabled={locked || !draft.trim()}
        onClick={() => onChange(draft.trim())}>
        {value ? 'Изменить ответ' : 'Отправить'}
      </button>
    </div>
  )
}

function MatchPicker({ spec, value, locked, onChange }: {
  spec: Extract<AnswerSpec, { mode: 'match' }>; value: string; locked: boolean; onChange: (v: string) => void
}) {
  const pairs = Object.fromEntries(value.split(',').filter(Boolean).map(p => [p[0], p.slice(1)]))
  const [sel, setSel] = useState<string | null>(null)
  const used = new Set(Object.values(pairs))
  return (
    <div>
      <div className="pl-match">
        <div>{spec.left.map(l => (
          <button key={l} disabled={locked} className={sel === l ? 'sel' : pairs[l] ? 'done' : ''}
            onClick={() => setSel(l)}>{l}{pairs[l] ? `–${pairs[l]}` : ''}</button>
        ))}</div>
        <div>{spec.right.map(r => (
          <button key={r} disabled={locked || !sel || used.has(r)}
            onClick={() => {
              if (!sel) return
              const next = { ...pairs, [sel]: r }
              onChange(Object.entries(next).map(([k, v]) => `${k}${v}`).join(','))
              setSel(null)
            }}>{r}</button>
        ))}</div>
      </div>
      {value && <button className="ghost" onClick={() => onChange('')}>сброс</button>}
    </div>
  )
}

/** Разбор своих ответов на фазе показа ответов (перенос PlayerReview). */
function PlayerReview({ team, round, roundNumber, label, gameState }: {
  team: Team; round: LoadedRound; roundNumber: number; label: string
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const [marks, setMarks] = useState<Answer[]>([])
  useEffect(() => {
    let stop = false
    const load = async () => {
      const { data } = await supabase.from('answers').select('*')
        .eq('team_id', team.id).eq('round_number', roundNumber)
      if (!stop && data) setMarks(data as Answer[])
    }
    void load()
    const t = setInterval(load, 2000)
    return () => { stop = true; clearInterval(t) }
  }, [roundNumber, team.id])

  // 8.59: is_correct пишется в базу, как только ведущий оценит ответ — это
  // может случиться и раньше, чем проектор реально дошёл (и показал залу)
  // именно этот вопрос: экран разбора идёт по вопросам ПО ОДНОМУ
  // (HostScreen.tsx:ShowAnswers, gameState.question_index + reveal), и на
  // самом проекторе есть отдельная задержка записи is_correct именно ради
  // синхронности с зала — но телефон эту задержку не видит, он просто
  // читает уже готовое значение из базы. Раньше отметка на телефоне
  // загоралась раньше, чем ответ появлялся на экране. Индекс — СЫРОЙ (по
  // round.questions, как у проектора), не по отфильтрованному списку:
  // скрытые вопросы тоже занимают свой шаг в question_index.
  const step = gameState.question_index
  const revealed = gameState.reveal
  // штраф за ставки по СТРОКАМ СЕРВЕРА (10.85): только данные таблицы answers
  const penalty = computeStakesPenalty(round, roundNumber, team.id, marks)
  const visible = round.questions
    .map((q, rawIndex) => ({ q, rawIndex }))
    .filter(x => !x.q.hidden)

  return (
    <div className="pl-root pl-calm">
      <PlayerHeader team={team} round={label} />
      <div className="pl-notice acc">СЕЙЧАС УЗНАЕМ ПРАВИЛЬНЫЕ ОТВЕТЫ!</div>
      <div className="pl-list">
        {visible.map(({ q, rawIndex }, i) => {
          const a = marks.find(x => x.question_ref === `q-${q.id}`)
          const shown = rawIndex < step || (rawIndex === step && revealed)
          const correct = shown ? a?.is_correct : null
          return (
            <div key={q.id} className="pl-card" style={{
              borderLeftColor: correct === true ? 'var(--ok)'
                : correct === false ? 'var(--danger)' : 'var(--dim)',
            }}>
              <div className="pl-review-row">
                <span className="num">{i + 1}</span>
                <span className="txt">{a?.answer_text || '—'}</span>
                {correct != null &&
                  <span className="mark" style={{ color: correct ? 'var(--ok)' : 'var(--danger)' }}>
                    {correct ? '✓' : '✗'}</span>}
              </div>
            </div>
          )
        })}
        {penalty && penalty.status !== 'off' && (penalty.amount > 0 || penalty.waived) && (
          <div className="pl-card pl-stk-pen" style={{ borderLeftColor: 'var(--danger)' }}>
            <div className="pl-review-row">
              <span className="txt"><b>Штраф за ставки</b></span>
              <span className="mark" style={{ color: 'var(--danger)' }}>
                {penalty.waived ? 'отменён' : penalty.applied > 0 ? `−${penalty.applied}` : `будет −${penalty.amount}`}
              </span>
            </div>
            <div className="pl-sent">
              {penalty.lines.map(l => `Вопрос ${l.index + 1}: ${l.kind === 'unused' ? 'не поставлена ставка' : 'нет ответа'} −${l.value}`).join(' · ')}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/** Оценка ОДНОГО вопроса, 1..10. Живёт внутри карточки и раскрывается
 *  вместе с ней, поэтому на экране всегда ровно тот вопрос, который перед
 *  глазами. Переголосовать можно сколько угодно, пока идёт раунд.
 *  Ошибки записи глотаем: обратная связь не должна мешать отвечать. */
/** Блиц на телефоне.
 *
 *  Ходит одна команда за раз. Своей команде показываем вопрос и поле
 *  ответа, остальным — «ждите вашего хода»: они не должны видеть вопрос
 *  заранее, иначе подготовятся к нему на своём ходу. Имя соперника тоже
 *  не показываем — раньше сюда попадал его id из базы, а он команде ни о
 *  чём не говорит; кто отвечает, видно на проекторе.
 *
 *  ФОРМА ПОЯВЛЯЕТСЯ ВМЕСТЕ С ВОПРОСОМ. Между ходами `current` пуст, и
 *  раньше команда пять секунд смотрела на пустое поле и многоточие вместо
 *  вопроса — казалось, что телефон завис.
 *
 *  Состояние отправки берётся из состояния раунда, а не из локального
 *  флага: пока проектор не подтвердил приём (`lastAnswer`), пишем
 *  «отправляем», после — вердикт и обратный отсчёт окна на исправление.
 *  Команда должна видеть, ушёл ли ответ, и сколько секунд осталось,
 *  чтобы его поправить. */
function BlitzPlayer({ team, gameState, round }: {
  team: Team
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  round: LoadedPack['rounds'][number]
}) {
  const { state } = useBlitz(gameState.game_id, gameState.round_number)
  const [value, setValue] = useState('')
  const [sentText, setSentText] = useState<string | null>(null)
  const [skipSent, setSkipSent] = useState(false)
  // Секунды окна на исправление тикают локально: состояние в базе
  // опрашивается раз в секунду, и отсчёт по нему дёргался бы.
  const [now, setNow] = useState(() => serverNow())
  useEffect(() => {
    const t = setInterval(() => setNow(serverNow()), 250)
    return () => clearInterval(t)
  }, [])

  const cur = state?.current ?? null
  const qid = cur?.questionId
  const myTurn = !!state && currentTeam(state) === team.id
  const q = qid ? round.questions.find(x => x.id === qid) : undefined

  // Новый вопрос — чистое поле. Иначе прошлый ответ остаётся на экране и
  // команда случайно отправляет его снова.
  useEffect(() => { setValue(''); setSentText(null); setSkipSent(false) }, [qid])
  // Новая попытка по тому же вопросу: отметку «отправлено» снимаем, а
  // текст оставляем — чаще правят опечатку, чем пишут ответ заново.
  useEffect(() => { setSentText(null) }, [cur?.attempts])

  if (!state) return <div className="pl-wait">Раунд ещё не начался</div>
  if (state.finished) return <div className="pl-wait">Раунд окончен</div>

  if (!myTurn) {
    return (
      <div className="pl-blitz waiting">
        <div className="pl-bz-head">Ждите вашего хода</div>
        <div className="pl-bz-dim">Вопрос соперника — на проекторе</div>
      </div>
    )
  }

  // Ход наш, но вопрос ещё не выехал на экран: формы быть не должно.
  if (!cur || !q) {
    return (
      <div className="pl-blitz waiting ready" style={{ ['--tc' as string]: team.color }}>
        <div className="pl-bz-head">Ваш ход</div>
        <div className="pl-bz-dim">Вопрос сейчас появится на экране</div>
      </div>
    )
  }

  const attemptsLeft = Math.max(0, MAX_ATTEMPTS - cur.attempts)
  const verdict = cur.verdict
  const done = verdict === 'ok'
  // Ответ дошёл до ведущего, когда он попал в состояние раунда.
  const delivered = sentText != null && cur.lastAnswer === sentText
  const editLeft = cur.pausedAt != null
    ? Math.max(0, Math.ceil((cur.pausedAt + NEXT_DELAY_MS - now) / 1000))
    : 0

  const send = () => {
    const text = value.trim()
    if (!text || text === sentText) return
    setSentText(text)
    void enqueueAnswer({
      team_id: team.id, game_id: gameState.game_id,
      question_ref: `q-${q.id}`,
      round_number: gameState.round_number,
      answer_text: text,
    })
  }

  return (
    <div className="pl-blitz mine" style={{ ['--tc' as string]: team.color }}>
      <div className="pl-bz-head">Ваш ход</div>
      <div className="pl-bz-q">{q.question_text}</div>

      {done ? (
        <div className="pl-bz-verdict ok">Верно ✓</div>
      ) : (
        <>
          <input value={value} placeholder="Ответ"
            onChange={e => setValue(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') send() }} />
          <button className="pl-bz-send" onClick={send}
            disabled={!value.trim() || value.trim() === sentText}>
            {sentText ? 'Отправить исправление' : 'Отправить'}
          </button>

          {/* Одна строка состояния вместо двух разных подписей: команда
              должна с одного взгляда понимать, что происходит с её ответом. */}
          {sentText == null && (
            <div className="pl-bz-state">Попыток осталось: {attemptsLeft}</div>
          )}
          {sentText != null && !delivered && (
            <div className="pl-bz-state wait">Отправляем «{sentText}»…</div>
          )}
          {delivered && !verdict && (
            <div className="pl-bz-state sent">Ответ принят: «{sentText}» · проверяем</div>
          )}
          {delivered && verdict === 'no' && (
            <div className="pl-bz-state bad">
              «{sentText}» — неверно · осталось попыток: {Math.max(0, attemptsLeft - 1)}
              {editLeft > 0 && <> · исправить можно ещё {editLeft} с</>}
            </div>
          )}
        </>
      )}

      {/* Скип — решение КОМАНДЫ, а не ведущего: она одна знает, знает ли
          ответ. Кнопка видна ВСЁ время, пока ход не закрыт: раньше она
          пропадала после первой ошибки, и сдаться было нечем. */}
      {!done && (
        <button className="pl-bz-skip" disabled={skipSent} onClick={() => {
          if (!confirm('Пропустить вопрос? Это минус одно очко.')) return
          setSkipSent(true)
          void enqueueAnswer({
            team_id: team.id, game_id: gameState.game_id,
            question_ref: `q-${q.id}`,
            round_number: gameState.round_number,
            answer_text: SKIP_MARK,
          })
        }}>{skipSent ? 'Пропускаем…' : 'Пропустить · −1'}</button>
      )}
    </div>
  )
}


function QuestionRating({ team, gameState, questionId }: {
  team: Team
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  questionId: string
}) {
  const [mark, setMark] = useState<number | null>(null)
  // 8.59: шкала из 10 кнопок раньше висела на экране всегда, отвлекая от
  // самого вопроса — теперь свёрнута под шеврон (не дропдаун: это не выбор
  // ОДНОГО значения из закрытого списка, как цвет/значок команды, а
  // необязательное лёгкое действие тут же, рядом с вопросом — открывать
  // для него отдельную шторку было бы лишним слоем). Раскрыта — до выбора
  // оценки, после выбора сама схлопывается: смотреть там больше не на что.
  const [open, setOpen] = useState(false)
  // новый раунд — своя оценка, чужая на экране путала бы
  useEffect(() => { setMark(null); setOpen(false) }, [gameState.round_number])

  const rate = (v: number) => {
    setMark(v)
    setOpen(false)
    void rateQuestion({
      teamId: team.id, gameId: gameState.game_id,
      roundNumber: gameState.round_number,
      questionRef: `q-${questionId}`, rating: v,
    }).catch(() => {})
  }
  return (
    <div className="pl-fb-q">
      <button type="button" className="pl-fb-toggle" onClick={() => setOpen(v => !v)}>
        <span className="pl-fb-qtext">
          {mark ? `Ваша оценка: ${mark}` : 'Оцените вопрос'}
        </span>
        <span className={`pl-fb-chevron${open ? ' open' : ''}`}>▾</span>
      </button>
      {open && (
        <div className="pl-fb-scale">
          {Array.from({ length: 10 }, (_, k) => k + 1).map(v => (
            <button key={v} className={`pl-fb-dot${mark === v ? ' on' : ''}`}
              onClick={() => rate(v)}>{v}</button>
          ))}
        </div>
      )}
    </div>
  )
}

/** Комментарий к раунду — один на весь раунд, поле под списком вопросов.
 *  Открыт, пока раунд не кончится. */
function RoundComment({ team, gameState }: {
  team: Team
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const [comment, setComment] = useState('')
  const [saved, setSaved] = useState(false)
  useEffect(() => { setComment(''); setSaved(false) }, [gameState.round_number])

  const send = () => {
    setSaved(true)
    void saveRoundComment({
      teamId: team.id, gameId: gameState.game_id,
      roundNumber: gameState.round_number, comment,
    }).catch(() => {})
  }
  return (
    <div className="pl-feedback">
      <div className="pl-fb-head"><b>Комментарий к раунду</b></div>
      <div className="pl-fb-comment">
        <textarea rows={3} value={comment} placeholder="По желанию — что понравилось, что нет"
          onChange={e => { setComment(e.target.value); setSaved(false) }}
          onBlur={send} />
        <button disabled={saved} onClick={send}>{saved ? 'Сохранено' : 'Отправить'}</button>
      </div>
    </div>
  )
}

function PlayerHeader({ team, round }: { team: Team; round: string }) {
  return (
    <div className="pl-header">
      <span className="pl-hname" style={{ color: team.color }}>{team.icon && <TeamMark className="pl-team-icon" icon={team.icon} color={team.color} />}<span className="pl-hname-t">{team.name}</span></span>
      <span className="pl-round">РАУНД {round}</span>
    </div>
  )
}

// палитра общая для всего проекта, см. lib/teamColors.ts
const COLORS = TEAM_PALETTE

function Register({ onDone, gameId }: { onDone: (t: Team) => void; gameId: string }) {
  const [name, setName] = useState('')
  const [color, setColor] = useState(COLORS[0])
  const [icon, setIcon] = useState('')
  const [busy, setBusy] = useState(false)
  const [sheet, setSheet] = useState<'color' | 'icon' | null>(null)
  // 8.58: тут был try/finally без catch — при ошибке записи (например, база
  // ещё не знает колонку icon: миграция 0008 не прогнана) кнопка молча
  // отпускала busy и ничего не происходило. Игрок видел ровно то же самое,
  // что при полном молчании сети: «нажал — ничего». Теперь ошибка говорит,
  // в чём дело, тем же языком подсказок, что у остальной админки/редактора
  // (components/Hint.tsx) — вместо тишины.
  const hint = useHint(10000)
  // 10.80: id команды — один на форму: повторное нажатие/повтор после обрыва
  // сети обновляет ту же команду, а не плодит вторую; одинаковое имя у двух
  // телефонов — две разные команды
  const [teamId] = useState(() => uuid())
  return (
    <div className="pl-register">
      <h1>Регистрация команды</h1>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Название команды" />
      <div className="pl-picks">
        <button type="button" className="pl-pick" onClick={() => setSheet('color')}>
          <span className="pl-pick-swatch" style={{ background: color }} />
          <span>Цвет</span>
        </button>
        <button type="button" className="pl-pick" onClick={() => setSheet('icon')}>
          <span className="pl-pick-swatch pl-pick-emoji">{icon ? <TeamIcon icon={icon} /> : '❔'}</span>
          <span>Значок</span>
        </button>
      </div>
      <button disabled={!name.trim() || busy} onClick={async () => {
        setBusy(true)
        try {
          const t = await registerTeam(name.trim(), color, gameId, icon || null, teamId)
          hint.clear()
          onDone(t as Team)
        } catch (err) {
          hint.show(`Не получилось зарегистрироваться: ${
            err instanceof Error ? err.message : String(err)}. Проверь связь и нажми ещё раз.`)
        } finally { setBusy(false) }
      }}>Играть!</button>
      <Hint text={hint.text} />

      {sheet === 'color' && (
        <BottomSheet title="Выберите цвет" onClose={() => setSheet(null)}>
          <div className="colors">
            {COLORS.map(c => (
              <button key={c} className={`color-dot${color === c ? ' sel' : ''}`}
                onClick={() => { setColor(c); setSheet(null) }} style={{ background: c, color: c }} />
            ))}
          </div>
        </BottomSheet>
      )}
      {sheet === 'icon' && (
        <BottomSheet title="Выберите значок" onClose={() => setSheet(null)}>
          <div className="pl-emoji-groups">
            {TEAM_EMOJI_GROUPS.map(g => (
              <div key={g.label} className="pl-emoji-group">
                <div className="pl-emoji-group-label">{g.label}</div>
                <div className="pl-emoji-grid">
                  {g.items.map(e => (
                    <button key={e} type="button" className={`pl-emoji-cell${icon === e ? ' sel' : ''}`}
                      onClick={() => { setIcon(e); setSheet(null) }}><TeamIcon icon={e} /></button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </BottomSheet>
      )}
    </div>
  )
}

function Waiting({ message, sub, team }: { message: string; sub?: string; team?: Team }) {
  return (
    <div className="pl-center">
      <ConnectionDot />
      {team && <div className="pl-team-badge" style={{ color: team.color }}>
        {team.icon && <TeamMark className="pl-team-icon" icon={team.icon} color={team.color} />}{team.name}
      </div>}
      <div className="pl-wait">{message}</div>
      {sub && <div className="pl-wait-sub">{sub}</div>}
    </div>
  )
}
