import { QuestionNumber } from './ProjectorControls'
import {Prompt} from '../../theatre/Question'
import {Stage} from '../../theatre/Stage'
// ═══ Экран ПРАВИЛЬНОГО ОТВЕТА для обычных вопросов — ОДИН компонент для проектора и предпросмотра ═══
// Чистая вёрстка: игровая логика (автораскрытие 3 с, автопроверка, запись is_correct) остаётся в HostScreen.ShowAnswers и сюда не входит.
// Авто-вид — прежняя разметка (пиксель-в-пиксель, доказано сравнением кадров); при валидном layout.answer подложка/картинки/пояснение
// рисуются ManualAnswer в рабочей области темы, а вопрос и колонка ответов команд остаются штатными.
import type { ReactNode } from 'react'
import { FitImg } from '../FitImg'
import { ManualAnswer } from '../ManualLayout'
import { AnswerNote } from './AnswerNote'
import { TeamAnswers, type AnswerTeam } from './TeamAnswers'
import { displayAnswer } from './QuestionScreen'
import { AnswerPlate } from './AnswerPlate'
import { lenClass, mediaUrl, mediaScaleVar } from '../../lib/media'
import { answerScreenImages, answerLayoutImgs } from '../../lib/answerImages'
import { RebusPics, rebusCaption, rebusWordLen } from './RebusAnswer'
import { answerLayoutUnsupportedReason, answerTileCount, isStagedAnswer, screenLayout } from '../../lib/layoutRects'
import { stagedAnswerBody } from './AnswerBody'
import { displayRoundNumber } from '../../lib/roundMeta'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { Answer, Question } from '../../types/quiz'

export type { AnswerTeam }

export function AnswerScreen({ pack, round, q, step, total, roundIdx, paper, rows, teamOf, checked, revealLive, shownOf, actions, extra, final, presentation = 'configured' }: {
  pack: LoadedPack; round: LoadedRound; q: Question; step: number; total: number; roundIdx: number
  paper: boolean
  rows: Answer[]
  teamOf: (id: string) => AnswerTeam | undefined
  /** вердикт по строке ответа (null — ещё нет) */
  shownOf: (a: Answer) => boolean | null | undefined
  checked: boolean; revealLive: boolean
  actions: ReactNode
  /** звук ответа и прочие эффекты — управление игрой, не вёрстка */
  extra?: ReactNode
  /** предпросмотр редактора: варианты сразу в конечной ступени (без таймеров показа) */
  final?: boolean
  /** Проектор оставляет исходный вопрос до раскрытия в «Скрэмбле».
   * В редакторе по умолчанию учитываются ручные рамки. */
  presentation?: 'question' | 'auto' | 'configured'
}) {
  const revealed = presentation !== 'question'
  if(pack.theme==='theatre' && revealed)return <><Stage className={q.answer.mode==='order'?'theatre-light':''} title={round.title_lines.join(' ')} label={`Вопрос ${step+1} из ${total}`}>
    <Prompt q={q} mechanic={round.mechanic} final={final} shown entries={paper?[]:rows.map(a=>({name:teamOf(a.team_id)?.name??'—',text:a.answer_text||'—',ok:checked?(shownOf(a)??null):null}))}/>
  </Stage>{actions}{extra}</>
  const isBook = pack.theme === 'ny_book'
  const { answerImgs, questionImgs, revealImgs } = answerScreenImages(q.media)
  const manual = presentation === 'configured' && answerLayoutUnsupportedReason(pack.theme, round.mechanic, q) === null
    ? screenLayout(q.service, 'answer', answerLayoutImgs(q.media, isStagedAnswer(q), round.mechanic), pack.theme, answerTileCount(q)) : null
  // ребус: на ответе — две картинки ВОПРОСА с подписями слов (а не revealImgs); в ручной раскладке подпись лежит в рамке своей картинки
  const rebus = round.mechanic === 'rebus'
  const rebusImgs = rebus ? answerLayoutImgs(q.media, false, 'rebus') : []
  const rebusWords = [q.service.word1, q.service.word2]
  // варианты / порядок / пары — то же тело, что на проекторе (AnswerBody), своё место в раскладке — по рамкам layout.answer.tiles
  const mode = q.answer.mode
  const staged = isStagedAnswer(q) && !(rebus && presentation === 'auto')
  const stagedBody = (tileRects?: import('../../lib/layoutRects').Rect[]) => stagedAnswerBody(q, { theme: pack.theme, tileRects, final })
  const recallOn = !!q.question_text.trim() && mode !== 'match'
  const teamsNode = !paper ? <TeamAnswers rows={rows} isBook={isBook} teamOf={teamOf} shownOf={shownOf} revealed={revealed} checked={checked} /> : null
  return (
    <div className={`host-screen grid-bg${paper ? ' paper-answers' : ''}`} style={{ justifyContent: 'flex-start' }}>
      <div className="host-topbar">
        <span className="mono-tag">РАУНД {displayRoundNumber(pack, roundIdx)} :: ОТВЕТЫ</span>
        <QuestionNumber index={step} total={total} />
      </div>
      <div className={`answers-layout${revealed ? ' revealed' : ''}`} style={{ marginTop: 60 }}>
        <div className={`answers-main${revealed ? ' revealed' : ''}`} style={{ flex: 1.4, minHeight: 0 }}>
          {!revealed && <>
            <p className={`q-text${lenClass(q.question_text)}`}>{q.question_text}</p>
            {questionImgs.length > 0 && !q.media.hidden && (
              <div className={`q-media-grid n${Math.min(questionImgs.length, 4)}${questionImgs.length > 1 ? ' eq-row' : ''}${questionImgs.length > 4 ? ' wrap2' : ''}`}
                style={mediaScaleVar(q)}>
                {questionImgs.map((m, i) => <FitImg key={i} src={mediaUrl(m)} />)}
              </div>
            )}
          </>}
          {revealed && recallOn && !manual?.recall && <p className={`q-recall${lenClass(q.question_text)}`}>{q.question_text}</p>}
          {revealed && (manual ? (
            <>{extra}{staged && !manual.tiles && <div className="answer-block reveal-in lay-flow">{stagedBody()}</div>}</>
          ) : (
            <div className={`answer-block reveal-in${revealLive ? ' bk-live' : ''}${isBook && (q.answer_note ?? '').length <= 160 ? ' bk-shortnote' : ''}`}>
              {staged ? <><div className="answer-label">ПРАВИЛЬНЫЙ ОТВЕТ</div>{extra}{stagedBody()}</> : <AnswerPlate book={isBook} answer={displayAnswer(q)} between={extra} />}
              {rebus && <RebusPics paths={rebusImgs} words={rebusWords} />}
              {!staged && !rebus && revealImgs.length > 0 && (
                <div className={`q-media-grid answer-media n${Math.min(revealImgs.length, 4)}${revealImgs.length > 1 ? ' eq-row' : ''}${revealImgs.length > 4 ? ' wrap2' : ''}${answerImgs.length ? ' is-own' : ' is-recall'}`}>
                  {revealImgs.map((m, i) => <FitImg key={i} src={mediaUrl(m)} />)}
                </div>
              )}
              {checked && q.answer_note && <AnswerNote text={q.answer_note} isBook={isBook} />}
            </div>
          ))}
        </div>
        {!paper && !manual?.teams && teamsNode}
      </div>
      {manual && <ManualAnswer theme={pack.theme} answer={displayAnswer(q)} note={checked ? q.answer_note : null} urls={isStagedAnswer(q) ? [] : (rebus ? rebusImgs : revealImgs).map(mediaUrl)} rects={isStagedAnswer(q) ? { ...manual, text: undefined } : manual}
        recallText={recallOn ? q.question_text : undefined} recallCls={lenClass(q.question_text)} tiles={staged && manual.tiles ? stagedBody(manual.tiles) : undefined}
        teamsNode={teamsNode} teamsWidth={isBook ? 'calc(620 * var(--u))' : 'min(34vw, 420px)'}
        captions={rebus ? rebusImgs.map((_, i) => ({ node: rebusCaption(rebusWords[i], i === 0), n: rebusWordLen(rebusWords[i]) })) : undefined} />}
      {actions}
    </div>
  )
}
