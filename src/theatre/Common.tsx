import type {ReactNode,ComponentProps} from 'react'
import type {InfoSlideView} from '../components/InfoSlideView'
import type {LoadedRound} from '../lib/packLoader'
import {Stage,Fit,asset} from './Stage'
import {Photos,Cast,type Entry} from './Question'
import {useRealTimer} from '../forest/useTimer'
import './common.css'

export function Moon(){return <span className="th-moon"><img src={asset('moon.webp')} alt=""/></span>}

export function RoundIntro({round,num,meta,grid}:{round:LoadedRound;num:number|string;meta:string;grid?:ReactNode}){
 return <Stage title={'Раунд '+num} label="" className="th-close">
  <div className="th-bill">
   <div>{grid||<Moon/>}<Fit>{round.title_lines.join(' ')}</Fit></div>
   <Fit>{round.rules.map((rule,i)=><p key={i}>{rule}</p>)}{meta&&<small>{meta}</small>}</Fit>
  </div>
 </Stage>
}
export function Rules({slide,rounds,stats}:ComponentProps<typeof InfoSlideView>){
 const files=slide.images??[]
 return <Stage title={slide.title||'Правила'} label="">
  <div className="th-rules">
   {(slide.body||slide.note)&&<Fit>{slide.body}{slide.note&&<div>{slide.note}</div>}</Fit>}
   {files.length>0&&<Photos files={files}/>}
   {(slide.show_rounds||slide.show_stats)&&<Fit>
    {slide.show_rounds&&rounds.map((r,i)=><div key={r.id}>{i+1} · {r.name} — {r.count}</div>)}
    {slide.show_stats&&stats&&<div>{stats.roundsCount} раундов · {stats.questionsCount} вопросов · {stats.totalMinutes} мин
    {stats.hasMiniGame?' · Мини-игра':''}{stats.musicTracks?' · Треков '+stats.musicTracks:''}</div>}
   </Fit>}
  </div>
 </Stage>
}
export function AnswerTimeStage({seconds,startedAt,num,entries}:{seconds:number;startedAt:string|null;num:number|string;entries:Entry[]}){
 const {left}=useRealTimer(startedAt,seconds)
 return <Stage title={'Раунд '+num} label="Отвечайте" seconds={left} total={seconds}>
  <div className="th-rules"><Fit>Отвечайте</Fit>{entries.length>0&&<Cast entries={entries}/>}</div>
 </Stage>
}
