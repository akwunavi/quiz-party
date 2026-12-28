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
import {BookFinale} from './src/ny/book/BookFinale'
import {buildFinalePlan} from './src/lib/finalePlan'
window.draw=(n,m)=>{
 const teams=Array.from({length:n},(_,i)=>({id:String(i),name:names[i]||'Команда '+i,color:'red'}))
 const teamIds=teams.map(t=>t.id)
 const rounds=Array.from({length:m},(_,i)=>({scored:true,board:false,num:String(i+1),title:'Р'+(i+1)}))
 const roundScores=new Map(teamIds.map((id,i)=>[id,rounds.map((_,j)=>[5,4.5,21,1,-14,12.5,-11.5,30,7,9][j]-i)]))
 const ranked=teamIds.map((id,i)=>({id,place:i+1,total:roundScores.get(id).reduce((a,b)=>a+b)}))
 const plan=buildFinalePlan({teamIds,rounds,roundScores,ranked})
 root.render(<div className="theme-ny_book" style={{width:'100vw',height:'100vh',background:'#fbefda','--u':'min(100vw / 1920, 100vh / 1080)'}}><BookFinale plan={plan} teams={teams} step={plan.steps.length-1} onDone={()=>{}} /></div>)
}