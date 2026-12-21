import { SnippetRecovery, snippetLabel } from './SnippetRecovery'
import { recoverSnippet, failedSnippet, stalledSnippet } from '../../lib/snippetRecovery'
import { MainButton } from './Dock'
// ═══ «ДУЭЛЬ МЕЛОДИЙ»: пульт ведущего (10.128, этап 4, HANDOFF §3hd) ═══
// Макет утверждён: docs-dev/plans/2026-12-07-melody-duel-mockup.html (функции ADM / teamCard / steps / answerPanel / mainAction).
// Лента стадий + карточки команд + ввод ставок вслух + панель ответа + главная кнопка. Состояние — `melody.duel` (читать только
// через `duelOf`), решения — `lib/duelAdmin.ts`, запись — ТОЛЬКО через `lib/duelActions.ts` (CAS + guardSession, «откуда жали»).
// Состояния — цветом, пиктограммой, анимацией; текстов-статусов («думает…») нет. Хуки — до раннего return (React #310).
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Hint, useHint } from '../../components/Hint'
import { SecretAnswer } from '../../components/SecretAnswer'
import { TeamMark } from '../../components/TeamMark'
import { useAnswers } from '../../hooks/useAnswers'
import { useTeams } from '../../hooks/useTeams'
import { useDuelAutoJudge } from '../../hooks/useDuelAutoJudge'
import { useEnsureDuelSeed } from '../../hooks/useEnsureDuelSeed'
import { runAction } from '../../lib/actionStatus'
import { getRoomId } from '../../lib/room'
import { room } from '../../lib/transport'
import { duelOf, duelRowRef, duelSettingsOf } from '../../lib/duel'
import {
  DUEL_STEPS, duelAnswerRow, duelAnswerTime, duelBidChoices, duelBidControls, duelLastBid, duelMain, duelOverrideTeams, duelStep,
} from '../../lib/duelAdmin'
import {
  closeDuelBids, duelBidAction, finishDuel, duelScopeOf, duelUndoAction, finishDuelRound, gradeDuel, openDuelBids, openNextMatch, overrideDuelMissClick,
  setDuelOver,
} from '../../lib/duelActions'
import { currentDuelJudge } from '../../lib/duelJudgeFlow'
import { duelAnswerText, duelTrackOf, duelView, answerLeft, type DuelTeamView } from '../../lib/duelView'
import { ADMIN_MISS_PASS_MS, judgeStatusText, missWaitMs } from '../../lib/melodyJudgeFlow'
import { judgeReasonText } from '../../lib/melodyJudge'
import { serverNow } from '../../lib/serverClock'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { GameState, Team } from '../../types/quiz'

const NO_ANSWER_ARM_MS = 6000

function ResIcon({ kind }: { kind: 'ok' | 'bad' }) {
  const c = kind === 'ok' ? 'var(--ok)' : 'var(--danger)'
  return (
    <svg className={`dla-res ${kind}`} viewBox="0 0 24 24" role="img" aria-label={kind === 'ok' ? 'угадала' : 'не угадала'}>
      <circle cx="12" cy="12" r="10.5" fill="none" stroke={c} strokeWidth="1.6" />
      {kind === 'ok'
        ? <path d="M6.8 12.6l3.6 3.6 7-7.4" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M8 8l8 8M16 8l-8 8" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" />}
    </svg>
  )
}

const colorOf = (t: Team | undefined) => t?.color || 'var(--accent2)'

function TeamCard({ v, team, hot }: { v: DuelTeamView; team: Team | undefined; hot: boolean }) {
  const right = v.res
    ? <>{v.res === 'ok' && v.gain > 0 && <b className="dla-gain">+{v.gain}</b>}<ResIcon kind={v.res} /></>
    : v.thinking ? <span className="dla-sec q"><b>?</b><small> с</small></span>
      : v.bid != null ? <span className="dla-sec"><b>{v.bid}</b><small> с</small></span>
        : v.passed ? <span className="dla-sec pass">пас</span> : null
  return (
    <div className={`dla-card${v.on || v.thinking || hot ? ' on' : ''}${v.dim ? ' dim' : ''}`} data-team={v.id}
      style={{ '--c': colorOf(team) } as CSSProperties}>
      <TeamMark icon={team?.icon} color={team?.color} className="dla-mark" />
      <span className="dla-line"><span className="dla-nm">{team?.name ?? '—'}</span><span className="dla-pts">{v.pts} б.</span></span>
      <span className="dla-r">{right}</span>
    </div>
  )
}

export function DuelControls({ pack, round, gameState: polled }: { pack: LoadedPack; round: LoadedRound; gameState: GameState }) {
  // Снимок пульта обновляется опросом раз в 2 с, а ведущий вводит ставки вслух быстрее: после КАЖДОГО нажатия перечитываем сессию и
  // берём её, пока опрос не догонит (по `state_rev`). Иначе вторая ставка подряд уходила бы с экрана «до первой» и честно
  // отклонялась бы защитой «откуда жали» (`sameSpot`). Защита остаётся: замороженный экран всё равно пишет только по своему снимку.
  const [fresh, setFresh] = useState<GameState | null>(null)
  const gameState = fresh && fresh.game_id === polled.game_id && typeof fresh.state_rev === 'number'
    && fresh.state_rev > (typeof polled.state_rev === 'number' ? polled.state_rev : -1) ? fresh : polled
  const scope = duelScopeOf(gameState)
  const d = duelOf(gameState.melody, scope)
  const paper = pack.settings?.play_mode === 'paper'
  const st = duelSettingsOf(round.settings, d?.over, paper)
  const teams = useTeams(gameState.game_id)
  const answers = useAnswers(gameState.game_id, gameState.round_number)
  const hint = useHint(7000)
  const q = d && d.track >= 0 ? round.questions[d.track] : undefined
  const track = q ? duelTrackOf(q) : undefined
  const autoJudge = !paper && !!st.autoJudge

  useEnsureDuelSeed({ pack, gameState, teams, enabled: true })
  // запасной путь автопроверки (проектор может спать): те же эффекты, но с задержкой
  useDuelAutoJudge({ gameState, settings: st, track, answers, enabled: autoJudge, who: 'admin' })

  const [now, setNow] = useState(serverNow())
  useEffect(() => { const t = setInterval(() => setNow(serverNow()), 500); return () => clearInterval(t) }, [])
  // «ответа нет — всё равно засчитать?»: первое нажатие объясняет, второе в течение 6 с пишет
  const armed = useRef<{ key: string; at: number } | null>(null)

  const gsRef = useRef(gameState); gsRef.current = gameState
  // ошибку `runAction` уже записал в шину статуса (её показывает админка) — здесь она только не должна стать необработанной
  const go = (label: string, fn: () => Promise<unknown>) => {
    void runAction(label, fn).catch(() => {}).finally(() => {
      void room.readSession(getRoomId()).then(s => { if (s) setFresh(s) }).catch(() => {})
    })
  }

  // хуки выше — безусловно (React #310)
  if (!d) {
    return (
      <div className="adm-duel" data-testid="duel-ctl">
        <div className="dla-wait"><span className="dla-spin" aria-hidden="true" /></div>
      </div>
    )
  }

  const view = duelView(d, st)
  const teamOf = (id: string | null | undefined) => teams.find(t => t.id === id)
  const step = duelStep(d)
  const stage = d.stage
  const circle = d.schedule[d.circle]
  const left = answerLeft(d.deadline, now, st.answerSec)
  const main = duelMain(d, left.left, st.secondListenSec, round.questions.length)
  const ctl = duelBidControls(d)
  const turnTeam = teamOf(ctl.team)
  const last = duelLastBid(d.bids)
  const actorId = view.actor
  const actor = teamOf(actorId)
  const ans = duelAnswerRow(answers, gameState.round_number, d.track, actorId)
  const jNow = autoJudge ? currentDuelJudge(d, scope) : null
  const answering = stage === 'answering' || stage === 'answering2'
  const showAnswer = answering || (!paper && (stage === 'listen' || stage === 'listen2'))
  const overrides = duelOverrideTeams(d, answers, gameState.round_number, paper)
  const took = ans ? duelAnswerTime(ans, d.deadline, st.answerSec) : null
  const matchIds = view.teams.map(t => t.id)
  const correctText = q ? duelAnswerText(q.answer) : ''
  const showTheme = d.track >= 0 && stage !== 'idle' && stage !== 'done' && !!q?.question_text
  const logOn = d.bids.length > 0 && stage !== 'idle' && stage !== 'topic'
  const finalRows = Object.keys(d.pts).map(id => ({ id, pts: d.pts[id] ?? 0, gain: 0 }))   // как на проекторе и телефоне: очки РАУНДА (10.132)
   
    .sort((a, b) => b.pts - a.pts)

  // ── действия ──
  const bid = (sec: number | null) => {
    if (!ctl.team) return
    go(sec == null ? 'пас в торге' : 'ставка в торге', () => duelBidAction(gsRef.current, ctl.team!, sec, st.maxBidSec))
  }
  const onSec = (sec: number, allowed: boolean) => {
    if (!allowed) return hint.show(`Ставка должна быть меньше ${last} с — каждая следующая строго ниже предыдущей.`)
    bid(sec)
  }
  const onPass = () => {
    if (!ctl.canPass) return hint.show('«Пас» нельзя до первой ставки. Сначала команда называет секунды (10 с — «не торгуюсь»).')
    bid(null)
  }
  const onUndo = () => {
    if (!ctl.canUndo) return hint.show('Отменять пока нечего — ставок не было.')
    go('отмена ставки', () => duelUndoAction(gsRef.current, answers))
  }
  const onClose = () => {
    if (d.bids.length === 0) return hint.show('Торг без ставок не закрыть: сначала хоть одна команда называет секунды.')
    go('закрытие торга', () => closeDuelBids(gsRef.current))
  }
  const onMain = () => {
    if (main.kind === 'start' || main.kind === 'next' || main.kind === 'to_final') go('следующая пара', () => openNextMatch(gsRef.current, undefined, round.questions.length))
    else if (main.kind === 'to_bids') go('к торгу', () => openDuelBids(gsRef.current))
    else if (main.kind === 'close_bids') onClose()
    else if (main.kind === 'finish') go('завершение раунда', () => finishDuelRound(gsRef.current, pack))
    else if (main.kind === 'playing') hint.show(d.snippet?.status === 'playing'
      ? 'Проектор подтвердил запуск. После отрывка откроется приём ответов.'
      : 'Время на ответ ещё не идёт. Проверьте звук в панели раунда.')
    else if (paper) hint.show('Команда отвечает вслух: услышали верный ответ — «Верно», нет — «Нет». Время на проекторе само ничего не закроет.')
    else hint.show(ans?.answer_text ? 'Ответ получен — решите: «Верно» или «Нет» ниже. Без решения время само закроет приём.' : 'Ждём ответ команды: время идёт на проекторе. Ответила вслух — жмите «Верно».')
  }
  const grade = (correct: boolean) => {
    if (!actorId) return
    if (correct && !paper && !ans?.answer_text?.trim()) {
      const key = `${d.track}-${d.turn ?? 0}`
      const a = armed.current
      if (!a || a.key !== key || Date.now() - a.at > NO_ANSWER_ARM_MS) {
        armed.current = { key, at: Date.now() }
        return hint.show('Ответа с телефона ещё нет. Если команда ответила вслух — нажмите «Верно» ещё раз.')
      }
    }
    go(correct ? 'засчитать ответ' : 'ответ не засчитан', () => gradeDuel(gsRef.current, ans, actorId, correct))
  }
  const override = (team: string) => {
    const row = duelAnswerRow(answers, gameState.round_number, d.track, team)
    // бумага: после «✗» вслух строки ответа нет — «всё-таки верно» создаст её (как обычный «✓» вслух)
    const target = row ?? (paper ? { team_id: team, question_ref: duelRowRef(gameState.round_number, d.track) } : null)
    if (!target) return
    go('засчитать после промаха', () => overrideDuelMissClick(gsRef.current, target, answers))
  }
  // аварийное «Завершить дуэль»: два нажатия подряд (6 с) — первое объясняет, второе пишет; живая кнопка в любой стадии
  const onEnd = () => {
    const a = armed.current
    if (!a || a.key !== 'end' || Date.now() - a.at > NO_ANSWER_ARM_MS) {
      armed.current = { key: 'end', at: Date.now() }
      return hint.show('Завершить дуэль досрочно? Очки сыгранных матчей останутся, идущий матч не засчитается. Нажмите ещё раз в течение 6 секунд.')
    }
    armed.current = null
    go('завершение дуэли', () => finishDuel(gsRef.current).then(r => { if (r.status !== 'written') throw new Error('Дуэль уже завершена или экран устарел') }))
  }
  const setOver = (patch: { answerSec?: number; bidMode?: 'voice' | 'phones' }) =>
    go('настройка дуэли', () => setDuelOver(gsRef.current, patch))

  const mainTeam = teamOf(main.team)
  const mainText = ({
    start: 'Стартуем →', to_bids: 'К торгу →', next: 'Следующая пара →', to_final: 'К итогам →', finish: 'Завершить раунд →',
    close_bids: main.sec != null ? `Закрыть торг · играют ${mainTeam?.name ?? '—'}, ${main.sec} с` : 'Закрыть торг',
    playing: snippetLabel(d.snippet),
    waiting: `Ждём ответ · ${main.sec ?? 0} с`,
  } as Record<string, string>)[main.kind]

  return (
    <div className="adm-duel" data-testid="duel-ctl" data-stage={stage} data-n={matchIds.length}>
      <div className="dla-head">
        <span>Круг <b>{Math.min(d.circle + 1, d.circles)}</b>/{d.circles}
          {circle && circle.length > 1 && <> · пара <b>{Math.min(d.match + 1, circle.length)}</b>/{circle.length}</>}</span>
      </div>

      {main.kind === 'playing' && <SnippetRecovery
        key={`${stage}-${d.turn}-${d.snippet?.attempt}-${d.snippet?.status}`}
        report={d.snippet}
        onAction={action => go(action === 'retry' ? 'Повтор отрывка' : 'Приём ответов',
          () => recoverSnippet(gameState, 'duel', action, st.answerSec))}
      />}

      <div className="dla-steps" aria-label="стадия матча">
        <div className="dla-bar">{DUEL_STEPS.map((x, i) => <i key={x} className={i < step ? 'd' : i === step ? 'c' : ''} />)}</div>
        <div className="dla-lab">{DUEL_STEPS.map((x, i) => <span key={x} className={i === step ? 'c' : ''}>{x}</span>)}</div>
      </div>

      {showTheme && <div className="dla-theme"><div className="dla-cap">Тема</div><div className="dla-theme-t">{q?.question_text}</div></div>}

      {stage === 'done' ? (
        <div className="dla-final" data-testid="duel-final">
          {finalRows.map(r => {
            const t = teamOf(r.id)
            return (
              <div key={r.id} className="dla-card" style={{ '--c': colorOf(t) } as CSSProperties}>
                <TeamMark icon={t?.icon} color={t?.color} className="dla-mark" />
                <span className="dla-line"><span className="dla-nm">{t?.name ?? '—'}</span><span className="dla-pts">{r.pts} б.</span></span>
                <span className="dla-r">{r.gain > 0 && <b className="dla-gain">+{r.gain}</b>}</span>
              </div>
            )
          })}
        </div>
      ) : view.teams.map(v => (
        <TeamCard key={v.id} v={v} team={teamOf(v.id)} hot={stage === 'result' && v.res === 'ok'} />
      ))}

      {stage === 'bidding' && ctl.team && (
        <div className="dla-bids" style={{ '--c': colorOf(turnTeam) } as CSSProperties} data-testid="duel-bids">
          <div className="dla-cap dla-cap-c">Ставка за {turnTeam?.name ?? '—'}{last != null && <> · ниже {last} с</>}</div>
          <div className="dla-grid">
            {duelBidChoices(d, st.maxBidSec).map(c => (
              <button key={c.sec} type="button" className={`dla-bid${c.allowed ? '' : ' off'}`} aria-disabled={!c.allowed}
                data-sec={c.sec} onClick={() => onSec(c.sec, c.allowed)}>{c.sec}</button>
            ))}
          </div>
          <div className="dla-row">
            <button type="button" className={`dla-ghost bad${ctl.canPass ? '' : ' off'}`} aria-disabled={!ctl.canPass} onClick={onPass}>
              Пас за {turnTeam?.name ?? '—'}
            </button>
            <button type="button" className={`dla-ghost${ctl.canUndo ? '' : ' off'}`} aria-disabled={!ctl.canUndo} onClick={onUndo}>↶ Отмена</button>
          </div>
        </div>
      )}
      {stage === 'listen' && ctl.canUndo && (
        <div className="dla-row"><button type="button" className="dla-ghost" onClick={onUndo}>↶ Отмена ставки</button></div>
      )}

      {showAnswer && (
        <div className={`dla-ans${answering ? ' on' : ''}`} style={{ '--c': colorOf(actor) } as CSSProperties} data-testid="duel-answer">
          <div className="dla-cap">{paper ? `Отвечает ${actor?.name ?? '—'} · вслух` : `Ответ ${actor?.name ?? '—'} · виден только вам`}</div>
          {!paper && <div className="dla-ans-t">{ans?.answer_text?.trim() ? `«${ans.answer_text.trim()}»` : '—'}</div>}
          {answering && (
            <div className="dla-tbar" style={{ '--w': `${Math.round(left.frac * 100)}%` } as CSSProperties}>
              <i />
            </div>
          )}
          {answering && <div className="dla-sm">осталось {left.left} из {st.answerSec} с{took != null && <> · ответили за {String(took).replace('.', ',')} с</>}</div>}
          {autoJudge && answering && ans?.answer_text && ans.is_correct == null && (
            <div className={`dla-judge ${!jNow ? 'wait' : jNow.verdict === 'ok' ? 'ok' : jNow.verdict === 'maybe' ? 'wait' : 'bad'}`}
              role="status" data-testid="duel-judge">
              {!jNow ? 'Автопроверка: проверяем…'
                : jNow.verdict === 'miss'
                  ? <>Автопроверка: {judgeStatusText(jNow)} · ход уйдёт не позже чем через {Math.ceil(missWaitMs(jNow.at, now, ADMIN_MISS_PASS_MS) / 1000)} с</>
                  : `Автопроверка: ${judgeStatusText(jNow)}${jNow.verdict === 'maybe' ? ` · ${judgeReasonText(jNow)}` : ''}`}
            </div>
          )}
          {answering && (
            <div className="dla-key">Верный:{' '}
              <SecretAnswer force={autoJudge && jNow?.verdict === 'maybe'} revealed={false} resetKey={`duel-${d.track}-${d.turn ?? 0}`}>
                <b>{correctText || '—'}</b>
              </SecretAnswer>
            </div>
          )}
        </div>
      )}

      {answering && (
        <div className="dla-row dla-verdict">
          <button type="button" className="dla-yes" data-testid="duel-yes" onClick={() => grade(true)}>
            {autoJudge && jNow?.verdict === 'maybe' ? '✓ Засчитать' : '✓ Верно'}
          </button>
          <button type="button" className="dla-no" data-testid="duel-no" onClick={() => grade(false)}>✗ Нет</button>
        </div>
      )}

      {overrides.length > 0 && (
        <div className="dla-over" data-testid="duel-override">
          {overrides.map(id => {
            const t = teamOf(id)
            return (
              <button key={id} type="button" className="dla-yes soft" style={{ '--c': colorOf(t) } as CSSProperties}
                data-team={id} onClick={() => override(id)}>
                <span className="dla-dot" aria-hidden="true" />✓ Всё-таки верно{overrides.length > 1 || matchIds.length > 2 ? ` · ${t?.name ?? ''}` : ''}
              </button>
            )
          })}
        </div>
      )}

      {stage === 'result' && (
        <div className="dla-ans" data-testid="duel-key">
          <div className="dla-cap">Верный ответ</div>
          <div className="dla-key"><SecretAnswer revealed resetKey={`duel-res-${d.track}`}><b>{correctText || '—'}</b></SecretAnswer></div>
        </div>
      )}

      {(stage === 'idle' || stage === 'topic') && (
        <div className="dla-set" data-testid="duel-settings">
          <div className="dla-cap">Время на ответ</div>
          <div className="dla-step">
            <button type="button" className={`dla-ghost${st.answerSec <= 20 ? ' off' : ''}`} aria-label="меньше" aria-disabled={st.answerSec <= 20}
              data-testid="duel-sec-minus"
              onClick={() => (st.answerSec <= 20 ? hint.show('20 секунд — минимум: нужно успеть набрать ответ на телефоне.') : setOver({ answerSec: st.answerSec - 5 }))}>−</button>
            <b className="dla-step-v" data-testid="duel-sec-v">{st.answerSec} с</b>
            <button type="button" className="dla-ghost" aria-label="больше" data-testid="duel-sec-plus"
              onClick={() => setOver({ answerSec: st.answerSec + 5 })}>+</button>
          </div>
          {!paper && <>
            <div className="dla-cap">Торг</div>
            <div className="dla-seg" role="group" aria-label="режим торга">
              <button type="button" aria-pressed={st.bidMode !== 'phones'} data-testid="duel-mode-voice" onClick={() => setOver({ bidMode: 'voice' })}>вслух</button>
              <button type="button" aria-pressed={st.bidMode === 'phones'} data-testid="duel-mode-phones" onClick={() => setOver({ bidMode: 'phones' })}>с телефонов</button>
            </div>
          </>}
        </div>
      )}

      {logOn && (
        <div className="dla-log" data-testid="duel-log">
          Торг:{' '}
          {d.bids.map((b, i) => (
            <span key={i} className="dla-log-i" style={{ '--c': colorOf(teamOf(b.team)) } as CSSProperties}>
              {i > 0 && ' · '}{b.sec == null ? 'пас' : `${b.sec} с`} {teamOf(b.team)?.name ?? '—'}
            </span>
          ))}
        </div>
      )}

      {stage !== 'done' && (
        <button type="button" className="dla-ghost bad dla-end" data-testid="duel-end" onClick={onEnd}>Завершить дуэль</button>
      )}
      <MainButton type="button" className={`adm-btn primary dla-main${main.live && (main.kind !== 'playing' || d.snippet?.status === 'playing') ? ' live' : ''}`} data-testid="duel-main" data-kind={main.kind}
        onClick={main.kind === 'playing' && (failedSnippet(d.snippet) || stalledSnippet(d.snippet)) ? () => document.querySelector('.snippet-recovery')?.scrollIntoView({ block: 'center' }) : onMain}>{mainText}</MainButton>
      <Hint text={hint.text} />
    </div>
  )
}
