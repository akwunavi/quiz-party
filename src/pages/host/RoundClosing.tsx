import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react'
import { FitImg } from '../../components/FitImg'
import { Timer } from '../../components/Timer'
import { HostActions } from '../../components/screens/ProjectorControls'
import { isForestTheme } from '../../forest/config'
import { teamTone } from '../../forest/rounds/views'
import { ForestAnswerTime, ForestRecap } from '../../forest/stage5/game5'
import { useAnswers } from '../../hooks/useAnswers'
import { useTeams } from '../../hooks/useTeams'
import { answerScreenImages } from '../../lib/answerImages'
import { answeredCount } from '../../lib/answeredCount'
import { createAudio, disposeAudio } from '../../lib/audioSource'
import { watchStalls } from '../../lib/audioStall'
import { backFromAnswerTime } from '../../lib/hostNavigation'
import { gotoAnswers, startAnswerTime } from '../../lib/gameActions'
import { lenClass, mediaScaleVar, mediaUrl } from '../../lib/media'
import { screenFrom, quietStale } from '../../lib/navGuard'
import { isPackPicture } from '../../lib/packMediaKind'
import { startRecapClock } from '../../lib/recapClock'
import { displayRoundNumber, roundSetting, type LoadedPack, type LoadedRound } from '../../lib/roundMeta'
import { voiceSrc } from '../../lib/voicePreload'
import { answeringLayout } from '../../ny/book/answeringLayout'
import { BookTeamCard } from '../../ny/book/BookTeamCard'
import { AnswerTimeStage } from '../../theatre/Common'
import { Prompt } from '../../theatre/Question'
import { Stage } from '../../theatre/Stage'
import { Puzzle } from '../../theatre/puzzles'
import type { GameState } from '../../types/quiz'
import { crosswordGridOf } from '../rounds/ForestCrossword'
import { Title } from './Title'

type Props = { pack: LoadedPack; round: LoadedRound; gameState: GameState }

export function RecapSlides({ pack, round, gameState }: Props) {
  const questions = useMemo(() => round.questions.filter(q => !q.hidden), [round.questions])
  const [i, setI] = useState(0)
  const q = questions[i]
  const last = i + 1 >= questions.length
  // только из повтора: если ведущий уже увёл игру с пульта, слайды не тянут её назад
  const { phase, game_id, pack_id, round_number, question_index, pause_ms } = gameState
  const toAnswers = useCallback(() => {
    void startAnswerTime({ phase, game_id, pack_id, round_number, question_index, pause_ms }).catch(quietStale)
  }, [phase, game_id, pack_id, round_number, question_index, pause_ms])
  const next = useCallback(() => {
    if (last) toAnswers()
    else setI(i + 1)
  }, [last, toAnswers, i])

  const delay = ((round.settings as { recapSec?: number }).recapSec ?? 5) * 1000
  const voice = q?.media.voice
  const id = q?.id
  useEffect(() => {
    if (id == null) { toAnswers(); return }
    if (!voice) return startRecapClock(delay, null, next)
    let cancelled = false
    const a = createAudio()
    a.src = voiceSrc(voice)
    const unwatch = watchStalls(a, 'повтор вопросов')
    const cancel = startRecapClock(delay, a, next)
    void a.play().then(() => { if (cancelled) a.pause() }).catch(() => {})
    return () => {
      cancelled = true
      cancel()
      unwatch()
      disposeAudio(a)
    }
  }, [id, voice, delay, next, toAnswers])

  if (!q) return null
  const recapActions = (
    <HostActions>
      <button className="ghost" onClick={toAnswers}>Пропустить повтор</button>
      <button onClick={next}>{last ? 'К ответам →' : 'Следующий →'}</button>
    </HostActions>
  )
  // «Волшебный лес»: тот же утверждённый экран вопроса, без таймера и без ответа (озвучка и отсчёт слайда — выше, общие)
  if(pack.theme==='theatre' && (q.answer.mode==='order'||q.answer.mode==='match'||round.mechanic==='crossword'&&crosswordGridOf(round))) return <>
    <Puzzle q={q} round={round} step={i} open={false} imgs={q.media.hidden?[]:answerScreenImages(q.media).questionImgs}/>{recapActions}
  </>
  if(pack.theme==='theatre') return <><Stage key={q.id} title={round.title_lines.join(' ')} label={`Повтор · ${i+1} из ${questions.length}`}><Prompt q={q} shown={false}/></Stage>{recapActions}</>
  if (isForestTheme(pack.theme)) return (
    <>
      <ForestRecap key={q.id} q={q} roundName={round.title_lines.join(' ').replace(/\s+/g, ' ').trim()}
        qno={`Повтор вопросов · ${i + 1} из ${questions.length}`} seconds={round.timer_seconds} />
      {recapActions}
    </>
  )
  const imgs = (q.media.question ?? []).filter(isPackPicture)
  const hasText = !!q.question_text.trim()
  // Классы те же, что на экране вопроса: без них правила вписывания
  // картинок сюда не достают, и снимок наползал на текст — ровно тот же
  // дефект, который уже чинили на разборе и на вопросе.
  return (
    <div className={`host-screen grid-bg recap-screen${
      imgs.length ? ' has-media' : ''}${hasText ? '' : ' no-qtext'}`}>
      <div className="host-topbar">
        <span className="mono-tag">ПОВТОР ВОПРОСОВ</span>
        <span className="qnum">{i + 1} / {questions.length}</span>
      </div>
      <div className="recap-body" key={q.id}>
        {hasText && (
          <p className={`q-text${lenClass(q.question_text)}`}>{q.question_text}</p>
        )}
        {imgs.length > 0 && (
          <div className={`q-media-grid n${Math.min(imgs.length, 4)}${
            imgs.length > 1 ? ' eq-row' : ''}${
            imgs.length > 4 ? ' wrap2' : ''}`} style={mediaScaleVar(q)}>
            {imgs.map((m, k) => <FitImg key={k} src={mediaUrl(m)} />)}
          </div>
        )}
      </div>
      <div className="recap-dots" aria-hidden="true">
        {questions.map((_, k) => (
          <i key={k} className={k === i ? 'on' : k < i ? 'done' : ''} />
        ))}
      </div>
      {recapActions}
    </div>
  )
}

export function AnswerTime({ pack, round, gameState }: Props) {
  const seconds = (round.settings as { answerTimeSeconds?: number }).answerTimeSeconds ?? 60
  const paper = pack.settings?.play_mode === 'paper'
  const teams = useTeams(paper ? null : gameState.game_id)
  const answers = useAnswers(paper ? null : gameState.game_id, gameState.round_number)
  const totalQ = round.questions.filter(q => !q.hidden).length
  const progress = teams.map(team => {
    const got = answeredCount(round.questions, answers, team.id)
    return { team, got, done: got >= totalQ }
  })

  const bg = roundSetting<string | undefined>(pack, round, 'bg_music', undefined)
  useEffect(() => {
    if (!bg) return
    let cancelled = false
    const a = createAudio()
    a.src = mediaUrl(bg)
    a.loop = true
    a.volume = 0.6
    void a.play().then(() => { if (cancelled) a.pause() }).catch(() => {})
    return () => { cancelled = true; disposeAudio(a) }
  }, [round.id, bg])

  const atActions = (
    <HostActions>
      <button className="ghost dark" onClick={() => void backFromAnswerTime(round, gameState).run().catch(quietStale)}>← Назад</button>
      <button onClick={() => void gotoAnswers(0, false, screenFrom(gameState)).catch(quietStale)}>К ответам →</button>
    </HostActions>
  )
  // «Волшебный лес»: одуванчик-таймер (тот же timer_started_at и гонг) и листья команд с тем же счётчиком ответов
  if(pack.theme==='theatre')return <>
    <AnswerTimeStage num={displayRoundNumber(pack,gameState.round_number)} startedAt={gameState.timer_started_at} seconds={seconds}
      entries={paper?[]:progress.map(({ team, got, done }) => ({ name: team.name, text: got + ' / ' + totalQ, ok: done ? true : null }))}/>
    {atActions}</>
  if (isForestTheme(pack.theme)) return (
    <>
      <ForestAnswerTime num={displayRoundNumber(pack, gameState.round_number)} paper={paper}
        startedAt={gameState.timer_started_at} seconds={seconds}
        teams={paper ? null : progress.map(({ team: t, got, done }) => {
          return { id: t.id, name: t.name, color: teamTone(t.color), got, total: totalQ, done }
        })} />
      {atActions}
    </>
  )

  // «Книга»: без подписей «РАУНД N :: ОЖИДАЮ ОТВЕТЫ» и «КАПИТАНЫ ОТПРАВЛЯЮТ…» (на экране только заголовок, таймер и карточки команд);
  // размеры заголовка/таймера/карточек — по числу команд (ny/book/answeringLayout.ts). Хуков здесь нет — ранний return выше безопасен.
  const book = pack.theme === 'ny_book'
  const lay = answeringLayout(paper ? 0 : teams.length)
  const bookVars = book && !paper ? {
    '--at-cols': lay.cols, '--at-title': `calc(${lay.title} * var(--u))`, '--at-timer': `calc(${lay.timer} * var(--u))`, '--at-w': `calc(${lay.width} * var(--u))`,
  } as CSSProperties : undefined
  return (
    <div className={`host-screen grid-bg${paper ? ' paper-answer-time' : ''}`} style={bookVars} data-at-n={book && !paper ? teams.length : undefined}>
      {!book && <div className="mono-tag">РАУНД {displayRoundNumber(pack, gameState.round_number)} :: ОЖИДАЮ ОТВЕТЫ</div>}
      <div className="answer-pulse"><Title theme={pack.theme}
        lines={[paper ? 'СДАВАЙТЕ БЛАНКИ' : 'ОТВЕЧАЙТЕ!']} /></div>
      {(!book || paper) && <div className="meta-line">{paper
        ? 'ПЕРЕДАЙТЕ БЛАНКИ ВЕДУЩЕМУ'
        : 'КАПИТАНЫ ОТПРАВЛЯЮТ ОТВЕТЫ С ТЕЛЕФОНОВ'}</div>}
      <Timer startedAt={gameState.timer_started_at} seconds={seconds} theme={pack.theme} variant="ring" />
      {/* Список команд со счётчиком «сколько ответов долетело» нужен только
          при игре с телефонов: он показывает, кого ещё ждать. На бумаге
          ответы едут на бланках, счётчик всегда нулевой и смысла не несёт —
          вместо него зал видит крупный таймер. */}
      {!paper && (
        <div className="answer-time-teams">
          {progress.map(({ team: t, got, done }) => {
            return (
              pack.theme === 'ny_book'
                /* «Книга»: утверждённая карточка команды; «ответила» — золотое свечение, счётчик справа */
                ? <div key={t.id} className="at-team bk-at"><BookTeamCard name={t.name} ch={lay.ch} color={t.color} icon={t.icon} score={`${got}/${totalQ}`} state={done ? 'selected' : got === 0 ? 'none' : 'normal'} /></div>
                : <div key={t.id} className={`at-team${done ? ' done' : ''}`}>
                <span style={{ color: t.color }}>{t.name}</span> · {got}/{totalQ}
              </div>
            )
          })}
        </div>
      )}
      {atActions}
    </div>
  )
}
