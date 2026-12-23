import { useEffect, useState, useRef } from 'react'
import type { GameState, Team, Question } from '../../types/quiz'
import type { LoadedRound } from '../../lib/roundMeta'
import { useAnswers } from '../../hooks/useAnswers'
import { enqueueAnswer, hasPending } from '../../lib/answerQueue'
import { playerClockPaused, playerNow } from '../../lib/playerClock'
import { ConnectionDot } from '../../components/ConnectionDot'
import {
  spyState,
  currentTrack,
  spySheet,
  openSpy,
  votePrefix,
  slots,
  type Vote,
  type SpyState,
} from '../../lib/spy'
import { useClock } from './useSpy'

import { uuid } from '../../lib/uuid'
type Pending = Record<number, { ref: string; value: Vote }>
export function SpyPlayer({ team, gameState, round }: { team: Team; gameState: GameState; round: LoadedRound }) {
  const d = spyState(gameState, round),
    q = round.questions[d.block]
  return q ? <Form key={q.id} d={d} team={team} q={q} total={round.questions.length} /> : <p>Ожидаем исполнителя</p>
}
function Form({ team, q, d, total }: { team: Team; q: Question; d: SpyState; total: number }) {
  const now = useClock(),
    current = currentTrack(d, now)
  const rows = useAnswers(d.game, d.round, 1500, team.id)
  const key = ['spy', d.game, q.id, team.id].join(':')
  const [device] = useState(() => {
    try {
      const id = localStorage.getItem('spy-device') || uuid().replace(/-/g, '')
      localStorage.setItem('spy-device', id)
      return id
    } catch {
      return uuid().replace(/-/g, '')
    }
  })
  const seq = useRef(0)
  const [pending, setPending] = useState<Pending>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? '{}')
    } catch {
      return {}
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(pending))
    } catch {
      /* вкладка хранит в памяти */
    }
  }, [key, pending])
  useEffect(() => {
    setPending((prev) =>
      Object.fromEntries(
        Object.entries(prev).filter(
          ([, p]) => !rows.some((a) => a.question_ref === p.ref && a.answer_text === p.value),
        ),
      ),
    )
  }, [rows])
  const closed = d.phase === 'review' || d.phase === 'done'
  const saved = (closed ? d.sheet : spySheet(d, q, rows, [team.id], playerClockPaused() && now < d.deadline ? Infinity : d.deadline || Infinity))[team.id] ?? []
  function send(i: number, v: Vote) {
    if (!openSpy(d, playerNow()) || d.removed.includes(i) || v === (pending[i]?.value ?? saved[i])) return
    seq.current = Math.max(Date.now(), seq.current + 1)
    const ref = votePrefix(q) + i + '-' + device + '-' + seq.current
    setPending((prev) => ({ ...prev, [i]: { ref, value: v } }))
    void enqueueAnswer({
      team_id: team.id,
      game_id: d.game,
      round_number: d.round,
      question_ref: ref,
      answer_text: v,
      ...(d.deadline && { expiresAt: d.deadline }),
    })
  }
  const live = d.phase === 'play' && current >= 0
  const ready = slots.filter((i) => !d.removed.includes(i) && saved[i] && (closed || !pending[i])).length
  return (
    <div className="spy-phone">
      <header>
        <ConnectionDot />
        <small>
          {team.name} · Исполнитель {d.block + 1} из {total}
        </small>
        <h2>{q.question_text}</h2>
        <div className="spy-step">
          <b>
            {live
              ? 'Играет № ' + (current + 1)
              : d.phase === 'pause'
                ? 'Пауза'
                : d.phase === 'talk' && now < d.deadline
                  ? Math.ceil((d.deadline - now) / 1000) + ' сек'
                  : closed || d.phase === 'talk'
                    ? 'Ответы закрыты'
                    : 'Ждём старта'}
          </b>
          <span>
            Принято {ready} из {10 - d.removed.length}
          </span>
        </div>
      </header>
      <p>Слышите голос исполнителя?</p>
      {slots.map((i) => {
        const p = !closed && pending[i]
        const value = p ? p.value : saved[i]
        return (
          <div className={'spy-row' + (live && current === i ? ' lit' : '')} key={i}>
            <b>{i + 1}</b>
            {d.removed.includes(i) ? (
              <small>Вне зачёта</small>
            ) : (
              <>
                {(['Да', 'Нет'] as const).map((v) => (
                  <button key={v} disabled={!openSpy(d, now)} aria-pressed={value === v} onClick={() => send(i, v)}>
                    {v}
                  </button>
                ))}
                <span aria-label={p ? 'Ждём подтверждения' : saved[i] ? 'Доставлено' : 'Нет ответа'}>
                  {p ? '…' : saved[i] ? '✓' : '—'}
                </span>
                {p && (
                  <small>
                    {hasPending(team.id, p.ref) ? 'В очереди · повторим автоматически' : 'Ждём подтверждения'}
                  </small>
                )}
              </>
            )}
          </div>
        )
      })}
      <p>✓ — ответ доставлен. До закрытия можно менять выбор.</p>
    </div>
  )
}
