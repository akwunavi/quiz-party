import {useLayoutEffect,useRef,type ReactNode,type CSSProperties} from 'react'
import './stage.css'

export const asset=(name:string)=>import.meta.env.BASE_URL+'theatre/'+name

/** Measure against the available slot after layout, font load and resize. */
export function Fit({children,className=''}:{children:ReactNode;className?:string}){
 const ref=useRef<HTMLDivElement>(null)
 useLayoutEffect(()=>{
   const box=ref.current!, text=box.firstElementChild as HTMLElement
   const { fonts, defaultView } = box.ownerDocument
   const view = defaultView ?? window
   function measure(){
     if(!box.clientHeight||!box.clientWidth)return
     const css=view.getComputedStyle(box)
     const height=box.clientHeight-parseFloat(css.paddingTop)-parseFloat(css.paddingBottom)
     const width=box.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight)
     text.style.fontSize=''
     let high=parseFloat(view.getComputedStyle(text).fontSize),low=1
     if(text.offsetHeight<=height && text.scrollWidth<=Math.ceil(width))return
     for(let i=0;i<9;i++){
       const mid=(high+low)/2
       text.style.fontSize=mid+'px'
       if(text.offsetHeight>height||text.scrollWidth>Math.ceil(width))high=mid
       else low=mid
     }
     text.style.fontSize=low+'px'
   }
   const resize=new ResizeObserver(measure)
   resize.observe(box)
   fonts?.addEventListener?.('loadingdone',measure)
   measure()
   return ()=>{resize.disconnect();fonts?.removeEventListener?.('loadingdone',measure)}
 },[children])
 return <div ref={ref} className={'th-fit '+className}><div>{children}</div></div>
}

type Props={children:ReactNode;title:string;label:string;seconds?:number|null;total?:number;className?:string;soloLamp?:boolean}
function Lamp(){return <svg viewBox="0 1005 1024 518" aria-hidden="true"><image href={asset('timer.webp')} width="1024" height="1536"/></svg>}
export function Stage({title,label,seconds,total,children,className='',soloLamp=false}:Props){
 const paired=seconds!=null && Number.isFinite(seconds)
 const left=Math.max(0,Math.ceil(seconds??0))
 const remaining=Math.min(1,left/Math.max(1,total??left))
 const cue=!left?'end':left<=5?'last':remaining<=.5?'half':'open'
 return <section className={'th-stage playing '+className} data-pair={paired?'':undefined} data-lamps={paired||soloLamp?'':undefined} data-cue={paired?cue:undefined} data-lighting="0" style={{'--remaining':remaining} as CSSProperties}>
   <div className="th-night"/><div className="th-silk"/>
   {paired&&<><div className="th-spill"/><div className="th-fillLight"/></>}
   {(paired||soloLamp)&&<div className="th-stageLeft"><Lamp/></div>}
   {paired&&<div className="th-watch" role="timer" aria-label={left+' сек'}><Lamp/><Fit className="th-read">{left}</Fit></div>}
   {label&&<Fit className="th-ticket">{label}</Fit>}
   {title&&<Fit className="th-act">{title}</Fit>}
   <div className="th-content">{children}</div>
 </section>
}
