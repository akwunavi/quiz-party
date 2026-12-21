import { MelodyControls } from './admin/MelodyControls'
import { RaceControls } from './admin/RaceControls'
import { AnagramControls } from './admin/AnagramControls'
import { RevealControls } from './admin/RevealControls'
import { JeopardyControls } from './admin/JeopardyControls'
import { BlitzControls } from './admin/BlitzControls'
import { useNow } from '../hooks/useNow'
import { isPackAudioVideo } from '../lib/packMediaKind'
import { useActivePack } from '../hooks/useActivePack'
import { RemoteTiming } from './RemoteTiming'
import { RemoteClock, RemoteSeconds } from './RemoteClock'
import { RemoteAudio } from './RemoteAudio'
import { Dock, MainButton, SymbolIcon } from './admin/Dock'
import './admin/remote.css'
import { getRoomId } from '../lib/room'
import { copyText } from '../lib/clipboard'
import { Hint, useHint } from '../components/Hint'
import { LinkBadge } from '../components/LinkBadge'
import { RoomPicker } from './RoomPicker'
import { VERSION } from '../version'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useGameState } from '../hooks/useGameState'
import { useTeams } from '../hooks/useTeams'
import { useAnswers } from '../hooks/useAnswers'
import { useQuestionShown } from '../hooks/useQuestionShown'
import { metaLine, displayRoundNumber, type LoadedPack } from '../lib/packLoader'
import {
  gotoRound, slideForRound, slideBeforeFinale, showSlide,
  gotoQuestion, revealAnswer, finishGame, resetGame, startCounting,
  gotoAnswers, showScoreboard, startAnswerTime, setPhase, selectPackAndStart,
  setFinaleStep, registerTeam, deleteTeam, renameTeam, startTimer, resetGameHard,
  gotoQuestionShown, startGame,
} from '../lib/gameActions'
import { finaleMode, finaleSettings, clampStep, finalePlanFromGame, finaleFrom, nextStepLabel, raceRunning } from '../lib/finalePlan'
import { chooseFinale, finaleGoto, setFinaleAuto } from '../lib/finaleActions'
import { runAction } from '../lib/actionStatus'
import { loadRatings, summarize, type RatingRow } from '../lib/ratings'
import {
  isDevMode, disableDevMode, seedTeams, seedRoundAnswers, checkRoundScoring, clearSeed,
  type CheckRow,
} from '../lib/devSeed'
import { teamColor, nextFreeColor } from '../lib/teamColors'
import { computeTotals, computeRoundScores } from '../lib/totals'
import { afterRoundPlan } from '../lib/afterRound'
import {
  computeStakesPenalty, stakesPenaltyActive, isStakesServiceRef, teamAnswerCounts, markersToWrite, stakesRoundClosed, gameViewOf,
} from '../lib/stakesPenalty'
import { closeStakesRounds, setStakesWaive } from '../lib/stakesPenaltyActions'
import { rankTeams } from '../lib/ranking'
import { exportAnswersCsv } from '../lib/exportAnswers'
import { autocheck } from '../lib/autocheck'
// Пульты «Своей игры» и мелодии в телефоне работают на ТЕХ ЖЕ вызовах, что и
// проектор: чистые переходы в lib/melody.ts + lib/jeopardyRef.ts, запись — в
// *Actions.ts. Своих копий этих переходов в админке нет и быть не должно.
import { markMelodyAfterTheFact } from '../lib/melodyActions'
import { navFrom, quietStale } from '../lib/navGuard'
import { casEnabled } from '../lib/sessionBag'
import { reverseFailText } from '../lib/wavReverse'
import { room } from '../lib/transport'
import { uuid } from '../lib/uuid'
import { listPacks } from '../lib/packLoader'
import { usePackOffline } from '../hooks/usePackOffline'
import { OfflineDownloadPanel } from '../components/OfflineDownload'
import { VoiceStatusLine } from '../components/VoiceStatusLine'
import {
  parseLocalExport, summarizeLocalImport, summaryText, importLocalGame,
} from '../lib/importLocalGame'
import type { Answer, Pack, Team } from '../types/quiz'
import { clearReveal } from '../lib/revealActions'
import { anagramAdvance, anagramBack, anagramAllAnswered, anagramFirst, anagramWasRun } from '../lib/anagram'
import { serverNow } from '../lib/serverClock'
import { TeamName } from '../components/TeamName'
import { SecretAnswer } from '../components/SecretAnswer'
import { DuelControls } from './admin/DuelControls'
import { MazeControls } from './admin/MazeControls'
import { useHideAnswers } from '../hooks/useHideAnswers'

// ═══ Админка (телефон ведущего) — перенос структуры старого AdminPage ═══
// ВЕДУЩИЙ: шапка со ссылками → строка статуса → экран по фазе →
// нижняя панель управления (назад/дальше, смена раунда, рандомайзер, сброс).

export function AdminPage() {
  const { gameState, loading: gsLoading, roomId } = useGameState()
  const pack = useActivePack(gameState, 'host')
  const [dock,setDock]=useState<HTMLDivElement|null>(null)
  const [blue,setBlue]=useState(()=>localStorage.getItem('qp-remote-color')==='blue')
  const [panel,setPanel]=useState('')
  const [preview,setPreview]=useState({r:0,q:-1})
  const close=()=>setPanel('')
  useEffect(()=>{
    window.scrollTo(0,0)
    setPanel(prev=>prev==='Ход игры'?'':prev)
  },[gameState?.pack_id,gameState?.phase,gameState?.round_number,gameState?.question_index])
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


  // Офлайн-предзагрузка пакета (шаг 5 плана, Part A) — как и usePreloadNext
  // на проекторе, хук стоит ДО ранних return: иначе число хуков между
  // рендерами меняется и React #310.
  const offline = usePackOffline(pack)
  // Флаг «скрыть ответы» (10.112) — тоже до ранних return (React #310)
  const [hideOn, setHideOn] = useHideAnswers()

  if (!gsLoading && !roomId) return <RoomPicker route="/admin" />
  if (!gameState) return <div className="cyber adm-center">// ЗАГРУЗКА…</div>

  const round = pack?.rounds[gameState.round_number]
  const phase = gameState.phase

  const rn=gameState.round_number
  const idx=gameState.question_index
  const phaseName: Record<string,string>={lobby:'Лобби',round_intro:'Правила',question:'Вопрос',answer_time:'Сбор ответов',show_answers:'Разбор',finale:'Финал',counting:'Подсчёт',info:'Объявление',recap:'Повтор',scoreboard:'Табло',break:'Перерыв',intro:'Заставка'}
  const visible=(phase==='question'||phase==='show_answers') && round?.questions[idx] && !['blitz','sprint','jeopardy','melody','maze','melody_duel','race'].includes(round.mechanic)
  const focus=pack?.rounds[preview.r]
  const item=(phase==='show_answers' && preview.r===rn?focus?.questions.filter(q=>!q.hidden):focus?.questions)?.[preview.q]
  const previewAt=(r:number,q:number)=>{setPreview({r,q});setPanel('Ход игры')}
  const browse=(dir:number)=>{
    const target=idx+dir
    if(visible && round?.questions[target])previewAt(rn,target)
    else previewAt(Math.min(Math.max(0,rn+dir),(pack?.rounds.length??1)-1),-1)
  }
  return (
    <Dock.Provider value={dock}>
    <div className={'cyber adm-root remote'+(blue?' indigo':'')}>
      <div className="remote-head">
        <div><small>{phaseName[phase]??phase}{visible?` · ${idx+1} из ${round.questions.length}`:''}</small>
          <b>{pack && round && phase!=='lobby' && phase!=='finale' ? 'Р'+displayRoundNumber(pack,rn)+' · '+round.title_lines.join(' ') : pack?.name||'Quiz Party'}</b>
        </div>
        <LinkBadge />
        {pack&&<button aria-label="Команды" onClick={()=>setPanel('Команды')}><SymbolIcon name="team"/>{teams.length}</button>}
      </div>
      <Hint text={linkHint.text} />
      {gameState.pack_id && <VoiceStatusLine gameState={gameState} />}

      {!gameState.pack_id && <PackPicker />}

      {/* «Команды» и «Служебное» раньше жили только внутри RoundView — на
          лобби (до старта первого раунда) их не было видно вообще, и
          единственный путь их увидеть — сначала уйти вперёд («К первому
          раунду →»), а назад в лобби вернуться можно было только через
          «Служебное → Смена пакета/Новая игра», то есть через тот же
          недоступный из лобби ящик. Тупик, живой баг с 22.09.2026. */}
      {gameState.pack_id && phase === 'lobby' && pack && (
        <div className="adm-pad">
          {/* Старт игры с пульта: раньше кнопка «К первому раунду →» была только на проекторе, а в админке —
              лишь выбор раунда; в Лесу и ny-темах кнопки проектора скрыты — ведущий не знал, как начать. */}
          <MainButton className="adm-btn primary" onClick={() => {
            if (teams.length === 0 && !confirm('Пока ни одна команда не подключилась. Всё равно начать игру?')) return
            const from = navFrom(gameState)
            void runAction('старт игры', () => startGame({ intro: !!pack.settings?.show_intro,
              slide: slideForRound(pack.settings?.info_slides, 0) ?? undefined }, from))
          }}>Начать игру</MainButton>
          <TeamRandomizer />
          <button className="adm-btn" onClick={()=>setPanel('Команды')}>Команды · {teams.length}</button>
          <button className="adm-btn" onClick={()=>setPanel('Время')}>Время по раундам</button>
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
        <RoundView pack={pack} round={round} gameState={gameState} teams={teams} answers={answers} offline={offline} />
      )}
      <div className="remote-dock">
        <div className="remote-tools">
          <button aria-label="Ход игры" disabled={!pack} onClick={()=>previewAt(rn,visible?idx:-1)}><SymbolIcon name="list"/></button>
          <button aria-label="Время" disabled={!round} onClick={()=>setPanel('Время')}><SymbolIcon name="time"/>{pack&&round&&<RemoteSeconds {...{pack,round,gameState}}/>}</button>
          <button aria-label="Звук" onClick={()=>setPanel('Звук')}><SymbolIcon name="sound"/></button>
          <button aria-label="Ещё" onClick={()=>setPanel('Управление')}><SymbolIcon name="more"/></button>
        </div>
        <div className="remote-actions">
          <button aria-label="Просмотр назад" disabled={!round||(!rn&&(!visible||!idx))} onClick={()=>browse(-1)}><SymbolIcon name="back"/></button>
          <div className="remote-slot" ref={setDock}>
            <button className="remote-fallback" onClick={()=>{const el=document.querySelector('.adm-footer button:not(:disabled), .adm-main button:not(:disabled), .adm-pad button:not(:disabled)');if(el)el.scrollIntoView({block:'center'});else setPanel('Управление')}}>К действиям</button>
          </div>
          <button aria-label="Просмотр вперёд" disabled={!pack||!round||(rn===pack.rounds.length-1 && (!visible||idx+1>=round.questions.length))} onClick={()=>browse(1)}><SymbolIcon name="forward"/></button>
        </div>
      </div>
      {panel&&<AdmOverlay title={panel} onClose={close}>
        {panel==='Команды'&&pack&&<ResultsPanel pack={pack} gameState={gameState} teams={teams} initiallyOpen/>}
        {panel==='Время'&&pack&&round&&<>
          <RemoteClock {...{pack,round,gameState}}/>
          <RemoteTiming {...{pack,round,gameState}} onClose={close}/>
        </>}
        {panel==='Звук'&&<RemoteAudio gameState={gameState} mechanic={round?.mechanic}/>}
        {panel==='Управление'&&<>
          <div className="adm-dim">Quiz Party · {VERSION}</div>
          <div className="adm-two">{['Графит','Индиго'].map((name,i)=><button key={name} className={'adm-btn'+(blue===!!i?' primary':'')} onClick={()=>{setBlue(!!i);localStorage.setItem('qp-remote-color',i?'blue':'gray')}}>{name}</button>)}</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className={`adm-link adm-eye${hideOn ? ' on' : ''}`} aria-pressed={hideOn}
            title="Скрывает правильные ответы на этом пульте, пока их не увидел зал. Это защита от случайного взгляда, а не безопасность: пакет целиком грузится на устройство и виден в DevTools; флаг помнит только это устройство и не действует на другие адреса. Подсмотреть — нажатие на плашку, 1,5 секунды."
            onClick={() => setHideOn(!hideOn)}>{hideOn ? 'Показать ответы' : 'Скрыть ответы'}</button>
          <a className="adm-link" href="./" target="_blank" rel="noreferrer">Проектор ↗</a>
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
          {pack&&round&&<><button className="adm-btn" onClick={()=>setPanel('Время')}>Время по раундам</button>
          <ServiceDrawer pack={pack} round={round} gameState={gameState} offline={offline}/></>}
        </>}
        {panel==='Ход игры'&&pack&&<>
          <div className="adm-dim">Просмотр на телефоне · в эфире {phaseName[phase]} · Р{displayRoundNumber(pack,rn)}</div>
          {focus&&<div className="adm-box"><b>{focus.title_lines.join(' ')}</b>
            {item&&<><p>{item.question_text||'Вопрос с медиа'}</p><SecretAnswer revealed={false} resetKey={item.id}>{correctOf(item)}</SecretAnswer></>}
            {!!focus.questions.length&&<div className="remote-numbers">{focus.questions.filter(q=>phase!=='show_answers'||preview.r!==rn||!q.hidden).map((q,j)=><button className={'adm-btn'+(j===preview.q?' primary':'')} key={q.id} onClick={()=>previewAt(preview.r,j)}>{j+1}</button>)}</div>}
            {item&&rn===preview.r&&visible&&phase==='question'&&idx!==preview.q&&round.mechanic!=='four_pics'&&round.mechanic!=='anagram'&&
              <button className="adm-btn" onClick={()=>{if(confirm('Перейти к вопросу '+(preview.q+1)+' и запустить его заново?')){close();void runAction('перейти к вопросу',()=>gotoQuestion(preview.q,navFrom(gameState)))}}}>Перейти к вопросу {preview.q+1}</button>}
            {!(pack.settings?.play_mode==='paper'&&['melody','jeopardy'].includes(focus.mechanic))&&<button className="adm-btn" onClick={()=>{if(confirm('Открыть заставку раунда «'+focus.title_lines.join(' ')+'» на проекторе?')){close();void runAction('перейти к раунду',()=>gotoRound(preview.r,slideForRound(pack.settings?.info_slides,preview.r)??undefined,navFrom(gameState)))}}}>К началу раунда</button>}
          </div>}
          {pack.rounds.map((r,j)=><button key={r.id} className="adm-btn" onClick={()=>previewAt(j,-1)}>{j===rn?'● ':''}Р{displayRoundNumber(pack,j)} · {r.title_lines.join(' ')}</button>)}
        </>}
      </AdmOverlay>}
    </div>
    </Dock.Provider>
  )
}

// ── Выбор пакета (новое: раньше пакет был один, зашитый в код) ──
function PackPicker() {
  const [packs, setPacks] = useState<Pack[]>([])
  const [sel, setSel] = useState('')
  const selectRef = useRef<HTMLSelectElement>(null)
  const hint = useHint()
  useEffect(() => { void listPacks().then(setPacks).catch(() => {}) }, [])
  return (
    <div className="adm-pad">
      <div className="adm-dim">ВЫБЕРИ ПАКЕТ</div>
      <select ref={selectRef} value={sel} onChange={e => { setSel(e.target.value); hint.clear() }}
        style={{ width: '100%' }}>
        <option value="">—</option>
        {packs.map(p => <option key={p.id} value={p.id}>{p.name} ({p.status})</option>)}
      </select>
      {/* кнопка живая всегда: она объясняет, чего не хватает, а не молчит серым */}
      <MainButton className="adm-btn primary" onClick={() => {
        if (!sel) return hint.show(packs.length === 0
          ? 'Пакетов пока нет. Их создают в редакторе — вкладка «Редактор», кнопка «+ Новый пакет».'
          : 'Сначала выбери пакет в списке выше — из него соберётся игра.', selectRef.current)
        void runAction('запуск игры с выбранным пакетом', () => selectPackAndStart(sel))
      }}>НАЧАТЬ ИГРУ</MainButton>
      <Hint text={hint.text} />
    </div>
  )
}

// ── Рандомайзер команд (перенос as is) ──
// палитра общая для всего проекта, см. lib/teamColors.ts

function TeamRandomizer() {
  const [namesText, setNamesText] = useState('')
  const [teamCount, setTeamCount] = useState('4')
  const [preview, setPreview] = useState<string[][] | null>(null)
  const [publishing, setPublishing] = useState(false)
  const [open, setOpen] = useState(false)

  const shuffle = () => {
    const names = namesText.split('\n').map(s => s.trim()).filter(Boolean)
    if (names.length === 0) return
    const shuffled = [...names].sort(() => Math.random() - 0.5)
    const n = Math.max(2, Math.min(8, parseInt(teamCount, 10) || 2))
    const groups: string[][] = Array.from({ length: n }, () => [])
    shuffled.forEach((name, i) => groups[i % n].push(name))
    setPreview(groups)
  }

  const publish = async () => {
    if (!preview) return
    setPublishing(true)
    await room.patchSession(getRoomId(), { random_groups: preview }).catch(() => {})
    setPublishing(false)
  }

  return (
    <div className="adm-box">
      <button className="adm-link" onClick={() => setOpen(o => !o)}>
        {open ? 'СКРЫТЬ РАНДОМАЙЗЕР КОМАНД' : 'Рандомайзер команд'}
      </button>
      {open && (<>
        <div className="adm-dim">ВСТАВЬ ИМЕНА — КАЖДОЕ С НОВОЙ СТРОКИ</div>
        <textarea rows={5} value={namesText} placeholder={'Ваня\nМаша\nПетя\n…'}
          onChange={e => { setNamesText(e.target.value); setPreview(null) }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="adm-dim">КОМАНД:</span>
          <input inputMode="numeric" value={teamCount} placeholder="2-8" style={{ width: 64, textAlign: 'center' }}
            onChange={e => { setTeamCount(e.target.value.replace(/[^0-9]/g, '')); setPreview(null) }} />
          <button className="adm-btn primary" onClick={shuffle}>🎲 ПЕРЕМЕШАТЬ</button>
          {/* очистка нужна ИМЕННО здесь: перед игрой, а не после финала */}
          <button className="adm-btn danger" onClick={() => {
            if (!confirm('ПОЛНАЯ ОЧИСТКА.\n\nБудут удалены все команды и ответы '
              + 'этой и прошлых игр. Восстановить нельзя. Продолжить?')) return
            if (!confirm('Точно удалить? Второе подтверждение.')) return
            void runAction('очистка команд и ответов', () => resetGameHard())
              .then(() => alert('Готово: команды и ответы удалены.'))
              .catch(e => alert(e instanceof Error ? e.message : 'не удалось очистить'))
          }}>🗑 ОЧИСТИТЬ КОМАНДЫ И ОТВЕТЫ</button>
        </div>
        {preview && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {preview.map((group, i) => (
              <div key={i} className="adm-group" style={{
                borderColor: teamColor(i),
                borderLeft: `3px solid ${teamColor(i)}`,
              }}>
                <div style={{ color: teamColor(i), fontSize: 13 }}>КОМАНДА {i + 1}</div>
                <div style={{ fontSize: 14, opacity: .85 }}>{group.join(', ') || '—'}</div>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="adm-btn" onClick={shuffle}>↻ ЕЩЁ РАЗ</button>
              <button className="adm-btn ok" disabled={publishing} onClick={() => void publish()}>
                {publishing ? 'ПУБЛИКУЮ…' : '📺 ПОКАЗАТЬ НА ЭКРАНЕ'}
              </button>
            </div>
          </div>
        )}
      </>)}
    </div>
  )
}

function RoundPicker({ pack, current }: { pack: LoadedPack; current: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className="adm-dim">ВЫБЕРИ РАУНД ДЛЯ СТАРТА</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {pack.rounds.map((r, i) => (
          pack.settings?.play_mode === 'paper'
            && (r.mechanic === 'melody' || r.mechanic === 'jeopardy') ? null :
          <button key={r.id} className={`adm-round${current === i ? ' active' : ''}`}
            onClick={() => void runAction('переход к раунду', () => gotoRound(i,
              slideForRound(pack.settings?.info_slides, i) ?? undefined))}>
            Р{displayRoundNumber(pack, i)} {r.title_lines.join(' ')}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Экран раунда ──
export function RoundView({ pack, round, gameState, teams, answers, offline }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  teams: Team[]; answers: Answer[]
  offline: ReturnType<typeof usePackOffline>
}) {
  const phase = gameState.phase
  const step = gameState.question_index
  const isJeopardy = round.mechanic === 'jeopardy'
  // интерактивные механики управляются с проектора; стандартный маршрут
  // «вопрос → время ответов → разбор» для них не существует
  const isBlitz = round.mechanic === 'blitz'
  const isMelody = round.mechanic === 'melody'
  const isFourPics = round.mechanic === 'four_pics'
  // «Скрэмбл» — НЕ интерактивная: обычный ряд Назад/Повтор/Дальше,
  // шпаргалка, счётчик ответов и «▶ ПРОЧИТАЛ» на бумаге ей подходят.
  // Своё — только маршрут вопроса (показ ответа после КАЖДОГО вопроса,
  // HANDOFF §3ca) и пульт ответов с временем (AnagramControls).
  const isAnagram = round.mechanic === 'anagram'
  // подсказка к «ДАЛЬШЕ» у «Скрэмбла» (ранний/двойной тап — объяснить, §3d)
  const navHint = useHint()
  // «вопрос уже запускался» — по question_shown; опрос только у «Скрэмбла»
  const shownMap = useQuestionShown(isAnagram ? gameState.game_id : null)
  const wasRun = anagramWasRun(shownMap, round.questions)
  // игра на бумаге (бар): вопрос читает ведущий вслух, поэтому таймер,
  // музыку и звук вопроса он запускает сам — кнопкой ниже
  const paperMode = pack.settings?.play_mode === 'paper'
  const isInteractive = isJeopardy || isBlitz || isMelody || isFourPics || round.mechanic === 'race' || round.mechanic === 'melody_duel' || round.mechanic === 'maze'
  // «120 секунд»: все вопросы раунда на одном слайде (см. HostScreen.tsx),
  // а не по одному — обычный «Дальше» листал их по одному 5 раз подряд,
  // хотя на экране они и так все сразу. У раунда свой пульт: назад — на
  // заставку, вперёд — сразу к разбору первого вопроса.
  const manualReveal=phase==='question'&&!isInteractive&&!isAnagram&&round.mechanic!=='sprint'&&round.answers_reveal==='after_question'&&!gameState.reveal
  const isSprint = round.mechanic === 'sprint'
  // «3 попытки» ждут timer_started_at для первой фазы, «120 секунд» — для всего слайда.
  const timerQuestion = phase === 'question' && (!isInteractive || isFourPics) ? round.questions[step] : undefined
  const awaitingTimer = !!timerQuestion && paperMode && !gameState.timer_started_at
    && !(isAnagram && gameState.reveal)
  const needsPaperStart = awaitingTimer && (isSprint || isFourPics || !(timerQuestion.media.question ?? []).some(isPackAudioVideo))
  const recapOn = !!(round.settings as { recap_before_answers?: boolean }).recap_before_answers
  // шаг после раунда берём из общего модуля: раньше здесь была своя копия
  // логики, которая игнорировала перерыв и расходилась с проектором
  const runAfterRound = () => {
    // 9.78: номер раунда — из снимка пульта; со старого снимка «дальше» откатило бы уже идущий раунд (lib/navGuard.ts);
    // маршрут — общий с «Дуэлью» (lib/afterRound.ts, 10.132)
    const plan = afterRoundPlan(pack, gameState)
    return void runAction(plan.label, plan.run)
  }
  const endRound = runAfterRound

  const grade = async (a: Answer, correct: boolean) => {
    // Ревью 10.88/10.91: «верно» на треке мелодии из общего разбора пишет готовые очки (лот, ½ второй команде, звезда) —
    // логика вынесена в `markMelodyAfterTheFact` (10.114), её же зовёт «засчитать задним числом» автопроверки
    await runAction('оценка ответа', () => markMelodyAfterTheFact(a, correct, {
      answers, melody: gameState.melody ?? {}, round: gameState.round_number, game: gameState.game_id }))
  }

  const advance = () => {
    // 9.78: переход пишется, только если игра всё ещё там, где её видит
    // пульт (lib/navGuard.ts) — замороженный в кармане телефон не откатит раунд
    const from = navFrom(gameState)
    // заставка «Интро» перед первым раундом: на проекторе она сама доигрывает и идёт к раунду, а с пульта
    // «Дальше» раньше молчала — ветки для этой фазы не было
    if (phase === 'intro') {
      return void runAction('к первому раунду', () => gotoRound(0, slideForRound(pack.settings?.info_slides, 0) ?? undefined, from))
    }
    if (phase === 'round_intro') {
      // «Скрэмбл»: вернулись «← К титулу» — первый вопрос уже сыгран,
      // открываем его показанным, а не заново вживую (ревью 9.75)
      if (isAnagram && anagramFirst(wasRun).shown)
        return void runAction('первый вопрос', () => gotoQuestionShown(0, from))
      void runAction('следующий вопрос', () => gotoQuestion(0, from)); return
    }
    if (phase === 'question') {
      // «Скрэмбл»: вопрос → показ ответа → следующий; «время ответов» и
      // разбор в конце раунда у этой механики не существуют. reveal — из
      // свежего снимка сессии (поллинг), повторный клик по уже показанному
      // ответу ведёт дальше, а не пишет reveal второй раз.
      if (isAnagram) {
        // то же решение, что у кнопки «Дальше →» на проекторе (lib/anagram.ts)
        const allAnswered = anagramAllAnswered(teams, answers, round.questions[step]?.id ?? '', paperMode)
        const st = anagramAdvance({ reveal: gameState.reveal, timerStartedAt: gameState.timer_started_at,
          index: step, count: round.questions.length, nowMs: serverNow(), wasRun, allAnswered })
        if (st.kind === 'wait') return navHint.show(st.text)
        if (st.kind === 'reveal') return void runAction('показ ответа', () => revealAnswer(from))
        if (st.kind === 'next') return void runAction('следующий вопрос',
          () => st.shown ? gotoQuestionShown(st.index, from) : gotoQuestion(st.index, from))
        return runAfterRound()
      }
      if (step + 1 < round.questions.length) {
        void runAction('следующий вопрос', () => gotoQuestion(step + 1, from)); return
      }
      // Повтор вопросов слайдами — если включён в редакторе. Идёт ПЕРЕД
      // временем на ответы: зал ещё раз видит все вопросы, потом отвечает.
      if (recapOn && round.answers_reveal === 'after_round') {
        void runAction('повтор вопросов', () => setPhase('recap', from)); return
      }
      if (round.answers_reveal === 'after_round') void runAction('время на ответы', () => startAnswerTime(from))
      else void runAction('переход к разбору ответов', () => gotoAnswers(0, false, from))
      return
    }
    if (phase === 'recap') { void runAction('время на ответы', () => startAnswerTime(from)); return }
    if (phase === 'answer_time') { void runAction('переход к разбору ответов', () => gotoAnswers(0, false, from)); return }
    // с табло и из перерыва идём по общему маршруту: с табло может быть
    // ещё перерыв, а вот из перерыва — только вперёд
    if (phase === 'scoreboard' || phase === 'break') runAfterRound()
    // Слайд-брифинг («Дальше» тут раньше молчала — ни одно из условий выше
    // не про info, клик просто ничего не делал). Слайд перед раундом — это
    // то же место, что gotoRound уже поставил (round_number готов, не
    // хватает только войти в round_intro); слайд перед финалом — отдельный
    // show_at, там «дальше» значит «показать итоги». Слайды, вызванные
    // ведущим вручную (show_at: 'manual'), возвращают туда же, куда и
    // существующая кнопка «Вернуться к раунду» — round_intro.
    if (phase === 'info') {
      const sl = pack.settings?.info_slides?.[step]
      if (sl?.show_at === 'finale') {
        return void runAction('переход к финалу', () => finishGame(gameState.pack_id, paperMode))
      }
      return void runAction('возврат к раунду', () => setPhase('round_intro', from))
    }
  }
  /** Куда возвращает «Назад» с табло/перерыва: у обычного раунда — на разбор
   *  последнего вопроса, у интерактивного — на его доску (фаза вопроса). */
  const backToRound = () => {
    // «120 секунд» сюда не относится: у него разбор по вопросам обычный,
    // своя раскладка только у самой фазы вопроса
    const from = navFrom(gameState)
    if (isInteractive) void runAction('назад к раунду', () => gotoQuestion(0, from))
    // у «Скрэмбла» разбора по вопросам нет — назад к последнему вопросу
    // к ПОКАЗАННОМУ последнему вопросу, не перезапуская его (ревью 9.74)
    else if (isAnagram) void runAction('назад к раунду', () => gotoQuestionShown(round.questions.length - 1, from))
    else void runAction('назад к раунду', () => gotoAnswers(round.questions.length - 1, true, from))
  }
  const goBack = () => {
    // 9.78: переход пишется, только если игра всё ещё там, где её видит
    // пульт (lib/navGuard.ts) — замороженный в кармане телефон не откатит раунд
    const from = navFrom(gameState)
    if (phase === 'intro') return void runAction('назад в лобби', () => setPhase('lobby', from))
    if (phase === 'question' && isAnagram) {
      const b = anagramBack(step)
      if (b.kind === 'shown') return void runAction('предыдущий вопрос', () => gotoQuestionShown(b.index, from))
      return void runAction('назад к раунду', () => setPhase('round_intro', from))
    }
    if (phase === 'question' && step > 0) void runAction('предыдущий вопрос', () => gotoQuestion(step - 1, from))
    else if (phase === 'question') void runAction('назад к раунду', () => setPhase('round_intro', from))
    else if (phase === 'recap') {
      void runAction('назад к вопросам', () => gotoQuestion(round.questions.length - 1, from))
    }
    else if (phase === 'answer_time') {
      if (recapOn) void runAction('назад к повтору вопросов', () => setPhase('recap', from))
      else void runAction('назад к вопросам', () => gotoQuestion(round.questions.length - 1, from))
    }
    // «Табло»/«Перерыв» раньше не входили в goBack вообще — кнопка «Назад»
    // была на экране, но клик не делал ничего. Возврат тем же путём, каким
    // сюда пришли: с перерыва — на табло (если оно было в маршруте) или на
    // разбор последнего вопроса; с табло — на разбор последнего вопроса.
    // У интерактивных механик разбора по вопросам нет вообще (вопрос
    // выбирается плиткой/рулеткой/кубиком) — «назад» для них значит «вернуть
    // доску раунда», а не «открыть разбор последнего вопроса», которого не
    // существует: gotoAnswers увёл бы на пустой экран.
    else if (phase === 'break') {
      const s = (round.settings as { show_scoreboard_after?: boolean })
      if (s.show_scoreboard_after) void runAction('назад к табло', () => setPhase('scoreboard'))
      else backToRound()
    }
    else if (phase === 'scoreboard') backToRound()
  }

  // Раскладка (8.86): на телефоне — один столбец в порядке Игра → Команды →
  // Служебное (как и был, ведущий его уже обкатал живьём в 8.63); на широком
  // экране (≥1100px) те же самые узлы становятся двумя колонками —
  // «Игра» слева, «Команды»/«Служебное» справа фиксированной шириной.
  // Порядок в DOM один и тот же, переключает только медиазапрос
  // (.adm-flex в 06-admin.css) — второй раскладки в JSX нет и заводить её
  // нельзя: разъедутся, как уже разъезжались проектор с админкой.
  return (
    <div className="adm-flex">
      <div className="adm-main">
      {phase === 'show_answers' && (
        <AnswersView pack={pack} round={round} gameState={gameState}
          answers={answers} teams={teams} onGrade={grade} />
      )}

      {/* «120 секунд» показывает все вопросы разом на проекторе — question_index
          тут не «текущий вопрос», а просто 0 всю дорогу. Шпаргалка по одному
          вопросу (QuestionTextOnly) и счётчик «ответили» вводили бы в
          заблуждение — на проекторе разом отвечают на всё, а не на «вопрос 1». */}
      {/* «Время ответов»: своя раскладка — простой таймер (не стилизованный,
          те же секунды, что и на проекторе) и по сколько вопросов раунда
          сдала каждая команда, а не «ответили N/M» на текущий вопрос —
          во «время ответов» отвечают на ВЕСЬ раунд разом, а не по одному. */}
      {phase === 'answer_time' && (
        <div className="adm-mid">
          <AnswerTimeBoard round={round} gameState={gameState} answers={answers}
            teams={teams} showTally={!paperMode} />
        </div>
      )}
      {/* У интерактивных механик на фазе вопроса своя раскладка (пульты
          ниже): шпаргалка «ВОПРОС N/M» с текстом из round.questions там ни о
          чём — вопрос выбирается плиткой/рулеткой/кубиком, а не по порядку. */}
      {phase !== 'show_answers' && phase !== 'answer_time'
        && !((isSprint || isInteractive) && phase === 'question') && (
        <div className="adm-mid">
          <QuestionTextOnly round={round} gameState={gameState} />
          {/* На бумаге команды отвечают на бланк — кто уже ответил, узнать
              неоткуда (в базе этого нет), счётчик врал бы «0 из N» всегда. */}
          {!paperMode && (phase === 'question' || phase === 'recap') && (
            <AnsweredIndicator round={round} gameState={gameState} answers={answers} teams={teams} />
          )}
        </div>
      )}

      {stakesPenaltyActive(round, pack.settings?.play_mode) && phase !== 'round_intro' && (
        <StakesPenaltyPanel pack={pack} round={round} gameState={gameState} teams={teams} answers={answers} />
      )}

      <div className="adm-footer">
        {isBlitz && phase === 'question' && (
          <BlitzControls round={round} gameState={gameState} onFinished={endRound} />
        )}

        {round.mechanic === 'race' && phase === 'question' && (
          <RaceControls gameState={gameState} round={round} />
        )}

        {isAnagram && phase === 'question' && (
          <AnagramControls pack={pack} round={round} gameState={gameState}
            teams={teams} answers={answers} />
        )}

        {/* Пульты «Своей игры» и мелодии (8.86): раньше у обеих механик в
            телефоне была ровно одна кнопка «ЗАВЕРШИТЬ РАУНД» и надпись
            «управляется с проектора» — вести раунд с телефона было нельзя. */}
        {isJeopardy && phase === 'question' && (
          <JeopardyControls round={round} gameState={gameState}
            onBack={() => void runAction('назад к раунду', () => setPhase('round_intro'))} onFinish={endRound} />
        )}

        {round.mechanic === 'melody_duel' && phase === 'question' && (
          <DuelControls pack={pack} round={round} gameState={gameState} />
        )}

        {round.mechanic === 'maze' && phase === 'question' && (
          <MazeControls pack={pack} round={round} gameState={gameState} />
        )}

        {isMelody && phase === 'question' && (
          <MelodyControls round={round} gameState={gameState} onFinish={endRound} paper={paperMode} />
        )}

        {isFourPics && phase === 'question' && (
          <RevealControls pack={pack} round={round} gameState={gameState}
            isLast={gameState.question_index + 1 >= round.questions.length} onFinish={endRound} />
        )}

        {isSprint && phase === 'question' && (
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="adm-btn" onClick={() => void runAction('назад к раунду', () => setPhase('round_intro'))}>← НАЗАД</button>
            <MainButton className="adm-btn primary" onClick={() => void runAction('переход к разбору ответов', () => gotoAnswers(0, false, navFrom(gameState)))}>К ОТВЕТАМ →</MainButton>
          </div>
        )}
        {/* Назад / Повтор вопроса / Дальше — теперь один ряд, а не два разных
            (раньше «Повтор» жил в отдельной группе вместе с «Табло» и
            «Показать ответ», которые на самом экране вопроса не нужны —
            обычный маршрут и так доводит до разбора кнопкой «Дальше»). */}
        {!isInteractive && !(isSprint && phase === 'question') && phase !== 'show_answers'
          && phase !== 'info' && (
          <div className="adm-row-btns">
            <button className="adm-btn" onClick={goBack} hidden={phase==='round_intro'||phase==='intro'}>← Назад</button>
            {(timerQuestion || phase === 'answer_time') && (
              <button className="adm-btn" onClick={() => isAnagram && phase === 'question' && gameState.reveal
                // «Скрэмбл»: после показа ответа повтор ломает гонку (таймер
                // при показанном ответе, сдвиг shown_at) — объяснить, не писать
                ? navHint.show('Ответ уже показан — повтор этого вопроса невозможен')
                : void runAction('повтор вопроса', () => startTimer(
                timerQuestion ? {
                  gameId: gameState.game_id, roundNumber: gameState.round_number,
                  questionRef: `q-${timerQuestion.id}`,
                } : undefined))}
                title="Заново запустить таймер на этом же вопросе">↻ ПОВТОР ВОПРОСА</button>
            )}
            {/* На бумаге вопрос читает ведущий вслух — «Дальше» неактивна,
                пока не нажата «▶ ПРОЧИТАЛ» ниже: иначе можно проскочить
                вопрос, ни разу не пустив по нему время. */}
            {/* показанный вопрос «Скрэмбла» (в т.ч. возвращённый «Назад») на
                бумаге таймера не имеет — «Дальше» не блокируем */}
            <MainButton inline={needsPaperStart} className="adm-btn primary" onClick={() => {
              // серая кнопка молчит — вместо неё живая, которая говорит, чего не хватает (CLAUDE.md §4)
              if (needsPaperStart)
                return navHint.show('Сначала прочитайте вопрос залу и нажмите «Запустить таймер»')
              if (awaitingTimer) return navHint.show('Дождитесь запуска медиа на проекторе')
              if(manualReveal)return void runAction('показ ответа',()=>revealAnswer(navFrom(gameState)))
              advance()
            }}>
              {phase === 'answer_time' ? 'К ОТВЕТАМ →'
                : phase==='recap'?'Пропустить повтор':manualReveal || (isAnagram && phase === 'question' && !gameState.reveal) ? 'Показать ответ' : 'Дальше'}
            </MainButton>
          </div>
        )}
        {/* Слайд-брифинг — отдельный, ВНЕ гейта !isInteractive: слайд может
            стоять перед любым раундом, в том числе перед «Своей игрой» или
            блицем, у которых своя раскладка ниже. «Назад» здесь не кнопка:
            у слайда нет своего определённого «предыдущего места» (слайд
            перед раундом 3 мог прийти и с табло раунда 2, и с перерыва) —
            молчаливая кнопка хуже отсутствующей. */}
        {phase === 'info' && (
          <div className="adm-row-btns">
            <MainButton className="adm-btn primary" onClick={advance}>ДАЛЬШЕ →</MainButton>
          </div>
        )}
        {isInteractive && phase === 'round_intro' && (
          <MainButton className="adm-btn primary"
            onClick={() => void runAction('начало раунда', () => gotoQuestion(0, navFrom(gameState)))}>НАЧАТЬ РАУНД →</MainButton>
        )}
        {/* У блица своя кнопка «дальше» — внутри BlitzControls, только когда
            раунд реально завершён (state.finished). Раньше этот блок рисовался
            для блица тоже, всегда, с чужим текстом «плитками на проекторе»
            (от «Своей игры») — и второй кнопкой «ЗАВЕРШИТЬ РАУНД» поверх той,
            что уже есть в BlitzControls, с другим смыслом (там — досрочный
            обрыв, тут — обычная навигация дальше). */}
        {/* «Своя игра» и мелодия свою кнопку «завершить раунд» рисуют сами
            (внутри пульта, там же, где остальные действия) — второй такой же
            кнопкой снаружи был бы ровно тот дубль с разным смыслом, который
            уже чинили блицу в 8.62. Остаются скачки: у них пульт про старт
            забега, а навигация дальше — здесь.
            «← НАЗАД» у скачек и «Своей игры» рисуется впервые (её не было
            вообще, только «Завершить раунд») — ведёт на заставку раунда, то
            же место, куда уводит «Назад» у «120 секунд». */}
        {/* «Дуэль мелодий» (10.128): пульт — `pages/admin/DuelControls.tsx` (ставки вслух, ответы, ✓/✗, главная кнопка по стадии);
            здесь остаётся только выход на заставку раунда. */}
        {round.mechanic === 'melody_duel' && phase === 'question' && (
          <div className="adm-row-btns">
            <button className="adm-btn" onClick={() => void runAction('назад к раунду', () => setPhase('round_intro'))}>← НАЗАД</button>
          </div>
        )}
        {/* «Лабиринт» (10.137, этап 4): пульт — `pages/admin/MazeControls.tsx`; здесь остаётся только выход на заставку раунда */}
        {round.mechanic === 'maze' && phase === 'question' && (
          <div className="adm-row-btns">
            <button className="adm-btn" onClick={() => void runAction('назад к раунду', () => setPhase('round_intro'))}>← НАЗАД</button>
          </div>
        )}
        {round.mechanic === 'race' && phase === 'question' && (
          <div className="adm-row-btns">
            <button className="adm-btn" onClick={() => void runAction('назад к раунду', () => setPhase('round_intro'))}>← НАЗАД</button>
            <button className="adm-btn primary" onClick={endRound}>
              ЗАВЕРШИТЬ РАУНД {`${(round.settings as { show_scoreboard_after?: boolean }).show_scoreboard_after ? '→ ТАБЛО' : '→'}`}
            </button>
          </div>
        )}
        {/* Интерактивный раунд уже закончился и мы на табло/перерыве: пульта
            механики тут нет, а обычный ряд Назад/Дальше спрятан гейтом
            !isInteractive — без этой строки с табло после «Своей игры»,
            мелодии, блица и скачек не было НИ ОДНОЙ кнопки вперёд. */}
        {isInteractive && phase !== 'round_intro' && phase !== 'question'
          && phase !== 'info' && phase !== 'show_answers' && (
          <div className="adm-row-btns">
            <button className="adm-btn" onClick={goBack} hidden={phase==='round_intro'||phase==='intro'}>← Назад</button>
            <MainButton className="adm-btn primary" onClick={advance}>ДАЛЬШЕ →</MainButton>
          </div>
        )}
        {/* ── ИГРА В БАРЕ: вопрос читает ведущий, старт — по кнопке ──
            На бумаге проектор молчит и время не идёт, пока не нажата эта
            кнопка: сначала человек с микрофоном читает вопрос залу, и только
            потом включаются таймер, музыка и звук вопроса. НО если у вопроса
            есть своё аудио/видео — оно само «читает» вопрос залу, кнопка не
            нужна вовсе: таймер и трек стартуют сами (HostScreen.tsx:
            QuestionAudio), как в обычном режиме. */}
        <Hint text={navHint.text} />
        {needsPaperStart && (
          <MainButton className="adm-btn primary adm-start-question"
            onClick={() => void runAction('запуск таймера', () => startTimer({
              gameId: gameState.game_id, roundNumber: gameState.round_number,
              questionRef: `q-${timerQuestion.id}`,
            }))}
            title="Прочитал вопрос залу — пускаем время, музыку и звук вопроса">
            Запустить таймер
          </MainButton>
        )}
        {/* Табло / Показать ответ вручную — на самой раскладке вопроса и
            ответа их убрали (см. выше), но на «времени ответов» и повторе
            слайдами оставляем как раньше: до этих экранов редизайн ещё не
            дошёл, отдельным заходом макетов после игры. У интерактивных
            механик (блиц/скачки/своя игра/мелодия/спринт) эта пара тоже
            была лишней — реагировать на «Показать ответ» там нечему. На
            фазе «info» (слайд-брифинг) — тоже нечего показывать/оценивать,
            эти кнопки там просто лишние. */}
        {!isInteractive && !isSprint && (phase === 'answer_time' || phase === 'recap'
          || ((phase === 'scoreboard' || phase === 'break') && paperMode && gameState.round_number + 1 >= pack.rounds.length)) && (
          <div className="adm-row-btns">
            {/* «Табло» вручную — только там, где оно действительно может понадобиться посреди маршрута:
                на «времени ответов» и повторе. «Показать ответ» отсюда убран: на этих экранах ответа нет,
                а нажатие писало reveal впустую (разбор открывается своей кнопкой на самом разборе). */}
            {(phase === 'answer_time' || phase === 'recap') && (
              <button className="adm-btn" onClick={() => void runAction('показ табло', () => showScoreboard(navFrom(gameState)))}>ТАБЛО</button>
            )}
            {/* «Подсчёт» уводит на заставку, из которой пути назад в раунд
                нет — только вперёд, к финалу. Нужна ровно один раз, после последнего раунда на бумаге. */}
            {paperMode && gameState.round_number + 1 >= pack.rounds.length && (
              <button className="adm-btn" onClick={() => void runAction('заставка подсчёта', () => startCounting(navFrom(gameState)))}
                title="Заставка «считаем баллы» на проекторе">⏳ ПОДСЧЁТ</button>
            )}
          </div>
        )}

      </div>
      </div>

      {/* Порядок по макету: Игра (всё выше) → Команды → Служебное. Раньше
          «Команды» рендерился в AdminPage() над самим экраном вопроса —
          блок оказывался ПЕРЕД игрой, а не после. На широком экране этот же
          узел уезжает во вторую колонку — правилом CSS, не вторым JSX. */}
      <aside className="adm-side">
        <ResultsPanel pack={pack} gameState={gameState} teams={teams} />

        <DevSeedPanel pack={pack} gameState={gameState} />

        <ServiceDrawer pack={pack} round={round} gameState={gameState} offline={offline} />
      </aside>
    </div>
  )
}

/** Штраф за непоставленные ставки (10.85, HANDOFF §3gn): по каждой команде —
 *  сколько вычитается (или «будет −N», пока раунд не закрыт), разбивка по
 *  вопросам и кнопка «НЕ ШТРАФОВАТЬ / ВЕРНУТЬ». Размер считает
 *  lib/stakesPenalty.ts из строк answers — тот же, что в итогах. */
function StakesPenaltyPanel({ pack, round, gameState, teams, answers }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  teams: Team[]; answers: Answer[]
}) {
  const hint = useHint(8000)
  const ri = gameState.round_number
  const playMode = pack.settings?.play_mode
  const results = teams.map(t => ({ t, r: computeStakesPenalty(round, ri, t.id, answers, playMode) }))
  const warnings = [...new Set(results.flatMap(x => x.r.warnings))]
  const closed = stakesRoundClosed(round, ri, gameViewOf(pack, gameState)) || results.some(x => x.r.closed)
  const toggle = async (teamId: string, waive: boolean) => {
    try { await runAction('штраф за ставки', () => setStakesWaive(gameState.game_id, teamId, ri, waive)) }
    catch (e) { hint.show(`Не сохранено: ${e instanceof Error ? e.message : 'нет связи'}. Нажми ещё раз.`) }
  }
  return (
    <div className="adm-box stk-pen">
      <div className="adm-dim">ШТРАФ ЗА СТАВКИ · {closed ? 'начислен' : 'предпросмотр: пока идёт приём ответов минуса нет'}</div>
      {warnings.map(w => <div key={w} className="adm-warn">{w}</div>)}
      <div className="adm-dim">Команды без ответов тоже штрафуются: тестовые, дубли и «призраки» удали до конца раунда или нажми «НЕ ШТРАФОВАТЬ».</div>
      {results.map(({ t, r }) => (
        <div key={t.id} className="stk-pen-row">
          <span className="stk-pen-team" style={{ color: t.color }}>{t.name}</span>
          <span className={`stk-pen-sum${r.applied > 0 ? ' on' : ''}`}>
            {r.status === 'no_rows' && !r.closed && closed && results.some(x => x.r.closed) ? 'пришла после закрытия раунда — без штрафа'
              : r.status === 'no_rows' && !r.waived ? `нет ответов и ставок — ${r.applied > 0 ? 'штраф' : 'будет штраф'} −${r.amount}, можно отменить`
              : r.waived ? (r.amount > 0 ? `отменён (был −${r.amount})` : 'нет штрафа')
              : r.amount === 0 ? 'нет штрафа'
              : r.applied > 0 ? `−${r.applied}` : `будет −${r.amount}`}
          </span>
          {r.lines.length > 0 && (
            <span className="stk-pen-lines adm-dim">
              {r.lines.map(l => `В${l.index + 1}: ${l.kind === 'unused' ? 'нет ставки' : 'пустой ответ'} −${l.value}`).join(' · ')}
            </span>
          )}
          {(r.amount > 0 || r.waived) && (
            <button className="adm-link" onClick={() => void toggle(t.id, !r.waived)}>
              {r.waived ? 'ВЕРНУТЬ ШТРАФ' : 'НЕ ШТРАФОВАТЬ'}
            </button>
          )}
        </div>
      ))}
      <Hint text={hint.text} />
    </div>
  )
}

/** Служебное (8.62): смена раунда, рандомайзер команд, показ слайда,
 *  сброс плиток мелодии, смена пакета, новая игра — раньше разбросаны по
 *  подвалу россыпью ссылок, теперь под одним шевроном. Ничего из этого не
 *  нужно ведущему каждый вопрос, поэтому сворачиваем по умолчанию. */
function ServiceDrawer({ pack, round, gameState, offline }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  offline: ReturnType<typeof usePackOffline>
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className="adm-box">
      <button className="adm-cmd-row head" onClick={() => setOpen(o => !o)}>
        <span>{open ? '▾' : '▸'} служебное</span><span className="car">—</span>
      </button>
      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
          {/* 9.61 (HANDOFF §3bw): видно ли ведущему, прогнана ли миграция
              0014 — без неё запись мелодии продолжает работать (запасной
              путь в sessionBag.ts), просто без защиты от гонки записи. */}
          <div className="adm-dim" style={{ color: casEnabled(gameState) ? 'var(--ok)' : 'var(--danger)' }}>
            {casEnabled(gameState)
              ? '✓ защита от одновременных нажатий: включена'
              : '⚠ защита от одновременных нажатий: ВЫКЛЮЧЕНА — прогоните миграцию 0014 в SQL Editor'}
          </div>
          <RoundPicker pack={pack} current={gameState.round_number} />
          <TeamRandomizer />
          <OfflineDownloadPanel pack={pack} offline={offline} />
          <InfoSlidesButtons pack={pack} gameState={gameState} />
          {round.mechanic === 'melody' && (
            <button className="adm-link" onClick={async () => {
              if (!confirm('Сбросить раунд «Угадай мелодию»: все плитки снова доступны?\n\nСтавки, потраченные топ-ставки и звёздные плитки тоже обнулятся — звёзды разыграются заново.')) return
              await runAction('сброс плиток мелодии', () => room.patchSession(getRoomId(), { melody: {remoteTiming:gameState.melody?.remoteTiming, projectorMute:gameState.melody?.projectorMute} }))
            }}>↻ СБРОСИТЬ ПЛИТКИ МЕЛОДИИ</button>
          )}
          {round.mechanic === 'four_pics' && (
            <button className="adm-link" onClick={async () => {
              if (!confirm('Сбросить текущую фазу «3 попыток»: вопрос начнётся заново с фазы 1?')) return
              await runAction('сброс фазы «3 попыток»', () => clearReveal(gameState.melody ?? {}))
            }}>↻ СБРОСИТЬ ФАЗУ «3 ПОПЫТКИ»</button>
          )}
          <button className="adm-link" onClick={async () => {
            if (!confirm('Сменить пакет: игра вернётся в лобби с выбором пакета. Ответы и команды останутся.')) return
            await runAction('смена пакета', () => room.patchSession(getRoomId(), {
              phase: 'lobby', round_number: 0, question_index: 0,
              timer_started_at: null, reveal: false, melody: {remoteTiming:gameState.melody?.remoteTiming},
            }))
          }}>⇄ СМЕНИТЬ ПАКЕТ</button>
          <button className="adm-link danger" onClick={() => {
            if (confirm('НОВАЯ ИГРА: сбросить состояние игры? Ответы останутся в БД.'))
              void runAction('новая игра', () => resetGame())
          }}>⟲ НОВАЯ ИГРА (ПОЛНЫЙ СБРОС)</button>
          <ImportLocalGamePanel />
          <ResetServiceWorkerButton />
        </div>
      )}
    </div>
  )
}

/** Шаг 8 плана офлайн-устойчивости: аварийный выход, если Service Worker
 *  (кеш самого приложения — `public/sw.js`) начал мешать, а не помогать —
 *  например отдаёт что-то устаревшее. Без этой кнопки чинится только через
 *  DevTools на чужом ноутбуке, а ведущий в этот момент стоит с микрофоном.
 *  Снимает регистрацию SW, чистит ВСЕ кеши Cache API этого origin и
 *  перезагружает страницу. Игру и ответы команд не трогает — это только
 *  кеш статики в браузере, не данные на сервере. */
function ResetServiceWorkerButton() {
  const [busy, setBusy] = useState(false)
  return (
    <button className="adm-link danger" disabled={busy} onClick={async () => {
      if (!confirm('Сбросить кеш приложения (Service Worker) и перезагрузить страницу?\n\n'
        + 'Игра и ответы команд на сервере не пострадают — это только кеш файлов в браузере.')) return
      setBusy(true)
      try {
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations()
          await Promise.all(regs.map(r => r.unregister()))
        }
        if ('caches' in window) {
          const keys = await caches.keys()
          await Promise.all(keys.map(k => caches.delete(k)))
        }
      } finally {
        location.reload()
      }
    }}>{busy ? 'сбрасываю…' : '⚠ СБРОСИТЬ КЕШ ПРИЛОЖЕНИЯ И ПЕРЕЗАГРУЗИТЬ'}</button>
  )
}

/** Шаг 7 плана офлайн-устойчивости: приём файла экспорта локального
 *  сервера бара (`GET /api/export` на `local-server/server.mjs`, скачанного
 *  ведущим со страницы `/local`) и заливка его в облако — одноразово,
 *  ручным подтверждением, без автомерджа (см. `lib/importLocalGame.ts`). */
function ImportLocalGamePanel() {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setErr(null)
    setBusy(true)
    try {
      const text = await file.text()
      const data = parseLocalExport(text)
      const summary = await summarizeLocalImport(data)
      const ok = confirm(
        `Залить локальную игру «${file.name}» в облако?\n\n${summaryText(summary)}\n\n`
        + 'Заливка одноразовая и необратимая: перезаписанные записи не восстановить.',
      )
      if (!ok) return
      await runAction('заливка локальной игры в облако', () => importLocalGame(data))
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'не удалось разобрать файл')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="adm-box">
      <label className="adm-link" style={{ display: 'block', cursor: busy ? 'wait' : 'pointer' }}>
        ⇧ ЗАЛИТЬ ЛОКАЛЬНУЮ ИГРУ В ОБЛАКО
        <input type="file" accept=".json" disabled={busy}
          style={{ display: 'block', marginTop: 6, fontSize: 12 }}
          onChange={e => void onPick(e)} />
      </label>
      {busy && <div className="adm-dim">разбираю файл…</div>}
      {err && <div className="adm-dim" style={{ color: '#ef4444' }}>{err}</div>}
    </div>
  )
}

// ── Проверка ответов (перенос AdminAnswersView) ──
function AnswersView({ pack, round, gameState, answers, teams, onGrade }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  answers: Answer[]; teams: Team[]
  onGrade: (a: Answer, correct: boolean) => Promise<void>
}) {
  const step = gameState.question_index
  const questions = round.questions.filter(q => !q.hidden)
  const total = questions.length
  const q = questions[step]
  const [ungraded,setUngraded]=useState(false)
  const rows = answers.filter(a => a.question_ref === `q-${q?.id}`)
  const last = gameState.round_number + 1 >= pack.rounds.length
  const [hideOn] = useHideAnswers()
  const paperMode = pack.settings?.play_mode === 'paper'
  const showSb = !!(round.settings as { show_scoreboard_after?: boolean }).show_scoreboard_after
  const pauseAfter = !!(round.settings as {break_after_minutes?:number}).break_after_minutes
  const recapOn = !!(round.settings as { recap_before_answers?: boolean }).recap_before_answers

  // Запасное автораскрытие. Основной таймер (3 с) — на проекторе (ShowAnswers); если его вкладка спит/скрыта, ответ
  // раньше не раскрывался вообще. Пульт ведущего дублирует его с запасом (6 с): запись идёт с `from`, а уже
  // достигнутое состояние navGuard не пишет повторно — двойного раскрытия и повторных анимаций нет.
  const revealed = gameState.reveal
  useEffect(() => {
    if (revealed || !q) return
    const from = navFrom(gameState)
    const t = setTimeout(() => { void revealAnswer(from).catch(quietStale) }, 6000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealed, step, gameState.round_number, q?.id])

  return (
    <div className="adm-answers">
      <div className="adm-answers-head">
        <div className="adm-brand">ОТВЕТЫ КОМАНД</div>
        <div className="adm-dim">ВОПРОС {step + 1} / {total}</div>
      </div>
      {q && <div className="adm-correct">Верный:{' '}
        <SecretAnswer revealed={!!gameState.reveal} resetKey={`a-${q.id}`}><b>{correctOf(q)}</b></SecretAnswer></div>}

      {/* На бумаге команды пишут на бланк, а не в телефон — ответов в базе
          на КАЖДЫЙ вопрос физически нет, только итоговый балл за раунд
          (см. «Команды → Внести баллы»). Обычное «ответов нет» тут читалось
          бы как сбой, а не как норма для этого режима. */}
      {rows.length === 0 && (
        <div className="adm-empty">{paperMode
          ? 'команды пишут на бланк — сверки по ответам здесь нет'
          : 'ответов нет'}</div>
      )}
      {rows.length>0&&<button className="adm-btn" aria-pressed={ungraded} onClick={()=>setUngraded(!ungraded)}>
        {ungraded?'Все ответы':'Без оценки'} · {ungraded?rows.length:rows.filter(a=>a.is_correct==null).length}
      </button>}
      {rows.filter(a=>!ungraded||a.is_correct==null).map(a => {
        const team = teams.find(t => t.id === a.team_id)
        // Пока ведущий не оценил сам — подсказка автопроверки, тем же
        // приёмом, что уже красит разбор ответов на проекторе для зала
        // (a.is_correct ?? autocheck(...), см. HostScreen.tsx:ShowAnswers).
        // Нажатие любой из кнопок — это уже РЕШЕНИЕ ведущего, а не догадка.
        const shown = a.is_correct ?? (q && !(hideOn && !gameState.reveal) ? autocheck(q.answer, a.answer_text) : null)
        return (
          <div key={a.id} className="adm-answer" style={{
            borderLeft: `4px solid ${a.is_correct === true ? '#22c55e' : a.is_correct === false ? '#ef4444' : (team?.color ?? '#333')}`,
          }}>
            <div className="adm-answer-top">
              <span style={{ color: team?.color, fontWeight: 700 }}>
                <TeamName team={team} markClass="pl-team-icon" /></span>
              <span className="adm-answer-text">{a.answer_text || '—'}
                {a.stake != null && <span className="acc"> · ст.{a.stake}</span>}</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className={`adm-grade ok${shown === true ? ' on' : ''}`}
                onClick={() => {if(a.is_correct==null||a.is_correct===true||confirm('Изменить уже выставленную оценку?'))void onGrade(a, true)}}>✓ ВЕРНО</button>
              <button className={`adm-grade no${shown === false ? ' on' : ''}`}
                onClick={() => {if(a.is_correct==null||a.is_correct===false||confirm('Изменить уже выставленную оценку?'))void onGrade(a, false)}}>✗ НЕВЕРНО</button>
            </div>
          </div>
        )
      })}

      <div className="adm-answers-nav">
        {/* На первом вопросе разбора «Назад» раньше просто гас — вернуться
            во «время ответов» или к повтору вопросов было некуда, хотя
            маршрут туда есть (см. RoundView.goBack). */}
        <button className="adm-btn" onClick={() => {
          // 9.78: только если разбор всё ещё на этом вопросе (lib/navGuard.ts)
          const from = navFrom(gameState)
          if (step > 0) { void runAction('предыдущий ответ', () => gotoAnswers(step - 1, true, from)); return }
          if (recapOn) void runAction('назад к повтору вопросов', () => setPhase('recap', from))
          else void runAction('назад ко времени ответов', () => startAnswerTime(from))
        }}>← НАЗАД</button>
        {/* Пока ответ не раскрыт, главное действие — раскрыть его (раньше кнопки на пульте не было вовсе:
            раскрытие зависело от авто-таймера на проекторе). Повторное нажатие безопасно: патч уже достигнутого
            состояния ничего не пишет (navGuard.targetReached), анимации не перезапускаются. */}
        {!gameState.reveal ? (
          <MainButton className="adm-btn primary" onClick={() => void runAction('показ ответа', () => revealAnswer(navFrom(gameState)))}>
            ПОКАЗАТЬ ОТВЕТ</MainButton>
        ) : (
        <MainButton className="adm-btn primary" onClick={() => {
          if (step < total - 1) {
            void runAction('следующий ответ', () => gotoAnswers(step + 1, false, navFrom(gameState))); return
          }
          // настройка раунда «показать табло» раньше игнорировалась здесь:
          // после разбора сразу уходили в финал или в табло независимо от неё
          const from = navFrom(gameState)
          if (showSb || pauseAfter) { const plan=afterRoundPlan(pack,gameState);void runAction(plan.label, plan.run); return }
          // на бумаге между последним раундом и итогами всегда есть пауза:
          // ведущий сводит бланки. Ведём зал на заставку подсчёта, а не в финал
          if (last) {
            // слайд «перед итогами», если он назначен, идёт первым
            const sl = slideBeforeFinale(pack.settings?.info_slides)
            if (sl != null) { void runAction('показ слайда', () => showSlide(sl, from)); return }
            if (paperMode) { void runAction('подсчёт', () => startCounting(from)); return }
            void runAction('переход к финалу', () => finishGame(gameState.pack_id, false, from)); return
          }
          else void runAction('переход к раунду', () => gotoRound(gameState.round_number + 1,
            slideForRound(pack.settings?.info_slides, gameState.round_number + 1) ?? undefined, from))
        }}>{step < total - 1 ? 'СЛЕД. ВОПРОС →'
          : showSb ? 'К табло' : pauseAfter ? 'Перерыв' : last ? (paperMode ? 'К ПОДСЧЁТУ →' : 'ФИНАЛ →') : 'СЛЕД. РАУНД →'}</MainButton>
        )}
      </div>
    </div>
  )
}

function correctOf(q: LoadedPack['rounds'][number]['questions'][number]): string {
  const a = q.answer as unknown as Record<string, unknown>
  const d = a.display ?? a.correct ?? a.word ?? a.phrase ?? a.correct_choice ?? a.correct_order ??
    (Array.isArray(a.correct_pairs) ? (a.correct_pairs as string[]).join(' ') : '—')
  return Array.isArray(d) ? d.join(' · ') : String(d)
}

// ── Шпаргалка ведущего по фазам (перенос QuestionTextOnly) ──
function QuestionTextOnly({ round, gameState }: {
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const step = gameState.question_index
  const phase = gameState.phase
  if (phase === 'round_intro') return (
    <div className="adm-centered">
      <div className="adm-h1">{round.title_lines.join(' ')}</div>
      <div className="adm-dim">{metaLine(round)}</div>
      <div style={{ textAlign: 'left', maxWidth: 340, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {round.rules.map((r, i) => <div key={i} style={{ fontSize: 14, opacity: .8 }}>{i + 1}. {r}</div>)}
      </div>
    </div>
  )
  if (phase === 'answer_time') return (
    <div className="adm-centered"><div className="adm-h1 ok">ОЖИДАЮ ОТВЕТЫ</div></div>
  )
  if (phase === 'scoreboard') return (
    <div className="adm-centered"><div className="adm-h1">ТАБЛО</div>
      <div className="adm-dim">команды смотрят промежуточные результаты</div></div>
  )
  if (phase === 'break') return (
    <div className="adm-centered"><div className="adm-h1">ПЕРЕРЫВ</div>
      <div className="adm-dim">по кнопке ниже игра пойдёт дальше</div></div>
  )
  if (phase === 'question') {
    const q = round.questions[step]
    // Текст вопроса и ответ — с выравниванием по правому краю (запрошено
    // отдельно): картинку/медиа сюда сознательно не выводим, это шпаргалка
    // для чтения вслух, а не копия экрана зала.
    return (
      <div className="adm-qgame">
        <div className="adm-dim" style={{ textAlign: 'right' }}>ВОПРОС {step + 1} / {round.questions.length}</div>
        <div className="adm-qtext">{q?.question_text || '(без текста — только медиа на проекторе)'}</div>
        {q && <div className="adm-correct">Верный:{' '}
          <SecretAnswer revealed={!!gameState.reveal} resetKey={`q-${q.id}`}><b>{correctOf(q)}</b></SecretAnswer></div>}
        {q?.answer_note && <div className="adm-dim" style={{ textAlign: 'right' }}>
          <SecretAnswer revealed={!!gameState.reveal} resetKey={`n-${q.id}`}>{q.answer_note}</SecretAnswer></div>}
        {/* «Наоборот» (10.88): проектор пишет сюда итог разворота; не получилось — звук вопроса не играет вовсе */}
        {q?.media.reverse && (gameState.melody?.reverse?.qid === q.id && gameState.melody.reverse.state === 'failed'
          ? <div className="adm-audio-chip bad" role="status">⚠ «Наоборот»: звук вопроса НЕ играет — {reverseFailText(gameState.melody.reverse.reason)}. Читайте вопрос сами</div>
          : <div className="adm-audio-chip ok" role="status">↺ Звук вопроса играет задом наперёд</div>)}
      </div>
    )
  }
  return null
}

// ── «Ответили N из M» (перенос AnsweredIndicator) ──
function AnsweredIndicator({ round, gameState, answers, teams }: {
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  answers: Answer[]; teams: Team[]
}) {
  const q = round.questions[gameState.question_index]
  const filled = [...teams].sort((x, y) => x.name.localeCompare(y.name)).map(t => ({
    team: t,
    done: answers.some(a => a.team_id === t.id && a.question_ref === `q-${q?.id}` && a.answer_text?.trim()),
  }))
  const doneCount = filled.filter(f => f.done).length
  return (
    <details className="remote-replies">
      <summary>Ответили <strong>{doneCount} / {teams.length}</strong></summary>
      <progress value={doneCount} max={Math.max(1,teams.length)} />
      <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
        {filled.map(({ team, done }) => (
          <span key={team.id} className={`adm-chip${done ? ' done' : ''}`}>
            {done ? '✓ ' : ''}<TeamName team={team} markClass="pl-team-icon" />
          </span>
        ))}
      </div>
    </details>
  )
}

/** «Время ответов» (8.62): голый счётчик секунд — те же startedAt/seconds,
 *  что и у стилизованного таймера на проекторе (lib/gameActions.ts:
 *  startAnswerTime пишет timer_started_at), просто без колец и подсветки —
 *  и по сколько вопросов раунда сдала каждая команда, не по одному вопросу
 *  за раз, как AnsweredIndicator: во «время ответов» отвечают на весь
 *  раунд сразу. */
function AnswerTimeBoard({ round, gameState, answers, teams, showTally }: {
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  answers: Answer[]; teams: Team[]
  /** На бумаге команды пишут на бланк — в базе нет данных, кто сколько
   *  сдал, список был бы всегда «0 из N». */
  showTally: boolean
}) {
  const seconds = (round.settings as { answerTimeSeconds?: number }).answerTimeSeconds ?? 60
  const now = useNow(500)
  const startedAt = gameState.timer_started_at ? new Date(gameState.timer_started_at).getTime() : null
  const left = startedAt ? Math.max(0, Math.ceil(seconds - (now - startedAt) / 1000)) : seconds
  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')

  const refs = new Set(round.questions.filter(q => !q.hidden).map(q => `q-${q.id}`))
  const total = refs.size
  const tally = [...teams].sort((a, b) => a.name.localeCompare(b.name)).map(t => ({
    team: t,
    done: answers.filter(a => a.team_id === t.id && refs.has(a.question_ref) && a.answer_text?.trim()).length,
  }))

  return (
    <div style={{ textAlign: 'center', width: '100%' }}>
      <div className="adm-counter" style={{ fontSize: 40, color: left <= 10 ? '#ef4444' : undefined }}>
        {mm}:{ss}
      </div>
      <div className="adm-dim">до конца времени на ответы</div>
      {showTally && <details className="remote-replies"><summary>Команды · {teams.length}</summary><div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 14 }}>
        {tally.map(({ team, done }) => (
          <div key={team.id} style={{ display: 'flex', justifyContent: 'space-between',
            fontSize: 14, borderBottom: '1px solid #1c2740', paddingBottom: 6 }}>
            <span style={{ color: team.color }}><TeamName team={team} markClass="pl-team-icon" /></span>
            <span className="adm-dim">{done} / {total}</span>
          </div>
        ))}
      </div></details>}
    </div>
  )
}

// ── Бумажный режим: ручные баллы за раунд ──
/** Команды в админке. На бумаге это ЕДИНСТВЕННЫЙ способ их завести:
 *  QR никто не сканирует, значит регистрации с телефонов не будет. */
function TeamsPanel({ gameId, teams }: { gameId: string; teams: Team[] }) {

  const [name, setName] = useState('')
  const addIdRef = useRef(uuid())
  const [busy, setBusy] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const hint = useHint()

  const add = async () => {
    const n = name.trim()
    if (busy) return
    // Пустое поле — не молчаливый отказ, а объяснение: на бумажной игре
    // команды заводит ведущий руками, и «ничего не произошло» здесь особенно
    // сбивает с толку.
    if (!n) return hint.show('Впиши название команды в поле слева, потом жми «+ ДОБАВИТЬ».', inputRef.current)
    if (teams.some(t => t.name.toLowerCase() === n.toLowerCase()))
      return hint.show(`Команда «${n}» уже есть. Придумай другое название, иначе на табло их не различить.`, inputRef.current)
    hint.clear()
    setBusy(true)
    try {
      // id попытки: если ответ потерялся и ведущий жмёт снова — это та же
      // команда, а не вторая «Ёжики» (с 10.80 имя больше не уникально в базе)
      await registerTeam(n, nextFreeColor(teams.map(t => t.color)), gameId, null, addIdRef.current)
      addIdRef.current = uuid()
      setName('')
    } finally { setBusy(false) }
  }

  return (
    <div className="adm-box">
      <div className="adm-dim">КОМАНДЫ ({teams.length})</div>
      {teams.length === 0 && <div className="adm-dim">Ни одной команды. Добавь их здесь —
        на бумаге сами они не подключатся.</div>}
      {[...teams].sort((a, b) => a.name.localeCompare(b.name)).map(t => (
        <div key={t.id} className="paper-row">
          <span className="team-dot" style={{ background: t.color }} />
          <input defaultValue={t.name} style={{ flex: 1, minWidth: 0 }}
            onBlur={e => { const v = e.target.value.trim()
              if (v && v !== t.name) void renameTeam(t.id, v) }} />
          <button className="adm-btn danger" style={{ flex: '0 0 auto', padding: '8px 12px' }}
            onClick={() => { if (confirm(`Удалить «${t.name}» вместе с её баллами?`)) void deleteTeam(t.id) }}>✕</button>
        </div>
      ))}
      <div className="paper-row">
        <input ref={inputRef} placeholder="Название команды" value={name} style={{ flex: 1, minWidth: 0 }}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') void add() }} />
        <button className="adm-btn primary" style={{ flex: '0 0 auto' }}
          disabled={busy} onClick={() => void add()}>+ ДОБАВИТЬ</button>
      </div>
      <Hint text={hint.text} />
    </div>
  )
}

function PaperScores({ pack, gameState, teams }: {
  pack: LoadedPack; teams: Team[]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const answers = useAnswers(gameState.game_id)
  // раунд, который правим: по умолчанию текущий, но можно вернуться к прошлым —
  // на бумаге ошибки в подсчёте всплывают уже после того, как раунд закрыт
  const [ri, setRi] = useState(gameState.round_number)
  useEffect(() => { setRi(gameState.round_number) }, [gameState.round_number])
  const [vals, setVals] = useState<Record<string, string>>({})
  const [saved, setSaved] = useState<Record<string, boolean>>({})
  const hint = useHint(12000)   // ошибку записи держим на экране дольше

  // подтягиваем уже сохранённые баллы, иначе ведущий правит вслепую
  const stored = new Map<string, number>()
  for (const a of answers) {
    if (a.question_ref === `q-paper-${ri}`) stored.set(a.team_id, Number(a.stake ?? 0))
  }
  useEffect(() => { setVals({}); setSaved({}) }, [ri])

  const save = async (teamId: string) => {
    const raw = vals[teamId]
    const pts = Number(raw === undefined || raw === '' ? stored.get(teamId) ?? 0 : raw)
    if (Number.isNaN(pts)) return hint.show('Балл должен быть числом. Дробные пиши через точку.')
    // onConflict ОБЯЗАН совпадать с уникальным индексом в базе, а он —
    // `unique (team_id, question_ref)` (миграция 0001). Здесь стояло
    // «team_id,game_id,question_ref», такого индекса нет, и Postgres отвечал
    // 400: «no unique or exclusion constraint matching the ON CONFLICT
    // specification». Баллы не сохранялись НИ РАЗУ, а галочка всё равно
    // загоралась зелёным — потому что ошибку никто не смотрел. В итогах
    // стояли нули, и понять причину можно было только из консоли браузера.
    try {
      await runAction('баллы за раунд (бумага)', () => room.upsertAnswers([{
        team_id: teamId, game_id: gameState.game_id, question_ref: `q-paper-${ri}`,
        round_number: ri, answer_text: String(pts), stake: pts, is_correct: true,
        updated_at: new Date().toISOString(),
      }]))
    } catch (err) {
      // молчать нельзя: на бумаге это единственный источник баллов
      return hint.show(`Балл НЕ сохранён: ${(err as Error).message}. Проверь связь и нажми ещё раз.`)
    }
    hint.clear()
    setSaved(v => ({ ...v, [teamId]: true }))
    setTimeout(() => setSaved(v => ({ ...v, [teamId]: false })), 1500)
  }

  const isDuel = pack.rounds[ri]?.mechanic === 'melody_duel' || pack.rounds[ri]?.mechanic === 'maze'
  const duelAuto = isDuel ? computeRoundScores(pack, teams, answers) : new Map<string, number[]>()
  const scored = pack.rounds.map((r, i) => ({ r, i })).filter(x => !x.r.off_scoreboard)
  const sum = teams.reduce((acc, t) => acc + (Number(vals[t.id] ?? stored.get(t.id) ?? 0) || 0), 0)

  return (
    <div className="adm-box">
      <div className="adm-dim">БАЛЛЫ ЗА РАУНД (БУМАГА)</div>
      {/* выбор раунда: правки задним числом — обязательный сценарий на бумаге */}
      <div className="paper-rounds">
        {scored.map(({ r, i }) => (
          <button key={r.id} className={`adm-round${i === ri ? ' active' : ''}`}
            onClick={() => setRi(i)}>Р{displayRoundNumber(pack, i)}</button>
        ))}
      </div>
      {ri !== gameState.round_number &&
        <div className="adm-warn">правишь ПРОШЛЫЙ раунд Р{displayRoundNumber(pack, ri)}</div>}
      {/* на бумаге ставок в базе нет — штраф за непоставленные не считается сам */}
      {(pack.rounds[ri]?.settings as { penalizeMissingStakes?: boolean } | undefined)?.penalizeMissingStakes
        && pack.rounds[ri]?.mechanic === 'stakes_unique' &&
        <div className="adm-warn">В этом раунде включён штраф за непоставленные ставки. На бумаге он
          сам не считается — впишите баллы уже с учётом штрафа.</div>}
      {/* «Дуэль мелодий» на бумаге считается сама (✓ на пульте); введённое здесь ЗАМЕНИТ счёт раунда у команды (HANDOFF §3hd, этап 7) */}
      {pack.rounds[ri]?.mechanic === 'melody_duel' &&
        <div className="adm-warn">Баллы дуэли считаются сами — по «Верно» на пульте. Число, внесённое здесь,
          ЗАМЕНИТ их у этой команды (в поле — то, что насчитано сейчас).</div>}
      {/* «Лабиринт» на бумаге: очки раунда пишет проектор в `q-maze-res-<раунд>`, введённое здесь ЗАМЕНИТ их (HANDOFF §3he, этап 7) */}
      {pack.rounds[ri]?.mechanic === 'maze' &&
        <div className="adm-warn">Баллы лабиринта считаются сами — по «Верно» на пульте и местам на выходе. Число,
          внесённое здесь, ЗАМЕНИТ их у этой команды (в поле — то, что насчитано сейчас).</div>}
      {[...teams].sort((x, y) => x.name.localeCompare(y.name)).map(t => {
        const has = stored.has(t.id)
        const auto = isDuel && !has ? duelAuto.get(t.id)?.[ri] : undefined
        return (
          <div key={t.id} className="paper-row">
            <span style={{ color: t.color, flex: 1 }}><TeamName team={t} markClass="pl-team-icon" /></span>
            <input inputMode="numeric" className={has ? 'has' : ''}
              style={{ width: 80, textAlign: 'center' }}
              value={vals[t.id] ?? (has ? String(stored.get(t.id)) : '')}
              placeholder={auto != null ? String(auto) : '—'}
              onChange={e => setVals(v => ({ ...v, [t.id]: e.target.value }))} />
            <button className={`adm-btn ok${saved[t.id] ? ' flash' : ''}`}
              style={{ flex: '0 0 auto', padding: '8px 14px' }}
              onClick={() => void save(t.id)}>{saved[t.id] ? '✔' : '✓'}</button>
          </div>
        )
      })}
      <Hint text={hint.text} />
      <div className="adm-dim">введено за раунд: {sum} · без оценки: {
        teams.filter(t => !stored.has(t.id) && !vals[t.id]).length}</div>
    </div>
  )
}

/** Пульт на время подсчёта (игра в баре). */
function CountingPanel({ pack, gameState, teams }: {
  pack: LoadedPack; teams: Team[]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  return (
    <div className="adm-pad">
      <div className="adm-h1">СЧИТАЕМ БАЛЛЫ</div>
      <div className="adm-dim">На проекторе — заставка с отсчётом. Внеси баллы за
        раунды и, когда всё сойдётся, уводи зал к итогам.</div>
      <PaperScores pack={pack} gameState={gameState} teams={teams} />
      {/* CountingPanel существует только в бумажном режиме (фаза «considering»
          включается кнопкой, которая сама видна лишь при paperMode) — сценарий
          финала сразу «награждение», выбирать «шоу» тут незачем. */}
      <MainButton className="adm-btn primary adm-start-question"
        onClick={() => void finishGame(gameState.pack_id, true)}>ПЕРЕЙТИ К ИТОГАМ →</MainButton>
    </div>
  )
}

/** Оверлей блока «Команды» (8.62): шторка снизу на телефоне, модалка по
 *  центру на широком экране (переключает только медиазапрос, см.
 *  .adm-ov-backdrop). Раскрытие НА МЕСТЕ не подходит: внутри — таблица на
 *  N раундов со скроллом и форма со списком правок, которые в узкой боковой
 *  колонке не поместятся, а на телефоне двигали бы «Служебное» и низ экрана
 *  при каждом открытии — кнопки ведущего в этом проекте держат на
 *  стабильном месте (см. .host-actions). */
function AdmOverlay({ title, onClose, children }: {
  title: string; onClose: () => void; children: React.ReactNode
}) {
  // Без этого фон страницы под шторкой оставался прокручиваемым — на
  // телефоне это давало ровно то самое «залипание» при вводе баллов:
  // тапаешь по клавиатуре/полю ввода, страница ПОЗАДИ шторки чуть
  // прокручивается или скроллится вместе с открытием клавиатуры, и
  // следующий тап по кнопке «✓» физически попадает уже не в неё, а в
  // то, что оказалось под пальцем на фоне. Стандартный приём модалок —
  // блокировать скролл body, пока оверлей открыт, и вернуть как было
  // при закрытии.
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])
  return (
    <div className="adm-ov-backdrop" onClick={onClose}>
      <div className="adm-ov-panel" onClick={e => e.stopPropagation()}>
        <div className="adm-ov-head">
          <span>{title}</span>
          <button type="button" className="adm-ov-close" onClick={onClose} aria-label="Закрыть">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

/** Блок «Команды» (8.59, переверстан 8.62) — таблица результатов, ручная
 *  коррекция баллов (или «внести баллы» на бумаге) и оценки игры. Раньше
 *  жили только внутри FinalePanel (видны лишь на фазе «финал»), а ведущему
 *  нужна сверка в ЛЮБОЙ момент игры, не только в конце. Рендерится в
 *  AdminPage() безусловно (пока выбран пакет и есть команды), а не по фазе.
 *  Сама себе тянет ответы за ВСЮ игру (useAnswers(gameId) без round_number)
 *  — top-level `answers` в AdminPage() нарочно обрезан текущим раундом (для
 *  панели проверки ответов ЭТОГО раунда), для подсчёта итогов такой
 *  обрезанный список даст неверную сумму. */
function ResultsPanel({ pack, gameState, teams, initiallyOpen=false }: {
  initiallyOpen?: boolean
  pack: LoadedPack
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  teams: Team[]
}) {
  const gameId = gameState.game_id
  const answers = useAnswers(gameId)
  const shownAt = useQuestionShown(gameId)
  const totals = computeTotals(pack, teams, answers)
  const perRound = computeRoundScores(pack, teams, answers)
  const scored = pack.rounds.filter(r => !r.off_scoreboard)
  const rows = rankTeams(teams, totals, answers, perRound)
  const paperMode = pack.settings?.play_mode === 'paper'
  const [open, setOpen] = useState<'roster' | 'results' | 'adjust' | 'ratings' | null>(null)
  // Свёрнут по умолчанию — как «Служебное»: строки-превью на постоянном
  // экране вопроса занимали место каждый раз, хотя нужны не на каждом
  // вопросе. Сворачивается/разворачивается мгновенно (обычный JSX-if, не
  // ленивая загрузка) — данные уже под рукой из хуков выше, показывать
  // нечего ждать.
  const [expanded, setExpanded] = useState(initiallyOpen)

  const existingAdjust = answers.filter(a =>
    a.question_ref.startsWith('q-adjust-') && !isStakesServiceRef(a.question_ref)
    && Number(a.stake ?? 0) !== 0).length

  // Закрыватель штрафа за ставки (10.85) — СТРАХОВКА: основной путь — переходы в gameActions.nav. Когда раунд со штрафом закрыт по
  // состоянию игры (разбор/табло/перерыв/следующий раунд), а маркера у команды
  // нет — дописываем. Идемпотентно (один ключ на команду), сам перепишет только
  // недостающее; `written` — чтобы не слать одно и то же каждые 2 с опроса.
  const written = useRef(new Set<string>())
  useEffect(() => {
    if (answers.length === 0 || teams.length === 0) return
    const todo = markersToWrite(pack, teams.map(t => t.id), answers, gameViewOf(pack, gameState))
      .filter(x => !written.current.has(`${gameId}:${x.ri}:${x.teamId}:${gameState.phase}:${gameState.round_number}`))
    if (todo.length === 0) return
    todo.forEach(x => written.current.add(`${gameId}:${x.ri}:${x.teamId}:${gameState.phase}:${gameState.round_number}`))
    // closeStakesRounds сам перечитывает состояние и решает по свежему (а не по смеси двух опросов)
    void closeStakesRounds(pack, gameId)
      .then(n => { if (n === 0) todo.forEach(x => written.current.delete(`${gameId}:${x.ri}:${x.teamId}:${gameState.phase}:${gameState.round_number}`)) })
      .catch(() => { todo.forEach(x => written.current.delete(`${gameId}:${x.ri}:${x.teamId}:${gameState.phase}:${gameState.round_number}`)) })
  }, [pack, teams, answers, gameState, gameId])

  return (
    <>
      <div className="adm-box">
        <button className="adm-cmd-row head" onClick={() => setExpanded(e => !e)}>
          <span>{expanded ? '▾' : '▸'} команды</span><span className="car">—</span>
        </button>
        {expanded && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
        {/* На бумаге QR никто не сканирует — список команд заводит ведущий
            здесь же, рядом с баллами, а не отдельным блоком в другом месте
            экрана (были рассинхронизированы — заводишь команду в одном
            разделе, баллы ей ставишь в другом). */}
        {paperMode && (
          <button className="adm-cmd-row" onClick={() => setOpen('roster')}>
            <span>▸ Список команд</span><span className="car">{teams.length}</span>
          </button>
        )}
        <button className="adm-cmd-row" onClick={() => setOpen('results')}>
          <span>▸ Таблица результатов</span><span className="car">сверка</span>
        </button>
        <button className="adm-cmd-row" onClick={() => setOpen('adjust')}>
          <span>▸ {paperMode ? 'Внести баллы за раунд' : 'Ручная коррекция баллов'}</span>
          <span className="car">{paperMode ? '' : (existingAdjust > 0 ? `${existingAdjust} правок` : '')}</span>
        </button>
        {!paperMode && (
          <button className="adm-cmd-row" onClick={() => setOpen('ratings')}>
            <span>▸ Оценки игры</span><span className="car">★</span>
          </button>
        )}
        </div>
        )}
      </div>

      {open === 'roster' && (
        <AdmOverlay title="Список команд" onClose={() => setOpen(null)}>
          <TeamsPanel gameId={gameId} teams={teams} />
        </AdmOverlay>
      )}

      {open === 'results' && (
        <AdmOverlay title="Таблица результатов" onClose={() => setOpen(null)}>
          <div className="adm-score-wrap">
            <table className="adm-score-table">
              <thead>
                <tr>
                  <th>#</th><th>Команда</th>
                  {scored.map((r, i) => <th key={r.id}>Р{i + 1}</th>)}
                  <th>Σ</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(row => {
                  const t = row.team
                  const all = perRound.get(t.id) ?? []
                  return (
                    <tr key={t.id}>
                      <td>{row.place}{row.shared && '='}</td>
                      <td style={{ color: t.color }}><TeamName team={t} markClass="pl-team-icon" /></td>
                      {scored.map(r => <td key={r.id}>{all[pack.rounds.indexOf(r)] ?? 0}</td>)}
                      <td className="total">{totals.get(t.id) ?? 0}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <button className="adm-link" onClick={() => {
            const stamp = new Date().toISOString().slice(0, 16).replace('T', '_').replace(':', '-')
            const safe = pack.name.replace(/[^\wА-Яа-яЁё-]+/g, '_').slice(0, 40)
            const csv = exportAnswersCsv(pack, teams, answers, shownAt)
            const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
            const a = document.createElement('a')
            a.href = url; a.download = `${safe}_ответы_${stamp}.csv`; a.click()
            URL.revokeObjectURL(url)
          }}>⤓ ВЫГРУЗИТЬ ОТВЕТЫ (CSV)</button>
        </AdmOverlay>
      )}

      {open === 'adjust' && (
        <AdmOverlay title={paperMode ? 'Внести баллы за раунд' : 'Ручная коррекция баллов'}
          onClose={() => setOpen(null)}>
          {paperMode
            ? <PaperScores pack={pack} gameState={gameState} teams={teams} />
            : <ScoreAdjustPanel pack={pack} gameId={gameId} teams={teams} answers={answers} />}
        </AdmOverlay>
      )}

      {open === 'ratings' && !paperMode && (
        <AdmOverlay title="Оценки игры" onClose={() => setOpen(null)}>
          <RatingsBody pack={pack} gameState={gameState} />
        </AdmOverlay>
      )}
    </>
  )
}

// ── Финал ──
function FinalePanel({ pack, gameId, teams, gameState }: {
  pack: LoadedPack | null; gameId: string; teams: Team[]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']> | null
}) {
  const answers = useAnswers(gameId)
  const mode = gameState ? finaleMode(gameState) : 'secret'
  const bar = mode === 'bar'
  const step = gameState?.question_index ?? 0
  const scoredRounds = pack ? pack.rounds.filter(r => !r.off_scoreboard).length : 0
  // Те же места, что считает и показывает проектор (components/… нет,
  // логика короткая — держим формулу один в один с HostScreen.tsx:Finale,
  // чтобы подпись кнопки и то, что реально откроется на экране, не
  // разъезжались). Плотная нумерация мест (lib/ranking.ts) — раньше
  // жёсткий список [3,2,1] предполагал ровно три РАЗНЫХ места, а при
  // ничьей или маленьком числе команд третьего места могло не быть вовсе:
  // шаг «показать 3 место» открывал пустоту, а подписи следующих кнопок
  // после этого расходились со start тем, что реально видно на экране.
  const totals = pack ? computeTotals(pack, teams, answers) : new Map<string, number>()
  const roundScores = pack ? computeRoundScores(pack, teams, answers) : new Map<string, number[]>()
  const rows = rankTeams(teams, totals, answers, roundScores)
  const places = [...new Set(rows.map(r => r.place))].filter(p => p <= 3).sort((a, b) => b - a)
  return (
    <div className="adm-pad">
      <div className="adm-h1">ФИНАЛ</div>
      <div className="adm-dim">Команд: {teams.length} · ответов: {answers.length}</div>
      {pack && <div className="adm-dim">Пакет: {pack.name}</div>}

      {pack && gameState && <>
        <div className="adm-box">
          <div className="adm-dim">СЦЕНАРИЙ</div>
          {(['secret', 'show', 'bar'] as const).map(key =>
            <button type="button" key={key} className={`adm-btn${mode === key ? ' primary' : ''}`}
              aria-pressed={mode === key} disabled={mode === key}
              onClick={() => {if(confirm('Начать другой сценарий финала с первого шага?'))void runAction('сценарий финала', () => chooseFinale(gameState, key))}}>
              {{ secret: 'ТАЙНЫЙ ПОБЕДИТЕЛЬ', show: 'ШОУ (АВТО)', bar: 'НАГРАЖДЕНИЕ (БАР)' }[key]}
            </button>)}
          <div className="adm-dim">Другой сценарий начнётся с первого шага.</div>
        </div>
        {mode === 'secret'
          ? <SecretFinaleControls pack={pack} teams={teams} answers={answers} gameState={gameState} />
          : <div className="adm-box">
            <div className="adm-dim">
              {bar ? `Награждение · шаг ${Math.min(step + 1, places.length + 1)} из ${places.length + 1}`
                : `Авто: ${scoredRounds} слайдов по 3 сек → победитель (10 сек) → общая таблица.`}
            </div>
            <div className="adm-two">
              <button className="adm-btn" disabled={step <= 0}
                onClick={() => void runAction('шаг финала', () => finaleGoto(finaleFrom(gameState), step - 1))}>← НАЗАД</button>
              <MainButton className="adm-btn primary" disabled={step >= (bar ? places.length : scoredRounds + 1)}
                onClick={() => void runAction('шаг финала', () => finaleGoto(finaleFrom(gameState), step + 1))}>
                {bar ? (step < places.length - 1 ? 'СЛЕДУЮЩИЙ ПОБЕДИТЕЛЬ →' : 'ПОКАЗАТЬ ТАБЛИЦУ →') : 'ДАЛЬШЕ →'}
              </MainButton>
            </div>
          </div>}
      </>}

      {/* Команды (8.62) — таблица результатов/коррекция/оценки были видны
          на любой фазе игры и до этой правки, финал не исключение. */}
      {pack && gameState && <ResultsPanel pack={pack} gameState={gameState} teams={teams} />}

      {/* Кнопка очистки ОДНА на всю админку — она в лобби, где и нужна
          перед игрой. Здесь был её дубль с тем же действием: две кнопки
          с одинаковым смыслом только путали. */}
      {/* Почему у команды столько баллов — видно здесь, а не «на глаз».
          Главная причина нулей: ответ есть, но ведущий не нажал верно/неверно. */}
      <details className="adm-why">
        <summary>Почему такие баллы?</summary>
        {teams.map(t => {
          const { total, graded, pending } = teamAnswerCounts(answers, t.id)
          return (
            <div key={t.id} className="adm-why-row">
              <span style={{ color: t.color }}><TeamName team={t} markClass="pl-team-icon" /></span>
              <span className="adm-dim">
                ответов {total} · оценено {graded}
                {pending > 0 && ` · НЕ ОЦЕНЕНО ${pending}`}
              </span>
            </div>
          )
        })}
        <div className="adm-dim">Неоценённые ответы баллов не приносят.</div>
      </details>

      <button className="adm-link danger" onClick={() => {
        if (confirm('Начать новую игру?\n\nКоманды и ответы сохранятся в базе. '
          + 'Полная очистка — кнопкой в лобби.')) void runAction('новая игра', () => resetGame())
      }}>⟲ НОВАЯ ИГРА</button>
    </div>
  )
}

/** Ручная корректировка баллов (8.56) — на случай, если автоподсчёт где-то
 *  сбойнул (задвоенный проход, забытая оценка). Пишет запись answers с
 *  ключом `q-adjust-<раунд>` (тот же приём, что у бумажных баллов) —
 *  computeTotals/computeRoundScores читают её и прибавляют поверх обычного
 *  счёта раунда, см. lib/totals.ts. Список ниже — уже применённые
 *  корректировки, их можно снять кнопкой «убрать» (обнуляет ставку). */
function ScoreAdjustPanel({ pack, gameId, teams, answers }: {
  pack: LoadedPack; gameId: string; teams: Team[]; answers: Answer[]
}) {
  const hint = useHint(12000)
  const [teamId, setTeamId] = useState(teams[0]?.id ?? '')
  const [ri, setRi] = useState(0)
  const [delta, setDelta] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)

  const existing = answers.filter(a =>
    a.question_ref.startsWith('q-adjust-') && !isStakesServiceRef(a.question_ref)
    && Number(a.stake ?? 0) !== 0)

  const write = async (tId: string, roundIdx: number, stake: number, text: string) => {
    try {
      await runAction('корректировка баллов', () => room.upsertAnswers([{
        team_id: tId, game_id: gameId, question_ref: `q-adjust-${roundIdx}`,
        round_number: roundIdx, answer_text: text, stake, is_correct: true,
        updated_at: new Date().toISOString(),
      }]))
      return null
    } catch (err) {
      return err instanceof Error ? err : new Error(String(err))
    }
  }

  const save = async () => {
    const n = Number(delta)
    if (!teamId) return hint.show('Выбери команду.')
    if (delta.trim() === '' || Number.isNaN(n) || n === 0) {
      return hint.show('Введи число очков, отличное от нуля — можно со знаком минус.')
    }
    setBusy(true)
    try {
      const error = await write(teamId, ri, n, note.trim())
      if (error) return hint.show(`Не сохранено: ${error.message}. Проверь связь и нажми ещё раз.`)
      hint.clear()
      setDelta(''); setNote('')
    } finally { setBusy(false) }
  }

  return (
    <div>
      <div className="adm-dim">
        Прибавляет или вычитает очки к счёту команды за раунд — если
        автоподсчёт где-то сбойнул. Сразу отражается в таблице результатов и на
        табло/финале у игроков.
      </div>
      <div className="adm-adjust-form">
        <select value={teamId} onChange={e => setTeamId(e.target.value)}>
          {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <select value={ri} onChange={e => setRi(Number(e.target.value))}>
          {pack.rounds.map((r, i) => (
            <option key={r.id} value={i}>Р{i + 1}. {(r.title_lines ?? []).join(' ') || '—'}</option>
          ))}
        </select>
        <input type="number" placeholder="+5 или -3" value={delta}
          onChange={e => setDelta(e.target.value)} />
        <input type="text" placeholder="комментарий (необязательно)" value={note}
          onChange={e => setNote(e.target.value)} />
        <button className="adm-btn" disabled={busy} onClick={() => void save()}>Сохранить</button>
      </div>
      <Hint text={hint.text} />
      {existing.length > 0 && (
        <div className="adm-adjust-list">
          {existing.map(a => {
            const t = teams.find(x => x.id === a.team_id)
            const rNum = Number(a.question_ref.slice('q-adjust-'.length))
            const stake = Number(a.stake ?? 0)
            return (
              <div key={a.id} className="adm-adjust-row">
                <span style={{ color: t?.color }}>{t?.name ?? '?'}</span>
                <span className="adm-dim">Р{rNum + 1}</span>
                <span className={stake > 0 ? 'adm-adjust-plus' : 'adm-adjust-minus'}>
                  {stake > 0 ? `+${stake}` : stake}
                </span>
                {a.answer_text && <span className="adm-dim">{a.answer_text}</span>}
                <button className="adm-link" onClick={() => void write(a.team_id, rNum, 0, '')}>
                  убрать
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

/** Панель репетиции: видна ТОЛЬКО при ?dev=1 в адресе.
 *  На боевой игре её не существует — случайно нажать нечего. */
function DevSeedPanel({ pack, gameState }: {
  pack: LoadedPack
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const [busy, setBusy] = useState('')
  const [msg, setMsg] = useState('')
  const [check, setCheck] = useState<CheckRow[] | null>(null)
  if (!isDevMode()) return null

  const run = async (label: string, fn: () => Promise<string>) => {
    setBusy(label); setMsg(''); setCheck(null)
    try { setMsg(await fn()) } catch (e) { setMsg('Ошибка: ' + (e as Error).message) }
    finally { setBusy('') }
  }

  return (
    <div className="adm-dev">
      <div className="adm-dim">РЕПЕТИЦИЯ · ?dev=1</div>
      <div className="adm-dev-row">
        <button className="adm-btn" disabled={!!busy}
          onClick={() => void run('teams', async () => {
            const n = await seedTeams(gameState.game_id)
            return n ? `Создано команд: ${n}` : 'Демо-команды уже есть'
          })}>+ ДЕМО-КОМАНДЫ</button>
        <button className="adm-btn" disabled={!!busy}
          onClick={() => void run('answers', async () => {
            const r = await seedRoundAnswers(pack, gameState.round_number, gameState.game_id)
            return r.teams
              ? `Ответов: ${r.rows} за ${r.teams} команд`
              : 'Сначала создай демо-команды'
          })}>ЗАПОЛНИТЬ РАУНД</button>
      </div>
      <div className="adm-dev-row">
        <button className="adm-btn" disabled={!!busy}
          onClick={() => { disableDevMode(); location.reload() }}>ВЫКЛЮЧИТЬ РЕЖИМ</button>
      </div>
      <div className="adm-dev-row">
        <button className="adm-btn primary" disabled={!!busy}
          onClick={() => void run('check', async () => {
            const rows = await checkRoundScoring(pack, gameState.round_number, gameState.game_id)
            setCheck(rows)
            const bad = rows.filter(r => r.diff !== 0).length
            return bad ? `РАСХОЖДЕНИЙ: ${bad}` : 'Начисления сходятся'
          })}>СВЕРИТЬ БАЛЛЫ</button>
        <button className="adm-btn" disabled={!!busy}
          onClick={() => void run('clear', async () => {
            const n = await clearSeed(gameState.game_id)
            return n ? `Удалено команд: ${n}` : 'Демо-данных нет'
          })}>УДАЛИТЬ ДЕМО</button>
      </div>
      <div className="adm-dev-row">
        {/* Выключение кнопкой: править адрес руками неудобно, а при переходе
            в комнату он всё равно пересобирается. */}
        <button className="adm-btn" onClick={() => { disableDevMode(); location.reload() }}>
          ВЫКЛЮЧИТЬ РЕЖИМ РЕПЕТИЦИИ
        </button>
      </div>
      {msg && <div className="adm-dev-msg">{msg}</div>}
      {check && check.length > 0 && (
        <table className="adm-dev-table">
          <thead><tr><th>команда</th><th>ждали</th><th>вышло</th><th>Δ</th></tr></thead>
          <tbody>
            {check.map(r => (
              <tr key={r.team} className={r.diff === 0 ? '' : 'bad'}>
                <td>{r.team}</td><td>{r.expected}</td><td>{r.actual}</td><td>{r.diff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}


/** Показ слайдов-брифингов из админки. Работает в ЛЮБОЙ фазе: слайд не
 *  привязан к раунду, и вернуться можно туда же, откуда ушёл. */
function InfoSlidesButtons({ pack, gameState }: {
  pack: LoadedPack
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const slides = pack.settings?.info_slides ?? []
  const [open, setOpen] = useState(false)
  if (slides.length === 0) return null
  const active = gameState.phase === 'info'
  return (
    <div className="adm-slides">
      <button className="adm-link" onClick={() => setOpen(o => !o)}>
        {active ? '▣ СЛАЙД НА ЭКРАНЕ' : '▢ ПОКАЗАТЬ СЛАЙД'}
      </button>
      {open && (
        <div className="adm-slide-list">
          {slides.map((sl, i) => (
            <button key={sl.id} className="adm-btn"
              onClick={() => {
                void runAction('показ слайда', async () => { await setFinaleStep(i); await setPhase('info') })
                setOpen(false)
              }}>
              {i + 1}. {sl.title || 'без названия'}
            </button>
          ))}
          {active && (
            <button className="adm-btn primary"
              onClick={() => { void runAction('возврат к раунду', () => setPhase('round_intro')); setOpen(false) }}>
              ← ВЕРНУТЬСЯ К РАУНДУ
            </button>
          )}
        </div>
      )}
    </div>
  )
}


/** Оценки команд: средняя по раундам, худшие вопросы, комментарии.
 *  Раньше грузилось по отдельной кнопке «★ ОЦЕНКИ КОМАНД», сейчас содержимое
 *  оверлея «Команды → Оценки игры» — монтируется только когда оверлей открыт
 *  (см. ResultsPanel), а значит грузить можно сразу, без своей кнопки-триггера:
 *  лишнего опроса базы вне оверлея по-прежнему нет. */
function RatingsBody({ pack, gameState }: {
  pack: LoadedPack
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const [rows, setRows] = useState<RatingRow[] | null>(null)
  const [busy, setBusy] = useState(false)

  const load = async () => {
    setBusy(true)
    try { setRows(await loadRatings(gameState.game_id)) }
    catch { setRows([]) }
    finally { setBusy(false) }
  }
  useEffect(() => { void load() }, [])

  const sum = rows ? summarize(rows) : null
  const qText = new Map<string, string>()
  pack.rounds.forEach(r => r.questions.forEach((q, i) =>
    qText.set(`q-${q.id}`, `${i + 1}. ${q.question_text.slice(0, 60)}`)))

  return (
    <div className="adm-rt">
      <button className="adm-btn" disabled={busy} onClick={() => void load()}>
        {busy ? 'загружаю…' : 'обновить'}
      </button>
      {sum && sum.size === 0 && <div className="adm-dim">оценок пока нет</div>}
      {sum && [...sum.values()].sort((a, b) => a.roundNumber - b.roundNumber).map(s => {
        const round = pack.rounds[s.roundNumber]
        const worst = [...s.byQuestion.entries()]
          .sort((a, b) => a[1].avg - b[1].avg).slice(0, 3)
        return (
          <div key={s.roundNumber} className="adm-rt-round">
            <div className="adm-rt-head">
              <b>Р{s.roundNumber + 1} {(round?.title_lines ?? []).join(' ')}</b>
              <span className={`adm-rt-avg${(s.avg ?? 0) < 6 ? ' low' : ''}`}>
                {s.avg == null ? '—' : s.avg.toFixed(1)}
              </span>
              <span className="adm-dim">{s.votes} голосов</span>
            </div>
            {worst.length > 0 && (
              <div className="adm-rt-worst">
                слабее всего:
                {worst.map(([ref, v]) => (
                  <div key={ref}>
                    <b>{v.avg.toFixed(1)}</b> {qText.get(ref) ?? ref}
                  </div>
                ))}
              </div>
            )}
            {s.comments.map((c, i) => (
              <div key={i} className="adm-rt-comment">«{c}»</div>
            ))}
          </div>
        )
      })}
    </div>
  )
}


// ── Финал «Книги» с раскрытием закрытых раундов (10.84, HANDOFF §3gm): шаг — question_index, флаг «автоматически» — melody.fin.auto ──
function SecretFinaleControls({ pack, teams, answers, gameState }: {
  pack: LoadedPack; teams: Team[]; answers: ReturnType<typeof useAnswers>
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const hint = useHint()
  const armed = useRef(0)
  const plan = useMemo(() => finalePlanFromGame(pack, teams, answers), [pack, teams, answers])
  const step = clampStep(plan, gameState.question_index)
  const last = plan.steps.length - 1
  const label = nextStepLabel(plan, step)
  const auto = !!finaleSettings(gameState)?.auto
  const from = finaleFrom(gameState)   // сырой question_index из базы, не подрезанный step (ревью 10.88)
  // пульт не знает, доиграла ли гонка на проекторе: первое нажатие объясняет, второе (за 6 с) пропускает
  const racing = raceRunning(plan, step, false)
  return (
    <div className="adm-box">
      <div className="adm-dim">РАСКРЫТИЕ ИТОГОВ · ШАГ {step + 1} ИЗ {last + 1}</div>
      <div className="adm-dim">
        {plan.hasReveal
          ? `Открытых раундов: ${plan.openRounds.length}, закрытых: ${plan.closedRounds.length}. Сначала гонка открытых раундов (сама), потом команды раскрываются от последнего места по открытому счёту к первому.`
          : 'Закрытых раундов нет (после последнего табло ничего не сыграно): гонка по раундам и таблица.'}
      </div>
      <div className="adm-two">
        <button className="adm-btn"
          onClick={() => {
            if (step <= 0) { hint.show('Это начало финала — назад некуда.'); return }
            void runAction('шаг финала', () => finaleGoto(from, step - 1))
          }}>← НАЗАД</button>
        <MainButton className="adm-btn primary"
          onClick={() => {
            if (!label) { hint.show('Это последний шаг — таблица уже на экране.'); return }
            if (racing && Date.now() - armed.current > 6000) {
              armed.current = Date.now()
              hint.show('Идёт гонка открытых раундов — она переключится сама. Нажми ещё раз, чтобы пропустить, или «Закончить сразу» — до таблицы.'); return
            }
            void runAction('шаг финала', () => finaleGoto(from, step + 1))
          }}>{label ?? 'ТАБЛИЦА НА ЭКРАНЕ'}</MainButton>
      </div>
      <button className="adm-btn" onClick={() => {
        if (step >= last) { hint.show('Таблица уже на экране.'); return }
        if (confirm('Пропустить анимацию и сразу показать итоговую таблицу?'))
          void runAction('шаг финала', () => finaleGoto({ ...from, question_index: undefined }, last))
      }}>⏭ ЗАКОНЧИТЬ СРАЗУ</button>
      <label className="adm-check">
        <input type="checkbox" checked={auto}
          onChange={e => void runAction('автораскрытие', () => setFinaleAuto(gameState, e.target.checked))} />
        Автоматическое раскрытие
      </label>
      <label>Пауза раскрытия
        <select value={finaleSettings(gameState)?.gapSec ?? 15} onChange={e=>{
          const seconds=Number(e.target.value)
          void runAction('интервал раскрытия',()=>setFinaleAuto(gameState,auto,seconds))
        }}>{Array.from({length:60},(_,i)=><option key={i} value={i+1}>{i+1} с</option>)}</select>
      </label>
      <div className="adm-dim">
        {auto ? 'Следующая команда раскроется автоматически. Кнопка выше позволяет не ждать.'
          : 'Каждую следующую команду раскрываешь ты: нажми кнопку здесь или на проекторе. Анимация одной команды идёт сама.'}
      </div>
      <Hint text={hint.text} />
    </div>
  )
}
