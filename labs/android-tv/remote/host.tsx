import { render } from 'preact'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Dock, MainButton } from '../../../src/pages/admin/Dock'
import { AdmOverlay } from '../../../src/pages/admin/AdmOverlay'
import { RemoteDock, RemoteHead, RemoteLobby, RemoteNav, RemotePauseButton,
  RemotePauseScreen, RemoteQuestion, RemoteReplies } from '../../../src/pages/admin/RemoteParts'
import { SecretAnswer } from '../../../src/components/SecretAnswer'
import { useHideAnswers } from '../../../src/hooks/useHideAnswers'
import { copyText } from '../../../src/lib/clipboard'
import { History, type ReadHistory } from './History'
import './host.css'

type Team = {name:string; done:boolean; choice:number; score:number; grade:number; correct:boolean}
type Screen = {
  phase:'lobby'|'round_intro'|'question'|'closed'|'loading'|'reveal'|'final'
  preview: { text:string; answer:string; revealed:boolean }[]
  teamStatus:Team[]; rows?:Team[]; index:number; total:number; rev:number; count:number
  seconds:number; activeSeconds:number; volume:number; ms?:number; paused?:boolean; pairing:boolean
  received:number; failed?:boolean; recovering?:boolean; packId:string; packTitle:string
  moving?:string; expires?:number; hidden?:boolean
  online:boolean; link?:string; qr?:string[]; joinLink?:string; turn?:string; options?:string[]
}
type Send = (action:string, fields?:Record<string,number|string>) => void
type Props = {history:ReadHistory; s: Screen; send: Send; packets:()=>void; paintQr:(s:Screen, canvas:HTMLCanvasElement)=>void}
const phases = {lobby:'Лобби',round_intro:'Правила',question:'Вопрос',loading:'Вопрос',closed:'Вопрос',reveal:'Разбор',final:'Финал'}
const letters = 'АБВГ'

function Clock({s,send}:Pick<Props,'s'|'send'>) {
  const [seconds,set] = useState(String(s.seconds))
  const n = Number(seconds)
  const left = s.ms || 0
  return <>
    {s.phase === 'question' && <section aria-label="Таймер">
      <div className="adm-row-btns tv-clock">
        <button className="adm-btn" disabled={left <= 8000} onClick={()=>send('shift',{delta:-5})}>−5 с</button>
        <strong>{Math.ceil(left/1000)} с</strong>
        <button className="adm-btn" disabled={left<=3000 || left+5000>s.activeSeconds*1000} onClick={()=>send('shift',{delta:5})}>+5 с</button>
      </div>
    </section>}
    <small>В секундах, кроме отмеченных полей. Только для этой игры. Новый отсчёт начнётся с выбранным временем.</small>
    <div className="tv-timing">
      <label htmlFor="timer_seconds">На вопрос<br/><small>10–180</small></label>
      <button className="adm-btn" aria-label="Уменьшить — На вопрос" disabled={n<=10} onClick={()=>set(String(n-1))}>−</button>
      <input id="timer_seconds" inputMode="numeric" value={seconds} onInput={e=>{
        if (/^\d{0,3}$/.test(e.currentTarget.value)) set(e.currentTarget.value)
      }}/>
      <button className="adm-btn" aria-label="Увеличить — На вопрос" disabled={n>=180} onClick={()=>set(String(Math.max(n+1,10)))}>+</button>
    </div>
    <button className="adm-btn primary" disabled={!Number.isInteger(n)||n<10||n>180}
      onClick={()=>send('timing',{seconds:n})}>Применить</button>
  </>
}

function Sound({s,send,before}:Pick<Props,'s'|'send'> & {before:number}) {
  const range = useRef<HTMLInputElement>(null)
  const [volume,setVolume] = useState(s.volume)
  useLayoutEffect(()=>{
    const input=range.current!
    const submit=()=>{ if (+input.value !== s.volume) send('volume',{value:+input.value}) }
    input.addEventListener('change',submit)
    return ()=>input.removeEventListener('change',submit)
  },[s.volume,send])
  useEffect(()=>setVolume(s.volume),[s.volume])
  return <>
    <label htmlFor="volume">Громкость медиа · {volume}%</label>
    <input ref={range} id="volume" type="range" min="0" max="100" step="1" value={volume} onInput={e=>setVolume(Number(e.currentTarget.value))}/>
    <button className="adm-btn" onClick={()=>send('volume',{value:s.volume?0:before})}>
      {s.volume ? 'Приглушить медиа' : 'Вернуть звук медиа'}
    </button>
    <div className="adm-dim">Звук аудио и видео текущего раунда.</div>
  </>
}

function Teams({s,send}:Pick<Props,'s'|'send'>) {
  return <>
    <strong>Команды · {s.count}</strong>
    {!s.count && <span className="adm-dim">Ждём подключения игроков</span>}
    {s.teamStatus.map(t=><section className="adm-box" key={t.name}>
      <div className="tv-score"><b>{t.name}</b><strong>{t.score}</strong></div>
      {s.phase!=='final' && <button className="adm-link" data-transfer={t.name}
        onClick={()=>send('transfer',{name:t.name})}>Сменить телефон</button>}
      {s.options && <p>{t.done ? letters[t.choice]+' · '+s.options[t.choice] : 'Нет ответа'}</p>}
      {s.phase === 'reveal' && t.done && <div className="adm-row-btns">
        <button className={'adm-btn adm-grade ok'+(t.correct?' on':'')} aria-pressed={t.correct} onClick={()=>send('grade',{index:s.index,name:t.name,value:1})}>Верно</button>
        <button className={'adm-btn adm-grade no'+(!t.correct?' on':'')} aria-pressed={!t.correct} onClick={()=>send('grade',{index:s.index,name:t.name,value:0})}>Неверно</button>
        {t.grade>=0 && <button className="adm-btn" onClick={()=>send('grade',{index:s.index,name:t.name,value:-1})}>Авто</button>}
      </div>}
    </section>)}
  </>
}

function Host({s,send,packets,paintQr,history}:Props) {
  const transfer = useRef<HTMLCanvasElement>(null)
  const before = useRef(s.volume || 100)
  useLayoutEffect(()=>{if(s.volume) before.current=s.volume},[s.volume])
  useLayoutEffect(()=>{
    if (transfer.current && s.qr) paintQr(s,transfer.current)
  },[s.link,paintQr])
  useLayoutEffect(()=>window.scrollTo(0,0),[s.packId,s.index,s.phase,s.pairing,s.paused])
  const [dock,setDock]=useState<HTMLDivElement|null>(null)
  const [panel,setPanel]=useState('')
  const [preview,setPreview]=useState(0)
  const [blue,setBlue]=useState(()=>localStorage.getItem('qp-remote-color')==='blue')
  const [hide, setHide]=useHideAnswers()
  const [copied,setCopied]=useState('')
  const [manualLink,showLink]=useState(false)
  const lobby=s.phase==='lobby', intro=s.phase==='round_intro', final=s.phase==='final'
  const reveal=s.phase==='reveal', waiting=s.phase==='loading'
  const visible=!lobby&&!intro&&!final
  const onQuestion=s.phase==='question'||s.phase==='closed'
  const item=s.preview[preview]
  const current=s.preview[s.index]
  const close=()=>setPanel('')
  const overview=(index:number)=>{setPreview(index);setPanel('Ход игры')}
  const advance=()=>{
    if (onQuestion||waiting) return send('close')
    if (reveal && s.index+1===s.total) {
      const remaining=s.preview.filter(q=>!q.revealed).length
      if (remaining && !confirm('Остались вопросы без разбора ('+remaining+'). Все принятые ответы войдут в итог. Завершить игру?')) return
    }
    send('next')
  }
  const confirmRound=()=>{
    if (confirm('Начать раунд «'+s.packTitle+'» на проекторе? Текущий показ прервётся.')) {
      close()
      send('intro')
    }
  }
  useEffect(()=>{
    if (!copied) return
    const id=setTimeout(()=>setCopied(''),2000)
    return ()=>clearTimeout(id)
  },[copied])
  useLayoutEffect(()=>{close();showLink(false)},[s.packId,s.pairing,s.paused,s.index,s.moving])
  useEffect(()=>{
    const resize=()=>document.documentElement.style.setProperty('--remote-height',(window.visualViewport?.height||innerHeight)+'px')
    resize()
    window.visualViewport?.addEventListener('resize',resize)
    return ()=>window.visualViewport?.removeEventListener('resize',resize)
  },[])
  const replies=<RemoteReplies tv teams={s.teamStatus.map(t=>({...t,id:t.name})).sort((a,b)=>a.name.localeCompare(b.name))}/>
  const change=<button id="change-host" className="adm-link" onClick={()=>{
    if(confirm('Показать QR-код на этом телефоне? После подключения нового ведущего этот пульт отключится.')) {
      close()
      send('reconnect')
    }
  }}>Сменить ведущего</button>
  if(s.moving) return <div className="adm-root remote">
    <div className="adm-pad">
      <div className="remote-guide"><strong>{s.moving}</strong>
        <span>Покажи QR-код только капитану. После входа старый телефон отключится.</span></div>
      <canvas ref={transfer} id="qr" aria-label="QR-код для смены телефона команды"/>
      <p>Осталось {s.expires} с</p>
      <button id="cancel-team" className="adm-btn" onClick={()=>send('cancelTransfer')}>Отмена</button>
      {s.phase==='question' && !s.paused && <RemotePauseButton tv onClick={()=>send('pause')}/>}
    </div>
  </div>
  if(s.pairing) return <div className="adm-root remote">
    <div className="adm-pad">
      <div className="remote-guide"><strong>Пульт ведущего</strong><span>{s.qr?'Покажите этот код только новому ведущему.':'Отсканируйте QR-код на ТВ с нового телефона.'}</span></div>
      {s.qr && <canvas ref={transfer} id="qr" aria-label="QR-код нового ведущего"/>}
      <button id="cancel-host" className="adm-btn primary" onClick={()=>send('cancelPair')}>Отмена</button>
    </div>
  </div>
  const retry=<button id="retry" className="adm-btn primary" onClick={()=>send('retry')}>Повторить загрузку</button>
  if (s.hidden) return <RemotePauseScreen admin><p role="status">Верни игру на экран ТВ</p></RemotePauseScreen>
  if (s.paused && panel==='Команды') return <div className="cyber adm-root remote">
    <AdmOverlay title="Команды" onClose={close}><Teams s={s} send={send}/></AdmOverlay>
  </div>
  if (s.paused) return <RemotePauseScreen admin>
    {s.failed && <div role="alert">Не удалось открыть медиа</div>}
    <div>Ответили <span id="received">{s.received}</span> / {s.count}</div>
    {s.failed ? retry : s.recovering ? <p role="status">Загружаем вопрос…</p> :
      <RemotePauseButton tv paused onClick={()=>send('resume')}/>}
    {s.failed && <button className="adm-btn" id="close" onClick={()=>send('close')}>Показать ответ</button>}
    <button id="paused-teams" className="adm-link" onClick={()=>setPanel('Команды')}>Команды · {s.count}</button>
    {change}
  </RemotePauseScreen>
  const connections=<>
    <div className="remote-connect">
      {lobby && <button id="library" className="adm-link" onClick={()=>{close();packets()}}>Пакеты</button>}
      {lobby && s.joinLink && <button className="adm-link" onClick={()=>{
        void copyText(s.joinLink!).then(ok=>ok?setCopied('✓ СКОПИРОВАНО'):showLink(true))
      }}>{copied || 'Ссылка игрокам'}</button>}
    </div>
    {manualLink && s.joinLink && <input readOnly aria-label="Ссылка игрокам" value={s.joinLink} onFocus={e=>e.currentTarget.select()}/>}
  </>
  return <Dock.Provider value={dock}>
    <div className={'cyber adm-root remote'+(blue?' indigo':'')}>
      <RemoteHead tv rev={s.rev} count={s.count} phase={phases[s.phase]+(visible?' · '+(s.index+1)+' из '+s.total:'')}
        title={lobby||final?s.packTitle:'Р1 · '+s.packTitle}
        badge={<small className="link-badge">{s.online?'ТВ · онлайн':'ТВ'}</small>} onTeams={()=>setPanel('Команды')}/>
      {lobby && <RemoteLobby tv count={s.count} connections={connections} roster={s.teamStatus.map(t=>t.name)}
        onTeams={()=>setPanel('Команды')} onStart={()=>send('intro')} disabled={!s.count}
        onRounds={()=>setPanel('Выбрать раунд')}/>}
      {final && <div className="adm-pad">
        <h1 className="adm-h1">Итоги игры</h1>
        <table className="adm-score-table" id="final"><tbody>
          {s.rows?.map(t=><tr data-name={t.name} key={t.name}><td>{t.name}</td><td className="score">{t.score}</td></tr>)}
        </tbody></table>
        <button id="results" className="adm-btn" onClick={()=>setPanel('История игр')}>История игр</button>
        <MainButton id="again" className="adm-btn primary" onClick={()=>{
          if(confirm('Начать заново? Итоги останутся на этом ТВ и будут доступны следующему ведущему.')) send('again')
        }}>Новая игра</MainButton>
      </div>}
      {!lobby&&!final&&<div className="adm-flex"><div className="adm-main">
        <div className="adm-mid">
          {intro ? <div className="adm-centered"><div className="adm-h1">{s.packTitle}</div>
            <div className="adm-dim">Вопросов · {s.total}</div></div> :
            <><RemoteQuestion index={s.index} total={s.total} text={current.text} answer={
              <SecretAnswer revealed={reveal} resetKey={s.packId+'/'+s.index}><b>{current.answer}</b></SecretAnswer>}/>
            {waiting ? <div role="status">{s.failed?'Не удалось открыть медиа':'Загружаем вопрос…'}</div> : replies}
            {reveal && <button className="adm-btn" onClick={()=>setPanel('Команды')}>Команды · {s.count}</button>}
            </>}
        </div>
        <div className="adm-footer">
          {waiting && s.failed && retry}
          <RemoteNav tv onBack={intro?undefined:()=>send('back')} onRepeat={onQuestion?()=>send('repeat'):undefined}
            disabled={waiting&&!s.failed} reveal={onQuestion||waiting}
            onAdvance={advance}/>
        </div>
      </div></div>}
      <RemoteDock setDock={setDock} onOverview={()=>overview(visible?s.index:-1)}
        onTime={final?undefined:()=>setPanel('Время')} onSound={()=>setPanel('Звук')} onMore={()=>setPanel('Управление')}
        seconds={onQuestion?<span id="time">{Math.ceil((s.ms||0)/1000)} с</span>:null}
        pause={s.phase==='question'?<RemotePauseButton tv onClick={()=>send('pause')}/>:null}
        onPrevious={visible&&s.index>0?()=>overview(s.index-1):undefined}
        onNext={visible&&s.index+1<s.total?()=>overview(s.index+1):undefined}/>
      {panel&&<AdmOverlay key={panel} title={panel} onClose={close}>
        {panel==='Команды'&&<Teams s={s} send={send}/>}
        {panel==='История игр'&&<History read={history}/>}
        {panel==='Время'&&<Clock s={s} send={(op,fields)=>{send(op,fields);if(op==='timing')close()}}/>}
        {panel==='Звук'&&<Sound s={s} send={send} before={before.current}/>}
        {panel==='Управление'&&<>
          {!final && <button className="adm-btn" onClick={()=>setPanel('Выбрать раунд')}>Выбрать раунд</button>}
          {!final && <button className="adm-btn" onClick={()=>setPanel('Время')}>Время по раундам</button>}
          {(lobby||final) && <button className="adm-btn" onClick={()=>setPanel('История игр')}>История игр</button>}
          <div className="remote-section">Экран и подключение</div>
          {lobby && <button className="adm-link" onClick={()=>{close();packets()}}>Пакеты</button>}
          {change}
          <div className="remote-links">
            <button type="button" className={'adm-link adm-eye'+(hide?' on':'')} aria-pressed={hide} onClick={()=>setHide(!hide)}>
              {hide?'Показать ответы':'Скрыть ответы'}
            </button>
          </div>
          <details className="remote-group">
            <summary>Оформление пульта</summary>
            <div className="adm-two">{['Графит','Индиго'].map((name,i)=>
              <button key={name} aria-pressed={blue===!!i} className={'adm-btn'+(blue===!!i?' primary':'')}
                onClick={()=>{setBlue(!!i);localStorage.setItem('qp-remote-color',i?'blue':'gray')}}>{name}</button>)}</div>
          </details>
        </>}
        {panel==='Выбрать раунд'&&<>
          <div className="adm-dim">После подтверждения раунд откроется на проекторе с самого начала.</div>
          <button className="adm-round active" disabled={!s.count} onClick={confirmRound}>Р1 {s.packTitle}</button>
        </>}
        {panel==='Ход игры'&&<>
          <div className="adm-dim">Просмотр на телефоне · в эфире {phases[s.phase]} · Р1</div>
          <div className="adm-box"><b>{s.packTitle}</b>
            {item && <><p>{item.text}</p>
              <SecretAnswer revealed={false} resetKey={'preview'+preview}>{item.answer}</SecretAnswer></>}
            <div className="remote-numbers">{s.preview.map((_,i)=>
              <button className={'adm-btn'+(i===preview?' primary':'')} key={i} onClick={()=>overview(i)}>{i+1}</button>)}</div>
            {item && (onQuestion||reveal||intro) && (intro||s.index!==preview) &&
              <button className="adm-btn" onClick={()=>{
                const q='Перейти к вопросу '+(preview+1)
                if(confirm(q+(item.revealed?'? Ответ уже показан.':' и запустить его заново?'))){
                  close();send('jump',{index:preview})
                }
              }}>Перейти к вопросу {preview+1}</button>}
            {!final&&<button className="adm-btn" disabled={!s.count} onClick={confirmRound}>К началу раунда</button>}
          </div>
          <button className="adm-btn" onClick={()=>overview(-1)}>● Р1 · {s.packTitle}</button>
        </>}
      </AdmOverlay>}
    </div>
  </Dock.Provider>
}

declare global {
  interface Window {
    tvRemote: (root: HTMLElement, props: Props | null) => void
  }
}
window.tvRemote = (root, props) => render(props ? <Host {...props}/> : null, root)
