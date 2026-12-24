import { quietStale } from '../../lib/navGuard'
import { SecretAnswer } from '../../components/SecretAnswer'
import { useAnswers } from '../../hooks/useAnswers'
import type { useGameState } from '../../hooks/useGameState'
import { useNow } from '../../hooks/useNow'
import { useTeams } from '../../hooks/useTeams'
import { runAction } from '../../lib/actionStatus'
import {
  jeopardyOpened, openJeopardyTile, closeJeopardyTile, showJeopardyAnswer, replayJeopardyTile,
} from '../../lib/jeopardyActions'
import { jeopardyTile, jpOpenTile, jpLocate } from '../../lib/jeopardyRef'
import type { LoadedPack } from '../../lib/packLoader'
import { room } from '../../lib/transport'
import type { JeopardyTheme } from '../../types/quiz'
import { MainButton } from './Dock'

/** Пульт «Своей игры» (8.86) — доска и открытая плитка прямо в телефоне.
 *
 *  Стало возможным ровно потому, что состояние плитки («какая открыта»,
 *  «показан ли ответ») переехало из useState вкладки проектора в общее
 *  состояние игры (`melody.jp`, см. lib/jeopardyRef.ts). Все действия —
 *  через lib/jeopardyActions.ts, те же вызовы, что делает и сам проектор:
 *  своей копии здесь нет, иначе два экрана рано или поздно разойдутся. */
export function JeopardyControls({ round, gameState, onBack, onFinish }: {
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  onBack: () => void
  onFinish: () => void
}) {
  const themes = (round.settings as { themes?: JeopardyTheme[] }).themes ?? []
  const teams = useTeams(gameState.game_id)
  const answers = useAnswers(gameState.game_id, gameState.round_number)
  const clipSeconds = (round.settings as { clipSeconds?: number }).clipSeconds ?? 30
  // хуки — все до ранних return (React #310, см. CLAUDE.md)
  const now = useNow(500)

  const opened = jeopardyOpened(gameState)
  const flat = jpOpenTile(gameState.melody)
  const at = flat == null ? null : jpLocate(themes, flat)
  const answerShown = !!gameState.melody?.jp?.answer

  // ── Плитка открыта: отсчёт клипа, ответ и разбор команд ──
  if (at) {
    const startedAt = gameState.timer_started_at ? new Date(gameState.timer_started_at).getTime() : null
    const left = startedAt ? Math.max(0, Math.ceil(clipSeconds - (now - startedAt) / 1000)) : clipSeconds
    const rows = answers
      .filter(a => jeopardyTile(a.question_ref, gameState.round_number) === flat)
      .sort((x, y) => +new Date(x.updated_at) - +new Date(y.updated_at))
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
              <button className={`adm-grade ok${a.is_correct === true ? ' on' : ''}`}
                onClick={() => void runAction('оценка ответа', () => room.patchAnswer(a.id, { is_correct: true }, { expected: a })).catch(quietStale)}>✓</button>
              <button className={`adm-grade no${a.is_correct === false ? ' on' : ''}`}
                onClick={() => void runAction('оценка ответа', () => room.patchAnswer(a.id, { is_correct: false }, { expected: a })).catch(quietStale)}>✗</button>
            </div>
          )
        })}
        {rows.some(a => a.is_correct == null) && (
          <div className="adm-bz-warn">⚠ не оценено: {rows.filter(a => a.is_correct == null).length}
            {' '}— неоценённый ответ баллов не приносит</div>
        )}
        <div className="adm-row-btns">
          <button className="adm-btn"
            onClick={() => void runAction('переслушать плитку', () => replayJeopardyTile(gameState))}>↻ ПЕРЕСЛУШАТЬ</button>
          <button className="adm-btn" disabled={answerShown}
            onClick={() => void runAction('показ ответа плитки', () => showJeopardyAnswer(gameState))}>ПОКАЗАТЬ ОТВЕТ</button>
        </div>
        <MainButton className="adm-btn primary"
          onClick={() => void runAction('закрыть плитку', () => closeJeopardyTile(gameState, at.key, opened))}>ЗАКРЫТЬ ПЛИТКУ</MainButton>
      </div>
    )
  }

  // ── Доска: плитки кликабельны и с телефона тоже ──
  const left = themes.reduce((s, t) => s + t.tiles.length, 0) - opened.length
  return (
    <div className="adm-blitz">
      <div className="adm-dim">ОСТАЛОСЬ ПЛИТОК: {left}</div>
      <div className="adm-jp-grid" style={{
        gridTemplateColumns: `repeat(${Math.max(themes.length, 1)}, minmax(0, 1fr))`,
      }}>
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
              disabled={done} style={{ gridColumn: ti + 1, gridRow: i + 2 }}
              onClick={() => void runAction('открыть плитку', () => openJeopardyTile(gameState, idx))}>
              {done ? '·' : tile.value}
            </button>
          )
        }))}
      </div>
      <div className="adm-row-btns">
        <button className="adm-btn" onClick={onBack}>← НАЗАД</button>
        <button className="adm-btn primary" onClick={onFinish}>ЗАВЕРШИТЬ РАУНД →</button>
      </div>
    </div>
  )
}
