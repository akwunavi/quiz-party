import { QuestionNumber } from './ProjectorControls'
import { isPackAudioVideo, isPackPicture, isQuestionAudio, isQuestionVideo } from '../../lib/packMediaKind'
import { TheatreQuestion } from '../../theatre/Question'
// ═══ Экран обычного вопроса (проектор) ═══
// Вынесено из HostScreen.tsx (9.51, объединение предпросмотра с боевым
// экраном) — тот же узел рендерит и проектор, и предпросмотр вопроса в
// редакторе (см. HANDOFF.md, план объединения предпросмотра). Управление
// игрой (звук, таймер, автопереход, кнопки ведущего) НЕ живёт здесь —
// вызывающая сторона передаёт готовые слоты, поэтому этот компонент можно
// смонтировать и вне игры, без единого побочного эффекта.
//
// Механики standard/test_stop/rebus/stakes_unique/stakes_free/thematic_x2/
// crossword — все идут этим экраном. У sprint/four_pics/jeopardy/melody/
// race/blitz — свои экраны (rounds/*.tsx), сюда не попадают.
import { lazy, Suspense, useRef, type ReactNode } from 'react'
import { useInShell } from '../../forest/shellCtx'
import { isForestTheme } from '../../forest/config'
import { AudioGate } from '../AudioGate'
import { PictureGrid } from '../PictureGrid'
import { FitAnswer } from '../FitAnswer'
import { Icicles } from '../Icicles'
import { WindText } from '../QuestionText'
import { AdaptiveMedia } from '../../ny/book/adaptive/AdaptiveMedia'
import { BookSingle } from '../../ny/book/adaptive/BookSingle'
import { ManualLayout } from '../ManualLayout'
import { layoutUnsupportedReason, screenLayout, tileCount } from '../../lib/layoutRects'
import { estFont, estLines } from '../../ny/book/adaptive/singleLayout'
import { TEXT_ROLES, targetSize } from '../../ny/book/adaptive/fit'
import { useBookDiagnostics } from '../../ny/book/adaptive/diagnosticsDom'
import { roleRange, type TextRole } from '../../ny/book/adaptive/fit'
import { bookUnit } from '../../ny/book/adaptive/safeArea'
import { mediaUrl } from '../../lib/media'
import { ChoicePlate } from '../ChoicePlate'
import { choicesLenClass } from '../../lib/questionLayout'
import { displayRoundNumber } from '../../lib/roundMeta'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { Question } from '../../types/quiz'
import { AnswerPlate } from './AnswerPlate'
import { displayAnswer } from '../../lib/displayAnswer'
import { AnswerAudio, QuestionVideo } from './QuestionPlayback'

export { AnswerAudio, QuestionVideo, displayAnswer }

// «Волшебный лес»: свой экран вопроса, грузится отдельным куском и только на проекторе в этой теме
const ForestQuestionScreen = lazy(() => import('../../forest/question/ForestQuestionScreen'))

/** «Книга», сетка картинок: ширина заголовка над сеткой (u сцены). Было 1240; 1100 (x 410–1510) — чтобы строки заголовка не заходили под увеличенный таймер
 *  (его левый край 1524u, 10.76). Тот же размер — в CSS `.bk-ad-grid .q-text`. */
const BK_HEAD_W = 1100

export type QuestionScreenProps = {
  pack: LoadedPack
  round: LoadedRound
  /** Индекс раунда в пакете (для номера «Р1/Р2…» — displayRoundNumber
   *  считает по позиции в pack.rounds, а не по round.position из базы). */
  roundIdx: number
  q: Question
  qIndex: number
  qCount: number
  /** Последние 10 сек таймера — красная рамка/сосульки в НГ. */
  timeLow: boolean
  /** Показан ли верный ответ (gameState.reveal). */
  reveal: boolean
  /** Таймер вопроса идёт (влияет на старт скрытого видео-«как аудио»). */
  timerRunning: boolean
  /** Таймер в шапке — готовая нода (`null` для механик без своего таймера
   *  в этом месте, сюда jeopardy никогда не попадает). */
  timerSlot?: ReactNode
  /** Побочные эффекты игры (звук вопроса, автопролистывание, автопоказ
   *  ответа) — управление игрой, не вёрстка. `null` в предпросмотре. */
  effectsSlot?: ReactNode
  /** Кнопки ведущего (`.host-actions`) — целиком, включая обёртку. В
   *  предпросмотре — та же разметка, но приглушённая и некликабельная (Р1,
   *  HANDOFF.md), чтобы было видно, налезает ли контент на кнопки. */
  actionsSlot?: ReactNode
  /** Начало отсчёта таймера (gameState.timer_started_at) — для тем с собственным таймером («Волшебный лес»). */
  timerStartedAt?: string | null
  /** Тихий режим (FLOW-01): тот же экран вопроса перед раскрытием ответа — без запуска видео/звука вопроса и БЕЗ эффектов появления
   (игроки его уже видели): класс `.qs-quiet` гасит анимации входа (38-round-reveal.css), «Лес» перематывает сцену сразу в конец. */
  quiet?: boolean
}

export function QuestionScreen(props: QuestionScreenProps) {
  const inShell = useInShell()
  if (props.pack.theme === 'theatre') return <TheatreQuestion key={props.q.id} {...props} />
  if (inShell && isForestTheme(props.pack.theme)) {
    return <Suspense fallback={null}><ForestQuestionScreen pack={props.pack} round={props.round} roundIdx={props.roundIdx}
      q={props.q} qIndex={props.qIndex} qCount={props.qCount} reveal={props.reveal} timerStartedAt={props.timerStartedAt ?? null}
      effectsSlot={props.effectsSlot} actionsSlot={props.actionsSlot} answerText={displayAnswer(props.q)} /></Suspense>
  }
  return <ClassicQuestionScreen {...props} />
}

function ClassicQuestionScreen({
  pack, round, roundIdx, q, qIndex, qCount, timeLow, reveal, timerRunning, timerStartedAt,
  timerSlot, effectsSlot, actionsSlot, quiet,
}: QuestionScreenProps) {
  const media = q.media.question ?? []
  const imgs = media.filter(isPackPicture)
  const avs = media.filter(isPackAudioVideo)
  // Сплит «текст слева — картинки справа»: для одной картинки и (9.83) для
  // ДВУХ, если они не картинки-варианты с буквами. Раньше две картинки шли
  // рядом под рамкой во всю ширину, и рамке оставалась полоска: кегль
  // вопроса падал до 30px на 1920 и 11px на 1366 (замер рендером).
  const splitN = q.answer.mode === 'match' || (q.answer.mode === 'choice'
    && q.answer.choices.length === imgs.length) ? 1 : 2
  const split = !!q.question_text.trim() && imgs.length >= 1 && imgs.length <= splitN && !q.media.hidden
  const rightLabels = q.answer.mode === 'match' ? q.answer.right_labels ?? [] : []
  const choices = q.answer.mode === 'choice' ? q.answer.choices
    : q.answer.mode === 'order' ? q.answer.choices : null
  const isNY = pack.theme === 'new_year'
  // Обёртка вопроса была пустым div только в киберпанке: в НГ там сосульки,
  // в ГП своё оформление. Даём классике рамку — разметка не меняется,
  // добавляется только класс на уже существующий контейнер.
  const isCyber = pack.theme === 'classic'
  // Есть ли вообще текст вопроса: у ребусов его не бывает, и в обычных
  // вопросах поле могут оставить пустым, когда всё говорит картинка.
  const hasText = !!q.question_text.trim()
  const isPotter = pack.theme === 'potter'
  const frameCls = isPotter && round.mechanic !== 'rebus' ? 'mg-frame'
    : isNY && round.mechanic !== 'rebus' ? `q-frame${timeLow ? ' low' : ''}`
    : isCyber ? 'cyber-frame' : ''
  // подписи-буквы на картинках нужны, когда картинок столько же, сколько вариантов/пар
  const lettered = !q.media.hidden && imgs.length > 1 && (
    (q.answer.mode === 'choice' && q.answer.choices.length === imgs.length) ||
    (q.answer.mode === 'match' && q.answer.left.length === imgs.length))
  // Тот же порядок и подписи в ручной рамке, обычном ряду и сетке «Книги».
  const badges = lettered ? imgs.map((_, i) => ({
    mark: q.answer.mode === 'match' ? String(i + 1) : (choices?.[i]?.key ?? ''),
    caption: q.answer.mode === 'choice' ? choices?.[i]?.text : undefined,
  })) : undefined
  const revealMode = round.answers_reveal ?? 'after_round'
  // «Книга» (ADAPTIVE.md, этап C): адаптивные раскладки для трёх случаев — текст без картинок, текст + одна картинка, четыре картинки.
  // Остальные раскладки (варианты, 2–3 картинки, сопоставление) не трогаем. Хуки — до любых return (React #310).
  const isBook = pack.theme === 'ny_book'
  const rootRef = useRef<HTMLDivElement>(null)
  useBookDiagnostics(rootRef, isBook)
  const hasMediaCls = !!imgs.length && !q.media.hidden
  const hasChoicesCls = (!!choices && !lettered) || (q.answer.mode === 'match' && rightLabels.some(Boolean))
  // ручная компоновка (редактор → предпросмотр/проектор): только «Книга», только текст + картинки без вариантов/пар; битая или устаревшая → null → авто
  const manual = layoutUnsupportedReason(pack.theme, round.mechanic, q) === null
    ? screenLayout(q.service, 'question', imgs, pack.theme, tileCount(q, imgs.length)) : null
  const bkPlain = !manual && isBook && hasText && !hasMediaCls && !hasChoicesCls
  const bkSplit = !manual && isBook && split && imgs.length === 1 && q.answer.mode !== 'match'
  const bkGrid = !manual && isBook && !split && hasMediaCls && imgs.length >= 2 && imgs.length <= 4
  const bkCls = bkPlain ? ' bk-ad bk-ad-plain' : bkSplit ? ' bk-ad bk-ad-split' : bkGrid ? ' bk-ad bk-ad-grid' : ''
  const bkRole: TextRole | null = bkPlain ? 'plain' : bkSplit ? 'split' : bkGrid ? 'above' : null
  const bkRange = bkRole ? () => roleRange(bkRole, bookUnit({ w: window.innerWidth, h: window.innerHeight }), q.question_text.trim().length) : undefined

  // «Книга», сетка картинок: полоса заголовка подстраивается под длину вопроса (оценка строк в единицах мокапа), а не фиксирована
  const bkLen = q.question_text.trim().length
  const bkBandF = estFont(bkLen, BK_HEAD_W, 250, targetSize('above', bkLen), TEXT_ROLES.above.min)
  const bkBand = Math.round(Math.max(100, Math.min(250, estLines(bkLen, bkBandF, BK_HEAD_W) * 1.16 * bkBandF + 28)))

  // Шапка над сеткой и вопрос рядом с фото используют одно оформление.
  const frame = hasText && (
    <div className={frameCls}>
      {isNY && <Icicles seed={q.id} low={timeLow} />}
      {isCyber && <span className="cf-scan" aria-hidden="true" />}
      {isCyber && <span className="cf-hud-corner" aria-hidden="true">SYS.QUERY</span>}
      <WindText key={q.id} text={q.question_text} range={bkRange} role={bkRole ?? undefined} />
    </div>
  )

  return (
    <div ref={rootRef} style={bkGrid ? ({ '--bk-band': bkBand } as React.CSSProperties) : undefined} className={`host-screen grid-bg${quiet ? ' qs-quiet' : ''}${bkCls}${manual && !manual.timer ? ' bk-man-nt' : ''}${hasText ? '' : ' no-qtext'}${
      hasMediaCls ? ' has-media' : ''}${hasChoicesCls ? ' has-choices' : ''}`}>
      <AudioGate />
      {effectsSlot}
      <div className="host-topbar">
        <QuestionNumber round={displayRoundNumber(pack, roundIdx)} index={qIndex} total={qCount} />
        {manual?.timer ? null : timerSlot}
      </div>

      {manual ? (
        <ManualLayout theme={pack.theme} text={q.question_text} urls={imgs.map(mediaUrl)} rects={manual} seed={q.id}
          timer={timerSlot}
          tiles={manual.tiles ? (q.answer.mode === 'match' ? q.answer.right.map((r, i) => ({ key: r, text: rightLabels[i] ?? '' })) : (choices ?? []).map(c => ({ key: c.key, text: c.text }))) : undefined}
          badges={badges} />
      ) : bkSplit ? (
        /* «Книга»: вопрос + одна картинка — композицию выбирает оценка (singleLayout.ts) */
        <BookSingle text={q.question_text} src={mediaUrl(imgs[0])} seed={q.id} />
      ) : split ? (
        /* Картинка лежит РЯДОМ с рамкой вопроса, а не внутри неё.
           Пока она была вложена в рамку, экран выглядел так: рамка держит
           свою высоту, картинка тянется на 68vh и вылезает за её нижний
           край — прямо под плитки вариантов. Теперь колонки делят место
           честно: слева рамка с текстом, справа картинка во всю
           доступную высоту, и наезжать друг на друга им нечем. */
        <div className="q-split">
          {frame}
          <PictureGrid q={q} files={imgs} layout="split" />
        </div>
      ) : (
        <>
          {/* Пустой текст — пустая рамка. У ребусов текста нет никогда, но
              так же бывает и в обычных вопросах, где всё сказано картинкой.
              Раньше на экране висел пустой контейнер и съедал высоту,
              которая нужна изображениям. */}
          {frame}
          {!q.media.hidden && imgs.length > 0 && (
            bkGrid
              /* «Книга»: 4 картинки — единая сетка 2×2 по реальным пропорциям, подписи (буквы вариантов) на одном уровне */
              ? <AdaptiveMedia key={q.id} spansFold lettered={lettered}
                  items={imgs.map((m, i) => ({ src: mediaUrl(m),
                    marker: badges?.[i].mark, caption: badges?.[i].caption }))} />
            : badges
              /* картинки-варианты и сопоставление: подпись-буква/номер прямо на карточке */
              ? <div className={`img-answers n${Math.min(imgs.length, 6)}${
                    imgs.length > 1 ? ' eq-row' : ''}`}>
                  {imgs.map((m, i) => (
                    <FitAnswer key={i} src={mediaUrl(m)} badge={badges[i].mark}>
                      {badges[i].caption && <span className="ia-text">{badges[i].caption}</span>}
                    </FitAnswer>
                  ))}
                </div>
              : <PictureGrid q={q} files={imgs} layout={round.mechanic === 'rebus' ? 'rebus' : 'question'} />
          )}
        </>
      )}

      {/* Медиа вопроса ждёт озвучку: пока её читают, видео молчит.
          Запуск привязан к таймеру — они стартуют одновременно. */}
      {!quiet && avs.map((m, i) => isQuestionVideo(m)
        ? <QuestionVideo key={JSON.stringify([q.id, i])} revealed={reveal} startedAt={timerStartedAt} seconds={round.timer_seconds} src={mediaUrl(m)} hidden={!!q.media.hidden}
            waitFor={!!q.media.voice} go={timerRunning} />
        : null)}

      {q.answer.mode === 'match' && rightLabels.some(Boolean) && !manual?.tiles && (
        <div className={`choices-grid${
          choicesLenClass(rightLabels)}`}>
          {q.answer.right.map((r, i) => (
            <ChoicePlate key={r} label={r} text={rightLabels[i] ?? ''} delaySeconds={0.3 + i * 0.3} />
          ))}
        </div>
      )}
      {choices && !lettered && !manual?.tiles && (
        <div className={`choices-grid${choicesLenClass(choices.map(c => c.text))}`}>
          {choices.map((c, i) => (
            <ChoicePlate key={c.key} label={c.key} text={c.text} delaySeconds={0.3 + i * 0.35} />
          ))}
        </div>
      )}

      {(revealMode === 'after_question' || round.mechanic === 'jeopardy') && reveal && (
        <div className="answer-reveal hud-frame">
          <AnswerPlate book={isBook} answer={displayAnswer(q)} />
          {q.answer_note && <div style={{ opacity: .75 }}>{q.answer_note}</div>}
          {/* Раньше сюда как <img> уходило ВСЁ медиа ответа, включая mp3:
              звук не играл, а на экране висела битая картинка. Теперь
              картинки показываем, звук играем. */}
          {(() => {
            const amedia = q.media.answer ?? []
            const pics = amedia.filter(m => !isQuestionAudio(m))
            const sound = amedia.find(isQuestionAudio)
            return (<>
              {sound && <AnswerAudio src={mediaUrl(sound)} />}
              {pics.length > 0 && (
                <div className="q-media-grid" style={{ maxHeight: '26vh' }}>
                  {pics.map((m, i) => <img key={i} src={mediaUrl(m)} alt="" />)}
                </div>
              )}
            </>)
          })()}
        </div>
      )}

      {actionsSlot}
    </div>
  )
}
