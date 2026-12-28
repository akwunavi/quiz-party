import React from "react"
import {createRoot} from "react-dom/client"
import "./src/styles/global.css"
import {QuestionPreview} from './src/pages/editor/QuestionPreview'

const q={id:'q',question_text:'Перед вами названия фильмов человека паука с Томом Холландом. Требуется составить корректный порядок выхода фильмов, начиная от самого раннего.',media:{},service:{},answer:{mode:'order',choices:['Новый день','Нет пути домой','Возвращение домой','Вдали от дома'].map((text,i)=>({key:'АБВГ'[i],text})),correct_order:"ВГБА"}}
const round={mechanic:'stakes_free',title_lines:['КИНО, СЕРИАЛЫ, МУЛЬТИКИ'],questions:Array(6).fill(q),timer_seconds:30}
round.id='r';round.position=0;round.settings={};round.rules=[]
const pack={id:'p',theme:'theatre',rounds:[round],settings:{play_mode:'phones'}}
import { Puzzle } from './src/theatre/puzzles'
import { Prompt } from './src/theatre/Question'
import { Stage } from './src/theatre/Stage'
const root=createRoot(document.querySelector('#root'))
window.draw=(mode,shown,long,teams=false)=>{
 const data=mode==='choice'?{...q,answer:{...q.answer,mode,correct_choice:'В',display:'Возвращение домой'}}:q
 const test=long?{...data,answer:{...data.answer,choices:data.answer.choices.map(c=>({...c,text:c.text+' — дополнительное длинное название'}))}}:data
 const entries=teams?Array.from({length:5},(_,i)=>({name:'Команда '+i,text:'В',ok:true})):undefined
 root.render(<div className="theme-theatre" style={{width:'100vw',height:'100vh'}}>{mode==='editor'?<QuestionPreview pack={pack} round={round} qIndex={0} canEdit onClose={()=>{}}/>:mode==='order'?<Puzzle q={test} round={round} step={0} open={shown} imgs={[]} seconds={30}/>:<Stage title={round.title_lines[0]} label="Вопрос 1 из 6" seconds={30} total={30}><Prompt q={test} shown={shown} entries={entries}/></Stage>}</div>)
}
window.draw('order',false,false)
