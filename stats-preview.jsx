import React from "react"
import {createRoot} from "react-dom/client"
import "./src/styles/global.css"
import {BookInterim} from "./src/ny/book/BookResults"
import {BulldogPicker} from "./src/components/BulldogPicker"
import {AnswerPicker} from "./src/pages/player/AnswerPicker"
import {AnswerReceipt} from "./src/pages/player/AnswerReceipt"
import {MelodyPlayer} from "./src/pages/player/MelodyPlayer"
import {RevealPlayer} from "./src/pages/player/RevealPlayer"
const root=createRoot(document.querySelector("#root"))
const names=["Тест-3","Пушкин бабкин","Мармаладзееее","Тест-1","Тест-2"]
const team={id:'a',name:'Тест',color:'red'}
const gs={game_id:'g',round_number:0,question_index:0,phase:'question'}
window.draw=(scene,n=5)=>{
 const rows=Array.from({length:n},(_,i)=>({place:i+1,team:{id:String(i),name:n===5?names[[1,0,2,3,4][i]]:"Команда "+(i+1),color:'red'},total:[30.5,24,22.5,4,-8.5][i]??-10}))
 const choices=Array.from("АБВГ",key=>({key,text:"Ответ "+key}))
 const m={key:'0-1',turn:0,order:['a'],stage:'answering',deadline:new Date(Date.now()+n).toISOString()}
 root.render(<div className="theme-ny_book" style={{minHeight:'100vh',background:'#fbefda','--u':'min(100vw / 1920, 100vh / 1080)'}}>
 {scene==='table'?<BookInterim rows={rows} total={r=>r.total} delta={r=>[21,21,13,2,-14][r.place-1]??0} revealed={n} />:
 scene==='mel'?<MelodyPlayer team={team} gameState={{...gs,melody:m}} roundLabel="5" />:
 scene==='reveal'?<RevealPlayer team={team} round={{questions:[{id:'one'}]}} gameState={{...gs,melody:{rv:{qid:'one',phase:n===0?'review':2}}}} roundLabel="4"/>:
 <div className="pl-root"><div className="pl-list"><div className="pl-card"><div className="pl-card-body">
 {scene==="dogs"?<BulldogPicker names={names} counts={[]} selected={1} onPick={n=>window.picked=n}/>:
 <><AnswerPicker spec={{mode:'order',choices}} value="БАВГ" onChange={()=>{}}/><div className="pl-row-bottom"><AnswerReceipt text="БАВГ" saved="БАВГ" teamId="a" questionRef="q-one"/></div></>}
 </div></div></div></div>}
 </div>)
}
window.draw('dogs')
import {room} from './src/lib/transport'
import {AnswerForm} from './src/pages/player/AnswerForm'
import {RacePlayer} from './src/pages/player/RacePlayer'
import {JeopardyPlayer} from './src/pages/player/JeopardyPlayer'
import {DuelPlayer} from './src/pages/player/DuelPlayer'
import {MazePlayer} from './src/pages/player/MazePlayer'
import {BlitzPlayer} from './src/pages/player/BlitzPlayer'
import {AnagramPlayer} from './src/pages/player/AnagramPlayer'
import {SpyPlayer} from './src/pages/spy/SpyPlayer'
import {WagerPhone} from './src/pages/wager/Wager'
import {previewGameState,previewTeams} from './src/lib/previewState'
import {spyState} from './src/lib/spy'
room.submitAnswer=async ()=>{await new Promise(r=>setTimeout(r,190));return true}
window.testMech=k=>{
 const q={id:'fruit',question_text:'Вопрос',answer:k==='anagram'?{mode:'anagram',phrase:'АБ',order:[1,0]}:k==='crossword'?{mode:'crossword_word',word:'ГОРОД'}:k==='standard'?{mode:'choice',choices:[{key:'А',text:'Ананас'},{key:'Б',text:'Банан'}]}:{mode:'free_text'},service:{},media:{}}
 const r={id:k,mechanic:k,settings:{stakesValues:[0,1,2,3,4,5]},questions:[q],timer_seconds:80}
 const d=['melody_duel','maze'].includes(k)
 const g=d?previewGameState({id:'sim'},r,0,0,'answering'):{...gs,timer_started_at:new Date().toISOString(),melody:{}}
 const t=d?previewTeams().find(t=>t.id===(g.melody.duel?.order[0]??'pv-1')):team
 if(k==='race')g.melody.race={stage:'betting'}
 if(k==='spy')g.melody.spy={...spyState(g,r),phase:'talk',deadline:Date.now()+60000}
 if(k==='wager')g.melody.wagers={0:{game:'g',round:0,order:['a'],phase:'answer',removed:[],deadline:Date.now()+60000}}
 if(k==='melody')g.melody={stage:'answering',order:['a'],turn:0,key:'0-1',deadline:new Date(Date.now()+30000).toISOString()}
 if(k==='four_pics')g.melody.rv={phase:1,startedAt:new Date().toISOString(),phaseSec:60,qid:'fruit'}
 const Page=({race:RacePlayer,blitz:BlitzPlayer,jeopardy:JeopardyPlayer,anagram:AnagramPlayer,spy:SpyPlayer,maze:MazePlayer,melody_duel:DuelPlayer,wager:WagerPhone,melody:MelodyPlayer,four_pics:RevealPlayer})[k]||AnswerForm
 root.render(<div className="theme-ny_book" style={{minHeight:'100vh',background:'#fbefda'}}><Page key={k} team={t} round={r} gameState={g} gs={g} roundLabel="3"/></div>)
}
