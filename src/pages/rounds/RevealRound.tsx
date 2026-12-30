// ═══ «3 ПОПЫТКИ»: 2–4 картинки → слово ═══
// Состояние — в game_state.melody.rv (общий мешок механик, см. types/quiz.ts).
// Переходы фаз — чистые функции lib/reveal.ts, общие с пультом ведущего
// (AdminPage.tsx:RevealControls) — тот же приём, что у мелодии/скачек:
// два экрана, считающие следующую фазу каждый по-своему, рано или поздно
// разойдутся (см. HANDOFF.md про блиц).
//
// Автопереход по таймеру — ТОЛЬКО здесь (на проекторе). Админка двигает
// фазу вручную кнопкой — если бы оба экрана дёргали переход одновременно,
// фаза могла бы перепрыгнуть.
import { HostActions, QuestionNumber } from '../../components/screens/ProjectorControls'
import { isPackPicture } from '../../lib/packMediaKind'
import { useEffect, useRef, type ReactNode } from 'react'
import { room } from '../../lib/transport'
import { autocheck } from '../../lib/autocheck'
import { gotoQuestion } from '../../lib/gameActions'
import { exactScreen, quietStale } from '../../lib/navGuard'
import { mediaScaleVar, mediaUrl } from '../../lib/media'
import { FitImg } from '../../components/FitImg'
import { AfterRoundNav } from '../../components/AfterRoundNav'
import { useAnswers } from '../../hooks/useAnswers'
import { useTeams } from '../../hooks/useTeams'
import { displayRoundNumber } from '../../lib/roundMeta'
import { saveReveal, clearReveal } from '../../lib/revealActions'
import {
  revealForQuestion, revealStart, revealNext, revealSwitchAt, revealVisibleIndices, revealGroups,
  revealShouldShorten, revealMusicSrc, revealPhaseSec,
} from '../../lib/reveal'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { GameState, MelodyState, RevealSettings, RevealState } from '../../types/quiz'
import type { PreviewCtx } from '../../lib/previewState'
import { isForestTheme } from '../../forest/config'
import { TheatreReveal } from '../../theatre/speed/Speed'
import { ForestReveal } from '../../forest/rounds/ForestRounds'
import { teamTone } from '../../forest/rounds/views'
import { serverNow } from '../../lib/serverClock'
import { createAudio } from '../../lib/audioSource'
import { ManualAnswer, ManualPics } from '../../components/ManualLayout'
import { RevealCells } from '../../components/RevealCells'
import { TeamAnswers } from '../../components/screens/TeamAnswers'
import { AnswerNote } from '../../components/screens/AnswerNote'
import { screenLayout, layoutUnsupportedReason } from '../../lib/layoutRects'

export function RevealBoard({ pack, round, gameState, timerNode, preview }: {
  pack: LoadedPack; round: LoadedRound; gameState: GameState
  /** Timer живёt в HostScreen.tsx и не экспортируется (импорт оттуда тянул
   *  бы весь проектор в чужой чанк) — проектор передаёт готовую фабрику:
   *  seconds/chime меняются по фазам, поэтому нужна функция, не одна нода. */
  timerNode: (seconds: number, key: string, chime: boolean) => ReactNode
  /** Предпросмотр в редакторе: старт фазы/автопереход/автопроверка и
   *  cleanup-эффект (обнуляет `melody.rv` — СРАБАТЫВАЕТ ПРИ РАЗМОНТИРОВАНИИ,
   *  то есть при простом закрытии предпросмотра) выключены (HANDOFF.md). */
  preview?: PreviewCtx
}) {
  const s = round.settings as RevealSettings
  const bag: MelodyState = gameState.melody ?? {}
  const q = round.questions[gameState.question_index]
  const paperMode = pack.settings?.play_mode === 'paper'
  const liveTeams = useTeams(preview ? null : gameState.game_id)
  const liveAnswers = useAnswers(preview ? null : gameState.game_id, gameState.round_number)
  const teams = preview ? preview.teams : liveTeams
  const answers = preview ? preview.answers : liveAnswers
  const isLast = gameState.question_index + 1 >= round.questions.length

  // rv стадии ПРЕДЫДУЩЕГО вопроса иногда доживает в состоянии (например, на
  // бумаге — пока ведущий не нажал «▶ ПРОЧИТАЛ», эффект ниже не пишет
  // новое состояние): без этой развязки на новом вопросе на миг мелькнул
  // бы экран разбора старого.
  const rawRv: RevealState = bag.rv ?? {}
  const rv = revealForQuestion(rawRv, q?.id)
  const rows = q ? answers.filter(a => a.question_ref === `q-${q.id}`) : []

  const latest = useRef(gameState)
  latest.current = gameState
  const shorten = revealShouldShorten(rv.phase, paperMode, teams, rows)

  // Повторяем только неудачные попытки. Начало следующей фазы считаем
  // в момент повтора, чтобы обрыв связи не отнял у команд время.
  useEffect(() => {
    if (preview || !q || gameState.paused_at) return
    const start = rawRv.qid !== q.id
    if (start && paperMode && !gameState.timer_started_at) return
    const switchAt = revealSwitchAt(rv)
    if (!start && (!switchAt || rv.phase === 'review')) return
    let cancelled = false
    let timer: number
    const tick = () => {
      if (cancelled) return
      if (document.hidden || (!start && serverNow() < switchAt)) {
        timer = window.setTimeout(tick, 300)
        return
      }
      void saveReveal(gameState, start ? revealStart(q.id, s) : revealNext(rv, s, shorten))
        .catch(() => { if (!cancelled) timer = window.setTimeout(tick, 1000) })
    }
    tick()
    return () => { cancelled = true; clearTimeout(timer) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview, q?.id, rawRv.qid, rawRv.phase, rawRv.startedAt, rawRv.phaseSec, rawRv.short,
    shorten, paperMode, gameState.game_id, gameState.pack_id, gameState.round_number, gameState.question_index,
    gameState.phase, gameState.paused_at, gameState.pause_ms, gameState.timer_started_at])

  const checkedRef = useRef(new Set<string>())
  // Запись команды может впервые прийти уже во время разбора.
  useEffect(() => {
    if (preview || !q || rv.phase !== 'review') return
    const checked = checkedRef.current
    for (const a of answers) {
      if (a.game_id !== gameState.game_id || a.round_number !== gameState.round_number ||
          a.question_ref !== 'q-' + q.id || a.is_correct != null || checked.has(a.id)) continue
      const ok = autocheck(q.answer, a.answer_text)
      if (ok === null) continue
      checked.add(a.id)
      void room.patchAnswer(a.id, { is_correct: ok }, { onlyUngraded: true })
        .catch(() => { checked.delete(a.id) })
    }
  }, [preview, q, rv.phase, answers, gameState.game_id, gameState.round_number])

  // ── выход из раунда: доска не должна остаться «занятой» на следующей игре ──
  // КРИТИЧНО: срабатывает при РАЗМОНТИРОВАНИИ — то есть при обычном закрытии
  // предпросмотра в редакторе. Без гарда закрытие предпросмотра молча
  // затирало бы melody.rv ЖИВОЙ игры на другом экране (HANDOFF.md).
  useEffect(() => () => {
    // Пауза тоже размонтирует экран. Очищать можно только после выхода из этого вопроса.
    if (!preview) void clearReveal(latest.current, true).catch(quietStale)
  }, [preview])

  // ── фоновая музыка: играет на фазах 1–3, глохнет на разборе и при смене вопроса ──
  // Зависимость — сам трек (null на разборе/до старта), а не фаза: при 1→2→3 строка та же,
  // эффект не пересоздаётся и трек не перезапускается. Хук стоит ДО ранних return (React #310).
  const musicSrc = preview ? null : revealMusicSrc(rv, q?.id,
    (round.settings as { bg_music?: string }).bg_music, pack.settings?.bg_music)
  useEffect(() => {
    if (!musicSrc || document.hidden) return
    let cancelled = false
    const a = createAudio(); a.src = mediaUrl(musicSrc)
    a.loop = true; a.volume = 0.6
    // play() асинхронный: pause() до его старта не делает ничего (CLAUDE.md §5)
    a.play().then(() => {
      if (cancelled) { try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
    }).catch(() => {})
    return () => { cancelled = true; try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
  }, [musicSrc, q?.id])

  const word = q?.answer.mode === 'crossword_word' ? q.answer.word : ''

  // Оформление «Леса» и «Театра» получает общие фазы, автопереходы и результаты проверки.
  // Для предпросмотра «Театра» длительность берём из настроек, живой таймер и гонг не запускаем.
  if ((!preview && isForestTheme(pack.theme)) || pack.theme === 'theatre') {
    const RevealView = pack.theme === 'theatre' ? TheatreReveal : ForestReveal
    const phaseSec = preview && rv.phase && rv.phase !== 'review'
      ? revealPhaseSec(s, rv.phase, !!rv.short) : rv.phaseSec ?? null
    const fImgs = q ? (q.media.question ?? []).filter(isPackPicture).map(mediaUrl) : []
    return (
      <>
        <RevealView key={pack.theme === 'theatre' ? q?.id : undefined} qid={q?.id ?? null} imgs={fImgs} phase={rv.phase ?? 1} startedAt={preview ? null : rv.startedAt ?? null} phaseSec={phaseSec}
          short={!!rv.short} settings={s} groups={revealGroups(word)} open={q?.service.openLetters ?? []} note={q?.answer_note || undefined}
          answers={pack.theme === 'theatre' && paperMode ? [] : rows.map(a => {
            const team = teams.find(t => t.id === a.team_id)
            return { team: team?.name ?? '—', color: teamTone(team?.color), text: a.answer_text || '—', phase: a.stake, ok: a.is_correct }
          })} />
        {!preview && q && rv.phase && <HostActions>
          {rv.phase === 'review' && isLast
            ? <AfterRoundNav pack={pack} gameState={gameState} />
            : <button onClick={() => {
              if (rv.phase === 'review') {
                if (!isLast) void gotoQuestion(gameState.question_index + 1, exactScreen(gameState)).catch(quietStale)
                return
              }
              void saveReveal(gameState, revealNext(rv, s, shorten)).catch(quietStale)
            }}>Дальше →</button>}
        </HostActions>}
      </>
    )
  }

  if (!q) return (
    <div className="host-screen grid-bg">
      <div className="mono-tag">3 ПОПЫТКИ</div>
      <p style={{ opacity: .7 }}>В этом раунде нет вопросов — добавь их в редакторе</p>
    </div>
  )

  const imgs = (q.media.question ?? []).filter(isPackPicture)
  const phase = rv.phase ?? 1
  // в редакторе компоновки (preview.showAllPics) авто-вид «3 попыток» показывает ВСЕ картинки сразу — чтобы замер дал реальные положения каждой; в игре — по фазам
  const shownImgs = (preview?.showAllPics && rv.phase !== 'review' ? imgs : revealVisibleIndices(imgs.length, phase).map(i => imgs[i]))
  // ручная раскладка (layout.question — фазы 1–3, layout.answer — разбор): раскладываются картинки и блок «ответ + пояснение»;
  // буквенные ячейки и подписи фаз остаются штатными (привязаны к механике). Битый/устаревший layout → авто.
  const manualOk = layoutUnsupportedReason(pack.theme, round.mechanic, q) === null
  const manualScreen = manualOk ? screenLayout(q.service, rv.phase === 'review' ? 'answer' : 'question', imgs, pack.theme) : null
  const openLetters = q.service.openLetters

  const manualNext = () => {
    if (rv.phase === 'review') {
      if (!isLast) void gotoQuestion(gameState.question_index + 1, exactScreen(gameState)).catch(quietStale)
      return
    }
    void saveReveal(gameState, revealNext(rv, s, shorten)).catch(quietStale)
  }

  // ── РАЗБОР: только картинки вопроса, ответ буквенными ячейками, подсказка снизу и справа колонка «ОТВЕТЫ КОМАНД» — та же, что на экране ответа других раундов ──
  if (rv.phase === 'review') {
    const isBook = pack.theme === 'ny_book'
    const hint = (q.answer_note ?? '').trim() ? q.answer_note! : null
    const cells = <RevealCells word={word} open={openLetters} phase="review" />
    const manual = manualScreen?.text ? manualScreen : null
    return (
      <div className={`host-screen grid-bg rv-review-screen${paperMode ? ' paper-answers' : ''}`} style={{ justifyContent: 'flex-start' }}>
        <div className="host-topbar">
          <QuestionNumber round={displayRoundNumber(pack, gameState.round_number)} index={gameState.question_index} total={round.questions.length} />
        </div>
        <div className="answers-layout revealed" style={{ marginTop: 60 }}>
          <div className="answers-main revealed rv-review-main" style={{ flex: 1.4, minHeight: 0 }}>
            {!manual && <>
              <div className={`rv-pics-box n${Math.min(imgs.length, 4)}`}>
                <div className={`q-media-grid rv-pics n${Math.min(imgs.length, 4)}${imgs.length > 1 ? ' eq-row' : ''}`} style={mediaScaleVar(q)}>
                  {imgs.map((m, i) => <FitImg key={i} src={mediaUrl(m)} />)}
                </div>
              </div>
              {cells}
              {hint && <div className="rv-hint"><AnswerNote text={hint} isBook={isBook} /></div>}
            </>}
          </div>
          {!paperMode && <TeamAnswers rows={rows} isBook={isBook} checked
            teamOf={id => teams.find(t => t.id === id)} shownOf={a => a.is_correct} showStake={false} />}
        </div>
        {manual && <ManualAnswer theme={pack.theme} answer={word} note={hint} urls={imgs.map(mediaUrl)} rects={manual} plate={cells} />}
        {!preview && <HostActions>
          {isLast ? <AfterRoundNav pack={pack} gameState={gameState} /> : <button onClick={manualNext}>Дальше →</button>}
        </HostActions>}
      </div>
    )
  }

  return (
    <div className="host-screen grid-bg has-media rv-screen">
      <div className="host-topbar">
        <QuestionNumber round={displayRoundNumber(pack, gameState.round_number)} index={gameState.question_index} total={round.questions.length}>{' '}· ФАЗА {phase}</QuestionNumber>
        {rv.phaseSec != null && timerNode(rv.phaseSec, `${rv.qid}-${rv.phase}`, rv.phase === 3)}
      </div>

      {manualScreen
        ? <ManualPics theme={pack.theme} rects={manualScreen} items={(preview?.showAllPics ? imgs.map((_, i) => i) : revealVisibleIndices(imgs.length, phase)).map(i => ({ i, url: mediaUrl(imgs[i]) }))} />
        : <div className={shownImgs.length <= 3
        ? `q-media-grid n${shownImgs.length} eq-row` : 'q-media-grid rv-2x2'}
        style={mediaScaleVar(q)}>
        {shownImgs.map((m, i) => <FitImg key={i} src={mediaUrl(m)} />)}
      </div>}

      <RevealCells word={word} open={openLetters} phase={phase} />

      {/* Кнопки пишут в живую сессию (следующая фаза/следующий вопрос) —
          в предпросмотре не рендерятся вовсе (HANDOFF.md). */}
      {!preview && rv.phase && <HostActions>
        <button onClick={manualNext}>Дальше →</button>
      </HostActions>}
    </div>
  )
}
