import { useCallback, useRef } from 'react'
import { SecretAnswer } from '../../components/SecretAnswer'
import type { useGameState } from '../../hooks/useGameState'
import { useJeopardyState } from '../../hooks/useJeopardyState'
import { quietStale } from '../../lib/navGuard'
import { useNow } from '../../hooks/useNow'
import { runAction } from '../../lib/actionStatus'
import {
  activeJeopardyTile, jeopardyOpened, openJeopardyTile, closeJeopardyTile, showJeopardyAnswer, replayJeopardyTile,
} from '../../lib/jeopardyActions'
import { jeopardyRows, jpLocate } from '../../lib/jeopardyRef'
import type { LoadedPack } from '../../lib/packLoader'
import { room } from '../../lib/transport'
import type { JeopardyTheme, GameState, Answer, Team } from '../../types/quiz'
import { MainButton } from './Dock'

/** Пульт «Своей игры» (8.86) — доска и открытая плитка прямо в телефоне.
 *
 *  Стало возможным ровно потому, что состояние плитки («какая открыта»,
 *  «показан ли ответ») переехало из useState вкладки проектора в общее
 *  состояние игры (`melody.jp`, см. lib/jeopardyRef.ts). Все действия —
 *  через lib/jeopardyActions.ts, те же вызовы, что делает и сам проектор:
 *  своей копии здесь нет, иначе два экрана рано или поздно разойдутся. */
export function JeopardyControls({ round, gameState: polled, teams, answers, onBack, onFinish }: {
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  teams: Team[]
  answers: Answer[]
  onBack: (screen: GameState) => void
  onFinish: (screen: GameState) => void
}) {
  const { gameState, apply } = useJeopardyState(polled)
  // После разбора доска монтируется заново. Остаёмся у выбранной темы.
  const boardLeft = useRef(0)
  const restoreBoard = useCallback((grid: HTMLDivElement | null) => {
    if (grid) grid.scrollLeft = boardLeft.current
  }, [])
  const themes = (round.settings as { themes?: JeopardyTheme[] }).themes ?? []
  const clipSeconds = (round.settings as { clipSeconds?: number }).clipSeconds ?? 30
  // хуки — все до ранних return (React #310, см. CLAUDE.md)
  const tick = useNow(500)
  const now = gameState.paused_at ? Date.parse(gameState.paused_at) : tick

  const opened = jeopardyOpened(gameState)
  const flat = activeJeopardyTile(gameState)
  const at = flat == null ? null : jpLocate(themes, flat)
  const answerShown = !!gameState.melody?.jp?.answer

  // ── Плитка открыта: отсчёт клипа, ответ и разбор команд ──
  if (at) {
    const startedAt = gameState.timer_started_at ? new Date(gameState.timer_started_at).getTime() : null
    const left = startedAt ? Math.max(0, Math.ceil(clipSeconds - Math.max(0, now - startedAt) / 1000)) : clipSeconds
    const rows = jeopardyRows(answers, gameState, flat)
    return (
      <div className="adm-blitz">
        <div className="adm-dim">{at.tile ? `ПЛИТКА · ${at.tile.value}` : 'ПЛИТКА'}</div>
        <div className="adm-counter" style={{ textAlign: 'center' }}>
          {String(left).padStart(2, '0')}
        </div>
        <div className="adm-correct" style={{ textAlign: 'center' }}>
          Верный ответ:{' '}
          <SecretAnswer revealed={!!gameState.melody?.jp?.answer} resetKey={`jp-${flat}`}>
            <b>{at.tile.correct || '—'}</b></SecretAnswer>
        </div>
        {rows.length === 0 && <div className="adm-dim">ждём ответы…</div>}
        {rows.map((a, pos) => {
          const team = teams.find(t => t.id === a.team_id)
          return (
            <div key={a.id} className="adm-tile-row">
              <span className="adm-dim">#{pos + 1}</span>
              <span className="adm-tile-team" style={{ color: team?.color }}>{team?.name ?? '—'}</span>
              {/* до «Показать ответ» видно только ФАКТ ответа — ровно как на
                  проекторе: иначе ведущий читает вслух чужой ответ раньше
                  времени. Автопроверки у плитки нет (ответ свободный,
                  сравнивать не с чем), поэтому предустановки тут нет тоже. */}
              <span className="adm-tile-ans">{answerShown ? (a.answer_text || '—') : '• • •'}</span>
              <button disabled={!answerShown} className={`adm-grade ok${a.is_correct === true ? ' on' : ''}`}
                onClick={() => void runAction('оценка ответа', () => room.patchAnswer(a.id, { is_correct: true })).catch(quietStale)}>✓</button>
              <button disabled={!answerShown} className={`adm-grade no${a.is_correct === false ? ' on' : ''}`}
                onClick={() => void runAction('оценка ответа', () => room.patchAnswer(a.id, { is_correct: false })).catch(quietStale)}>✗</button>
            </div>
          )
        })}
        {rows.some(a => a.is_correct == null) && (
          <div className="adm-bz-warn">⚠ не оценено: {rows.filter(a => a.is_correct == null).length}
            {' '}— неоценённый ответ баллов не приносит</div>
        )}
        <div className="adm-row-btns">
          <button className="adm-btn"
            onClick={() => void runAction('переслушать плитку', () => apply(replayJeopardyTile)).catch(quietStale)}>↻ ПЕРЕСЛУШАТЬ</button>
          <button className="adm-btn" disabled={answerShown}
            onClick={() => void runAction('показ ответа плитки', () => apply(showJeopardyAnswer)).catch(quietStale)}>ПОКАЗАТЬ ОТВЕТ</button>
        </div>
        <MainButton className="adm-btn primary"
          onClick={() => void runAction('закрыть плитку', () => apply(gs => closeJeopardyTile(gs, at.key))).catch(quietStale)}>ЗАКРЫТЬ ПЛИТКУ</MainButton>
      </div>
    )
  }

  // ── Доска: плитки кликабельны и с телефона тоже ──
  const left = themes.reduce((s, t) => s + t.tiles.length, 0) - opened.length
  return (
    <div className="adm-blitz">
      <div className="adm-dim">ОСТАЛОСЬ ПЛИТОК: {left}</div>
      <div className="adm-jp-grid" ref={restoreBoard}
        onScroll={e => { boardLeft.current = e.currentTarget.scrollLeft }}
        style={{ gridTemplateColumns: `repeat(${Math.max(themes.length, 1)}, minmax(46px, 1fr))` }}>
        {themes.map((t, ti) => (
          <div key={`h${ti}`} className="adm-jp-theme" style={{ gridColumn: ti + 1, gridRow: 1 }}>
            {t.name || `Тема ${ti + 1}`}
          </div>
        ))}
        {themes.map((t, ti) => t.tiles.map((tile, i) => {
          const done = opened.includes(`${ti}-${i}`)
          const idx = themes.slice(0, ti).reduce((s, x) => s + x.tiles.length, 0) + i
          return (
            <button key={`${ti}-${i}`} className={`adm-jp-tile${done ? ' done' : ''}`}
              aria-label={`${t.name || 'Тема ' + (ti + 1)} · ${tile.value}`}
              disabled={done} style={{ gridColumn: ti + 1, gridRow: i + 2 }}
              onClick={() => void runAction('открыть плитку', () => apply(gs => openJeopardyTile(gs, idx, `${ti}-${i}`))).catch(quietStale)}>
              {done ? '·' : tile.value}
            </button>
          )
        }))}
      </div>
      <div className="adm-row-btns">
        <button className="adm-btn" onClick={() => onBack(gameState)}>← НАЗАД</button>
        <button className="adm-btn primary" onClick={() => onFinish(gameState)}>ЗАВЕРШИТЬ РАУНД →</button>
      </div>
    </div>
  )
}
