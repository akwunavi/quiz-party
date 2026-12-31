import { ClosingNotice } from './ClosingNotice'
import { isLocalMode } from '../../lib/transport/mode'
import { AnswerReceipt } from './AnswerReceipt'
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { ConnectionDot } from '../../components/ConnectionDot'
import { lettersFromAnswers } from '../../components/CrosswordView'
import { PlayerCrossword } from '../../components/PlayerCrossword'
import { useAnswerSheet } from '../../hooks/useAnswers'
import type { useGameState } from '../../hooks/useGameState'
import { enqueueAnswer, withStake, pendingAnswer, bindSprintDeadline, subscribeQueue, volatileQueue, receiptRevision, receivedSince } from '../../lib/answerQueue'
import { pickWordAt } from '../../lib/crosswordFit'
import { isComplete, spendsEdit, editLimit } from '../../lib/edits'
import type { LoadedRound } from '../../lib/packLoader'
import { serverNow } from '../../lib/serverClock'
import { playerClockPaused, playerNow } from '../../lib/playerClock'
import { sprintClock } from '../../lib/sprintClock'
import { stakesPhoneSummary, answerTextForStake } from '../../lib/stakesPenalty'
import type { Team, CrosswordGrid } from '../../types/quiz'
import { QuestionRating, RoundComment } from './AnswerFeedback'
import { AnswerPicker } from './AnswerPicker'
import { PlayerHeader } from './PlayerHeader'

// ═══ Список вопросов раунда (перенос старой механики) ═══
interface LocalState {
  answers: Record<number, string>
  stakes: Record<number, number>
  edits: Record<number, number>
  // «Стереть» и частичные шаги порядка/пар не возвращают бесплатный первый ввод.
  completed: Record<number, string>
  // Только действия текущей вкладки и восстановленная очередь. Кеш на диске
  // не должен перекрывать более свежую ведомость после переноса команды.
  sentAt: Record<number, number>
}

export function AnswerForm({ team, round, gameState, roundLabel, defaultEdits }: {
  defaultEdits?: number
  team: Team; round: LoadedRound; roundLabel: string
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const local = isLocalMode()
  const questions = useMemo(() => round.questions.filter(q => !q.hidden), [round.questions])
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
  const questionIds = JSON.stringify(questions.map(q => q.id))
  const roundNumber = gameState.round_number
  const [state, setState] = useState<LocalState>(() => {
    const initial: LocalState = { answers: {}, stakes: {}, edits: {}, completed: {}, sentAt: {} }
    try {
      const cached = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
      if (cached?.teamId === team.id && cached.answers && cached.stakes && cached.edits &&
          (cached.roundNumber == null || cached.roundNumber === roundNumber) &&
          (cached.questionIds == null || cached.questionIds === questionIds)) {
        initial.answers = { ...cached.answers }
        initial.edits = { ...cached.edits }
        initial.completed = { ...cached.completed }
        // До первого успешного GET ставки заблокированы. Восстанавливаем их
        // только из очереди или ведомости, даже если на диске есть старое значение.
      }
    } catch { /* черновик недоступен */ }
    // Запись очереди могла пережить закрытие вкладки раньше, чем эффект
    // сохранил черновик. Пустая строка здесь тоже значима — это стирание.
    questions.forEach((q, i) => {
      const cached = initial.answers[i]
      if (typeof cached === 'string' && isComplete(q.answer, cached)) initial.completed[i] = cached
      const pending = pendingAnswer(team.id, `q-${q.id}`)
      if (!pending || pending.game_id !== gameState.game_id || pending.round_number !== gameState.round_number) return
      initial.answers[i] = pending.answer_text
      if (isComplete(q.answer, pending.answer_text)) initial.completed[i] = pending.answer_text
      initial.sentAt[i] = serverNow()
      if (pending.stake != null) initial.stakes[i] = pending.stake
    })
    return initial
  })
  // Черновик без сохранённой очереди после перезагрузки выглядел бы как доставленный.
  const volatile = useSyncExternalStore(subscribeQueue, volatileQueue)
  useEffect(() => {
    if (volatile || volatileQueue()) return
    const { answers, stakes, edits, completed } = state
    try {
      localStorage.setItem(storageKey, JSON.stringify({ answers, stakes, edits, completed, teamId: team.id, roundNumber, questionIds }))
    } catch { /* черновик остаётся в памяти вкладки */ }
  }, [state, storageKey, volatile, team.id, roundNumber, questionIds])

  // вопрос доступен, только если зачитан. В «120 секунд» — все сразу,
  // но после окончания таймера форма блокируется.
  const isSprint = round.mechanic === 'sprint'
  const deadline = isSprint && gameState.timer_started_at
    ? Date.parse(gameState.timer_started_at) + round.timer_seconds * 1000 : undefined
  const [, refresh] = useState(0)
  useEffect(() => {
    if (deadline == null || !Number.isFinite(deadline)) return
    bindSprintDeadline(gameState.game_id, team.id, gameState.round_number, deadline)
    let timer: ReturnType<typeof setTimeout>
    const check = () => {
      clearTimeout(timer)
      refresh(n => n + 1)
      const left = deadline - playerNow()
      if (!playerClockPaused() && left > 0) timer = setTimeout(check, Math.min(1000, left))
    }
    check()
    document.addEventListener('visibilitychange', check)
    window.addEventListener('qp-clock-sync', check)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', check)
      window.removeEventListener('qp-clock-sync', check)
    }
  }, [deadline, gameState.game_id, gameState.round_number, gameState.paused_at, team.id])
  const closed = () => deadline != null && playerNow() >= deadline
  const sprintOver = closed()
  const unlocked = (i: number) =>
    isSprint ? !sprintOver
    : gameState.phase === 'answer_time' ? true : i <= gameState.question_index
  const maxEdits = editLimit(round.settings, defaultEdits)

  // На новом телефоне локальных ответов нет. Один раз читаем ведомость
  // своей команды даже без ввода. После пустого чтения обычный раунд
  // больше не опрашиваем до первого ответа.
  // Только явное «Стереть» сбрасывает ещё не отправленный черновик.
  const [clears, setClears] = useState<Record<number, number>>({})
  const [restoring, setRestoring] = useState(true)
  // При нуле нужно дождаться своей ведомости. После смены телефона первый
  // ответ уже мог быть принят. Одна лишь ставка (включая 0) ответом не является.
  const locked = (i: number) => maxEdits === 0
    ? restoring || !!state.completed[i]
    : maxEdits > 0 && (state.edits[i] ?? 0) >= maxEdits
  const poll = restoring || isStakes || Object.keys(state.answers).length > 0
  const game = gameState.game_id
  const { rows, ready, readRevision } = useAnswerSheet(poll ? game : null, roundNumber, 4000, team.id, false, receiptRevision)
  const serverRows = useMemo(() => rows.filter(row =>
    row.team_id === team.id && row.game_id === game && row.round_number === roundNumber
  ), [rows, team.id, game, roundNumber])
  const saved = useMemo(() => new Map(serverRows.map(row => [row.question_ref, row])), [serverRows])
  const serverRow = (i: number) => saved.get(`q-${questions[i]?.id}`)
  const serverText = (i: number) => serverRow(i)?.answer_text
  const stakeOf = (i: number): number | undefined => state.stakes[i]

  useEffect(() => {
    if (!ready) return
    // GET мог начаться до отправки и вернуться уже после опустошения очереди.
    // Держим локальную пару «текст + ставка» до подтверждения или более новой
    // правки. Текст, только прочитанный с сервера, такого приоритета не имеет.
    const queued = questions.map(q => pendingAnswer(team.id, `q-${q.id}`))
    setState(current => {
      const answers = { ...current.answers }
      const stakes = { ...current.stakes }
      const completed = { ...current.completed }
      const sentAt = { ...current.sentAt }
      let changed = false
      questions.forEach((q, i) => {
        const row = saved.get(`q-${q.id}`)
        const pending = queued[i]
        const inQueue = pending?.game_id === game && pending.round_number === roundNumber
        const sent = sentAt[i]
        // В полёте могли быть две правки. Старая строка уже имеет время
        // позже второго нажатия, но чтение стартовало раньше его подтверждения.
        const newer = row && Date.parse(row.updated_at) > sent &&
          !receivedSince(team.id, row.question_ref, readRevision)
        const matches = row && row.answer_text === (answers[i] ?? '') &&
          (stakes[i] == null || stakes[i] === row.stake)
        if (inQueue || (sent != null && !newer && !matches)) {
          // Игрок мог отправить текст до первого чтения. Ставку он не менял.
          if (isStakes && row?.stake != null && stakes[i] == null) {
            stakes[i] = Number(row.stake)
            changed = true
          }
          return
        }
        if (sent != null) { delete sentAt[i]; changed = true }
        const text = row?.answer_text || undefined
        // Сервер хранит и пустую строку после стирания. Она не сбрасывает
        // лимит. Отсутствие самой строки отменяет устаревшую локальную копию.
        if (!row && completed[i]) {
          delete completed[i]
          changed = true
        } else if (text && isComplete(q.answer, text) && completed[i] !== text) {
          completed[i] = text
          changed = true
        }
        if (answers[i] !== text) {
          if (text == null) delete answers[i]
          else answers[i] = text
          changed = true
        }
        const stake = isStakes && row?.stake != null ? Number(row.stake) : undefined
        if (stakes[i] !== stake) {
          if (stake == null) delete stakes[i]
          else stakes[i] = stake
          changed = true
        }
      })
      return changed ? { ...current, answers, stakes, completed, sentAt } : current
    })
    setRestoring(false)
  }, [ready, saved, questions, team.id, game, roundNumber, isStakes, readRevision])

  const push = (qIdx: number, text: string, stake?: number | null) => {
    const q = questions[qIdx]
    // Ключ stake шлём ТОЛЬКО когда ставка известна. Раньше уходило `stake: null`,
    // и ответ, исправленный с другого телефона команды, затирал ставку (upsert
    // обновляет все присланные колонки; без ключа колонка не трогается).
    // До первого ответа сервера в кеше может быть уже неактуальная ставка.
    // Если она ещё в очереди, enqueueAnswer сам перенесёт её в новую запись.
    const st = stake ?? (restoring ? undefined : stakeOf(qIdx))
    void enqueueAnswer(withStake({
      team_id: team.id, game_id: gameState.game_id,
      question_ref: `q-${q.id}`, round_number: gameState.round_number,
      answer_text: text, ...(deadline != null && { expiresAt: deadline, sprint: sprintClock(gameState) }),
    }, st))
  }
  const setAnswer = (i: number, text: string) => {
    if (closed() || (text && locked(i))) return
    const at = serverNow()
    const spec = questions[i].answer
    setState(s => {
      // логика вынесена в lib/edits.ts и покрыта тестами
      const spend = spendsEdit(spec, s.completed[i] ?? '', text)
      return {
        ...s,
        answers: { ...s.answers, [i]: text },
        completed: isComplete(spec, text) ? { ...s.completed, [i]: text } : s.completed,
        sentAt: { ...s.sentAt, [i]: at },
        edits: spend ? { ...s.edits, [i]: (s.edits[i] ?? 0) + 1 } : s.edits,
      }
    })
    push(i, text)
  }
  // Стереть ответ можно ВСЕГДА, независимо от лимита правок (как в старом проекте)
  const clearAnswer = (i: number) => {
    if (closed()) return
    const at = serverNow()
    setState(s => ({ ...s, answers: { ...s.answers, [i]: '' }, sentAt: { ...s.sentAt, [i]: at } }))
    setClears(revs => ({ ...revs, [i]: (revs[i] ?? 0) + 1 }))
    push(i, '')
  }
  const setStake = (i: number, v: number) => {
    // Пока не знаем прежний ответ, ставка могла бы стереть его пустой строкой.
    if (restoring) return
    const at = serverNow()
    setState(s => ({ ...s, stakes: { ...s.stakes, [i]: v }, sentAt: { ...s.sentAt, [i]: at } }))
    // Ставка уходит на сервер СРАЗУ, даже если ответа ещё нет. Раньше
    // отправка была только при уже введённом ответе: команда сначала
    // ставила ставку, потом отвечала — и ставка терялась, раунд давал 0.
    // ответ, введённый с ДРУГОГО телефона команды, здесь не известен — берём серверный,
    // иначе ставка стёрла бы его пустой строкой (ставка без ответа = −ставка)
    push(i, answerTextForStake(state.answers[i], serverText(i)), v)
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
  }, [grid, state.answers, questions])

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
      {!!deadline && <ClosingNotice end={deadline} answered={questions.every((q, i) => isComplete(q.answer, state.answers[i] ?? ''))} />}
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
          const toggle = collapsible && isUnlocked ? () => pickOpen(isOpen ? null : i) : undefined
          const choiceKey = q.answer.mode === 'choice'
            ? q.answer.choices.find(c => c.key === state.answers[i])?.key : undefined
          const receipt = <AnswerReceipt teamId={team.id} questionRef={`q-${q.id}`}
            choice={!!choiceKey}
            onRetry={isOpen && isUnlocked && !restoring && isLocked && state.answers[i] ? () => {
              if (closed()) return
              const at = serverNow()
              setState(s => ({ ...s, sentAt: { ...s.sentAt, [i]: at } }))
              push(i, state.answers[i])
            } : undefined}
            stake={isStakes ? stakeOf(i) : undefined} savedStake={serverRow(i)?.stake}
            text={state.answers[i]} saved={serverText(i)} />
          const placement = grid?.words.find(w => q.answer.mode === 'crossword_word' &&
            w.word === q.answer.word.toUpperCase().replace(/Ё/g, 'Е').replace(/[^А-ЯA-Z0-9]/g, ''))
          return (
            <div key={q.id} className={`pl-card${isCrossword && openIdx === i ? ' pl-card-open' : ''}`}
              style={{
                borderLeftColor: isUnlocked ? 'var(--dim)' : 'transparent',
                opacity: isUnlocked ? 1 : .45,
              }}>
              <div className="pl-card-head"
                role={toggle ? 'button' : undefined} tabIndex={toggle ? 0 : undefined}
                aria-expanded={toggle ? isOpen : undefined} onClick={toggle}
                onKeyDown={e => {
                  if (!toggle || e.repeat || (e.key !== 'Enter' && e.key !== ' ')) return
                  e.preventDefault()
                  toggle()
                }}>
                <span className="pl-qlabel">
                  {placement
                    ? <>№{placement.number} {placement.dir === 'across' ? 'ПО ГОРИЗОНТАЛИ' : 'ПО ВЕРТИКАЛИ'}</>
                    : <>ВОПРОС {i + 1}</>}
                  {!isUnlocked && <span className="dim"> · {sprintOver ? 'время вышло' : 'ещё не зачитан'}</span>}
                  {isLocked && <span className="err"> · 🔒</span>}
                </span>
                {(!isOpen || !isUnlocked) && (isUnlocked && choiceKey ? (
                  <span className="pl-choice-receipt">
                    <strong aria-label={'Выбрано ' + choiceKey}>{choiceKey}</strong>
                    {receipt}
                  </span>
                ) : receipt)}
                {collapsible && (
                  <span className="pl-preview">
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
                  <AnswerPicker key={clears[i] ?? 0} spec={q.answer} value={state.answers[i] ?? ''} locked={isLocked}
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
                          disabled={restoring || usedStakes.includes(v)}
                          onClick={() => setStake(i, v)}>{v}</button>
                      ))}
                    </div>
                  </>) : (
                    // свободные ставки бинарны: либо ×2, либо ничего.
                    // Ряд кнопок здесь только путал — оставили один переключатель.
                    <label className="pl-x2">
                      <input type="checkbox" disabled={restoring} checked={(stakeOf(i) ?? 0) > 0}
                        onChange={e => setStake(i, e.target.checked ? 2 : 0)} />
                      <span>Ставка ×2</span>
                      <i>верно — плюс 3, неверно — минус 2</i>
                    </label>
                  ))}
                  <div className="pl-row-bottom">
                    {receipt}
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
                  {!local && <QuestionRating team={team} gameState={gameState} questionId={q.id} />}
                </div>
              )}
            </div>
          )
        })}
        {/* Внизу — только комментарий к раунду: оценки переехали в карточки */}
        {local ? <div className="pl-notice">Оценки и комментарии доступны в облачной игре</div>
          : <RoundComment team={team} gameState={gameState} />}
      </div>
    </div>
  )
}
