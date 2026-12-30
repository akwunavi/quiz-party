import { backFromReview } from '../../lib/hostNavigation'
import type { GameState, Question } from '../../types/quiz'
import type { LoadedPack, LoadedRound } from '../../lib/roundMeta'
import { HostActions } from '../../components/screens/ProjectorControls'
import { Stage } from '../../theatre/Stage'
import { Prompt } from '../../theatre/Question'
import { TheatreSprintReview } from '../../theatre/speed/Speed'
import { TheatrePuzzleAnswers } from '../../theatre/puzzles'
import { screenFrom, quietStale } from '../../lib/navGuard'
import { mediaUrl } from '../../lib/media'
import { useEffect, useMemo, useRef, useState } from 'react'
import { revealAnswer, gotoAnswers } from '../../lib/gameActions'
import { isForestTheme } from '../../forest/config'
import { ForestSprintReview } from '../../forest/rounds/ForestRounds'
import { teamTone } from '../../forest/rounds/views'
import { REVEAL_LIVE_INIT, revealLiveStep } from '../../ny/book/motion'
import { AfterRoundNav } from '../../components/AfterRoundNav'
import { autocheck } from '../../lib/autocheck'
import { isLocalMode } from '../../lib/transport/mode'
import { supabase } from '../../lib/supabase'
import { room } from '../../lib/transport'
import { useTeams } from '../../hooks/useTeams'
import { answerScreenImages } from '../../lib/answerImages'
import { useAnswers } from '../../hooks/useAnswers'
import { ForestCrosswordAnswers, crosswordGridOf } from '../rounds/ForestCrossword'
import { ForestAnswers } from '../rounds/ForestAnswers'
import { AnswerScreen } from '../../components/screens/AnswerScreen'
import { CH_STAGE2_MS, CH_STAGGER_MS, CH_HIGHLIGHT_MS } from '../../components/screens/AnswerBody'
import { answerAllowsLayout, answerTileCount, isStagedAnswer, screenLayout } from '../../lib/layoutRects'
import { QuestionScreen, AnswerAudio, displayAnswer } from '../../components/screens/QuestionScreen'

/* ── Сколько длится показ верного ответа ──────────────────────────────────
   Раньше автопроверка стояла на СВОЁМ таймере в 4200 мс, никак не связанном
   с анимацией. Для вариантов подсветка верного заканчивается позже: 3300 мс
   до стадии 2, плюс до 500 мс каскада, плюс сама подсветка. Автопроверка
   успевала записать is_correct раньше — и на телефонах игроков галочка
   загоралась до того, как зал увидел ответ. То же ждало сопоставление и
   порядок при большом числе элементов.
   Теперь длительность считается ИЗ ТЕХ ЖЕ ЧИСЕЛ, что и анимация. Меняешь
   тайминг показа — правь константу здесь, и проверка сдвинется сама. */
const ITEM_FIRST_MS = 100        // первый элемент match/order
const ITEM_STEP_MS = 600         // шаг между элементами (см. 18-patch-745.css)
const ITEM_ANIM_MS = 500         // длительность появления элемента
/** Через сколько мс после reveal ответ ПОЛНОСТЬЮ на экране. */
function revealDoneMs(q: Question): number {
  const a = q.answer
  if (a.mode === 'choice') return CH_STAGE2_MS + CH_STAGGER_MS + CH_HIGHLIGHT_MS
  if (a.mode === 'match')
    return ITEM_FIRST_MS + ITEM_STEP_MS * Math.max(0, Math.min(a.left.length, 6) - 1) + ITEM_ANIM_MS
  if (a.mode === 'order')
    return ITEM_FIRST_MS + ITEM_STEP_MS * Math.max(0, a.correct_order.length - 1) + ITEM_ANIM_MS
  return 1200
}

/** Скрытое видео на показе ответа.
 *
 *  Во время вопроса видео с media.hidden играет «как аудио»: картинки нет,
 *  зал слышит только звук. На разборе прятать его уже незачем — наоборот,
 *  зал должен увидеть, что там было. Раньше на экране разбора видео не
 *  показывалось вообще: фильтр медиа выкидывал mp4/webm вместе с аудио.
 *
 *  Показываем ровно 10 СЕКУНД, независимо от длины ролика: длинное видео
 *  затянуло бы разбор, короткое доиграет и остановится само. Отсчёт идёт от
 *  момента показа ответа, поэтому видео и ответ появляются одновременно. */
function RevealVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement | null>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.currentTime = 0
    v.play().catch(() => {})
    const t = setTimeout(() => { try { v.pause() } catch { /* ничего */ } }, 10_000)
    return () => { clearTimeout(t); try { v.pause() } catch { /* ничего */ } }
  }, [src])
  return (
    <div className="reveal-video">
      <video ref={ref} src={src} playsInline muted={false} />
    </div>
  )
}

/** Показ ответов раунда: вопрос остаётся, ответ появляется под ним,
 *  справа — ответы команд крупно (перенос старого ShowAnswers). */
export function ShowAnswers({ pack, round, q, gameState }: {
  pack: LoadedPack
  round: LoadedRound
  q: Question
  gameState: GameState
}) {
  const paper = pack.settings?.play_mode === 'paper'
  const answers = useAnswers(gameState.game_id, gameState.round_number)
  const revealed = gameState.reveal
  const teams = useTeams(gameState.game_id)
  const [allTeams, setAllTeams] = useState<{ id: string; name: string; color: string; icon?: string | null }[]>([])
  useEffect(() => {
    if (isLocalMode()) return // useTeams уже получает все команды локальной игры
    void supabase.from('teams').select('id,name,color,icon').then(({ data }) => setAllTeams(data ?? []))
  }, [])
  const rows = useMemo(() => answers.filter(a => a.question_ref === `q-${q.id}`), [answers, q.id])
  const total = round.questions.length
  const step = gameState.question_index
  // «Книга» (прототип этапа 2): анимация раскрытия — только если этот экран видел вопрос нераскрытым, а потом раскрытым
  // (ny/book/motion.ts). Перезагрузка на раскрытом ответе и опрос раз в 2 с её не запускают. Хук — до ранних return
  // (React #310). Класс bk-live правил в других темах не имеет.
  const revealLiveRef = useRef(REVEAL_LIVE_INIT)
  revealLiveRef.current = revealLiveStep(revealLiveRef.current, `${gameState.game_id}:${gameState.round_number}:${step}`, revealed)
  const revealLive = revealLiveRef.current.live

  // Запоздалое раскрытие старого вопроса отсекает navGuard.
  const { phase, game_id, round_number, pack_id, pause_ms } = gameState
  useEffect(() => {
    if (revealed) return
    const from = { game_id, pack_id, pause_ms, phase, round_number, question_index: step, reveal: false }
    const t = setTimeout(() => { void revealAnswer(from).catch(quietStale) }, 3000)
    return () => clearTimeout(t)
  }, [revealed, step, game_id, pack_id, pause_ms, phase, round_number])

  // Сброс в эффекте сам по себе опаздывает на один рендер. До окончания
  // показа именно этого вопроса запрещены и галочки, и запись is_correct.
  const turn = JSON.stringify([step, q.id])
  const [readyFor, setReadyFor] = useState<string | null>(null)
  const checked = revealed && readyFor === turn
  const revealMs = revealDoneMs(q)
  useEffect(() => {
    setReadyFor(null)
    if (!revealed) return
    const t = setTimeout(() => setReadyFor(turn), revealMs + 600)
    return () => clearTimeout(t)
  }, [revealed, turn, revealMs])

  // Опрос может возвращать новые объекты для уже отправленных ответов.
  const submitted = useRef(new Map<string, string>())
  useEffect(() => {
    if (!checked) {
      submitted.current.clear()
      return
    }
    if (document.hidden) return
    rows.forEach(a => {
      if (a.is_correct != null || submitted.current.get(a.id) === a.answer_text) return
      const ok = autocheck(q.answer, a.answer_text)
      if (ok === null) return
      submitted.current.set(a.id, a.answer_text)
      void room.patchAnswer(a.id, { is_correct: ok }, { onlyUngraded: true }).catch(() => {
        submitted.current.delete(a.id)
      })
    })
  }, [checked, q.answer, rows])

  // на бумаге колонки «ответы команд» нет — освободившееся место отдаём контенту
  const { questionImgs, revealImgs } = answerScreenImages(q.media)
  // Нет своей картинки у ответа — берём картинку вопроса: на разборе она
  // нужнее текста вопроса, который уже прозвучал.
  // Картинки вопроса показываем на разборе и тогда, когда во время вопроса
  // они были скрыты (media.hidden): на ответе прятать их уже незачем.
  // Видео, которое во время вопроса играло «как аудио» (media.hidden).
  // На разборе показываем его вместе с ответом — 10 секунд, см. RevealVideo.
  const hiddenVideo = q.media.hidden
    ? (q.media.question ?? []).find(m => /\.(mp4|webm)$/i.test(m))
    : undefined
  // Звук, приложенный к ОТВЕТУ. Раньше из медиа ответа брались только
  // картинки, а mp3 молча выбрасывался — вставленный трек не играл вообще.
  const track = q.media.answer?.find(m => /\.(mp3|wav|m4a|ogg)$/i.test(m))
  const audio = revealed && track ? <AnswerAudio key={q.id} src={mediaUrl(track)} /> : null

  const back = backFromReview(round, gameState)
  const actions = (
      <HostActions>
        {back && <button className="ghost" onClick={() => void back.run().catch(quietStale)}>← Назад</button>}
        {!revealed
          ? <button onClick={() => void revealAnswer(screenFrom(gameState)).catch(quietStale)}>Показать ответ →</button>
          : step < total - 1
            ? <button onClick={() => void gotoAnswers(step + 1, false, screenFrom(gameState)).catch(quietStale)}>Следующий вопрос →</button>
            : <AfterRoundNav pack={pack} gameState={gameState} />}
      </HostActions>
  )
  // «Волшебный лес»: разбор кроссворда — «Созвездие светлячков». Хуки выше (автопоказ, автопроверка, запись is_correct)
  // работают как прежде; сцена только рисует и показывает вердикт по тому же `checked`.
  if (pack.theme==='theatre' && (q.answer.mode==='order'||q.answer.mode==='match'||round.mechanic==='crossword'&&crosswordGridOf(round))) {
    return <TheatrePuzzleAnswers key={q.id} pack={pack} round={round} q={q} step={step} answers={answers} teams={teams}
      allTeams={allTeams} revealed={revealed} checked={checked} paper={paper}
      effects={audio}
      video={revealed && hiddenVideo ? <RevealVideo src={mediaUrl(hiddenVideo)} /> : undefined}
      imgs={revealed ? revealImgs : q.media.hidden ? [] : questionImgs} actions={actions} />
  }

  if (round.mechanic === 'crossword' && isForestTheme(pack.theme) && crosswordGridOf(round)) {
    return <ForestCrosswordAnswers key={q.id} pack={pack} round={round} q={q} step={step} answers={answers} teams={teams}
      allTeams={allTeams} revealed={revealed} checked={checked} paper={paper}
      effects={audio}
      video={revealed && hiddenVideo ? <RevealVideo src={mediaUrl(hiddenVideo)} /> : undefined}
      imgs={revealed ? revealImgs : q.media.hidden ? [] : questionImgs} actions={actions} />
  }
  // «Волшебный лес», «120 секунд»: утверждённый разбор (вопрос → ответ-цветок → ответы команд). Логика выше общая:
  // авто-показ через 3 с, вердикты — только после полного показа ответа (checked), та же автопроверка.
  if ((pack.theme==='theatre'||isForestTheme(pack.theme)) && round.mechanic === 'sprint') {
    const Review=pack.theme==='theatre'?TheatreSprintReview:ForestSprintReview
    return (
      <>
        <Review title={round.title_lines.join(' ')} count={total} step={step}
          q={{ text: q.question_text, answer: displayAnswer(q) }} shown={revealed} verdicts={checked}
          answers={paper ? null : rows.map(a => {
            const team = teams.find(t => t.id === a.team_id) ?? allTeams.find(t => t.id === a.team_id)
            return { team: team?.name ?? '—', color: teamTone(team?.color), text: a.answer_text || '—',
              ok: checked ? (a.is_correct ?? autocheck(q.answer, a.answer_text)) : null }
          })}
          qImgs={q.media.hidden ? [] : questionImgs.map(mediaUrl)} aImgs={revealImgs.map(mediaUrl)} note={q.answer_note || undefined}
          extra={audio} />
        {actions}
      </>
    )
  }
  // «Волшебный лес», обычные вопросы (открытый ответ, варианты, фото, фото-варианты, сопоставление, порядок, ребус):
  // утверждённые разборы этапа 4. Хуки выше (автопоказ, проверка, запись is_correct) — общие; сцена только рисует.
  if(pack.theme==='theatre')return <>
    <Stage key={q.id} title={round.mechanic==='wager'?q.service.topic??'Последняя тема':round.title_lines.join(' ')} label={`Вопрос ${step+1} из ${total}`}>
     <Prompt q={q} mechanic={round.mechanic} shown={revealed} video={revealed&&hiddenVideo?<RevealVideo src={mediaUrl(hiddenVideo)}/>:null}
       entries={paper||!revealed?[]:rows.map(a=>({
         name:(teams.find(t=>t.id===a.team_id)??allTeams.find(t=>t.id===a.team_id))?.name??'—',
         text:a.answer_text||'—',ok:checked?(a.is_correct??autocheck(q.answer,a.answer_text)):null
       }))}/>
    </Stage>
    {audio}{actions}
  </>
  if (isForestTheme(pack.theme) && round.mechanic !== 'crossword' && round.mechanic !== 'anagram'
    && q.answer.mode !== 'crossword_word' && q.answer.mode !== 'anagram') {
    return <ForestAnswers key={q.id} round={round} q={q} step={step} answers={answers} teams={teams} allTeams={allTeams}
      revealed={revealed} checked={checked} paper={paper} revealMs={revealMs} answerText={displayAnswer(q)}
      effects={audio}
      video={revealed && hiddenVideo ? <RevealVideo src={mediaUrl(hiddenVideo)} /> : undefined} actions={actions} />
  }

  // FLOW-01: до раскрытия ответа — тот же экран вопроса (без таймера и звука). Игроки его уже видели, поэтому
  // он появляется сразу, без эффектов входа (`quiet`), и без плашки «Ответили N из M» (убрана по слову ведущего, 10.75).
  // Ответ и чужие ответы не показываются. «Скрэмбл» сюда не попадает (у него своя доска), лес рисует это сам (ForestAnswers выше).
  if (!revealed && round.mechanic !== 'anagram' && q.answer.mode !== 'anagram') {
    return (
      <QuestionScreen pack={pack} round={round} roundIdx={gameState.round_number}
        q={q} qIndex={step} qCount={total} timeLow={false} reveal={false} timerRunning={false}
        timerStartedAt={null} quiet timerSlot={null} effectsSlot={null} actionsSlot={actions} />
    )
  }

  // Оставляем границу перемонтирования при переходе между настроенной
  // раскладкой и автоматическим разбором (таймеры, анимация и медиа).
  const manualTiles = isStagedAnswer(q) && screenLayout(q.service, 'answer', [], pack.theme, answerTileCount(q)) !== null
  const configured = answerAllowsLayout(pack.theme, round.mechanic, q, revealed, manualTiles)
  const effects = configured ? audio : <>{hiddenVideo && <RevealVideo src={mediaUrl(hiddenVideo)} />}{audio}</>
  return (
    <AnswerScreen key={configured ? 'configured' : 'auto'} pack={pack} round={round} q={q}
      step={step} total={total} roundIdx={gameState.round_number} paper={paper}
      presentation={!revealed ? 'question' : configured ? 'configured' : 'auto'}
      rows={rows} teamOf={id => teams.find(t => t.id === id) ?? allTeams.find(t => t.id === id)}
      shownOf={a => a.is_correct ?? autocheck(q.answer, a.answer_text)}
      checked={checked} revealLive={revealLive} actions={actions} extra={effects} />
  )
}
