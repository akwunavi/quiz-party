import {createContext, useContext, type ComponentProps} from 'react'
import {createPortal} from 'react-dom'

export const Dock = createContext<HTMLElement|null>(null)
export function MainButton({inline,...props}:ComponentProps<'button'> & {inline?:boolean}){
  const target=useContext(Dock)
  const button=<button {...props}/>
  return target && !inline ? createPortal(button,target) : button
}
const paths={back:'M15 5l-7 7 7 7',forward:'M9 5l7 7-7 7',list:'M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3',time:'M12 5a8.5 8.5 0 1 0 .01 0M10 2h4M12 13l3-4M18 7l2-2',sound:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14',more:'M5 12h.2M12 12h.2M19 12h.2',team:'M10 12a4 4 0 1 0-.01 0M3 21v-2q0-5 7-5t7 5v2M17 5q6 3 0 6M19 15q3 1 3 5'}
export function SymbolIcon({name}:{name:keyof typeof paths}){
 return <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={name==='more'?4:2}><path d={paths[name]}/></svg>
}
