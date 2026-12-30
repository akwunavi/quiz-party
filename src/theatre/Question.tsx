import { Hanging } from './Hanging'
import {theatreManual} from './manual'
import type {ReactNode} from 'react'
import { useStagePage } from './useStagePage'
import {Stage,Fit} from './Stage'
import {useRealTimer} from '../forest/useTimer'
import type {QuestionScreenProps} from '../components/screens/QuestionScreen'
import {QuestionVideo,AnswerAudio} from '../components/screens/QuestionPlayback'
import {displayAnswer} from '../lib/displayAnswer'
import {isQuestionAudio,isQuestionVideo} from '../lib/packMediaKind'
import {answerScreenImages} from '../lib/answerImages'
import {mediaUrl} from '../lib/media'
import {AudioGate} from '../components/AudioGate'
import type {Question} from '../types/quiz'
import './question.css'

export type Entry={name:string;text:string;ok:boolean|null}
export function Cast({entries}:{entries:Entry[]}){
 const {start,end,index,pages}=useStagePage(entries.length,9)
 return <div className="th-question-cast">{entries.slice(start,end).map(({name,text,ok},i)=><div key={i}>
  <Fit>{name}</Fit><Fit>{text}</Fit><b>{ok==null?'':ok?'✓':'×'}</b>
 </div>)}{pages>1&&<small>{index+1} / {pages}</small>}</div>
}
export function Photos({files,video,labels}:{files:string[];video?:ReactNode;labels?:string[]}){
 return <div className="th-photos" data-n={files.length+Number(!!video)}>
  {files.map((src,i)=><div key={src+i}><img src={mediaUrl(src)} alt=""/>{labels?.[i]&&<Fit>{labels[i]}</Fit>}</div>)}
  {video}
 </div>
}
export function Prompt({q,shown,video,entries,mechanic,final}:{mechanic?:string;final?:boolean;q:Question;shown:boolean;video?:ReactNode;entries?:Entry[]}){
 const custom=mechanic && theatreManual(q,mechanic,shown,entries?.length?<Cast entries={entries}/>:null,final)
 if(custom)return custom
 const {questionImgs,revealImgs}=answerScreenImages(q.media)
 const files=(shown?revealImgs:q.media.hidden?[]:questionImgs).filter(p=>!isQuestionAudio(p))
 const choices=q.answer.mode==='choice'||q.answer.mode==='order'?q.answer.choices:[]
 const lettered=files.length>1&&choices.length===files.length&&(!shown||!q.media.answer?.length)
 const hasMedia=!!files.length||!!video
 const options=!!choices.length&&!lettered
 if(options) return <Hanging key={q.id} q={q} shown={shown} final={final}
    media={hasMedia?<Photos files={files} video={video}/>:null}
    teams={entries?.length?<Cast entries={entries}/>:null}/>
 const text=q.question_text.trim()
 const mode=hasMedia&&(text||shown)?files.length>=3&&!shown&&text.length<135?'stack':'side':''
 return <div className={'th-prompt'+(entries?.length?' with-question-cast':'')}>
  <div className={'th-source '+mode}>
   {(text||shown)&&<div className="th-words">
    {text&&<Fit className="th-q">{text}</Fit>}
    {shown&&<Fit className="th-solution">{displayAnswer(q)}{q.answer_note&&<div>{q.answer_note}</div>}</Fit>}
   </div>}
   {hasMedia&&<Photos files={files} video={video} labels={lettered?choices.map(c=>c.key+' '+c.text):shown&&q.service?.word1?[String(q.service.word1),String(q.service.word2??'')]:undefined}/>}
  </div>
  {!!entries?.length&&<Cast entries={entries}/>}
 </div>
}
export function TheatreQuestion({q,round,qIndex,qCount,quiet,reveal,timerStartedAt,timerRunning,effectsSlot,actionsSlot,timerSlot}:QuestionScreenProps){
 const active=!quiet&&timerSlot!=null
 const {left}=useRealTimer(active?timerStartedAt??null:null,round.timer_seconds,active)
 const video=q.media.question?.find(isQuestionVideo)
 const movie=!quiet&&video?<QuestionVideo revealed={reveal} startedAt={timerStartedAt} seconds={round.timer_seconds} src={mediaUrl(video)} hidden={!!q.media.hidden} waitFor={!!q.media.voice} go={timerRunning}/>:null
 const shown=reveal&&(round.answers_reveal==='after_question'||round.mechanic==='jeopardy')
 const sound=shown&&q.media.answer?.find(isQuestionAudio)
 const density=(q.media.question?.length??0)>=3||q.question_text.length>140?'':q.media.question?.length||q.answer.mode==='choice'?'th-medium':'th-close'
 return <>
  <Stage key={q.id} className={density} title={round.title_lines.join(' ')} label={`Вопрос ${qIndex+1} из ${qCount}`} seconds={active?left:null} total={round.timer_seconds}>
   {theatreManual(q,round.mechanic,shown) ?? <Prompt q={q} shown={shown} video={!q.media.hidden&&movie}/>}
  </Stage>
  {q.media.hidden&&movie}{sound&&<AnswerAudio src={mediaUrl(sound)}/>}
  <AudioGate/>{effectsSlot}{actionsSlot}
 </>
}
