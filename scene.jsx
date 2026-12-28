import React from "react"
import {createRoot} from "react-dom/client"
import "./src/styles/global.css"
import {Puzzle} from "./src/theatre/puzzles"
import "./scene.css"
const q={id:'q',question_text:'Перед вами названия фильмов человека паука с Томом Холландом. Требуется составить корректный порядок выхода фильмов, начиная от самого раннего.',media:{},service:{},answer:{mode:'order',choices:['Новый день','Нет пути домой','Возвращение домой','Вдали от дома'].map((text,i)=>({key:'АБВГ'[i],text})),correct_order:"ВГБА"}}
const round={mechanic:'stakes_free',title_lines:['КИНО, СЕРИАЛЫ, МУЛЬТИКИ'],questions:Array(6).fill(q),timer_seconds:30}
createRoot(document.querySelector('#root')).render(<div className="theme-theatre" style={{width:'100vw',height:'100vh'}}><Puzzle q={q} round={round} step={0} open={false} imgs={[]} seconds={30}/></div>)