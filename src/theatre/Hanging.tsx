import type { CSSProperties, ReactNode } from 'react'
import { Fit, asset } from './Stage'
import type { Question } from '../types/quiz'
import { signColumns, signOrder, type Option } from './signs'
import './hanging.css'

export function Sign({item, position, state = 'still', index = 0, dx = 0, dy = 0}: {
  item: Option; position?: number; index?: number; dx?:number; dy?:number
  state?: 'drop'|'lift'|'lit'|'move'|'still'
}) {
  return <div className="th-hanger" aria-hidden={state==='lift'||undefined} data-key={item.key} data-motion={state} style={{
    '--swing': (5.8 + (index * 7 % 5) * .32) + 's',
    '--delay': (Math.min(index,5) * 85) + 'ms', '--dx': dx * 100 + '%', '--dy': dy * 100 + '%',
  } as CSSProperties}>
    <div className="th-prop">
      <i aria-hidden="true"/><i aria-hidden="true"/>
      <span aria-hidden="true" className="th-carving" style={{'--sign':`url("${asset('sign.webp')}")`} as CSSProperties}>
        <span/>
      </span>
      <Fit className="th-initial">{item.key}</Fit>
      <Fit className="th-inscription">{item.text}</Fit>
      {position != null && <span className="th-place">{position}</span>}
    </div>
  </div>
}

export function Hanging({q, shown, teams, media, final = false}: {
  q:Question; shown:boolean; teams?:ReactNode; media?:ReactNode; final?:boolean
}) {
  const a = q.answer
  if (a.mode !== 'order' && a.mode !== 'choice') return null
  const order = shown && a.mode === 'order' ? signOrder(a.choices, a.correct_order) : a.choices
  const sorted = order !== a.choices
  const winner = shown && a.mode === 'choice' && order.find(c => c.key === a.correct_choice)
  const cols = signColumns(order, !!teams || !!media)
  const rows = Math.ceil(order.length / cols)
  const note = shown && [a.mode === 'choice' && !winner ? a.display : '', q.answer_note].filter(Boolean).join(' · ')
  return <div className="th-fly" data-review={shown || undefined} data-final={final || undefined}>
    {q.question_text.trim() && <Fit className="th-scroll">{q.question_text}</Fit>}
    <div className="th-production">
      {media && <div className="th-side">{media}</div>}
      <div className="th-rig" style={{'--cols':cols, '--rows':rows} as CSSProperties}>
        {order.map((item, i) => {
          const old = a.choices.indexOf(item)
          return <div key={item.key} className="th-hook" style={{'--col':i%cols, '--row':Math.floor(i/cols)} as CSSProperties}>
            <Sign item={item} index={i} position={sorted ? i+1 : undefined}
              dx={old%cols - i%cols} dy={Math.floor(old/cols)-Math.floor(i/cols)}
              state={winner ? winner === item ? 'lit' : 'lift' : sorted ? 'move' : shown ? 'still' : 'drop'}/>
          </div>
        })}
      </div>
      {teams && <div className="th-gallery">{teams}</div>}
    </div>
    {note && <Fit className="th-footnote">{note}</Fit>}
  </div>
}
