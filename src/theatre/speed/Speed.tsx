import { useState, useEffect, type ComponentProps, type CSSProperties } from 'react'
import { useRealTimer } from '../../forest/useTimer'
import { useNow } from '../../forest/stage1/gameHooks'
import { blitzSceneView, type BlitzInput } from '../../forest/rounds/views'
import type { ForestSprintBoard, ForestSprintReview, ForestReveal } from '../../forest/rounds/ForestRounds'
import { blitzAnswerVisible } from '../../lib/blitzState'
import { revealLetterOpen, revealVisibleIndices } from '../../lib/reveal'
import { revealPointsFor } from '../../lib/scoring'
import { useFitText } from '../../hooks/useFitText'
import { Stage } from '../Stage'
import './speed.css'

const ornament = <div className="speed-rail" aria-hidden><i/><b>◆</b><i/></div>
type ReviewProps = ComponentProps<typeof ForestSprintReview>

// Only pages rotate here. The question, active team and deadlines come from the game.
function usePage<T>(items: T[], size: number) {
  const count = Math.max(1, Math.ceil(items.length / size))
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    if (count === 1) return
    const id = setInterval(() => setOffset(p => (p + 1) % count), 6000)
    return () => clearInterval(id)
  }, [count])
  const index = offset % count
  return {
    entries: items.slice(index * size, (index + 1) * size),
    folio: count > 1 ? <span className="speed-folio">{index + 1} / {count}</span> : null,
  }
}

function AnswerRows({ rows }: { rows: NonNullable<ReviewProps['answers']> }) {
  const { entries, folio } = usePage(rows, 6)
  return <section className="speed-answers">
    <div className="speed-answers-title"><b>Ответы команд</b>{folio}</div>
    {entries.map(({team,color,text,ok}, i) =>
      <div key={i} className={'speed-answer-row speed-' + (ok == null ? 'wait' : ok ? 'yes' : 'no')}>
        <i style={{background:color}}/><Fit text={team}/><Fit text={text} bold/>
        <small aria-label={ok == null ? 'Не проверено' : ok ? 'Верно' : 'Неверно'}>{ok == null ? '—' : ok ? '✓' : '×'}</small>
      </div>)}
  </section>
}

function Fit({text,bold}: {text:string;bold?:boolean}) {
  const fit = useFitText<HTMLSpanElement>([text])
  return <span className={'speed-fit' + (bold ? ' speed-bold' : '')}><span ref={fit}>{text}</span></span>
}

type BoardProps = ComponentProps<typeof ForestSprintBoard>
type Cue = BoardProps['questions'][number]
function SprintCue({ q, n }: { q: Cue; n: number }) {
  return <div className="speed-cue"><span>{String(n).padStart(2, '0')}</span>
    <Fit text={q.text} bold/>{q.img && <img src={q.img} alt="Иллюстрация к вопросу"/>}
  </div>
}
function SprintClock({startedAt, seconds, countdown, delay}: Omit<BoardProps,'questions'|'title'> & {delay:number}) {
  const timer = useRealTimer(startedAt,seconds)
  const left = startedAt ? timer.left : countdown
  const fraction = startedAt ? timer.frac : countdown != null && delay ? countdown / delay : 1
  return <div className="speed-sprint-clock">
    <div className="speed-clock-wire" aria-hidden/>
    <div className="speed-clock-face"><svg viewBox="0 0 120 120" aria-hidden>
      <circle cx="60" cy="60" r="53" fill="none" stroke="currentColor" strokeOpacity=".32" strokeWidth="2"/>
      <circle cx="60" cy="60" r="49" fill="none" stroke="currentColor" strokeOpacity=".45" strokeDasharray=".6 4.5" strokeWidth="6"/>
      <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" pathLength="100" strokeDasharray={fraction * 100+' 100'} transform="rotate(-90 60 60)"/>
    </svg><strong className={startedAt && timer.low ? 'speed-low' : ''}>{left ?? '—'}</strong></div>
    <span>{!startedAt ? 'Читаем вопросы' : timer.zero ? 'Время вышло' : 'Общее время'}</span>
  </div>
}

export function TheatreSprintBoard({ title, questions, ...clock }: BoardProps & {delay:number}) {
  const lead = questions.length % 2 === 1
  const rest = questions.slice(Number(lead))
  const half = rest.length / 2
  const wing = (items:Cue[], offset:number) => <div className="speed-sprint-wing speed-cloth"
    style={{gridTemplateRows: items.map(q => 'minmax(0,'+Math.min(2.1,Math.max(1,q.text.length/90))+'fr)').join(' ')}}>
    {items.map((q,i) => <SprintCue key={i} q={q} n={i+offset+1+Number(lead)}/>)}
  </div>
  return <Stage title={title} label="Вопросы">
    <div className="speed-stage speed-sprint">
      <div className={'speed-sprint-board' + (lead ? ' speed-sprint-hero' : '')}>
        {lead && <div className="speed-sprint-lead speed-cloth"><SprintCue q={questions[0]} n={1}/></div>}
        {wing(rest.slice(0,half),0)}<SprintClock {...clock}/>{wing(rest.slice(half),half)}
      </div>
    </div>
  </Stage>
}

export function TheatreSprintReview({title, count, step, q, shown, verdicts, answers, qImgs, aImgs, note, extra}: ReviewProps) {
  const side = shown && verdicts && !!answers?.length
  const images = shown && aImgs.length ? aImgs : qImgs
  const fit = useFitText<HTMLDivElement>([step,shown,verdicts,q.text,q.answer,images.length,note,side],{items:'h2,strong,p',minScale:.35})
  return <Stage title={title} label={shown ? 'Правильный ответ' : 'Разбор'}>
    <div className="speed-stage speed-sprint">
      <div className={'speed-review'+(side?' speed-review-side':'')}>
        <div key={step} className="speed-review-cloth speed-cloth"><div ref={fit} className="speed-review-text">
          <small>Вопрос {step+1} из {count}</small>{ornament}
          <h2>{q.text}</h2>
          {!!images.length && <div className="speed-images">{images.map((url,i)=><img key={i} src={url} alt=""/>)}</div>}
          {shown && <><strong className="speed-answer">{q.answer}</strong>{note && <p>{note}</p>}</>}
        </div></div>
        {side && <AnswerRows key={step} rows={answers}/>}
      </div>
    </div>{extra}
  </Stage>
}

type BlitzView = ReturnType<typeof blitzSceneView>
function Draw({v}: {v:BlitzView}) {
  const rolling = v.state==='rolling' && v.teams.length>=2
  const [face,setFace] = useState(0)
  useEffect(()=>{
    if (!rolling) return
    const id = setInterval(()=>setFace(i=>i+1),110)
    return ()=>clearInterval(id)
  },[rolling])
  const name = v.teams[rolling ? face % v.teams.length : 0]?.name ?? '—'
  return <div className={'speed-draw'+(rolling?' speed-draw-running':'')}>
    <div className="speed-draw-light"/><div className="speed-draw-cord"/>
    <div className="speed-die"><div>✦<b>{name}</b></div></div>
    <p>{v.teams.length<2?'Ждём команды':rolling?'Кто начинает?':'Начинает'}</p>
  </div>
}

function BlitzResults({v}: {v:BlitzView}) {
  const {entries,folio} = usePage(Array.from(v.results?.values() ?? []),8)
  const fit = useFitText<HTMLTableElement>([entries.map(r=>r.teamId).join(),v.teams.map(t=>t.name).join()])
  return <div className="speed-results speed-cloth">{ornament}
    <div className="speed-table">
      <table ref={fit}><thead><tr><th>Место</th><th>Команда</th><th>Очки</th><th>Баллы</th></tr></thead>
        <tbody>{entries.map(r=>{
          const team = v.teams.find(t=>t.id===r.teamId)
          return <tr key={r.teamId}><td>{r.place}{r.shared?'=':''}</td>
            <th scope="row"><i style={{background:team?.color}}/>{team?.name ?? '—'}
              {r.timedOut && <small className="speed-penalty">Время вышло{v.penalty>0?' · штраф −'+v.penalty:''}</small>}
            </th><td>{r.points}</td><td>{r.score}</td></tr>
        })}</tbody>
      </table>
    </div>{folio}
  </div>
}

function BlitzPlay({v,state}: {v: BlitzView;state:BlitzInput['state']}) {
  const active = state?.current ? v.teams.find(t=>t.id===v.active) : undefined
  const {entries,folio} = usePage(v.teams.filter(t=>t!==active),active?7:8)
  const visible = v.teams.filter(t=>t===active||entries.includes(t))
  const half = Math.max(1,Math.floor(visible.length/2))
  const row = (crew:typeof visible)=>crew.map(t=>{
    const mine = active===t
    // Use the committed totals during the host's correction window.
    const correct = state?.correct[t.id]??0
    const pts = correct - t.missed
    return <div key={t.id} className={'speed-crew-member'+(mine?' speed-crew-active':'')} style={{'--speed-team':t.color} as CSSProperties}>
      <span><Fit text={t.name}/></span>
      <div><strong className={mine&&t.left<=10?'speed-low':''}>{t.left}</strong>
        <small>вопрос {correct+t.missed+Number(mine)}</small><small>{pts>0?'+'+pts:pts}</small></div>
      {mine && <em>ХОД</em>}
    </div>
  })
  const good = v.state==='right' || (v.between && state?.lastReveal?.verdict==='ok')
  const verdict = v.between?.asking ?? (v.state==='right'?'Верно':v.state==='wrong'?'Неверно':'')
  const answer = v.between?.answer ?? (blitzAnswerVisible(state?.current)?v.answer:'')
  const question = v.between?.q ?? (v.state==='next'?'Следующий вопрос…':v.q)
  const fit = useFitText<HTMLDivElement>([question,verdict,answer,active?.name,state?.current?.questionId,state?.lastReveal?.at],{items:'h2,strong',minScale:.32})
  return <>
    <div className="speed-crew speed-crew-top">{row(visible.slice(0,half))}</div>
    <div className="speed-crew speed-crew-bottom">{row(visible.slice(half))}{folio}</div>
    <div key={state?.current?.questionId ?? state?.lastReveal?.at} className="speed-blitz-question speed-cloth"><div ref={fit} className="speed-blitz-text">
      <div className="speed-blitz-meta"><span>{active?'Отвечает · '+active.name:'Передача хода'}</span><span>В банке {v.bank}</span></div>
      {ornament}<h2>{question}</h2>
      {verdict && <div className={'speed-blitz-verdict'+(good?' speed-good':'')}>
        <span>{good?'✓':v.between&&state?.lastReveal?.verdict==='skip'?'→':'×'} {verdict}</span>
        {answer && <strong>{answer}</strong>}
      </div>}
    </div></div>
  </>
}

export function TheatreBlitz(props: Omit<BlitzInput,'now'>) {
  const v = blitzSceneView({...props, now:useNow(250)})
  const draw = v.state==='rolling'||v.state==='dice'
  return <Stage title="Блиц" label={draw?'Жеребьёвка':v.results?'Итоги':v.between?'Передача хода':'Ход команды'}>
    <div className="speed-stage speed-blitz">
      {draw?<Draw v={v}/>:v.results?<BlitzResults v={v}/>:<BlitzPlay v={v} state={props.state}/>}
    </div>
  </Stage>
}

type RevealProps = Omit<ComponentProps<typeof ForestReveal>, 'short' | 'settings'>
export function TheatreReveal({qid,imgs,phase,startedAt,phaseSec,groups,open,answers,note}:RevealProps) {
  const review = phase==='review'
  const running = !!startedAt && phaseSec!=null && !review
  const timer = useRealTimer(running?startedAt:null,phaseSec??0,phase===3)
  const side = review && !!answers.length
  const indices = revealVisibleIndices(imgs.length,phase)
  const count = groups.flat().length
  const points = review ? 0 : revealPointsFor(phase)
  let flat=-1
  return <Stage title="3 попытки" label={review?'Разбор':'Попытка '+phase}
    seconds={review?null:running?timer.left:phaseSec} total={phaseSec??undefined}>
    {!qid ? <p>В этом раунде нет вопросов</p> :
    <div className={'speed-stage speed-reveal'+(review?' speed-revealed':'')+(side?' speed-reveal-side':'')}>
      <div className="speed-lantern">
        <div className="speed-lantern-rail" aria-hidden/>
        <div className={'speed-clues speed-clues-'+indices.length}>
          {indices.map(i=><figure key={i}><img src={imgs[i]} alt="Фотоподсказка"/></figure>)}
        </div>
        <div className={'speed-letters'+(count>13?' speed-letters-long':'')}>
          {groups.map((group,i)=><span className="speed-word" key={i}>
            {group.map((letter,j)=>{
              const visible = revealLetterOpen(++flat,open,phase)
              return <b key={j} className={visible?'speed-letter-open':'speed-letter-closed'}
                style={{'--speed-delay':Math.min(flat,16)*23+'ms'} as CSSProperties}>{visible?letter:''}</b>
            })}
          </span>)}
        </div>
        {review ? note && <div className="speed-note"><Fit text={note}/></div>
          : <span className="speed-stakes">{String(points).replace('.',',')} {points===1?'балл':'балла'} за верный ответ</span>}
      </div>
      {side && <AnswerRows rows={answers}/>}
    </div>}
  </Stage>
}
