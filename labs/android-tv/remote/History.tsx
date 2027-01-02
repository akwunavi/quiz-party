import { useEffect, useState } from 'react'

type Team = {name:string; answers:number[]; grades:number[]; points:number[]; score:number}
type Game = {schema?:number;counted?:boolean[];id:string; ended:number; title:string; revision:number; count:number; teams:Team[]; damaged?:boolean}
type Page = {count:number; bytes:number; offset:number; games:Game[]; active:string}
export type ReadHistory = (offset:number,signal:AbortSignal)=>Promise<Page>

function csv(game:Game) {
  const quote=(value:string|number)=>{
    let str=String(value)
    // Keep team names literal in spreadsheets, including leading formulas.
    if (/^[\s\uFEFF]*[=+@-]/.test(str)) str="'"+str
    return '"'+str.replace(/"/g,'""')+'"'
  }
  if (game.schema===2) {
    const rows:(string|number)[][]=[['Команда','Раунд','В зачёт','Баллы','Итого']]
    for(const team of game.teams)team.points.forEach((value,i)=>{
      rows.push([team.name,i+1,game.counted?.[i]?'Да':'Нет',value,team.score])
    })
    return '\uFEFF'+rows.map(row=>row.map(quote).join(';')).join('\r\n')+'\r\n'
  }
  const lines:(string|number)[][]=[['Команда','Вопрос','Ответ','Ручная оценка','Баллы','Итого']]
  for(const team of game.teams) team.answers.forEach((value,i)=>{
    const grade=team.grades[i]
    lines.push([team.name,i+1,'АБВГ'[value]||'',grade===-1?'':grade,team.points[i],team.score])
  })
  return '\uFEFF'+lines.map(row=>row.map(quote).join(';')).join('\r\n')+'\r\n'
}

function download(game:Game,format:'csv'|'json') {
  const data=format==='csv'?csv(game):JSON.stringify(game)
  const type=format==='csv'?'text/csv;charset=utf-8':'application/json'
  const link=document.createElement('a')
  link.download='quiz-'+game.id+'.'+format
  link.href=URL.createObjectURL(new Blob([data],{type}))
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}

export function History({read}:{read:ReadHistory}) {
  const [offset,setOffset]=useState(0)
  const [attempt,retry]=useState(0)
  const [page,setPage]=useState<Page|null>(null)
  const [error,setError]=useState(false)
  useEffect(()=>{
    const request=new AbortController()
    let alive=true
    const limit=setTimeout(()=>request.abort(),6000)
    setError(false)
    setPage(null)
    read(offset, request.signal).then(p=>{if(alive)setPage(p)})
      .catch(()=>{if(alive)setError(true)})
      .finally(()=>clearTimeout(limit))
    return ()=>{alive=false;clearTimeout(limit);request.abort()}
    // read is rebound on every background poll, never re-fetch on a timer.
  },[offset,attempt])
  if(error) return <button className="adm-btn" onClick={()=>retry(attempt+1)}>Загрузить ещё раз</button>
  if(!page) return <p role="status">Загружаем итоги…</p>
  if(!page.count) return <p>Здесь появятся итоги завершённых игр.</p>
  return <>
    <small>История на ТВ · игр {page.count} · {Math.ceil(page.bytes/1024)} КБ данных</small>
    <small>При удалении приложения местная история пропадёт. Сохрани файл или передай итоги через «Пакеты».</small>
    {page.games.map(game=>game.damaged
      ? <p key={game.id}>Не удалось прочитать запись</p>
      : <section className="adm-box" key={game.id} data-result={game.id}>
          <strong>{game.title}</strong>
          <small>{new Date(game.ended).toLocaleString('ru-RU')} · редакция {game.revision}</small>
          {[...game.teams].sort((a,b)=>b.score-a.score).map(team=>
            <div className="tv-score" key={team.name}><b>{team.name}</b><strong>{team.score}</strong></div>)}
          <div className="adm-row-btns">
            <button className="adm-btn" onClick={()=>download(game,'csv')}>Скачать CSV</button>
            <button className="adm-btn" onClick={()=>download(game,'json')}>JSON</button>
          </div>
        </section>)}
    {offset>0 && <button className="adm-btn" onClick={()=>setOffset(Math.max(0,offset-10))}>Новее</button>}
    {offset+page.games.length<page.count && <button className="adm-btn" onClick={()=>setOffset(offset+page.games.length)}>Раньше</button>}
  </>
}
