import { AnswerStatus } from './AnswerStatus'
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { ConnectionDot } from '../../components/ConnectionDot'
import { Hint, useHint } from '../../components/Hint'
import { useAnswerSheet } from '../../hooks/useAnswers'
import type { useGameState } from '../../hooks/useGameState'
import {
  anagramQuestion, anagramTemplate, anagramHintOrder, anagramHintsOpen, anagramMaxHints, applyHints,
  placeTile, clearCell, clearBoard, boardText, boardComplete, hashStr, anagramLocalKey,
  readAnagramLocal, persistAnagramLocal, anagramPlayerVerdict, type AnagramBoardState,
  type AnagramLocal,
} from '../../lib/anagram'
import { enqueueAnswer, lastReceipt, pendingAnswer, receiptRevision, receiptState, receivedSince } from '../../lib/answerQueue'
import { spendsEdit, editLimit } from '../../lib/edits'
import type { LoadedRound } from '../../lib/packLoader'
import { playerNow } from '../../lib/playerClock'
import type { Team } from '../../types/quiz'
import { PlayerHeader } from './PlayerHeader'
import { Waiting } from './Waiting'

/** «Скрэмбл» у игрока: плитки и клетки. Тап по плитке — в первую пустую
 *  клетку, тап по заполненной клетке — плитка обратно в пул (остальные не
 *  сдвигаются). Подсказки открываются сами по таймеру (та же функция, что
 *  на проекторе) и в клетке-подсказке не трогаются. «Стереть» — ТОЛЬКО
 *  локально (решение ведущего 30.09.2026): в гонке команда иначе потеряла
 *  бы уже принятое сервером время. До показа ответа — ни «верно», ни
 *  «неверно» (правило 8.59). HANDOFF §3ca. */
export function AnagramPlayer({ team, gameState, round, roundLabel, defaultEdits }: {
  defaultEdits?: number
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
  const maxEdits = editLimit(round.settings, defaultEdits)
  const startedAt = gameState.timer_started_at
  const endMs = startedAt ? Date.parse(startedAt) + round.timer_seconds * 1000 : NaN

  // Черновик хранит ключ, под которым загружен: пишем ТОЛЬКО под тот же
  // ключ (persistAnagramLocal), а на рендере с чужим ключом показываем
  // чистую доску, пока эффект не перечитал — доска и потраченные правки
  // вопроса N не переезжают на N+1 (ревью 9.74, блокер).
  const storageKey = `${anagramLocalKey(gameState.game_id, q?.id ?? 'none')}-${team.id}`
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

  const [now, setNow] = useState(() => playerNow())
  useEffect(() => {
    setNow(playerNow())
    if (!startedAt || gameState.paused_at || gameState.reveal || !(playerNow() < endMs)) return
    const t = setInterval(() => {
      const n = playerNow()
      setNow(n)
      if (n >= endMs) clearInterval(t)
    }, 500)
    return () => clearInterval(t)
  }, [startedAt, gameState.reveal, gameState.paused_at, endMs])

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
  // Новый телефон ещё не знает, что команда уже сдала ответ. Читаем
  // ведомость один раз, после пустого чтения до отправки больше не опрашиваем.
  const [restored, setRestored] = useState('')
  const restoring = restored !== storageKey
  const { rows, ready: answersLoaded, readRevision } = useAnswerSheet(
    restoring || gameState.reveal || st.sent ? gameState.game_id : null, gameState.round_number, 2000, team.id, false, receiptRevision)
  const ref = `q-${q?.id}`
  const myRow = rows.find(a => a.team_id === team.id && a.question_ref === ref &&
    a.game_id === gameState.game_id && a.round_number === gameState.round_number)
  useEffect(() => {
    if (!restoring || !answersLoaded) return
    setRestored(storageKey)
    const recent = pendingAnswer(team.id, ref) ??
      (receivedSince(team.id, ref, readRevision) ? lastReceipt(team.id, ref) : undefined)
    const sent = recent && recent.game_id === gameState.game_id && recent.round_number === gameState.round_number
      ? recent.answer_text : myRow?.answer_text
    if (!sent) return
    setSt(prev => {
      if (prev.key !== storageKey || prev.sent === sent) return prev
      // Запоздалое чтение не должно собирать доску поверх нового черновика.
      const draft = prev.cells.some((p, i) => p != null && !hinted.includes(i)) &&
        boardText(prev, template, letters, order) !== prev.sent
      if (draft) return { ...prev, sent }
      // Одинаковым буквам нужны разные плитки, цифры и знаки уже на доске.
      const used = new Set<number>()
      const cells = anagramTemplate(sent).letters.map(ch => {
        const p = tiles.findIndex((tile, i) => tile === ch && !used.has(i))
        used.add(p)
        return p
      })
      if (cells.includes(-1) || cells.length !== letters.length || boardText({ cells }, template, letters, order) !== sent) {
        return { ...prev, sent }
      }
      return { ...prev, sent, cells: applyHints({ cells }, letters, order, hinted).cells }
    })
  }, [restoring, answersLoaded, storageKey, team.id, ref, readRevision, gameState.game_id,
    gameState.round_number, myRow?.answer_text, template, letters, order, tiles, hinted])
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
  const send = (retry = false) => {
    if (notStarted) return hint.show('Ждём старта')
    if (gameState.reveal || !(playerNow() < endMs)) return hint.show('Время вышло — ответ уже не принимается')
    if (!boardComplete(board, template)) return hint.show('Заполни все клетки')
    if (retry) {
      // Повтор той же посылки не меняет ни доску, ни остаток правок.
      if (restoring || text !== st.sent || myRow?.answer_text === text ||
          receiptState(team.id, ref) !== 'unconfirmed') return
    } else if (text === st.sent || (maxEdits === 0 && restoring)) return
    const spend = spendsEdit(spec, st.sent ?? '', text)
    if (spend && editsLeft <= 0) return hint.show('Правок больше нет')
    void enqueueAnswer({
      team_id: team.id, game_id: gameState.game_id, question_ref: `q-${q.id}`,
      round_number: gameState.round_number, answer_text: text, stake: null,
      ...(retry && { expiresAt: endMs }),
    })
    if (!retry) upd(prev => ({ ...prev, sent: text, edits: prev.edits + (spend ? 1 : 0) }))
  }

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
                <button type="button" className="pl-send" disabled={maxEdits === 0 && restoring} onClick={() => send()}>
                  {st.sent ? 'Изменить ответ' : 'Отправить'}</button>
                <button type="button" className="pl-erase" onClick={erase}>Стереть</button>
                {st.sent && text === st.sent && <AnswerStatus teamId={team.id} questionRef={ref} text={st.sent}
                  confirmed={myRow?.answer_text === st.sent} onRetry={playable && !restoring ? () => send(true) : undefined} />}
                {maxEdits >= 0 && <span className="pl-sent">правок: {st.edits}/{maxEdits}</span>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
