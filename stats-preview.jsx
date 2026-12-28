import React from "react"
import {createRoot} from "react-dom/client"
import "./src/styles/global.css"
import {QuestionReport} from "./src/pages/editor/QuestionReport"
import {Group} from "./src/pages/editor/EdUi"
const teams=["Пультики","Изподвыподверта","Лимоны","Четвёртая команда с очень очень длинным названием","Пятый элемент"].map((name,i)=>({name,id:"t"+i,game_id:"one"}))
const rounds=["Разминка","Шесть букв","Три попытки","Финал"].map((name,i)=>({title_lines:[name],mechanic:"standard",settings:{pointsPerQuestion:i+1},questions:[{id:"s"+i,question_text:"Какой город называют Северной Венецией?",answer:{mode:"free_text",correct:"Петербург"}}]}))
const answers=rounds.flatMap((r,i)=>teams.map((t,j)=>({team_id:t.id,round_number:i,game_id:"one",is_correct:(i+j)%3===0,answer_text:"Венеция",question_ref:"q-s"+i,created_at:"2026-01-01T10:00:10Z"})))
const shownAt=new Map(rounds.map((_,i)=>["one::q-s"+i,"2026-01-01T10:00:00Z"]))
const ratings=answers.map((a,i)=>({...a,rating:1+i%10}))
createRoot(document.querySelector("#root")).render(<div className="cyber" style={{minHeight:"100vh"}}><div className="ed-page"><div className="ed-pack"><div className="ed-main"><Group title="Выгрузка"><QuestionReport pack={{name:"Наш квиз 10",rounds}} data={{teams,answers,shownAt,ratings,ids:["one"],plays:[]}} /></Group></div></div></div></div>)