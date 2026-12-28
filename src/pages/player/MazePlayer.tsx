// ═══ «ЛАБИРИНТ»: экран ТЕЛЕФОНА игрока (10.138, этап 5, HANDOFF §3he) ═══
// Макет: docs-dev/plans/2026-12-09-maze-holo-mockup.html (телефон: выбор дороги / пауза / трек / ответ / верно / не угадали).
// Лабиринта на телефоне НЕТ, как и числа мелодий на пути (решение 5): только цифры дверей текущей развилки. Экран почти не объясняет
// словами: состояние — цветом команды, пиктограммой, анимацией. Телефон состояние НЕ пишет: только строка выбора двери
// (`q-maze-<раунд>-<ход>-door`, режим `chooseMode: 'phones'`, только в свой ход) и строка ответа (`q-maze-<раунд>-<ход>`) —
// обе через очередь ответов (`answerQueue`, ретраи), без `stake`. Таймер ответа — по серверному дедлайну из состояния (`serverNow()`).
// Правильный ответ на телефоне не показывается НИКОГДА; текст ответа соперников — тоже (читаются только свои строки).
// Части разметки — функции (не вложенные компоненты): тик 250 мс иначе перезапускал бы анимации. Хуки — только до ранних `return`.
import { useNow } from '../../hooks/useNow'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { ConnectionDot } from '../../components/ConnectionDot'
import { Hint, useHint } from '../../components/Hint'
import { TeamMark } from '../../components/TeamMark'
import { useAnswers } from '../../hooks/useAnswers'
import { useTeams } from '../../hooks/useTeams'
import { AnswerStatus } from './AnswerStatus'
import { enqueueAnswer, hasPending } from '../../lib/answerQueue'
import { mazeMoveRef, mazeDoorRef, mazeExited, mazeOf, mazePlaces, mazeScores, mazeSettingsOf } from '../../lib/maze'
import {
  mazeAnswerPending, mazeAutoSubmit, mazeDoorPending, mazeDoorSubmitted, mazeDraftKey, mazeLastOutcome, mazeMyAnswer, mazeMyDoorRow,
  mazePhoneDoors, mazePlayerScreen, mazeVoidCount, readMazeDraft, writeMazeDraft,
} from '../../lib/mazePlayer'
import { mazeScreen } from '../../lib/mazeView'
import { answerLeft } from '../../lib/duelView'
import { serverNow } from '../../lib/serverClock'
import type { LoadedRound } from '../../lib/packLoader'
import type { GameState, Team } from '../../types/quiz'

const cv = (c: string | undefined) => ({ '--c': c || 'var(--accent2)' } as CSSProperties)
const fmt = (n: number) => String(n).replace('.', ',')

function DoorIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={`mzp-ico ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 21V4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21M3.5 21h17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="14.6" cy="12.4" r="1.1" fill="currentColor" />
    </svg>
  )
}
function EyeIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={`mzp-ico ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3.1" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}
function FlagIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={`mzp-ico ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.5 21V3.5M5.5 4.5h12.2l-2.4 3.7 2.4 3.7H5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function WallIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={`mzp-res big dead ${className}`} viewBox="0 0 24 24" role="img" aria-label="тупик">
      <circle cx="12" cy="12" r="10.5" fill="none" stroke="var(--ok)" strokeWidth="1.5" />
      <path d="M6 9h12M6 12.5h12M6 16h12M10 9v3.5M14.5 12.5V16M10 16v.01" fill="none" stroke="var(--ok)" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}
function ResIcon({ kind, big }: { kind: 'ok' | 'bad'; big?: boolean }) {
  const c = kind === 'ok' ? 'var(--ok)' : 'var(--danger)'
  return (
    <svg className={`mzp-res${big ? ' big' : ''} ${kind}`} viewBox="0 0 24 24" role="img" aria-label={kind === 'ok' ? 'верно' : 'не угадали'}>
      <circle cx="12" cy="12" r="10.5" fill="none" stroke={c} strokeWidth="1.5" />
      {kind === 'ok'
        ? <path d="M6.8 12.6l3.6 3.6 7-7.4" fill="none" stroke={c} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M8 8l8 8M16 8l-8 8" fill="none" stroke={c} strokeWidth="2.3" strokeLinecap="round" />}
    </svg>
  )
}
function PlaneIcon({ color }: { color: string }) {
  return (
    <svg className="mzp-res big sent" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="none" stroke={color} strokeWidth="1.5" />
      <path d="M6.5 12.4l10.6-4.6-3.4 9.6-2.6-3.6z" fill="none" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  )
}
/** Эквалайзер: цвет играющей команды. */
function Eq({ color }: { color: string }) {
  return <div className="mzp-eq" style={cv(color)} aria-hidden="true"><i /><i /><i /><i /><i /></div>
}
function Badge({ children, color, mute, bad }: { children: ReactNode; color?: string; mute?: boolean; bad?: boolean }) {
  return <div className={`mzp-badge${mute ? ' mute' : ''}${bad ? ' bad' : ''}`} style={cv(color)}>{children}</div>
}
/** Кольцо-таймер: `frac` 0…1 — сколько осталось; внутри — цифра двери. */
function Ring({ color, frac, children, size }: { color: string; frac: number; children?: ReactNode; size?: 'sm' }) {
  const C = 2 * Math.PI * 40
  return (
    <div className={`mzp-ring${size ? ' ' + size : ''}`} style={cv(color)}>
      <svg viewBox="0 0 92 92" aria-hidden="true">
        <circle cx="46" cy="46" r="40" className="mzp-ring-bg" />
        <circle cx="46" cy="46" r="40" className="mzp-ring-fg" strokeDasharray={C} strokeDashoffset={C * (1 - Math.max(0, Math.min(1, frac)))} />
      </svg>
      <b>{children}</b>
    </div>
  )
}

export function MazePlayer({ team, gameState, round, paper }: { team: Team; gameState: GameState; round: LoadedRound; paper?: boolean }) {
  const gid = gameState.game_id, rn = gameState.round_number
  const d = mazeOf(gameState.melody, { round: rn, game: gid })
  const st = mazeSettingsOf(round.settings, d?.over, paper)
  const teams = useTeams(gid)
  const live = !!d && d.stage !== 'idle' && d.stage !== 'done'
  const rows = useAnswers(live ? gid : null, rn, 2000, team.id)
  const hint = useHint()
  const now = useNow(250)

  const turn = d?.cur?.turn ?? -1
  const ids = { team: team.id, game: gid, round: rn, turn }

  // ── выбор двери с телефона: выбор живёт вместе с ходом, не «переезжает» на следующий ──
  const [pick, setPick] = useState<{ turn: number; v: number } | null>(null)
  const [doorLocal, setDoorLocal] = useState<{ turn: number; at: number; v: number; voids: number } | null>(null)
  const pickV = pick && pick.turn === turn ? pick.v : null
  const doorRow = mazeMyDoorRow(rows, team.id, rn, turn)
  const doorSubmitted = d ? mazeDoorSubmitted({
    d, team: team.id, rowText: doorRow?.answer_text, rowAt: doorRow?.accepted_at ?? doorRow?.updated_at,
    pending: hasPending(team.id, mazeDoorRef(rn, turn)),
    localTurn: doorLocal ? doorLocal.turn : null, localAt: doorLocal?.at ?? 0, nowMs: now, localVoid: doorLocal?.voids ?? 0,
  }) : false
  const sendDoor = (v: number) => {
    if (!d || doorSubmitted) return                    // защита от двойной отправки: пока дверь «принята», кнопки молчат
    setDoorLocal({ turn, at: serverNow(), v, voids: mazeVoidCount(d, team.id) })
    void enqueueAnswer(mazeDoorPending(ids, v))
  }

  // ── ответ: черновик с ключом ВНУТРИ значения, одна попытка ──
  const dkey = d?.cur ? mazeDraftKey(gid, rn, turn, team.id) : ''
  const [draft, setDraft] = useState<{ key: string; text: string }>(() => ({ key: dkey, text: dkey ? readMazeDraft(dkey) : '' }))
  const text = draft.key === dkey ? draft.text : (dkey ? readMazeDraft(dkey) : '')
  const [sent, setSent] = useState<{ key: string; text: string } | null>(null)
  const sendingRef = useRef('')
  const sentText = (sent && sent.key === dkey ? sent.text : null) ?? mazeMyAnswer(rows, team.id, rn, turn)
  const al = d ? answerLeft(d.cur?.deadline, now, st.answerSec) : { left: 0, frac: 0 }
  const left = d?.stage === 'answering' ? al.left : 0
  const submitAnswer = (t: string) => {
    const v = t.trim()
    if (!d || !dkey || !v || sendingRef.current === dkey || sentText) return
    sendingRef.current = dkey
    setSent({ key: dkey, text: v })
    void enqueueAnswer(mazeAnswerPending(ids, v))
  }

  const screen = mazePlayerScreen({ d, team: team.id, phones: st.chooseMode === 'phones', doorSubmitted, answerSent: !!sentText, left })
  // время вышло: набранное уходит как есть (одна попытка), пустое — поле просто блокируется
  const auto = d && (screen.kind === 'answer' || screen.kind === 'answer_late') ? mazeAutoSubmit(text, left, !!sentText) : null
  useEffect(() => {
    if (auto) submitAnswer(auto)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, dkey])

  // хуки выше — безусловно
  const mate = (id: string | null | undefined) => teams.find(t => t.id === id)
  const colorOf = (id: string | null | undefined) => (id === team.id ? team.color : mate(id)?.color) || 'var(--accent2)'
  const nameOf = (id: string | null | undefined) => (id === team.id ? team.name : mate(id)?.name) ?? '—'
  const iconOf = (id: string | null | undefined) => (id === team.id ? team.icon : mate(id)?.icon) ?? null
  const mc = team.color
  const k = screen.kind
  const actorId = screen.actor
  const cards = d ? mazeScreen(d, st).cards : []
  const myPts = cards.find(c => c.team === team.id)?.pts ?? 0
  const doors = d ? mazePhoneDoors(d, team.id) : null
  const ownDoor = d?.cur?.door ?? null

  // ── части разметки: функции, не компоненты ──
  const doorChips = () => (
    <div className="mzp-chips" style={{ '--k': doors?.length ?? 2 } as CSSProperties} aria-hidden="true">
      {(doors ?? []).map(x => <span key={x.digit} className={`mzp-chip${x.closed ? ' off' : ''}`} style={cv(mc)}>{x.digit}</span>)}
    </div>
  )
  const input = (locked: boolean) => {
    const val = locked ? (sentText ?? text) : text
    return locked
      ? <div className="mzp-input locked" style={cv(mc)} aria-label="Ваш ответ">{val}</div>
      : <input className="mzp-input" style={cv(mc)} value={val} placeholder="Название трека"
          enterKeyHint="send" autoComplete="off" autoCorrect="off" spellCheck={false} aria-label="Ответ"
          onChange={e => { const v = e.target.value; setDraft({ key: dkey, text: v }); writeMazeDraft(dkey, v) }}
          onKeyDown={e => { if (e.key === 'Enter') { if (text.trim()) submitAnswer(text); else hint.show('Введите ответ') } }} />
  }
  const sendBtn = () => (
    <button type="button" className="mzp-go" style={cv(mc)} aria-disabled={!text.trim() || undefined}
      onClick={() => { if (!text.trim()) { hint.show('Введите ответ — попытка одна'); return } submitAnswer(text) }}>Отправить</button>
  )
  const who = () => (
    <div className="mzp-who" style={cv(colorOf(actorId))}>
      <TeamMark icon={iconOf(actorId)} color={colorOf(actorId)} className="mzp-mark" />
      <span className="mzp-who-n">{nameOf(actorId)}</span>
    </div>
  )

  let body: ReactNode = null
  if (k === 'wait') {
    body = <div className="mzp-center"><DoorIcon className="big pulse" /></div>
  } else if (k === 'preview') {
    body = (
      <div className="mzp-center">
        <EyeIcon className="big pulse" />
        <Badge color={colorOf(actorId)}>смотрите на экран</Badge>
        {who()}
      </div>
    )
  } else if (k === 'choose' && d && doors) {
    const onGo = () => {
      if (pickV == null) { hint.show('Выберите дорогу — нажмите на цифру'); return }
      sendDoor(pickV)
    }
    body = (
      <div className="mzp-col">
        <Badge color={mc}>ваш ход</Badge>
        <div className="mzp-doors" style={{ ...cv(mc), '--k': doors.length } as CSSProperties} role="group" aria-label="Дорога">
          {doors.map(x => (
            <button key={x.digit} type="button" className={`mzp-door${x.closed ? ' off' : ''}${pickV === x.digit ? ' sel' : ''}`}
              aria-label={`Дорога ${x.digit}`} aria-disabled={x.closed || undefined} aria-pressed={pickV === x.digit}
              onClick={() => {
                if (x.closed) { hint.show('Эта дорога — тупик: вы там уже были'); return }
                hint.clear(); setPick({ turn, v: x.digit })
              }}>{x.digit}</button>
          ))}
        </div>
        <Hint text={hint.text} />
        <button type="button" className="mzp-go" style={cv(mc)} aria-disabled={pickV == null || undefined} onClick={onGo}>
          {pickV != null ? `Идём по дороге ${pickV}` : 'Выбрать дорогу'}
        </button>
      </div>
    )
  } else if (k === 'choose_sent') {
    const rowV = Number(doorRow?.answer_text)
    const shown = doorLocal && doorLocal.turn === turn ? doorLocal.v : rowV > 0 ? rowV : null
    body = (
      <div className="mzp-center">
        <Badge color={mc}>
          <AnswerStatus teamId={team.id} questionRef={mazeDoorRef(rn, turn)} confirmed={shown != null && rowV === shown} />
        </Badge>
        <div className="mzp-big pulse" style={cv(mc)}>{shown ?? '…'}</div>
      </div>
    )
  } else if (k === 'choose_voice') {
    body = (
      <div className="mzp-center">
        <div className="mzp-turn my" style={cv(mc)}>ваш ход</div>
        {doorChips()}
      </div>
    )
  } else if (k === 'pause' && d?.cur) {
    const total = Math.max(1, st.pauseSec) * 1000
    const leftMs = d.cur.pauseUntil ? Math.max(0, Date.parse(d.cur.pauseUntil) - now) : 0
    body = (
      <div className="mzp-center">
        <Ring color={mc} frac={leftMs / total}>{ownDoor ?? ''}</Ring>
      </div>
    )
  } else if (k === 'listen' || k === 'answer' || k === 'answer_late' || k === 'answer_sent') {
    const locked = k === 'answer_late' || k === 'answer_sent'
    const low = left <= 5
    const top = k === 'listen'
      ? <div className="mzp-top"><div className="mzp-dn" style={cv(mc)}>{ownDoor ?? ''}</div><Eq color={mc} /></div>
      : k === 'answer_sent'
        ? <PlaneIcon color={mc} />
        : <div className="mzp-top">
            <div className={`mzp-timer${low ? ' low' : ''}`} style={cv(mc)}>{left}</div>
            <div className={`mzp-bar${low ? ' low' : ''}`} style={{ ...cv(mc), '--w': `${Math.round(al.frac * 100)}%` } as CSSProperties}><i /></div>
          </div>
    body = (
      <div className="mzp-col">
        <Badge color={mc} bad={k === 'answer_late'}>
          {k === 'answer_sent'
            ? <AnswerStatus teamId={team.id} questionRef={mazeMoveRef(rn, turn)} text={sentText ?? undefined}
              confirmed={!!sentText && mazeMyAnswer(rows, team.id, rn, turn) === sentText} />
            : k === 'answer_late' ? 'время вышло' : k === 'listen' ? 'слушайте' : 'ваш ответ'}
        </Badge>
        {top}
        {input(locked)}
        <Hint text={hint.text} />
        {!locked && sendBtn()}
      </div>
    )
  } else if ((k === 'ok' || k === 'dead' || k === 'miss') && d) {
    const out = mazeExited(d, team.id) && k === 'ok'
    body = (
      <div className="mzp-center">
        {k === 'miss'
          ? <><Badge color={mc} bad>не угадали</Badge><ResIcon kind="bad" big /></>
          : <>
              <Badge color="var(--ok)">{out ? 'вы вышли' : k === 'dead' ? 'тупик' : 'верно'}</Badge>
              {out ? <FlagIcon className="big ok" /> : k === 'dead' ? <WallIcon /> : <ResIcon kind="ok" big />}
              <div className="mzp-big ok">+{fmt(st.perCorrect)}</div>
            </>}
      </div>
    )
  } else if (k === 'exited') {
    body = (
      <div className="mzp-center">
        <Badge color="var(--ok)">вы вышли</Badge>
        <FlagIcon className="big ok" />
        {who()}
      </div>
    )
  } else if (k === 'other' && d) {
    const o = mazeLastOutcome(d)
    const stg = d.stage
    body = (
      <div className="mzp-center">
        <Badge color={colorOf(actorId)} mute>{nameOf(actorId)}</Badge>
        <div className="mzp-state" data-stage={stg}>
          {(stg === 'choose' || stg === 'pause') && <DoorIcon className="big pulse" />}
          {stg === 'listen' && <Eq color={colorOf(actorId)} />}
          {stg === 'answering' && <div className={`mzp-timer${al.left <= 5 ? ' low' : ''}`} style={cv(colorOf(actorId))}>{al.left}</div>}
          {stg === 'verdict' && <ResIcon kind={o === 'miss' ? 'bad' : 'ok'} big />}
        </div>
      </div>
    )
  } else if (k === 'done' && d) {
    const sc = mazeScores(d, st)
    const me = sc[team.id]
    const order = mazePlaces(d)
    body = (
      <div className="mzp-center">
        {me && <div className="mzp-place" style={cv(mc)} data-place={me.place}><small>место</small><b>{me.place}</b></div>}
        <div className="mzp-final">
          {order.map((id, i) => (
            <div key={id} className={`mzp-final-row${id === team.id ? ' me' : ''}`} style={cv(colorOf(id))}>
              <span className="mzp-final-i">{i + 1}</span>
              <TeamMark icon={iconOf(id)} color={colorOf(id)} className="mzp-mark" />
              <span className="mzp-final-n">{nameOf(id)}</span>
              <b className="mzp-final-p">+{fmt(sc[id]?.pts ?? 0)}</b>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="pl-root mzp-root" data-kind={k} style={{ ...cv(mc), '--mzp-mc': mc } as CSSProperties}>
      <div className="pl-header mzp-head">
        <span className="pl-hname" style={{ color: team.color }}>
          {team.icon && <TeamMark className="pl-team-icon" icon={team.icon} color={team.color} />}
          <span className="pl-hname-t">{team.name}</span>
        </span>
        <span className="mzp-head-r"><b>{fmt(myPts)}</b> б.</span>
      </div>
      <ConnectionDot />
      <div className="mzp-body">{body}</div>
    </div>
  )
}
