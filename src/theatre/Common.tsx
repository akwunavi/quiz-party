import type {ReactNode,ComponentProps} from 'react'
import type {InfoSlideView} from '../components/InfoSlideView'
import type {LoadedRound} from '../lib/packLoader'
import {Stage,Fit,asset} from './Stage'
import {Photos} from './Question'
import type {Entry} from './Cast'
import {useStagePage} from './useStagePage'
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
function TeamProgress({ entries }: { entries: Entry[] }) {
  const { start, end, index, pages } = useStagePage(entries.length, 10)
  const rows = entries.slice(start, end)
  return <div className="th-progress">
    <ul aria-label="Ответы команд" data-columns={rows.length > 5 ? 2 : 1}>
      {rows.map(({ name, text, ok }, i) =>
        <li key={start + i} data-complete={ok || undefined}>
          <Fit>{name}</Fit>
          <Fit>{text.replace(/\s*\/\s*/, '/')}</Fit>
        </li>)}
    </ul>
    {pages > 1 && <small>{index + 1} / {pages}</small>}
  </div>
}

export function AnswerTimeStage({seconds,startedAt,num,entries}:{seconds:number;startedAt:string|null;num:number|string;entries:Entry[]}){
 const {left}=useRealTimer(startedAt,seconds)
 const value=Math.max(0,Math.ceil(left))
 return <Stage title={'Раунд '+num} label="">
  <div className="th-answer-time">
   <Fit>Отвечайте</Fit>
   <div role="timer" aria-label={value+' сек'} data-low={value<=5||undefined}><Fit>{value}</Fit></div>
   {entries.length>0&&<TeamProgress entries={entries}/>}
  </div>
 </Stage>
}
