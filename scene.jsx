import React from "react"
import {createRoot} from "react-dom/client"
import "./src/styles/global.css"
import {QuestionPreview} from './src/pages/editor/QuestionPreview'

const q={id:'q',question_text:'Перед вами названия фильмов человека паука с Томом Холландом. Требуется составить корректный порядок выхода фильмов, начиная от самого раннего.',media:{},service:{},answer:{mode:'order',choices:['Новый день','Нет пути домой','Возвращение домой','Вдали от дома'].map((text,i)=>({key:'АБВГ'[i],text})),correct_order:"ВГБА"}}
const round={mechanic:'stakes_free',title_lines:['КИНО, СЕРИАЛЫ, МУЛЬТИКИ'],questions:Array(6).fill(q),timer_seconds:30}
round.id='r';round.position=0;round.settings={};round.rules=[]
const pack={id:'p',theme:'theatre',rounds:[round],settings:{play_mode:'phones'}}
createRoot(document.querySelector('#root')).render(<QuestionPreview pack={pack} round={round} qIndex={0} canEdit onClose={()=>{}}/>)