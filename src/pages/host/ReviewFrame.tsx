import { useContext, useEffect, useRef, type ReactNode } from 'react'
import type { Answer, Question } from '../../types/quiz'
import { PreviewPlayback } from '../../components/previewPlayback'
import type { LoadedPack, LoadedRound } from '../../lib/roundMeta'
import { TheatreSprintReview } from '../../theatre/speed/Speed'
import { TheatrePuzzleAnswers } from '../../theatre/puzzles'
import { mediaUrl } from '../../lib/media'
import { isQuestionVideo } from '../../lib/packMediaKind'
import { isForestTheme } from '../../forest/config'
import { ForestSprintReview } from '../../forest/rounds/ForestRounds'
import { teamTone } from '../../forest/rounds/views'
import { autocheck } from '../../lib/autocheck'
import { answerScreenImages } from '../../lib/answerImages'
import { ForestCrosswordAnswers, crosswordGridOf } from '../rounds/ForestCrossword'
import { ForestAnswers } from '../rounds/ForestAnswers'
import { AnswerScreen, TheatreAnswerStage } from '../../components/screens/AnswerScreen'
import { CH_STAGE2_MS, CH_STAGGER_MS, CH_HIGHLIGHT_MS } from '../../components/screens/AnswerBody'
import { answerAllowsLayout, answerTileCount, isStagedAnswer, screenLayout } from '../../lib/layoutRects'
import { QuestionScreen, displayAnswer } from '../../components/screens/QuestionScreen'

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
export function revealDoneMs(q: Question): number {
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
  const preview = useContext(PreviewPlayback)
  const ref = useRef<HTMLVideoElement | null>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || preview) return
    v.currentTime = 0
    v.play().catch(() => {})
    const t = setTimeout(() => { try { v.pause() } catch { /* ничего */ } }, 10_000)
    return () => { clearTimeout(t); try { v.pause() } catch { /* ничего */ } }
  }, [src, preview])
  return (
    <div className="reveal-video">
      <video ref={ref} src={src} playsInline muted={preview} />
    </div>
  )
}

type ReviewTeam = { id: string; name: string; color: string; icon?: string | null }

/** Одна маршрутизация разбора в игре и предпросмотре. Подписки, автопоказ
 * и запись оценок остаются в ShowAnswers. В редакторе звук не передаётся. */
export function ReviewFrame({ pack, round, q, step, roundIdx, answers, rows, teams, allTeams,
  revealed, checked, revealMs, revealLive, actions, audio, final }: {
  pack: LoadedPack; round: LoadedRound; q: Question; step: number; roundIdx: number
  answers: Answer[]; rows: Answer[]; teams: ReviewTeam[]; allTeams: ReviewTeam[]
  revealed: boolean; checked: boolean; revealMs: number; revealLive: boolean
  actions: ReactNode; audio?: ReactNode; final?: boolean
}) {
  const total = round.questions.length
  const paper = pack.settings?.play_mode === 'paper'
  // на бумаге колонки «ответы команд» нет — освободившееся место отдаём контенту
  const { questionImgs, revealImgs } = answerScreenImages(q.media)
  // Нет своей картинки у ответа — берём картинку вопроса: на разборе она
  // нужнее текста вопроса, который уже прозвучал.
  // Картинки вопроса показываем на разборе и тогда, когда во время вопроса
  // они были скрыты (media.hidden): на ответе прятать их уже незачем.
  // Видео, которое во время вопроса играло «как аудио» (media.hidden).
  // На разборе показываем его вместе с ответом — 10 секунд, см. RevealVideo.
  const hiddenVideo = q.media.hidden
    ? (q.media.question ?? []).find(isQuestionVideo)
    : undefined
  const video = revealed && hiddenVideo ? <RevealVideo src={mediaUrl(hiddenVideo)} /> : undefined
  const teamOf = (id: string) => teams.find(t => t.id === id) ?? allTeams.find(t => t.id === id)
  const shownOf = (a: Answer) => a.is_correct ?? autocheck(q.answer, a.answer_text)
  // При смене темы проверка ответа и момент показа вердикта остаются общими.
  if (pack.theme==='theatre' && (q.answer.mode==='order'||q.answer.mode==='match'||round.mechanic==='crossword'&&crosswordGridOf(round))) {
    return <TheatrePuzzleAnswers key={q.id} pack={pack} round={round} q={q} step={step} answers={answers} teams={teams}
      allTeams={allTeams} revealed={revealed} checked={checked} paper={paper}
      effects={audio}
      video={video}
      imgs={revealed ? revealImgs : q.media.hidden ? [] : questionImgs} actions={actions} />
  }

  if (round.mechanic === 'crossword' && isForestTheme(pack.theme) && crosswordGridOf(round)) {
    return <ForestCrosswordAnswers key={q.id} pack={pack} round={round} q={q} step={step} answers={answers} teams={teams}
      allTeams={allTeams} revealed={revealed} checked={checked} paper={paper}
      effects={audio}
      video={video}
      imgs={revealed ? revealImgs : q.media.hidden ? [] : questionImgs} actions={actions} />
  }
  // У спринта отдельные сцены разбора в «Театре» и «Лесе».
  if ((pack.theme==='theatre'||isForestTheme(pack.theme)) && round.mechanic === 'sprint') {
    const Review=pack.theme==='theatre'?TheatreSprintReview:ForestSprintReview
    return (
      <>
        <Review title={round.title_lines.join(' ')} count={total} step={step}
          q={{ text: q.question_text, answer: displayAnswer(q) }} shown={revealed} verdicts={checked}
          answers={paper ? null : rows.map(a => {
            const team = teamOf(a.team_id)
            return { team: team?.name ?? '—', color: teamTone(team?.color), text: a.answer_text || '—',
              ok: checked ? shownOf(a) : null }
          })}
          qImgs={q.media.hidden ? [] : questionImgs.map(mediaUrl)} aImgs={revealImgs.map(mediaUrl)} note={q.answer_note || undefined}
          extra={audio} />
        {actions}
      </>
    )
  }
  if (pack.theme === 'theatre') return <>
    <TheatreAnswerStage key={q.id} q={q} round={round} step={step} total={total} shown={revealed} final={final}
      title={round.mechanic === 'wager' ? q.service.topic ?? 'Последняя тема' : undefined}
      video={video}
      paper={paper} rows={rows} teamOf={teamOf} shownOf={shownOf} checked={checked} />
    {audio}{actions}
  </>
  if (isForestTheme(pack.theme) && round.mechanic !== 'crossword' && round.mechanic !== 'anagram'
    && q.answer.mode !== 'crossword_word' && q.answer.mode !== 'anagram') {
    return <ForestAnswers key={q.id} round={round} q={q} step={step} answers={answers} teams={teams} allTeams={allTeams}
      revealed={revealed} checked={checked} paper={paper} revealMs={revealMs} answerText={displayAnswer(q)}
      effects={audio}
      video={video} actions={actions} />
  }

  // FLOW-01: до раскрытия ответа — тот же экран вопроса (без таймера и звука). Игроки его уже видели, поэтому
  // он появляется сразу, без эффектов входа (`quiet`), и без плашки «Ответили N из M» (убрана по слову ведущего, 10.75).
  // Ответ и чужие ответы не показываются. «Скрэмбл» сюда не попадает (у него своя доска), лес рисует это сам (ForestAnswers выше).
  if (!revealed && round.mechanic !== 'anagram' && q.answer.mode !== 'anagram') {
    return (
      <QuestionScreen pack={pack} round={round} roundIdx={roundIdx}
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
      step={step} total={total} roundIdx={roundIdx} paper={paper}
      presentation={!revealed ? 'question' : configured ? 'configured' : 'auto'}
      rows={rows} teamOf={teamOf} shownOf={shownOf}
      checked={checked} revealLive={revealLive} final={final} actions={actions} extra={effects} />
  )
}
