import { Hanging } from '../Hanging'
import {theatreManual} from '../manual'
import { useState, useEffect, useRef, useLayoutEffect, type ReactNode, type CSSProperties, type ComponentProps } from 'react'
import { Stage } from '../Stage'
import { AudioGate } from '../../components/AudioGate'
import { AnswerAudio, QuestionVideo } from '../../components/screens/QuestionScreen'
import { mediaUrl } from '../../lib/media'
import { autocheck } from '../../lib/autocheck'
import { useFitText } from '../../hooks/useFitText'
import { useRealTimer } from '../../forest/useTimer'
import { cwModel, questionNums } from '../../forest/stage3/cwModel'
import type { ForestCrosswordQuestion, ForestCrosswordAnswers } from '../../pages/rounds/ForestCrossword'
import type { CrosswordGrid, MatchAnswer, OrderAnswer, Question } from '../../types/quiz'
import type { LoadedRound } from '../../lib/packLoader'
import type { AnagramScrambledCell } from '../../lib/anagram'
import './puzzles.css'

type Review = ComponentProps<typeof ForestCrosswordAnswers>
type Play = ComponentProps<typeof ForestCrosswordQuestion>
type Entry = { id: string; name: string; text: string; verdict: boolean | null }
const vars = (props: Record<string, number|string>) => props as CSSProperties
const sound = (m: string) => /\.(mp3|wav|m4a|ogg)$/i.test(m)
const video = (m: string) => /\.(webm|mp4)$/i.test(m)
const photo = (m: string) => !sound(m) && !video(m)
const pic = (src: string, key: number) => <img src={mediaUrl(src)} key={key} alt="" />

function Fit({ text }: { text: string }) {
  const ref = useFitText<HTMLSpanElement>([text])
  return <div className="pz-fit"><span ref={ref}>{text}</span></div>
}

// Pages are purely visual. Keep the current page when team statuses refresh.
function usePage(count: number, size: number) {
  const pages = Math.ceil(count / size)
  const [i, set] = useState(0)
  useEffect(() => {
    if (pages <= 1) return
    const t = setInterval(() => set(v => (v + 1) % pages), 6000)
    return () => clearInterval(t)
  }, [pages])
  const index = i % (pages || 1)
  return { start: index * size, end: (index + 1) * size, label: pages > 1 ? <small>{index+1} / {pages}</small> : null }
}

function Rail({ rows }: { rows: Entry[] }) {
  const page = usePage(rows.length, rows.some(r => r.text.length > 28 || r.name.length > 35) ? 5 : 8)
  const list = rows.slice(page.start, page.end)
  return <aside className="pz-team-rail">
    <div className="pz-rail-heading">Ответы команд{page.label}</div>
    <div className="pz-team-list" style={vars({'--pz-size':list.length})}>
      {list.map(r => <div key={r.id} className="pz-team-row">
        <div className="pz-team-name"><Fit text={r.name}/></div>
        <div className="pz-team-value"><Fit text={r.text || '—'}/></div>
        {r.verdict != null && <b className={r.verdict?'pz-team-mark pz-right':'pz-team-mark pz-wrong'}>{r.verdict?'✓':'×'}</b>}
      </div>)}
    </div>
  </aside>
}

export function TheatreGrid({grid, current, shown=[]}: {grid:CrosswordGrid; current?:number|null; shown?:(number|null)[]}) {
  const m = cwModel(grid)
  const {r0,c0,r1,c1} = m.bb
  const cells = current ? m.wordCells(current) : []
  return <div className="pz-cw-set">
    <div className="pz-cw-grid" aria-label="Сетка кроссворда" style={vars({'--pz-w':c1-c0+1,'--pz-h':r1-r0+1})}>
      {m.cells.map(c => {
        const i = cells.indexOf(c)
        const filled = m.cellNums(c).some(n => shown.includes(n))
        return <div key={c.r+':'+c.c} style={vars({gridArea:(c.r-r0+1)+'/'+(c.c-c0+1),'--pz-i':i})}
          className={'pz-cw-cell'+(i>=0?' pz-current':'')+(filled?' pz-filled':'')}>
          {c.num!=null && <small>{c.num}</small>}<b>{filled ? c.ch : ''}</b>
        </div>
      })}
    </div>
  </div>
}

function Match({ a, imgs, open }: {a:MatchAnswer;imgs:string[];open:boolean}) {
  const n = a.left.length
  const mid = (i:number,total:number) => (i+.5)*100/total
  const photos = n===imgs.length
  return <div className={'pz-match-plate'+(open?' pz-show':n===4 && photos?' pz-photo-board':'')} style={vars({'--pz-count':n})}>
    <div className="pz-match-left">{a.left.map((l,i) =>
      <div key={i} className="pz-match-slot"><b>{/^\d+$/.test(l)?l:i+1}</b>
        {photos?<figure>{pic(imgs[i],i)}</figure>:<Fit text={/^\d+$/.test(l)?'':l}/>}<i/>
      </div>)}</div>
    <div className="pz-cord-field" aria-hidden="true">{open && <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      {a.left.map((l,i) => {
        const j = a.right.findIndex(r=>a.correct_pairs.includes(l+r))
        const x=mid(i,n),y=mid(j,a.right.length)
        return j<0?null:<path key={i} style={vars({'--pz-i':i})} d={`M0,${x} C24,${x} 76,${y} 100,${y}`}/>
      })}
    </svg>}</div>
    <div className="pz-match-right" style={vars({'--pz-count':a.right.length})}>{a.right.map((r,i) =>
      <div className="pz-match-slot" key={i}><i/><b>{r}</b><Fit text={a.right_labels?.[i] || ''}/></div>)}</div>
  </div>
}

function Order({a,open}: {a:OrderAnswer;open:boolean}) {
  const keys = open ? Array.from(a.correct_order) : a.choices.map(c=>c.key)
  return <div className={'pz-order-track'+(open?' pz-show':'')} style={vars({'--pz-count':keys.length})}>
    {keys.map((key,i)=>{
      const orig=a.choices.findIndex(c=>c.key===key)
      return <div className="pz-order-slot" key={key} style={vars({'--pz-i':i,'--pz-shift':orig-i})}>
        <strong>{open?i+1:null}</strong><b>{key}</b><Fit text={a.choices[orig]?.text || ''}/>
      </div>
    })}
  </div>
}

function Tally({review:r,rows}:{review:Review;rows:Entry[]}) {
  const page=usePage(rows.length,8)
  const sorted=rows.map(team=>{
    const checks=r.round.questions.map(q=>{
      const a=r.answers.find(a=>a.question_ref==='q-'+q.id && a.team_id===team.id)
      return a ? (a.is_correct ?? autocheck(q.answer,a.answer_text)) : null
    })
    return {...team,checks,sum:checks.filter(Boolean).length}
  }).sort((a,b)=>b.sum-a.sum)
  return <div className="pz-cw-tally">{page.label}
    {sorted.slice(page.start,page.end).map(t=><div key={t.id}>
      <span>{t.name}</span><b>{t.sum} / {t.checks.length}</b>
      <div className="pz-cw-checks">{t.checks.map((ok,i)=><i key={i} className={ok?'pz-right':'pz-wrong'}>{ok?'✓':ok===false?'×':'—'}</i>)}</div>
    </div>)}
  </div>
}

function reviewRows(r:Review): Entry[] {
  if (r.paper) return []
  const answers=r.answers.filter(a=>a.question_ref==='q-'+r.q.id)
  return [...r.teams,...r.allTeams.filter(t=>!r.teams.some(x=>x.id===t.id)&&r.answers.some(a=>a.team_id===t.id))].map(t=>{
    const a=answers.find(ans=>ans.team_id===t.id)
    return {id:t.id,name:t.name,text:a?.answer_text||'',verdict:r.checked&&a ? a.is_correct??autocheck(r.q.answer,a.answer_text) : null}
  })
}

type PuzzleProps = {q:Question;round:LoadedRound;step:number;open:boolean;imgs:string[];videoSlot?:ReactNode;seconds?:number;review?:Review}

export function Puzzle({q,round,step,open,imgs,videoSlot,seconds,review}: PuzzleProps) {
  const a=q.answer
  const mode=a.mode==='match'?'match':a.mode==='order'?'order':'crossword'
  const grid=(round.settings as {grid?:CrosswordGrid}|null)?.grid
  const rows=review?reviewRows(review):[]
  const eligible=mode==='crossword'&&open&&review?.checked&&step===round.questions.length-1&&rows.length>0
  const [tally,setTally]=useState(false)
  useEffect(()=>{
    if (!eligible) {setTally(false); return}
    const timer=setTimeout(()=>setTally(true),8000)
    return ()=>clearTimeout(timer)
  },[eligible])
  const rail=open&&rows.length?<Rail rows={rows}/>:null
  const prompt=q.question_text.trim()
  const note=open?q.answer_note?.trim():''
  const original=(q.media.question??[]).filter(photo)
  const matched=a.mode==='match' && (!q.media.hidden || open) && original.length===a.left.length
  const extra=matched?imgs.filter(img=>!original.includes(img)):imgs
  const media=extra.length||videoSlot?<div className="pz-media">{extra.map(pic)}{videoSlot}</div>:null
  const label=`Вопрос ${step+1} из ${round.questions.length}`
  const nums=grid?questionNums(grid,round.questions):[]
  const current=nums[step]
  const down=grid?.words.find(w=>w.number===current)?.dir==='down'
  return <Stage title={round.title_lines.join(' ')} label={label} seconds={seconds} total={round.timer_seconds} className={mode==='order'?'theatre-light':''}>
    {theatreManual(q,round.mechanic,open,rail) ?? (a.mode==='order' && a.choices.length ?
      <Hanging key={q.id} q={q} shown={open} teams={rail} media={media}/> : <div className={'pz-scene pz-'+mode+(rail?' pz-with-rail':'')+(open?' pz-show':'')}>
      {mode==='crossword' && grid ?
        <div className="pz-cw-layout">
          <TheatreGrid grid={grid} current={eligible&&tally?null:current} shown={review||open?nums.slice(0,step+Number(open)):[]}/>
          <div className="pz-cw-copy">
            {eligible&&tally&&review?<Tally review={review} rows={rows}/>:<>
              {current!=null&&<div className="pz-cw-index">{current} {down?'↓':'→'} <small>{down?'по вертикали':'по горизонтали'}</small></div>}
              {prompt&&<div className="pz-prompt"><Fit text={prompt}/></div>}
              {media}
              {open&&a.mode==='crossword_word'&&<div className="pz-cw-answer"><Fit text={a.word.toUpperCase()}/></div>}
              {note&&<div className="pz-note"><Fit text={note}/></div>}
              {!open&&rows.length>0&&<span className="pz-cw-answers-count">Ответили {rows.filter(r=>r.text).length} / {rows.length}</span>}
              {rail}
            </>}
          </div>
        </div> : <>
          {prompt&&<div className="pz-prompt"><Fit text={prompt}/></div>}
          {media}
          <div className={'pz-'+mode+'-body'}>
            {a.mode==='match'&&<Match a={a} open={open} imgs={matched?original:[]}/>}
            {a.mode==='order'&&<Order a={a} open={open}/>}
            {rail}
          </div>
          {note&&<div className="pz-note"><Fit text={note}/></div>}
        </>}
    </div>)}
  </Stage>
}

export function TheatrePuzzleQuestion({round,q,qIndex,gameState,effectsSlot,actionsSlot}:Play) {
  const started=gameState.timer_started_at
  const tm=useRealTimer(started,round.timer_seconds)
  const open=round.answers_reveal==='after_question'&&gameState.reveal
  const media=q.media.question??[]
  const reveal=open?(q.media.answer??[]):[]
  const audio=reveal.find(sound)
  const vids=media.filter(video)
  const images=reveal.some(photo)?reveal.filter(photo):q.media.hidden?[]:media.filter(photo)
  const player=vids.length ? vids.map((src,i)=><QuestionVideo revealed={gameState.reveal} startedAt={started} seconds={round.timer_seconds} key={i} src={mediaUrl(src)} hidden={!!q.media.hidden} waitFor={!!q.media.voice} go={!!started}/>):null
  return <>
    <AudioGate/>{effectsSlot}
    {audio&&<AnswerAudio src={mediaUrl(audio)}/>}
    {q.media.hidden&&player}
    <Puzzle q={q} round={round} step={qIndex} open={open} imgs={images} videoSlot={q.media.hidden?null:player} seconds={started?tm.left:round.timer_seconds}/>
    {actionsSlot}
  </>
}

export function TheatrePuzzleAnswers(r:Review) {
  return <>{r.effects}
    <Puzzle q={r.q} round={r.round} step={r.step} open={r.revealed} imgs={r.imgs} videoSlot={r.video} review={r}/>
    {r.actions}
  </>
}

function Tile({cell,i,reveal}:{cell:AnagramScrambledCell;i:number;reveal:boolean}) {
  const ref=useRef<HTMLSpanElement>(null)
  const prev=useRef(cell.ch)
  useLayoutEffect(()=>{
    const changed=prev.current!==cell.ch
    prev.current=cell.ch
    if(!changed||matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const anim=ref.current?.animate([{transform:'rotateX(-80deg)',opacity:.42},{transform:'rotateX(0)',opacity:1}],{
      duration:360,delay:reveal?i*27:0,easing:'cubic-bezier(.2,.8,.2,1)'})
    return ()=>anim?.cancel()
  },[cell.ch,i,reveal])
  return <span ref={ref} className={cell.kind==='letter'&&cell.set?'pz-set':''}>{cell.ch}</span>
}

export function TheatreScramble({q,title,label,words,race,reveal,rows,result,startedAt,total,preview}:{
  q:Question;title:string;label:string;words:AnagramScrambledCell[][];race:boolean;reveal:boolean;rows:Entry[];result:ReactNode;startedAt:string|null;total:number;preview:boolean
}) {
  const tm=useRealTimer(startedAt,total,!preview)
  const imgs=q.media.hidden?[]:(q.media.question??[]).filter(photo)
  const max=Math.max(1,...words.map(w=>w.length))
  const size=words.flat().length>21?7:8.5
  return <Stage title={title} label={label} seconds={reveal?null:tm.left} total={total}>
    <div className={'pz-scene pz-scramble'+(rows.length?' pz-with-rail':'')+(reveal?' pz-show':'')}>
      {(q.question_text||race)&&<div className="pz-prompt"><Fit text={q.question_text}/>{race&&<small>Гонка</small>}</div>}
      {imgs.length>0&&<div className="pz-media">{imgs.map(pic)}</div>}
      <div className="pz-scr-body">
        <div className="pz-scr-board" style={vars({'--pz-cell':`min(${size}cqh,calc(${rows.length?61:89}cqw / ${max} - .4cqh))`})}>
          <div className="pz-scr-words">{words.map((word,wi)=><div className="pz-scr-word" key={wi}>
            {word.map((cell,ci)=><Tile key={ci} cell={cell} i={cell.kind==='letter'?cell.idx:ci} reveal={reveal}/>)}
          </div>)}</div>
          {result&&<div className="pz-scr-result">{result}</div>}
        </div>
        {rows.length>0&&<Rail rows={rows}/>}
      </div>
      {reveal&&q.answer_note&&<div className="pz-note"><Fit text={q.answer_note}/></div>}
    </div>
  </Stage>
}
