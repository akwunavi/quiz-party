import { reviewRound } from '../lib/wager'
import { FinalePanel } from './admin/FinalePanel'
import { AdmOverlay } from './admin/AdmOverlay'
import { ResultsPanel } from './admin/ResultsPanel'
import { usePackLoad } from '../hooks/useActivePack'
import { RemoteTiming } from './RemoteTiming'
import { RemoteClock, RemoteSeconds } from './RemoteClock'
import { RemoteAudio } from './RemoteAudio'
import { Dock, MainButton, SymbolIcon } from './admin/Dock'
import { GamePause, PauseButton } from './GamePause'
import { getRoomId } from '../lib/room'
import { copyText } from '../lib/clipboard'
import { Hint, useHint } from '../components/Hint'
import { LinkBadge } from '../components/LinkBadge'
import { RoomPicker } from './RoomPicker'
import { useContext, useEffect, useState } from 'react'
import { HostOwner } from '../lib/hostOwner'
import { OwnerHealth } from '../components/OwnerHealth'
import { useGameState } from '../hooks/useGameState'
import { useTeams } from '../hooks/useTeams'
import { useAnswers } from '../hooks/useAnswers'
import { displayRoundNumber } from '../lib/packLoader'
import { gotoRound, slideForRound, gotoQuestion, startGame } from '../lib/gameActions'
import { runHostAction } from '../lib/actionStatus'
import { exactScreen } from '../lib/navGuard'
import { usePackOffline } from '../hooks/usePackOffline'
import { VoiceStatusLine } from '../components/VoiceStatusLine'
import { TeamName } from '../components/TeamName'
import { SecretAnswer } from '../components/SecretAnswer'
import { useHideAnswers } from '../hooks/useHideAnswers'
import { correctOf } from './admin/correctOf'
import { RoundView } from './admin/RoundView'
import { useTeamDraw, TeamRandomizer } from './admin/TeamRandomizer'
import { RoundPicker, PackPicker } from './admin/PackPicker'
import { CountingPanel } from './admin/CountingPanel'
import { ServiceDrawer } from './admin/ServiceDrawer'
import { InfoSlidesButtons } from './admin/InfoSlidesButtons'
import './admin/remote.css'

// ═══ Админка (телефон ведущего) — перенос структуры старого AdminPage ═══
// ВЕДУЩИЙ: шапка со ссылками → строка статуса → экран по фазе →
// нижняя панель управления (назад/дальше, смена раунда, рандомайзер, сброс).

export function AdminPage() {
  const ownerId = useContext(HostOwner)
  const { gameState, loading: gsLoading, roomId } = useGameState()
  const { pack, error: packError, retryNow } = usePackLoad(gameState, 'host')
  const [dock,setDock]=useState<HTMLDivElement|null>(null)
  const [blue,setBlue]=useState(()=>localStorage.getItem('qp-remote-color')==='blue')
  const [panel,setPanel]=useState('')
  const [preview,setPreview]=useState({r:0,q:-1})
  const close=()=>setPanel('')
  useEffect(()=>{
    window.scrollTo(0,0)
    setPanel(prev=>(gameState?.paused_at || ['Ход игры','Управление','Выбрать раунд'].includes(prev)) ? '' : prev)
  },[gameState?.pack_id,gameState?.phase,gameState?.round_number,gameState?.question_index,gameState?.paused_at])
  useEffect(()=>{
    const vv=window.visualViewport
    const resize=()=>document.documentElement.style.setProperty('--remote-height', (vv?.height??innerHeight)+'px')
    resize()
    vv?.addEventListener('resize',resize)
    return ()=>vv?.removeEventListener('resize',resize)
  },[])
  const teams = useTeams(gameState?.game_id ?? null)
  const answers = useAnswers(gameState?.game_id ?? null, gameState?.round_number)
  const [linkCopied, setLinkCopied] = useState<string | null>(null)
  const linkHint = useHint()
  const draw = useTeamDraw(gameState?.game_id)

  // Офлайн-предзагрузка пакета (шаг 5 плана, Part A) — как и usePreloadNext
  // на проекторе, хук стоит ДО ранних return: иначе число хуков между
  // рендерами меняется и React #310.
  const offline = usePackOffline(pack)
  // Флаг «скрыть ответы» (10.112) — тоже до ранних return (React #310)
  const [hideOn, setHideOn] = useHideAnswers()

  if (!gsLoading && !roomId) return <RoomPicker route="/admin" />
  if (!gameState) return <div className="cyber adm-center">// ЗАГРУЗКА…</div>
  if (gameState.paused_at) return <GamePause admin={gameState} />
  const canPause = gameState.paused_at === null && !!gameState.pack_id && gameState.phase !== 'lobby'

  const round = pack?.rounds[gameState.round_number]
  const phase = gameState.phase

  const rn=gameState.round_number
  const idx=gameState.question_index
  const phaseName: Record<string,string>={lobby:'Лобби',round_intro:'Правила',question:'Вопрос',answer_time:'Сбор ответов',show_answers:'Разбор',finale:'Финал',counting:'Подсчёт',info:'Объявление',recap:'Повтор',scoreboard:'Табло',break:'Перерыв',intro:'Заставка'}
  const visible=(phase==='question'||phase==='show_answers') && round?.questions[idx] && !['blitz','sprint','jeopardy','melody','maze','wager','spy','melody_duel','race'].includes(round.mechanic)
  const focus=pack?.rounds[preview.r]
  const item=(phase==='show_answers' && preview.r===rn?focus?.questions.filter(q=>!q.hidden):focus?.questions)?.[preview.q]
  const previewAt=(r:number,q:number)=>{setPreview({r,q});setPanel('Ход игры')}
  const canStartRound=(i:number)=>!!pack?.rounds[i] &&
    !(pack.settings?.play_mode==='paper' && ['melody','jeopardy'].includes(pack.rounds[i].mechanic))
  const confirmRound=(i:number)=>{
    if (!pack || !canStartRound(i)) return
    const title=pack.rounds[i].title_lines.join(' ')
    if (!confirm('Начать раунд «' + title + '» на проекторе? Текущий показ прервётся.')) return
    close()
    runHostAction('переход к раунду',()=>gotoRound(i,
      slideForRound(pack.settings?.info_slides,i)??undefined,exactScreen(gameState)))
  }
  const browse=(dir:number)=>{
    const target=idx+dir
    if(visible && round?.questions[target])previewAt(rn,target)
    else previewAt(Math.min(Math.max(0,rn+dir),(pack?.rounds.length??1)-1),-1)
  }
  const connections = <div className="remote-connect">
          <a className="adm-link" href="./" target="_blank" rel="noreferrer">Проектор</a>
          <button className={`adm-link${linkCopied ? ' ok' : ''}`} onClick={() => {
            const url = `${location.origin}${location.pathname}#/player?room=${getRoomId() ?? ''}`
            // Тихое копирование раньше не давало отклика: нажал — и не видно,
            // сработало ли. При недоступном clipboard и недоступном фолбэке
            // (некоторые webview, http без TLS) показываем саму ссылку через
            // подсказку — скопировать руками всё равно можно, а молчать нельзя.
            void copyText(url).then(ok => {
              if (ok) {
                setLinkCopied('✓ СКОПИРОВАНО')
                setTimeout(() => setLinkCopied(null), 2000)
              } else {
                linkHint.show(`Не удалось скопировать автоматически. Ссылка: ${url}`)
              }
            })
          }}>{linkCopied ?? 'Ссылка игрокам'}</button>
  </div>
  return (
    <Dock.Provider value={dock}>
    <div className={'cyber adm-root remote'+(blue?' indigo':'')}>
      <div className="remote-head" data-state-rev={gameState.state_rev}>
        <div><small>{phaseName[phase]??phase}{visible?` · ${idx+1} из ${round.questions.length}`:''}</small>
          <b>{pack && round && phase!=='lobby' && phase!=='finale' ? 'Р'+displayRoundNumber(pack,rn)+' · '+round.title_lines.join(' ') : pack?.name||'Quiz Party'}</b>
        </div>
        <LinkBadge />
        {pack&&<button aria-label="Команды" onClick={()=>setPanel('Команды')}><SymbolIcon name="team"/>{teams.length}</button>}
      </div>
      {panel !== 'Управление' && <Hint text={linkHint.text} />}
      {gameState.pack_id && <VoiceStatusLine gameState={gameState} />}

      {!gameState.pack_id && <PackPicker current={gameState} />}
      {gameState.pack_id && !pack && (
        <div className="adm-pad" role="status">
          {packError ?? 'Загрузка…'}
          {packError && <button className="adm-btn" onClick={retryNow}>Повторить</button>}
        </div>
      )}

      {gameState.pack_id && phase === 'lobby' && pack && (
        <div className="adm-pad">
          {/* Старт игры с пульта: раньше кнопка «К первому раунду →» была только на проекторе, а в админке —
              лишь выбор раунда; в Лесу и ny-темах кнопки проектора скрыты — ведущий не знал, как начать. */}
          <MainButton className="adm-btn primary" onClick={() => {
            if (teams.length === 0 && !confirm('Пока ни одна команда не подключилась. Всё равно начать игру?')) return
            const from = exactScreen(gameState)
            runHostAction('старт игры', () => startGame({ intro: !!pack.settings?.show_intro,
              slide: slideForRound(pack.settings?.info_slides, 0) ?? undefined }, from))
          }}>Начать игру</MainButton>
          {connections}
          <div className="remote-guide">
            <strong>Перед стартом</strong>
            <span>{pack.settings?.play_mode === 'paper'
              ? 'Добавьте команды и проверьте, что в зале видно проектор.'
              : 'Проверьте проектор и дождитесь всех команд.'}</span>
            <span>«Начать игру» — с первого раунда. Для другого старта выберите раунд ниже.</span>
          </div>
          <button className="adm-btn" onClick={()=>setPanel('Выбрать раунд')}>Выбрать раунд</button>
          <div className="remote-roster remote-lobby-teams">
            <button className="adm-btn" onClick={()=>setPanel('Команды')}>Команды · {teams.length}</button>
            {teams.slice(0,5).map(team => <div key={team.id}><TeamName team={team} markClass="pl-team-icon" /></div>)}
          </div>
        </div>
      )}

      {phase === 'finale' && <FinalePanel pack={pack} gameId={gameState.game_id}
        teams={teams} gameState={gameState} />}

      {/* Пока на проекторе висит «считаем баллы», ведущий как раз и вносит
          их — поэтому здесь не пульт раунда, а таблица баллов и выход к итогам */}
      {phase === 'counting' && pack && <CountingPanel pack={pack}
        gameState={gameState} teams={teams} />}

      {gameState.pack_id && phase !== 'lobby' && phase !== 'finale'
        && phase !== 'counting' && pack && round && (
        <RoundView pack={pack} round={reviewRound(gameState,round)} gameState={gameState} teams={teams} answers={answers} />
      )}
      <div className="remote-dock">
        <div className={canPause ? 'remote-tools with-pause' : 'remote-tools'}>
          <button aria-label="Ход игры" disabled={!pack} onClick={()=>previewAt(rn,visible?idx:-1)}><SymbolIcon name="list"/><span>Обзор</span></button>
          <button aria-label="Время" disabled={!round} onClick={()=>setPanel('Время')}><SymbolIcon name="time"/><span>Время</span>{pack&&round&&<RemoteSeconds {...{pack,round,gameState}}/>}</button>
          <button aria-label="Звук" onClick={()=>setPanel('Звук')}><SymbolIcon name="sound"/><span>Звук</span></button>
          {canPause && <PauseButton key={`${gameState.game_id}-${rn}-${phase}-${idx}`} game={gameState} />}
          <button aria-label="Ещё" onClick={()=>setPanel('Управление')}><SymbolIcon name="more"/><span>Ещё</span></button>
        </div>
        <div className="remote-actions">
          <button aria-label="Просмотр назад" disabled={!round||(!rn&&(!visible||!idx))} onClick={()=>browse(-1)}><SymbolIcon name="back"/></button>
          <div className="remote-slot" ref={setDock}>
            <button className="remote-fallback" onClick={()=>setPanel('Управление')}>Управление</button>
          </div>
          <button aria-label="Просмотр вперёд" disabled={!pack||!round||(rn===pack.rounds.length-1 && (!visible||idx+1>=round.questions.length))} onClick={()=>browse(1)}><SymbolIcon name="forward"/></button>
        </div>
      </div>
      {panel&&<AdmOverlay key={panel} title={panel} onClose={close}>
        {panel==='Команды'&&pack&&<ResultsPanel pack={pack} gameState={gameState} teams={teams} initiallyOpen/>}
        {panel==='Время'&&pack&&round&&<>
          <RemoteClock {...{pack,round,gameState}}/>
          <RemoteTiming {...{pack,round,gameState}} onClose={close}/>
        </>}
        {panel==='Звук'&&<RemoteAudio gameState={gameState} mechanic={round?.mechanic}/>}
        {panel==='Выбрать раунд' && pack && <RoundPicker pack={pack} current={rn} canStart={canStartRound} onPick={confirmRound} />}
        {panel==='Управление'&&<>
          {pack && round && <>
            <button className="adm-btn" onClick={()=>setPanel('Выбрать раунд')}>Выбрать раунд</button>
            <InfoSlidesButtons pack={pack} gameState={gameState} />
            <button className="adm-btn" onClick={()=>setPanel('Время')}>Время по раундам</button>
          </>}
          {pack && <TeamRandomizer gameState={gameState} draw={draw} lobby={phase === 'lobby' ? { game: gameState.game_id, teams } : undefined} />}
          <div className="remote-section">Экран и подключение</div>
          {connections}
          <Hint text={linkHint.text} />
        <div className="remote-links">
          <button type="button" className={`adm-link adm-eye${hideOn ? ' on' : ''}`} aria-pressed={hideOn}
            title="Скрывает правильные ответы на этом пульте, пока их не увидел зал. Это защита от случайного взгляда, а не безопасность: пакет целиком грузится на устройство и виден в DevTools; флаг помнит только это устройство и не действует на другие адреса. Подсмотреть — нажатие на плашку, 1,5 секунды."
            onClick={() => setHideOn(!hideOn)}>{hideOn ? 'Показать ответы' : 'Скрыть ответы'}</button>
        </div>
          <details className="remote-group">
            <summary>Оформление пульта</summary>
            <div className="adm-two">{['Графит','Индиго'].map((name,i)=><button key={name} aria-pressed={blue===!!i} className={'adm-btn'+(blue===!!i?' primary':'')} onClick={()=>{setBlue(!!i);localStorage.setItem('qp-remote-color',i?'blue':'gray')}}>{name}</button>)}</div>
          </details>
          {ownerId && <OwnerHealth key={ownerId} ownerId={ownerId} />}
          {pack && round && <ServiceDrawer pack={pack} round={round} gameState={gameState} offline={offline}/>}
        </>}
        {panel==='Ход игры'&&pack&&<>
          <div className="adm-dim">Просмотр на телефоне · в эфире {phaseName[phase]} · Р{displayRoundNumber(pack,rn)}</div>
          {focus&&<div className="adm-box"><b>{focus.title_lines.join(' ')}</b>
            {item&&<><p>{item.question_text||'Вопрос с медиа'}</p><SecretAnswer revealed={false} resetKey={item.id}>{correctOf(item)}</SecretAnswer></>}
            {!!focus.questions.length&&<div className="remote-numbers">{focus.questions.filter(q=>phase!=='show_answers'||preview.r!==rn||!q.hidden).map((q,j)=><button className={'adm-btn'+(j===preview.q?' primary':'')} key={q.id} onClick={()=>previewAt(preview.r,j)}>{j+1}</button>)}</div>}
            {item&&rn===preview.r&&visible&&phase==='question'&&idx!==preview.q&&round.mechanic!=='four_pics'&&round.mechanic!=='anagram'&&
              <button className="adm-btn" onClick={()=>{if(confirm('Перейти к вопросу '+(preview.q+1)+' и запустить его заново?')){close();runHostAction('перейти к вопросу',()=>gotoQuestion(preview.q,exactScreen(gameState)))}}}>Перейти к вопросу {preview.q+1}</button>}
            {canStartRound(preview.r)&&<button className="adm-btn" onClick={()=>confirmRound(preview.r)}>К началу раунда</button>}
          </div>}
          {pack.rounds.map((r,j)=><button key={r.id} className="adm-btn" onClick={()=>j===rn || !canStartRound(j) ? previewAt(j,-1) : confirmRound(j)}>{j===rn?'● ':''}Р{displayRoundNumber(pack,j)} · {r.title_lines.join(' ')}</button>)}
        </>}
      </AdmOverlay>}
    </div>
    </Dock.Provider>
  )
}

export { RoundView } from './admin/RoundView'
