import { Sign } from './Hanging'
import { signOrder } from './signs'
import { Fit } from './Stage'
import type { ReactNode } from 'react'
import { ManualAnswer, ManualLayout, pctStyle } from '../components/ManualLayout'
import { stagedAnswerBody } from '../components/screens/AnswerBody'
import { displayAnswer } from '../lib/displayAnswer'
import { rebusCaption, rebusWordLen } from '../components/screens/RebusAnswer'
import { theatreAnswerImages } from '../lib/answerImages'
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
  const imgs = shown ? theatreAnswerImages(q, mechanic) : (q.media.question ?? []).filter(isPackPicture)
  const count = shown ? answerTileCount(q) : tileCount(q, imgs.length)
  const rects = screenLayout(q.service, shown ? 'answer' : 'question', imgs, theme, count)
  if (!rects || (count && !rects.tiles)) return null
  const a = q.answer
  const choices = a.mode === 'choice' || a.mode === 'order' ? a.choices : []
  const urls = imgs.map(mediaUrl)
  const words = [q.service.word1, q.service.word2]
  const photoChoices = a.mode === 'choice' && a.choices.length > 1 && q.media.question?.filter(isPackPicture).length === a.choices.length
  const hasWinner = shown && !photoChoices && a.mode === 'choice' && !!rects.tiles &&
    choices.some(c => c.key === a.correct_choice)
  const cards = (items: {key:string;text:string}[]) => rects.tiles?.map((r,i) => (
    (a.mode === 'order' || a.mode === 'choice') && items[i] ?
    <div key={i} className="th-manual-sign" data-lay="tile" data-lay-i={i} style={pctStyle(r)}>
      <Sign item={items[i]} index={i} position={shown && a.mode==='order' ? i+1 : undefined}
        state={hasWinner && a.mode === 'choice' ? a.correct_choice === items[i].key ? 'lit' : 'lift'
          : !shown && !final ? 'drop' : 'still'}/>
    </div> : <div key={i} className="th-card" data-lay="tile" data-lay-i={i} style={pctStyle(r)}>
      <Fit className="th-letter">{shown && <small>{i+1} · </small>}{items[i]?.key}</Fit>
      <Fit>{items[i]?.text}</Fit>
    </div>
  ))
  if (!shown) {
    if (q.question_text.trim() && !rects.text) return null
    const tiles = a.mode === 'match' ? a.right.map((key,i) => ({ key, text:a.right_labels?.[i] ?? '' })) : choices
    const badges = a.mode === 'match' ? a.left.map(mark => ({ mark }))
      : !count ? choices.map(c => ({ mark:c.key, caption:c.text })) : undefined
    return <div className="th-manual"><ManualLayout theme={theme} rects={rects} text=""
      urls={urls} seed={q.id} badges={badges}/>
      {rects.text && <div className="th-frame" data-lay="text" style={pctStyle(rects.text)}><Fit>{q.question_text}</Fit></div>}
      {cards(tiles)}</div>
  }
  if (!staged && !rects.text) return null
  const defaults = theatreFrames(true, imgs, !!q.question_text.trim(), !!q.answer_note, count)
  return <div className="th-manual" data-final={final || undefined}>
    <ManualAnswer theme={theme} rects={{...rects, text: hasWinner ? undefined : rects.text, recall:rects.recall ?? defaults.recall, note:rects.note ?? defaults.note}}
      captions={mechanic === 'rebus' ? imgs.map((_, i) => ({ node: rebusCaption(words[i], i === 0), n: rebusWordLen(words[i]) })) : undefined}
      urls={urls} answer={displayAnswer(q)} note={q.answer_note ?? null} recallText={q.question_text}
      tiles={a.mode === 'order' ? cards(signOrder(a.choices, a.correct_order)) : a.mode==='choice' && !photoChoices ? cards(choices) : staged ? stagedAnswerBody(q, {theme, tileRects:rects.tiles, final}) : undefined}/>
    {teams && <div className="th-manual-teams" style={pctStyle(rects.teams ?? defaults.teams!)}>{teams}</div>}
  </div>
}
