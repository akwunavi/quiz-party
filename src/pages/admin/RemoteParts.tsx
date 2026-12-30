import { Children, type ReactNode } from 'react'
import { MainButton, SymbolIcon } from './Dock'

// Общая разметка пульта. Состояние игры, проверки команд и транспорт
// остаются в адаптерах. Идентификаторы нужны обработчикам и проверкам ТВ.
type Action = () => void

export function RemoteHead({ phase, title, badge, count, rev, onTeams, tv }: {
  phase: string
  title: string
  badge?: ReactNode
  count?: number
  rev?: number
  onTeams?: Action
  tv?: boolean
}) {
  return (
    <div className="remote-head" data-state-rev={rev}>
      <div><small>{phase}</small><b>{title}</b></div>
      {badge}
      {onTeams && <button aria-label="Команды" onClick={onTeams}>
        <SymbolIcon name="team"/>{tv ? <span id="count">{count}</span> : count}
      </button>}
    </div>
  )
}

export function RemoteLobby({ tv, count, roster, connections, onStart, onTeams, onRounds, paper, disabled }: {
  tv?: boolean
  count: number
  roster: ReactNode[]
  connections?: ReactNode
  onStart: Action
  onTeams: Action
  onRounds?: Action
  paper?: boolean
  disabled?: boolean
}) {
  return (
    <div className="adm-pad">
      <MainButton id={tv ? 'start' : undefined} className="adm-btn primary" disabled={disabled} onClick={onStart}>Начать игру</MainButton>
      {connections}
      <div className="remote-guide">
        <strong>Перед стартом</strong>
        <span>{paper
          ? 'Добавьте команды и проверьте, что в зале видно проектор.'
          : 'Проверьте проектор и дождитесь всех команд.'}</span>
        {onRounds && <span>«Начать игру» — с первого раунда. Для другого старта выберите раунд ниже.</span>}
      </div>
      {onRounds && <button className="adm-btn" onClick={onRounds}>Выбрать раунд</button>}
      <div className="remote-roster remote-lobby-teams">
        <button className="adm-btn" onClick={onTeams}>Команды · {count}</button>
        {Children.map(roster.slice(0, 5), name => <div>{name}</div>)}
      </div>
    </div>
  )
}

export function RemoteDock({ setDock, onOverview, onTime, onSound, onMore, onPrevious, onNext, seconds, pause }: {
  setDock: (element: HTMLDivElement | null) => void
  onOverview?: Action
  onTime?: Action
  onSound?: Action
  onMore: Action
  onPrevious?: Action
  onNext?: Action
  seconds?: ReactNode
  pause?: ReactNode
}) {
  return (
    <div className="remote-dock">
      <div className={pause ? 'remote-tools with-pause' : 'remote-tools'}>
        <button aria-label="Ход игры" disabled={!onOverview} onClick={onOverview}><SymbolIcon name="list"/><span>Обзор</span></button>
        <button aria-label="Время" disabled={!onTime} onClick={onTime}><SymbolIcon name="time"/><span>Время</span>{seconds}</button>
        <button aria-label="Звук" disabled={!onSound} onClick={onSound}><SymbolIcon name="sound"/><span>Звук</span></button>
        {pause}
        <button aria-label="Ещё" onClick={onMore}><SymbolIcon name="more"/><span>Ещё</span></button>
      </div>
      <div className="remote-actions">
        <button aria-label="Просмотр назад" disabled={!onPrevious} onClick={onPrevious}><SymbolIcon name="back"/></button>
        <div className="remote-slot" ref={setDock}>
          <button className="remote-fallback" onClick={onMore}>Управление</button>
        </div>
        <button aria-label="Просмотр вперёд" disabled={!onNext} onClick={onNext}><SymbolIcon name="forward"/></button>
      </div>
    </div>
  )
}

export function RemoteQuestion({ index, total, text, answer, children }: {
  index: number
  total: number
  text?: string | null
  answer?: ReactNode
  children?: ReactNode
}) {
  return (
    <div className="adm-qgame">
      <div className="adm-dim" style={{ textAlign: 'right' }}>ВОПРОС {index + 1} / {total}</div>
      <div className="adm-qtext">{text || '(без текста — только медиа на проекторе)'}</div>
      {answer && <div className="adm-correct">Верный:{' '}{answer}</div>}
      {children}
    </div>
  )
}

export function RemoteReplies({ teams, received, count, tv }: {
  teams: { id: string; name: ReactNode; done: boolean }[]
  received?: number
  count?: number
  tv?: boolean
}) {
  const doneCount = received ?? teams.filter(t => t.done).length
  const total = count ?? teams.length
  return (
    <details className="remote-replies">
      <summary>Ответили <strong>{tv ? <span id="received">{doneCount}</span> : doneCount} / {total}</strong></summary>
      <progress value={doneCount} max={Math.max(1, total)} />
      <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
        {teams.map(({ id, name, done }) => (
          <span key={id} className={`adm-chip${done ? ' done' : ''}`}>
            {done ? '✓ ' : ''}{name}
          </span>
        ))}
      </div>
    </details>
  )
}

export function RemoteNav({ tv, onBack, hideBack, onRepeat, onAdvance, inline, disabled, reveal, label }: {
  tv?: boolean
  onBack?: Action
  hideBack?: boolean
  onRepeat?: Action
  onAdvance: Action
  inline?: boolean
  disabled?: boolean
  reveal?: boolean
  label?: ReactNode
}) {
  return (
    <div className="adm-row-btns">
      {onBack && <button id={tv ? 'back' : undefined} className="adm-btn" onClick={onBack} hidden={hideBack}>← Назад</button>}
      {onRepeat && <button id={tv ? 'repeat' : undefined} className="adm-btn" onClick={onRepeat}
        title="Заново запустить таймер на этом же вопросе">↻ ПОВТОР ВОПРОСА</button>}
      <MainButton id={tv ? reveal ? 'close' : 'next' : undefined} inline={inline} disabled={disabled}
        className="adm-btn primary" onClick={onAdvance}>
        {label ?? (reveal ? 'Показать ответ' : 'Дальше')}
      </MainButton>
    </div>
  )
}

function PauseIcon({ play = false }: { play?: boolean }) {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
    {play ? <path d="M6 3L21 12L6 21Z" /> : <>
      <rect x="5" y="3" width="5" height="18" rx="1.5" />
      <rect x="14" y="3" width="5" height="18" rx="1.5" />
    </>}
  </svg>
}

export function RemotePauseButton({ tv, paused, pending, disabled, onClick, error }: {
  tv?: boolean
  paused?: boolean
  pending?: boolean
  disabled?: boolean
  onClick: Action
  error?: boolean
}) {
  return <>
    <button id={tv ? paused ? 'resume' : 'pause' : undefined} type="button" className="game-pause-button"
      aria-busy={pending} disabled={pending || disabled} onClick={onClick} aria-label={paused ? 'Продолжить игру' : 'Пауза'}>
      <PauseIcon play={paused} />{paused ? 'Продолжить игру' : 'Пауза'}
    </button>
    {error && <div role="alert" className="game-pause-error">Проверьте связь и состояние игры. Повторите при необходимости.</div>}
  </>
}

export function RemotePauseScreen({ admin, children }: { admin?: boolean; children?: ReactNode }) {
  return <main className="game-pause-screen">
    <div aria-hidden="true"><PauseIcon /></div>
    <h1>Пауза</h1>
    <p role="status">{admin ? 'Таймеры и медиа остановлены. Открытые формы принимают ответы.' : 'Игра продолжится по команде ведущего'}</p>
    {children}
  </main>
}
