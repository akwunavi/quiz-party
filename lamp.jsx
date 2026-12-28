import React from 'react'
import {createRoot} from 'react-dom/client'
import './src/styles/global.css'
import {MelodyBoard} from './src/pages/rounds/MelodyRound'
import {Board} from './src/theatre/boards/Board'
import {Stage} from './src/theatre/Stage'
const root=createRoot(document.querySelector('#root'))
const names=['Альтернатива современная','Школьная дискотека','Альтернатива 2000-х','Числа в названии','Дуэты']
window.picks=[]
window.draw=(stage='idle',sizes=[5,5,5,5,5],played=[],key='3-3',paper=false,ms=5000)=>{
 const themes=sizes.map((n,i)=>({name:names[i]??'Длинное имя темы для тестирования переносов',tracks:Array.from({length:n},()=>({audio:'',correct:'fixture'}))}))
 const pack={id:'mock',theme:'theatre',settings:{play_mode:paper?'paper':'phones'}}
 const round={id:'m',pack_id:'mock',mechanic:'melody',settings:{themes,spinSec:5,trackSec:30},title_lines:['Угадай мелодию'],questions:[],position:0}
 const gameState={game_id:'preview',round_number:0,phase:'question',melody:{stage,key,played,spinMs:5000,deadline:new Date(Date.now()+ms).toISOString()}}
 if(['board','jp','manual'].includes(stage)){
   const labels=themes.map(t=>({...t,labels:t.tracks.map((_,i)=>i+1)}))
   root.render(<Stage title="Угадай мелодию" label="Рулетка"><Board themes={labels} played={played} starOf={()=>2} jp={stage==='jp'} pick={(id,i)=>picks.push([id,i])} hot={stage==='manual'?undefined:key} landed={true}/></Stage>)
 }else root.render(<MelodyBoard pack={pack} round={round} gameState={gameState} preview={{teams:[],answers:[]}}/>)
}
window.draw()