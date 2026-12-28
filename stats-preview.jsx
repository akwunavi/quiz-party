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