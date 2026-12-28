// ═══ «ДУЭЛЬ МЕЛОДИЙ»: экран ТЕЛЕФОНА игрока (10.129, этап 5, HANDOFF §3hd) ═══
// Макет: docs-dev/plans/2026-12-07-melody-duel-mockup.html (PLAYER / SPECT). Экран почти не объясняет словами: состояние — цветом
// команды, пиктограммой, анимацией. Телефон состояние НЕ пишет: только строка ставки (`…-bid`, режим «с телефонов») и строка ответа —
// обе через очередь ответов (`answerQueue`, ретраи). Таймер ответа — по серверному дедлайну из состояния (`serverNow()`), не от нажатия.
// Правильный ответ на телефоне после разбора виден, только если он есть в пакете игрока (на защищённой базе урезан — миграция 0018).
// Текст ответа СОПЕРНИКА не показывается никогда: строки читаются только свои (`useAnswers(..., team.id)`).
// Хуки — только до ранних `return` (React #310).
import { useNow } from '../../hooks/useNow'
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { ConnectionDot } from '../../components/ConnectionDot'
import { Hint, useHint } from '../../components/Hint'
import { TeamMark } from '../../components/TeamMark'
import { useAnswers } from '../../hooks/useAnswers'
import { useTeams } from '../../hooks/useTeams'
import { AnswerStatus } from './AnswerStatus'
import { enqueueAnswer, hasPending } from '../../lib/answerQueue'
import { duelRowRef, duelBidRef, duelOf, duelSettingsOf } from '../../lib/duel'
import { answerLeft, duelAnswerText } from '../../lib/duelView'
import {
  duelAnswerPending, duelAutoSubmit, duelBidProblem, duelBidRow, duelBidSubmitted, duelDraftKey, duelMyAnswer, duelMyBidText,
  duelPhoneGrid, duelPlayerResult, duelPlayerScreen, duelVoidCount, lastBid, readDuelDraft, writeDuelDraft,
} from '../../lib/duelPlayer'
import { serverNow } from '../../lib/serverClock'
import type { LoadedRound } from '../../lib/packLoader'
import type { DuelBid, GameState, Team } from '../../types/quiz'

const cv = (c: string | undefined) => ({ '--c': c || 'var(--accent2)' } as CSSProperties)

function Swords({ className = '' }: { className?: string }) {
  return (
    <svg className={`dlp-swords ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 19L18.5 5.5M19 19L5.5 5.5M4 15.5l4.5 4.5M20 15.5L15.5 20M3.5 7.5L7.5 3.5M16.5 3.5l4 4" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function ResIcon({ kind, big }: { kind: 'ok' | 'bad'; big?: boolean }) {
  const c = kind === 'ok' ? 'var(--ok)' : 'var(--danger)'
  return (
    <svg className={`dlp-res${big ? ' big' : ''} ${kind}`} viewBox="0 0 24 24" role="img" aria-label={kind === 'ok' ? 'угадали' : 'не угадали'}>
      <circle cx="12" cy="12" r="10.5" fill="none" stroke={c} strokeWidth="1.5" />
      {kind === 'ok'
        ? <path d="M6.8 12.6l3.6 3.6 7-7.4" fill="none" stroke={c} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M8 8l8 8M16 8l-8 8" fill="none" stroke={c} strokeWidth="2.3" strokeLinecap="round" />}
    </svg>
  )
}

function PlaneIcon({ color }: { color: string }) {
  return (
    <svg className="dlp-res big sent" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="none" stroke={color} strokeWidth="1.5" />
      <path d="M6.5 12.4l10.6-4.6-3.4 9.6-2.6-3.6z" fill="none" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  )
}

/** Эквалайзер: цвет играющей команды. */
function Eq({ color }: { color: string }) {
  return <div className="dlp-eq" style={cv(color)} aria-hidden="true"><i /><i /><i /><i /><i /></div>
}

function Badge({ children, color, mute, bad }: { children: ReactNode; color?: string; mute?: boolean; bad?: boolean }) {
  return <div className={`dlp-badge${mute ? ' mute' : ''}${bad ? ' bad' : ''}`} style={cv(color)}>{children}</div>
}

export function DuelPlayer({ team, gameState, round }: { team: Team; gameState: GameState; round: LoadedRound }) {
  const gid = gameState.game_id, rn = gameState.round_number
  const d = duelOf(gameState.melody, { round: rn, game: gid })
  const st = duelSettingsOf(round.settings, d?.over)
  const teams = useTeams(gid)
  const live = !!d && d.stage !== 'idle' && d.stage !== 'topic' && d.stage !== 'done'
  const rows = useAnswers(live ? gid : null, rn, 2000, team.id)
  const hint = useHint()
  const now = useNow(250)

  const track = d?.track ?? -1
  const len = d?.bids.length ?? 0
  const ids = { team: team.id, game: gid, round: rn, track }
  const q = d && track >= 0 ? round.questions[track] : undefined

  // ── ставка с телефона: выбор живёт вместе с ходом (трек + число ставок), не «переезжает» на следующий ход ──
  const [pick, setPick] = useState<{ track: number; len: number; v: number | 'pass' } | null>(null)
  const [bidLocal, setBidLocal] = useState<{ track: number; len: number; at: number; v: number | 'pass'; voids: number } | null>(null)
  const [armed, setArmed] = useState<{ track: number; len: number } | null>(null)
  const pickV = pick && pick.track === track && pick.len === len ? pick.v : null
  const passArmed = !!armed && armed.track === track && armed.len === len
  useEffect(() => {
    if (!armed) return
    const t = window.setTimeout(() => setArmed(null), 3000)
    return () => clearTimeout(t)
  }, [armed])
  const bidSubmitted = d ? duelBidSubmitted({
    d, team: team.id, rowText: duelMyBidText(rows, team.id, rn, track), pending: hasPending(team.id, duelBidRef(rn, track)),
    localLen: bidLocal && bidLocal.track === track ? bidLocal.len : null, localAt: bidLocal?.at ?? 0, nowMs: now, max: st.maxBidSec, localVoid: bidLocal?.voids ?? 0,
  }) : false
  const sendBid = (v: number | 'pass') => {
    if (!d || bidSubmitted) return                      // защита от двойной отправки: пока ставка «принята», кнопки молчат
    setBidLocal({ track, len, at: serverNow(), v, voids: duelVoidCount(d, team.id) })
    void enqueueAnswer(duelBidRow(ids, v))
  }

  // ── ответ: черновик с ключом ВНУТРИ значения, одна попытка ──
  const dkey = d ? duelDraftKey(gid, rn, track, team.id) : ''
  const [draft, setDraft] = useState<{ key: string; text: string }>(() => ({ key: dkey, text: dkey ? readDuelDraft(dkey) : '' }))
  const text = draft.key === dkey ? draft.text : (dkey ? readDuelDraft(dkey) : '')
  const [sent, setSent] = useState<{ key: string; text: string } | null>(null)
  const sendingRef = useRef('')
  const sentText = (sent && sent.key === dkey ? sent.text : null) ?? duelMyAnswer(rows, team.id, rn, track)
  const left = d ? answerLeft(d.deadline, now, st.answerSec).left : 0
  const submitAnswer = (t: string) => {
    const v = t.trim()
    if (!d || !v || sendingRef.current === dkey || sentText) return
    sendingRef.current = dkey
    setSent({ key: dkey, text: v })
    void enqueueAnswer(duelAnswerPending(ids, v))
  }

  const screen = duelPlayerScreen({ d, team: team.id, phones: st.bidMode === 'phones', bidSubmitted, answerSent: !!sentText, left })
  // время вышло: набранное уходит как есть (одна попытка), пустое — поле просто блокируется
  const auto = d && (screen.kind === 'answer' || screen.kind === 'answer_late') ? duelAutoSubmit(text, left, !!sentText) : null
  useEffect(() => {
    if (auto) submitAnswer(auto)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, dkey])

  // хуки выше — безусловно
  const mate = (id: string | null | undefined) => teams.find(t => t.id === id)
  const colorOf = (id: string | null | undefined) => (id === team.id ? team.color : mate(id)?.color) || 'var(--accent2)'
  const nameOf = (id: string | null | undefined) => (id === team.id ? team.name : mate(id)?.name) ?? '—'
  const myPts = d ? (d.startScores[team.id] ?? 0) + (d.pts[team.id] ?? 0) : 0
  const mc = team.color
  const circle = d ? d.schedule[d.circle] : undefined
  const themeText = q?.question_text ?? ''
  const matchTeams = d ? (circle?.[d.match]?.teams ?? []) : []

  const theme = (small?: boolean) => (
    <div className={`dlp-theme${small ? ' sm' : ''}`}><span className="dlp-lab">тема</span><b>{themeText}</b></div>
  )
  const pair = () => (
    <div className="dlp-pair" data-n={matchTeams.length}>
      {matchTeams.map((id, i) => (
        <Fragment key={id}>
          {i > 0 && <Swords className="mini" />}
          <span className="dlp-pair-t" style={cv(colorOf(id))}>
            <TeamMark icon={mate(id)?.icon ?? (id === team.id ? team.icon : null)} color={colorOf(id)} className="dlp-mark" />
            <span className="dlp-pair-n">{nameOf(id)}</span>
          </span>
        </Fragment>
      ))}
    </div>
  )
  const log = (withTurn?: boolean) => {
    const items: (DuelBid | 'turn')[] = [...(d?.bids ?? [])]
    if (withTurn && screen.turn) items.push('turn')
    return (
      <div className="dlp-log">
        {items.map((b, i) => {
          const id = b === 'turn' ? screen.turn : b.team
          return (
            <span key={i} className={`dlp-chip${b === 'turn' ? ' q' : b.sec == null ? ' pass' : ''}`} style={cv(colorOf(id))}>
              <TeamMark icon={mate(id)?.icon ?? (id === team.id ? team.icon : null)} color={colorOf(id)} className="dlp-mark" />
              {b === 'turn' ? <b>?</b> : b.sec == null ? <span>пас</span> : <><b>{b.sec}</b><small>с</small></>}
            </span>
          )
        })}
      </div>
    )
  }

  let body: ReactNode = null
  const k = screen.kind
  const actorId = screen.actor
  if (k === 'wait') {
    body = <div className="dlp-center"><Swords className="big pulse" /></div>
  } else if (k === 'done' && d) {
    const rowsDone = Object.keys(d.pts).map(id => ({ id, pts: d.pts[id] ?? 0 })).sort((a, b) => b.pts - a.pts)
    body = (
      <div className="dlp-center"><div className="dlp-final">
        {rowsDone.map(r => (
          <div key={r.id} className={`dlp-final-row${r.id === team.id ? ' me' : ''}`} style={cv(colorOf(r.id))}>
            <TeamMark icon={mate(r.id)?.icon ?? (r.id === team.id ? team.icon : null)} color={colorOf(r.id)} className="dlp-mark" />
            <span className="dlp-final-n">{nameOf(r.id)}</span><b className="dlp-final-p">{r.pts}</b>
          </div>
        ))}
      </div></div>
    )
  } else if (k === 'topic') {
    body = <div className="dlp-center"><Badge color={mc}>ваша пара</Badge>{theme()}{pair()}</div>
  } else if (k === 'bid_turn' && d) {
    const last = lastBid(d.bids), holder = [...d.bids].reverse().find(b => b.sec != null)?.team
    const grid = duelPhoneGrid(d, st.maxBidSec)
    const onGo = () => {
      const p = duelBidProblem(d, pickV, st.maxBidSec)
      if (p || pickV == null) { hint.show(p ?? 'Выберите ставку'); return }
      sendBid(pickV)
    }
    const onPass = () => {
      const p = duelBidProblem(d, 'pass', st.maxBidSec)
      if (p) { hint.show(p); return }
      if (!passArmed) { setArmed({ track, len }); hint.show('Пас нельзя отменить — нажмите ещё раз'); return }
      setArmed(null); sendBid('pass')
    }
    body = (
      <div className="dlp-col">
        <Badge color={mc}>ваш ход</Badge>
        {theme(true)}
        <div className="dlp-now" style={cv(colorOf(holder))}>
          {last != null ? <><span className="dlp-lab">сейчас</span><b>{last}</b><small>с</small></> : <span className="dlp-lab">первая ставка</span>}
          {holder && <TeamMark icon={mate(holder)?.icon ?? (holder === team.id ? team.icon : null)} color={colorOf(holder)} className="dlp-mark" />}
        </div>
        <div className="dlp-grid" style={cv(mc)} role="group" aria-label="Ставка, секунд">
          {grid.map(g => (
            <button key={g.sec} type="button" className={`dlp-bid${g.allowed ? '' : ' off'}${pickV === g.sec ? ' sel' : ''}`}
              aria-disabled={!g.allowed || undefined} aria-pressed={pickV === g.sec}
              onClick={() => {
                if (!g.allowed) { hint.show(last != null ? `Ставка должна быть меньше ${last} с` : `Ставка от 1 до ${st.maxBidSec} с`); return }
                hint.clear(); setPick({ track, len, v: g.sec })
              }}>{g.sec}</button>
          ))}
        </div>
        <Hint text={hint.text} />
        <button type="button" className="dlp-go" style={cv(mc)} aria-disabled={pickV == null || undefined} onClick={onGo}>
          {pickV != null && pickV !== 'pass' ? `Поставить ${pickV} с` : 'Поставить'}
        </button>
        <button type="button" className={`dlp-pass${passArmed ? ' armed' : ''}${last == null ? ' off' : ''}`}
          aria-disabled={last == null || undefined} onClick={onPass}>
          {passArmed ? 'Точно пас?' : 'Пас'}
          {last != null && !passArmed && holder && <TeamMark icon={mate(holder)?.icon ?? (holder === team.id ? team.icon : null)} color={colorOf(holder)} className="dlp-mark" />}
        </button>
      </div>
    )
  } else if (k === 'bid_sent' && d) {
    const mine = [...d.bids].reverse().find(b => b.team === team.id)
    const was = bidSubmitted && screen.turn === team.id    // ушла, но ещё не свёрнута проектором
    const row = duelMyBidText(rows, team.id, rn, track)?.trim().toLowerCase()
    const loc = bidLocal && bidLocal.track === track && bidLocal.len === len ? bidLocal.v : null      // только что отправленное с этого телефона — до того, как строка доедет по опросу
    const rowV: number | 'pass' | null = row === 'pass' ? 'pass' : Number(row) > 0 ? Number(row) : null
    const pend = was ? (loc ?? rowV) : null
    const shown = was ? (typeof pend === 'number' ? pend : null) : mine?.sec ?? null
    const passed = was ? pend === 'pass' : mine != null && mine.sec == null
    body = (
      <div className="dlp-center">
        <Badge color={mc}>
          {passed && 'Пас '}<AnswerStatus teamId={team.id} questionRef={duelBidRef(rn, track)}
            confirmed={!was || (pend != null && rowV === pend)} />
        </Badge>
        <div className="dlp-big" style={cv(mc)}>{passed ? '—' : <>{shown ?? '…'}<small>с</small></>}</div>
        {log(true)}
      </div>
    )
  } else if (k === 'bid_wait') {
    body = (
      <div className="dlp-center">
        <Badge color={colorOf(screen.turn)}>ход · {nameOf(screen.turn)}</Badge>
        {theme(true)}{log(true)}
      </div>
    )
  } else if (k === 'bid_voice') {
    const my = screen.turn === team.id
    body = (
      <div className="dlp-center">
        <div className={`dlp-turn${my ? ' my' : ''}`} style={cv(colorOf(screen.turn))}>{my ? 'ваш ход' : `ход · ${nameOf(screen.turn)}`}</div>
        {theme(true)}{log(true)}
      </div>
    )
  } else if (k === 'listen') {
    const my = actorId === team.id
    body = (
      <div className="dlp-center">
        <Badge color={colorOf(actorId)}>{my ? 'слушайте' : nameOf(actorId)}</Badge>
        <Eq color={colorOf(actorId)} />
        {theme(true)}
      </div>
    )
  } else if (k === 'answer' || k === 'answer_late' || k === 'answer_sent') {
    const total = st.answerSec
    const pct = Math.round(Math.min(1, left / total) * 100)
    const low = left <= 5
    const locked = k !== 'answer'
    const val = locked ? (sentText ?? text) : text
    body = (
      <div className="dlp-col">
        <Badge color={mc} bad={k === 'answer_late'}>
          {k === 'answer_sent'
            ? <AnswerStatus teamId={team.id} questionRef={duelRowRef(rn, track)} text={sentText ?? undefined}
              confirmed={!!sentText && duelMyAnswer(rows, team.id, rn, track) === sentText} />
            : k === 'answer_late' ? 'время вышло' : 'ваш ответ'}
        </Badge>
        {k === 'answer_sent'
          ? <PlaneIcon color={mc} />
          : <>
              <div className={`dlp-timer${low ? ' low' : ''}`} style={cv(mc)}>{left}</div>
              <div className={`dlp-bar${low ? ' low' : ''}`} style={{ ...cv(mc), '--w': `${pct}%` } as CSSProperties}><i /></div>
            </>}
        {theme(true)}
        {locked
          ? <div className="dlp-input locked" style={cv(mc)} aria-label="Ваш ответ">{val}</div>
          : <input className="dlp-input" style={cv(mc)} value={val} placeholder="Название трека"
              enterKeyHint="send" autoComplete="off" autoCorrect="off" spellCheck={false} aria-label="Ответ"
              onChange={e => { const v = e.target.value; setDraft({ key: dkey, text: v }); writeDuelDraft(dkey, v) }}
              onKeyDown={e => { if (e.key === 'Enter') { if (text.trim()) submitAnswer(text); else hint.show('Введите ответ') } }} />}
        <Hint text={hint.text} />
        {!locked && (
          <button type="button" className="dlp-go" style={cv(mc)} aria-disabled={!text.trim() || undefined}
            onClick={() => { if (!text.trim()) { hint.show('Введите ответ — попытка одна'); return } submitAnswer(text) }}>Отправить</button>
        )}
      </div>
    )
  } else if (k === 'answer_wait') {
    body = (
      <div className="dlp-center">
        <Badge color={colorOf(actorId)} mute>{nameOf(actorId)}</Badge>
        <div className={`dlp-timer${left <= 5 ? ' low' : ''}`} style={cv(colorOf(actorId))}>{left}</div>
        {theme(true)}
      </div>
    )
  } else if (k === 'missed' && d) {
    body = (
      <div className="dlp-center">
        <Badge color={mc} bad>не угадали</Badge>
        <ResIcon kind="bad" big />
        {sentText && <div className="dlp-mine"><span className="dlp-lab">ваш ответ</span><b>{sentText}</b></div>}
        <div className="dlp-next" style={cv(colorOf(actorId))}>
          <TeamMark icon={mate(actorId)?.icon} color={colorOf(actorId)} className="dlp-mark" />
          {d.stage === 'listen2' ? <Eq color={colorOf(actorId)} /> : <b className={`dlp-mini-t${left <= 5 ? ' low' : ''}`}>{left}</b>}
        </div>
      </div>
    )
  } else if (k === 'result' && d) {
    const r = duelPlayerResult(d, team.id)
    const ans = q ? duelAnswerText(q.answer) : ''
    body = (
      <div className="dlp-center">
        <Badge color={r.mine === 'ok' ? 'var(--ok)' : mc} bad={r.mine === 'bad'}>{r.mine === 'ok' ? 'верно' : r.mine === 'bad' ? 'не угадали' : 'разбор'}</Badge>
        {r.mine === 'ok' && <><ResIcon kind="ok" big /><div className="dlp-big ok">+{r.pts}</div></>}
        {r.mine === 'bad' && <ResIcon kind="bad" big />}
        {r.mine !== 'ok' && r.winner && (
          <div className="dlp-won" style={cv(colorOf(r.winner))}>
            <TeamMark icon={mate(r.winner)?.icon} color={colorOf(r.winner)} className="dlp-mark" /><ResIcon kind="ok" /><b>+{r.winPts}</b>
          </div>
        )}
        {r.mine === 'bad' && sentText && <div className="dlp-mine"><span className="dlp-lab">ваш ответ</span><b>{sentText}</b></div>}
        {ans && <div className="dlp-key"><span className="dlp-lab">правильный ответ</span><b>{ans}</b></div>}
      </div>
    )
  } else if (k === 'spect' && d) {
    const st2 = d.stage
    const bidNums = d.bids.filter(b => b.sec != null)
    const lastB = bidNums.length ? bidNums[bidNums.length - 1] : null
    const r = st2 === 'result' ? duelPlayerResult(d, team.id) : null
    body = (
      <div className="dlp-center">
        <Badge color={mc} mute>не ваша пара</Badge>
        {theme(st2 !== 'topic')}
        {pair()}
        <div className="dlp-state" data-stage={st2}>
          {st2 === 'topic' && <Swords className="big pulse" />}
          {st2 === 'bidding' && <>{lastB ? <div className="dlp-big sm" style={cv(colorOf(lastB.team))}>{lastB.sec}<small>с</small></div> : <Swords className="big pulse" />}{log(true)}</>}
          {(st2 === 'listen' || st2 === 'listen2') && <Eq color={colorOf(actorId)} />}
          {(st2 === 'answering' || st2 === 'answering2') && <div className={`dlp-timer${left <= 5 ? ' low' : ''}`} style={cv(colorOf(actorId))}>{left}</div>}
          {r && (r.winner
            ? <div className="dlp-won" style={cv(colorOf(r.winner))}><TeamMark icon={mate(r.winner)?.icon} color={colorOf(r.winner)} className="dlp-mark" /><ResIcon kind="ok" /><b>+{r.winPts}</b></div>
            : <ResIcon kind="bad" big />)}
        </div>
      </div>
    )
  }

  return (
    <div className="pl-root dlp-root" data-kind={k} style={{ ...cv(mc), '--dlp-mc': mc } as CSSProperties}>
      <div className="pl-header dlp-head">
        <span className="pl-hname" style={{ color: team.color }}>
          {team.icon && <TeamMark className="pl-team-icon" icon={team.icon} color={team.color} />}
          <span className="pl-hname-t">{team.name}</span>
        </span>
        <span className="dlp-head-r"><b>{myPts}</b> б.{d && d.circles > 1 ? <> · <span>круг {Math.min(d.circle + 1, d.circles)}/{d.circles}</span></> : null}</span>
      </div>
      <ConnectionDot />
      <div className="dlp-body">{body}</div>
    </div>
  )
}
