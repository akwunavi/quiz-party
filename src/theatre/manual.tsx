import type { ReactNode } from 'react'
import { ManualAnswer, ManualLayout, pctStyle } from '../components/ManualLayout'
import { stagedAnswerBody } from '../components/screens/AnswerBody'
import { displayAnswer } from '../components/screens/QuestionScreen'
import { answerLayoutImgs } from '../lib/answerImages'
import { isPackPicture } from '../lib/packMediaKind'
import { mediaUrl } from '../lib/media'
import { screenLayout, layoutUnsupportedReason, answerLayoutUnsupportedReason, isStagedAnswer, answerTileCount, tileCount } from '../lib/layoutRects'
import { theatreFrames } from '../lib/theatreFrames'
import type { Question } from '../types/quiz'
import './manual.css'

// Called inside Stage. The theatre lights, timer, audio and actions stay mounted.
export function theatreManual(q: Question, mechanic: string, shown: boolean, teams?: ReactNode, final = false) {
  const theme = 'theatre'
  const why = shown ? answerLayoutUnsupportedReason : layoutUnsupportedReason
  if (why(theme, mechanic, q)) return null
  const staged = isStagedAnswer(q)
  const imgs = shown ? answerLayoutImgs(q.media, staged, mechanic) : (q.media.question ?? []).filter(isPackPicture)
  const count = shown ? answerTileCount(q) : tileCount(q, imgs.length)
  const rects = screenLayout(q.service, shown ? 'answer' : 'question', imgs, theme, count)
  if (!rects || (count && !rects.tiles)) return null
  const a = q.answer
  const choices = a.mode === 'choice' || a.mode === 'order' ? a.choices : []
  const urls = imgs.map(mediaUrl)
  if (!shown) {
    if (q.question_text.trim() && !rects.text) return null
    const tiles = a.mode === 'match' ? a.right.map((key,i) => ({ key, text:a.right_labels?.[i] ?? '' })) : choices
    const badges = a.mode === 'match' ? a.left.map(mark => ({ mark }))
      : !count ? choices.map(c => ({ mark:c.key, caption:c.text })) : undefined
    return <div className="th-manual"><ManualLayout theme={theme} rects={rects} text={q.question_text}
      urls={urls} seed={q.id} tiles={tiles} badges={badges}/></div>
  }
  if (!staged && !rects.text) return null
  const defaults = theatreFrames(true, imgs, true, !!q.answer_note, count)
  return <div className="th-manual">
    <ManualAnswer theme={theme} rects={{...rects, recall:rects.recall ?? defaults.recall, note:rects.note ?? defaults.note}}
      urls={urls} answer={displayAnswer(q)} note={q.answer_note ?? null} recallText={q.question_text}
      tiles={staged ? stagedAnswerBody(q, {theme, tileRects:rects.tiles, final}) : undefined}/>
    {teams && <div className="th-manual-teams" style={pctStyle(rects.teams ?? defaults.teams!)}>{teams}</div>}
  </div>
}
