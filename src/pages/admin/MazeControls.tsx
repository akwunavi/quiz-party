import { SnippetRecovery, snippetLabel } from './SnippetRecovery'
import { recoverSnippet, failedSnippet, stalledSnippet } from '../../lib/snippetRecovery'
import { MainButton } from './Dock'
// ═══ «ЛАБИРИНТ»: пульт ведущего (10.137, этап 4, HANDOFF §3he) ═══
// Шапка «Круг · ход команды» → лента стадий → карточки команд → двери цифрами цветом команды (вслух — выбирает ведущий; с телефонов —
// запасное «выбрать за команду») → показ карты (пропустить) → панель ответа (верный — ТОЛЬКО через SecretAnswer) → ✓/✗ → «Всё-таки верно»
// → настройки (раскрывающийся блок, любая стадия) → «Завершить лабиринт» (два нажатия) → главная кнопка.
// Состояние — `melody.maze` (читать только через `mazeOf`), решения — `lib/mazeAdmin.ts`, запись — ТОЛЬКО `lib/mazeActions.ts`
// (CAS + guardSession, «откуда жали»). Образец — `DuelControls.tsx`. Хуки — до раннего return (React #310). На проекторе пояснений нет,
// на пульте короткие подписи допустимы; серые кнопки — `aria-disabled` + подсказка `useHint` (объясняет, а не молчит).
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Hint, useHint } from '../../components/Hint'
import { SecretAnswer } from '../../components/SecretAnswer'
import { TeamMark } from '../../components/TeamMark'
import { useAnswers } from '../../hooks/useAnswers'
import { useTeams } from '../../hooks/useTeams'
import { useEnsureMazeSeed } from '../../hooks/useEnsureMazeSeed'
import { useMazeAutoJudge } from '../../hooks/useMazeAutoJudge'
import { runAction } from '../../lib/actionStatus'
import { getRoomId } from '../../lib/room'
import { room } from '../../lib/transport'
import { mazeOf, mazeSettingsOf } from '../../lib/maze'
import {
  MAZE_STEPS, fitMazeSetting, mazeAnswerRow, mazeCircle, mazeDoorChoices, mazeLastOutcome, mazeMain, mazeOverrideTarget, mazePatchFor,
  mazeSettingDefs, mazeSettingText, mazeStep, type MazeSettingDef,
} from '../../lib/mazeAdmin'
import {
  chooseDoor, finishMaze, finishMazeRound, gradeMaze, mazeScopeOf, mazeUndoChoiceAction, openMazeTurn, overrideMazeMissClick, setMazeOver,
  skipMazePreview, type MazeCtx,
} from '../../lib/mazeActions'
import { currentMazeJudge } from '../../lib/mazeJudgeFlow'
import { mazeScreen } from '../../lib/mazeView'
import { duelAnswerText, duelTrackOf, answerLeft } from '../../lib/duelView'
import { duelAnswerTime } from '../../lib/duelAdmin'
import { ADMIN_MISS_PASS_MS, judgeStatusText, missWaitMs } from '../../lib/melodyJudgeFlow'
import { judgeReasonText } from '../../lib/melodyJudge'
import { serverNow } from '../../lib/serverClock'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { GameState, Team } from '../../types/quiz'

const ARM_MS = 6000
const fmt = (n: number) => String(Math.round(n * 100) / 100).replace('.', ',')
const colorOf = (t: Team | undefined) => t?.color || 'var(--accent2)'

function ResIcon({ kind }: { kind: 'ok' | 'bad' }) {
  const c = kind === 'ok' ? 'var(--ok)' : 'var(--danger)'
  return (
    <svg className={`mza-res ${kind}`} viewBox="0 0 24 24" role="img" aria-label={kind === 'ok' ? 'верно' : 'неверно'}>
      <circle cx="12" cy="12" r="10.5" fill="none" stroke={c} strokeWidth="1.6" />
      {kind === 'ok'
        ? <path d="M6.8 12.6l3.6 3.6 7-7.4" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M8 8l8 8M16 8l-8 8" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" />}
    </svg>
  )
}

export function MazeControls({ pack, round, gameState: polled }: { pack: LoadedPack; round: LoadedRound; gameState: GameState }) {
  // Снимок пульта обновляется опросом раз в 2 с — после КАЖДОГО нажатия перечитываем сессию и держим её, пока опрос не догонит по
  // `state_rev` (иначе вторая запись подряд ушла бы с экрана «до первой» и защита `sameSpot` честно её отклонила бы).
  const [fresh, setFresh] = useState<GameState | null>(null)
  const gameState = fresh && fresh.game_id === polled.game_id && typeof fresh.state_rev === 'number'
    && fresh.state_rev > (typeof polled.state_rev === 'number' ? polled.state_rev : -1) ? fresh : polled
  const scope = mazeScopeOf(gameState)
  const d = mazeOf(gameState.melody, scope)
  const paper = pack.settings?.play_mode === 'paper'
  const cfg = mazeSettingsOf(round.settings, d?.over, paper)
  const tracks = round.questions.length
  const ctx: MazeCtx = { settings: round.settings, tracks, paper }
  const teams = useTeams(gameState.game_id)
  const answers = useAnswers(gameState.game_id, gameState.round_number)
  const hint = useHint(7000)
  const q = d?.cur?.track != null ? round.questions[d.cur.track] : undefined
  const track = q ? duelTrackOf(q) : undefined
  const autoJudge = !paper && !!cfg.autoJudge
  const [open, setOpen] = useState(false)

  useEnsureMazeSeed({ pack, gameState, teams, enabled: true })
  // запасной путь автопроверки/автопередачи/починки итогов (проектор может спать): те же эффекты, но с задержкой
  useMazeAutoJudge({ gameState, cfg, ctx, track, answers, enabled: autoJudge, who: 'admin' })

  const [now, setNow] = useState(serverNow())
  useEffect(() => { const t = setInterval(() => setNow(serverNow()), 500); return () => clearInterval(t) }, [])
  const armed = useRef<{ key: string; at: number } | null>(null)
  const gsRef = useRef(gameState); gsRef.current = gameState
  const ctxRef = useRef(ctx); ctxRef.current = ctx
  const go = (label: string, fn: () => Promise<unknown>) => {
    void runAction(label, fn).catch(() => {}).finally(() => {
      void room.readSession(getRoomId()).then(s => { if (s) setFresh(s) }).catch(() => {})
    })
  }

  // хуки выше — безусловно (React #310)
  if (!d) {
    return (
      <div className="adm-maze" data-testid="maze-ctl">
        <div className="mza-wait"><span className="mza-spin" aria-hidden="true" /></div>
      </div>
    )
  }

  const stage = d.stage
  const cur = d.cur
  const teamOf = (id: string | null | undefined) => teams.find(t => t.id === id)
  const scr = mazeScreen(d, cfg)
  const actor = teamOf(cur?.team)
  const step = mazeStep(d)
  const left = answerLeft(cur?.deadline, now, cfg.answerSec)
  const main = mazeMain(d, { nowMs: now, answerLeftSec: left.left })
  const doors = mazeDoorChoices(d)
  const ans = cur ? mazeAnswerRow(answers, gameState.round_number, cur.turn, cur.team) : undefined
  const jNow = autoJudge ? currentMazeJudge(d, scope) : null
  const answering = stage === 'answering'
  const showAnswer = answering || (!paper && stage === 'listen')
  const overTarget = mazeOverrideTarget(d, answers, gameState.round_number)
  const outcome = mazeLastOutcome(d)
  const took = ans ? duelAnswerTime(ans, cur?.deadline, cfg.answerSec) : null
  const correctText = q ? duelAnswerText(q.answer) : ''
  const forkNo = (cur?.fork ?? 0) + 1
  const prev = stage === 'preview' && cur?.previewUntil
    ? (() => {
      const total = Math.max(1, cfg.previewSec)
      const leftMs = Math.max(0, Date.parse(cur.previewUntil) - now)
      return { sec: Math.ceil(leftMs / 1000), frac: Math.min(1, leftMs / (total * 1000)) }
    })()
    : null
  const finalRows = scr.cards.map(c => ({ ...c })).sort((a, b) => (a.place ?? 99) - (b.place ?? 99))

  // ── действия ──
  const pick = (digit: number, closed: boolean) => {
    if (!cur) return
    if (closed) return hint.show(`Дверь ${digit} — тупик: команда уже была там, она закрыта навсегда. Выберите другую цифру.`)
    if (stage !== 'choose') return hint.show('Дверь уже выбрана. Передумали — нажмите «Другая дверь» до начала звука.')
    go(`дверь ${digit}`, () => chooseDoor(gsRef.current, cur.team, digit, ctxRef.current))
  }
  const onUndo = () => go('другая дверь', () => mazeUndoChoiceAction(gsRef.current, answers))
  const onMain = () => {
    if (main.kind === 'start' || main.kind === 'next') go(main.kind === 'start' ? 'старт лабиринта' : 'следующий ход', () => openMazeTurn(gsRef.current, ctxRef.current))
    else if (main.kind === 'skip_preview') go('пропустить показ карты', () => skipMazePreview(gsRef.current))
    else if (main.kind === 'finish') go('завершение раунда', () => finishMazeRound(gsRef.current, pack))
    else if (main.kind === 'choosing') hint.show(cfg.chooseMode === 'phones'
      ? 'Команда выбирает дверь на телефоне. Если телефон молчит — нажмите цифру двери за команду.'
      : 'Команда называет цифру вслух — нажмите её выше. Передумали — «Другая дверь» работает до начала звука.')
    else if (main.kind === 'pausing') hint.show('Пауза перед треком: проектор сам включит звук, когда она кончится.')
    else if (main.kind === 'playing') hint.show(d.snippet?.status === 'playing'
      ? 'Проектор подтвердил запуск. После отрывка откроется приём ответов.'
      : 'Время на ответ ещё не идёт. Проверьте звук в панели раунда.')
    else if (paper) hint.show('Команда отвечает вслух: услышали верный ответ — «Верно», нет — «Нет». Время на проекторе само ничего не закроет.')
    else hint.show(ans?.answer_text ? 'Ответ получен — решите: «Верно» или «Нет» ниже. Без решения время само закроет приём.' : 'Ждём ответ команды: время идёт на проекторе. Ответила вслух — жмите «Верно».')
  }
  const grade = (correct: boolean) => {
    if (!cur) return
    if (correct && !paper && !ans?.answer_text?.trim()) {
      const key = `${cur.turn}`
      const a = armed.current
      if (!a || a.key !== key || Date.now() - a.at > ARM_MS) {
        armed.current = { key, at: Date.now() }
        return hint.show('Ответа с телефона ещё нет. Если команда ответила вслух — нажмите «Верно» ещё раз.')
      }
    }
    go(correct ? 'засчитать ответ' : 'ответ не засчитан', () => gradeMaze(gsRef.current, ans, cur.team, correct, ctxRef.current))
  }
  const override = () => {
    if (!overTarget) return
    go('засчитать после промаха', () => overrideMazeMissClick(gsRef.current, overTarget, answers, ctxRef.current))
  }
  const onEnd = () => {
    const a = armed.current
    if (!a || a.key !== 'end' || Date.now() - a.at > ARM_MS) {
      armed.current = { key: 'end', at: Date.now() }
      return hint.show('Завершить лабиринт досрочно? Сыгранные ходы останутся, идущий ход не засчитается. Нажмите ещё раз в течение 6 секунд.')
    }
    armed.current = null
    go('завершение лабиринта', () => finishMaze(gsRef.current).then(r => { if (r.status !== 'written') throw new Error('Лабиринт уже завершён или экран устарел') }))
  }
  const setting = (def: MazeSettingDef, dir: 1 | -1) => {
    const want = Math.round((def.value + dir * def.step) * 100) / 100
    const r = fitMazeSetting(d, def.key, want, cfg)
    if (r.note) hint.show(r.note)
    if (r.value === def.value) return
    go('настройка лабиринта', () => setMazeOver(gsRef.current, mazePatchFor(def.key, r.value, cfg), ctxRef.current))
  }
  const setMode = (m: 'voice' | 'phones') => go('режим выбора двери', () => setMazeOver(gsRef.current, { chooseMode: m }, ctxRef.current))

  const mainTeam = teamOf(main.team)
  const mainText = ({
    start: 'Старт →', skip_preview: 'Пропустить показ карты →', next: main.sec ? `Дальше → · ${main.sec} с` : 'Дальше →', finish: 'Завершить раунд →',
    choosing: `Выбор двери · ${mainTeam?.name ?? '—'}`, pausing: `Пауза · ${main.sec ?? 0} с`, playing: snippetLabel(d.snippet),
    waiting: `Ждём ответ · ${main.sec ?? 0} с`,
  } as Record<string, string>)[main.kind]
  const defs = mazeSettingDefs(cfg)

  return (
    <div className="adm-maze" data-testid="maze-ctl" data-stage={stage} data-n={d.order.length}>
      <div className="mza-head">
        {stage === 'done'
          ? <span>Лабиринт <b>пройден</b></span>
          : <span>Круг <b>{mazeCircle(d)}</b>{cur && stage !== 'idle' && <> · ход <b className="mza-who" style={{ '--c': colorOf(actor) } as CSSProperties}>{actor?.name ?? '—'}</b></>}</span>}
        {stage !== 'done' && stage !== 'idle' && cur && <span className="mza-fork">разв. {forkNo}</span>}
      </div>

      {main.kind === 'playing' && <SnippetRecovery
        key={`${stage}-${d.turn}-${d.snippet?.attempt}-${d.snippet?.status}`}
        report={d.snippet}
        onAction={action => go(action === 'retry' ? 'Повтор отрывка' : 'Приём ответов',
          () => recoverSnippet(gameState, 'maze', action, cfg.answerSec))}
      />}

      <div className="mza-steps" aria-label="стадия хода">
        <div className="mza-bar">{MAZE_STEPS.map((x, i) => <i key={x} className={i < step ? 'd' : i === step ? 'c' : ''} />)}</div>
        <div className="mza-lab">{MAZE_STEPS.map((x, i) => <span key={x} className={i === step ? 'c' : ''}>{x}</span>)}</div>
      </div>

      {(stage === 'done' ? finalRows : scr.cards).map(c => {
        const t = teamOf(c.team)
        return (
          <div key={c.team} className={`mza-card${c.active ? ' on' : ''}${stage !== 'done' && !c.active && stage !== 'idle' ? ' dim' : ''}`} data-team={c.team}
            style={{ '--c': colorOf(t) } as CSSProperties}>
            <TeamMark icon={t?.icon} color={t?.color} className="mza-mark" />
            <span className="mza-line"><span className="mza-nm">{t?.name ?? '—'}</span><span className="mza-pts">{fmt(c.pts)} б.</span></span>
            <span className="mza-r">
              {c.place != null && <span className="mza-place" aria-label={`${c.place} место`}>{c.place}</span>}
              {c.exited && c.place == null && <span className="mza-exit" role="img" aria-label="вышла из лабиринта">⚑</span>}
            </span>
          </div>
        )
      })}

      {stage === 'preview' && prev && (
        <div className="mza-prev" style={{ '--c': colorOf(actor) } as CSSProperties} data-testid="maze-preview">
          <div className="mza-cap mza-cap-c">Показ карты · {actor?.name ?? '—'}</div>
          <div className="mza-tbar" style={{ '--w': `${Math.round(prev.frac * 100)}%` } as CSSProperties}><i /></div>
          <div className="mza-sm">осталось {prev.sec} с</div>
        </div>
      )}

      {doors && (
        <div className="mza-doors" style={{ '--c': colorOf(actor), '--k': doors.doors.length } as CSSProperties} data-testid="maze-doors">
          <div className="mza-cap mza-cap-c">
            {stage === 'pause' ? `Дверь выбрана · ${actor?.name ?? '—'}`
              : cfg.chooseMode === 'phones' ? <><span className="mza-dot" aria-hidden="true" />Выбор на телефоне · за команду {actor?.name ?? '—'}</>
                : `Дверь за ${actor?.name ?? '—'}`}
          </div>
          <div className="mza-grid">
            {doors.doors.map(x => (
              <button key={x.digit} type="button" className={`mza-door${x.closed ? ' off' : ''}${x.chosen ? ' sel' : ''}${stage === 'pause' && !x.chosen ? ' dim' : ''}`}
                aria-disabled={x.closed || stage !== 'choose'} data-digit={x.digit} data-testid="maze-door" onClick={() => pick(x.digit, x.closed)}>
                {x.digit}{x.closed && <span className="mza-x" aria-hidden="true">✗</span>}
              </button>
            ))}
          </div>
          {stage === 'pause' && (
            <div className="mza-row"><button type="button" className="mza-ghost" data-testid="maze-undo" onClick={onUndo}>↶ Другая дверь</button></div>
          )}
        </div>
      )}

      {showAnswer && (
        <div className={`mza-ans${answering ? ' on' : ''}`} style={{ '--c': colorOf(actor) } as CSSProperties} data-testid="maze-answer">
          <div className="mza-cap">{paper ? `Отвечает ${actor?.name ?? '—'} · вслух` : `Ответ ${actor?.name ?? '—'} · виден только вам`}</div>
          {!paper && <div className="mza-ans-t">{ans?.answer_text?.trim() ? `«${ans.answer_text.trim()}»` : '—'}</div>}
          {answering && <div className="mza-tbar" style={{ '--w': `${Math.round(left.frac * 100)}%` } as CSSProperties}><i /></div>}
          {answering && <div className="mza-sm">осталось {left.left} из {cfg.answerSec} с{took != null && <> · ответили за {String(took).replace('.', ',')} с</>}</div>}
          {autoJudge && answering && ans?.answer_text && ans.is_correct == null && (
            <div className={`mza-judge ${!jNow ? 'wait' : jNow.verdict === 'ok' ? 'ok' : jNow.verdict === 'maybe' ? 'wait' : 'bad'}`} role="status" data-testid="maze-judge">
              {!jNow ? 'Автопроверка: проверяем…'
                : jNow.verdict === 'miss'
                  ? <>Автопроверка: {judgeStatusText(jNow)} · ход уйдёт не позже чем через {Math.ceil(missWaitMs(jNow.at, now, ADMIN_MISS_PASS_MS) / 1000)} с</>
                  : `Автопроверка: ${judgeStatusText(jNow)}${jNow.verdict === 'maybe' ? ` · ${judgeReasonText(jNow)}` : ''}`}
            </div>
          )}
          {answering && (
            <div className="mza-key">Верный:{' '}
              <SecretAnswer force={autoJudge && jNow?.verdict === 'maybe'} revealed={false} resetKey={`maze-${cur?.turn}-${cur?.track}`}>
                <b>{correctText || '—'}</b>
              </SecretAnswer>
            </div>
          )}
        </div>
      )}

      {answering && (
        <div className="mza-row mza-verdict">
          <button type="button" className="mza-yes" data-testid="maze-yes" onClick={() => grade(true)}>
            {autoJudge && jNow?.verdict === 'maybe' ? '✓ Засчитать' : '✓ Верно'}
          </button>
          <button type="button" className="mza-no" data-testid="maze-no" onClick={() => grade(false)}>✗ Нет</button>
        </div>
      )}

      {stage === 'verdict' && outcome && (
        <div className={`mza-out ${outcome === 'miss' ? 'bad' : 'ok'}`} data-testid="maze-outcome" data-outcome={outcome}>
          <ResIcon kind={outcome === 'miss' ? 'bad' : 'ok'} />
          <span>{outcome === 'forward' ? 'Дорога открылась' : outcome === 'dead' ? `Тупик · +${fmt(cfg.perCorrect)}` : 'Неверно'}</span>
        </div>
      )}
      {stage === 'verdict' && (
        <div className="mza-ans" data-testid="maze-key">
          <div className="mza-cap">Верный ответ</div>
          <div className="mza-key"><SecretAnswer revealed={outcome !== 'miss'} resetKey={`maze-res-${cur?.turn}-${cur?.track}`}><b>{correctText || '—'}</b></SecretAnswer></div>
        </div>
      )}

      {overTarget && (
        <div className="mza-over" data-testid="maze-override">
          <button type="button" className="mza-yes soft" style={{ '--c': colorOf(actor) } as CSSProperties} data-team={cur?.team} onClick={override}>
            <span className="mza-dot" aria-hidden="true" />✓ Всё-таки верно · {actor?.name ?? '—'}
          </button>
        </div>
      )}

      {stage === 'done' && (
        <div className="mza-sm mza-done-note" data-testid="maze-done">Очки раунда записаны в итог. Поменяете очки в настройках — итог перепишется сам.</div>
      )}

      <div className={`mza-set${open ? ' open' : ''}`} data-testid="maze-settings-box">
        <button type="button" className="mza-ghost mza-set-t" aria-expanded={open} data-testid="maze-settings-toggle" onClick={() => setOpen(o => !o)}>
          <span>Настройки лабиринта</span><span className="mza-caret" aria-hidden="true">{open ? '▴' : '▾'}</span>
        </button>
        {open && (
          <div className="mza-set-b" data-testid="maze-settings">
            {defs.map(def => (
              <div key={def.key} className="mza-srow" data-key={def.key}>
                <div className="mza-cap">{def.label}</div>
                <div className="mza-step">
                  <button type="button" className={`mza-ghost${def.value <= def.min ? ' off' : ''}`} aria-label={`${def.label}: меньше`} aria-disabled={def.value <= def.min}
                    data-testid={`maze-set-${def.key}-minus`} onClick={() => setting(def, -1)}>−</button>
                  <b className="mza-step-v" data-testid={`maze-set-${def.key}-v`}>{mazeSettingText(def)}</b>
                  <button type="button" className={`mza-ghost${def.value >= def.max ? ' off' : ''}`} aria-label={`${def.label}: больше`} aria-disabled={def.value >= def.max}
                    data-testid={`maze-set-${def.key}-plus`} onClick={() => setting(def, 1)}>+</button>
                </div>
              </div>
            ))}
            {!paper && (
              <div className="mza-srow">
                <div className="mza-cap">Выбор двери</div>
                <div className="mza-seg" role="group" aria-label="режим выбора двери">
                  <button type="button" aria-pressed={cfg.chooseMode !== 'phones'} data-testid="maze-mode-voice" onClick={() => setMode('voice')}>вслух</button>
                  <button type="button" aria-pressed={cfg.chooseMode === 'phones'} data-testid="maze-mode-phones" onClick={() => setMode('phones')}>с телефонов</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {stage !== 'done' && (
        <button type="button" className="mza-ghost bad mza-end" data-testid="maze-end" onClick={onEnd}>Завершить лабиринт</button>
      )}
      <MainButton type="button" className={`adm-btn primary mza-main${main.live && (main.kind !== 'playing' || d.snippet?.status === 'playing') ? ' live' : ''}`} data-testid="maze-main" data-kind={main.kind} onClick={main.kind === 'playing' && (failedSnippet(d.snippet) || stalledSnippet(d.snippet)) ? () => document.querySelector('.snippet-recovery')?.scrollIntoView({ block: 'center' }) : onMain}>{mainText}</MainButton>
      <Hint text={hint.text} />
    </div>
  )
}
