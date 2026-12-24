import { quietStale } from '../../lib/navGuard'
import { useEffect, useState } from 'react'
import { TeamName } from '../../components/TeamName'
import type { useGameState } from '../../hooks/useGameState'
import { useHideAnswers } from '../../hooks/useHideAnswers'
import { useQuestionShown } from '../../hooks/useQuestionShown'
import { runAction } from '../../lib/actionStatus'
import {
  anagramQuestion, anagramHintsOpen, anagramMaxHints, anagramWinner, anagramStartIso,
  anagramElapsedMs, anagramAcceptedAt, isoMicros, formatRaceTime,
} from '../../lib/anagram'
import { autocheck } from '../../lib/autocheck'
import type { LoadedPack } from '../../lib/packLoader'
import { serverNow } from '../../lib/serverClock'
import { room } from '../../lib/transport'
import type { Answer, Team } from '../../types/quiz'

/** «Скрэмбл»: пульт ответов текущего вопроса — кто, что, за сколько, вердикт.
 *  Победитель гонки — ТА ЖЕ anagramWinner, что в totals.ts (не копия), время
 *  старта — та же anagramStartIso, что на проекторе. Единственная запись —
 *  оценка ведущего (patchAnswer), она же «последнее слово». */
export function AnagramControls({ pack, round, gameState, teams, answers }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  teams: Team[]; answers: Answer[]
}) {
  // ── хуки — до раннего return ──
  const shown = useQuestionShown(gameState.game_id)
  const startedAt = gameState.timer_started_at
  const endMs = startedAt ? Date.parse(startedAt) + round.timer_seconds * 1000 : NaN
  const [now, setNow] = useState(() => serverNow())
  const [hideOn] = useHideAnswers()
  useEffect(() => {
    setNow(serverNow())
    if (!startedAt || gameState.reveal || !(serverNow() < endMs)) return
    const t = setInterval(() => {
      const n = serverNow()
      setNow(n)
      if (n >= endMs) clearInterval(t)
    }, 1000)
    return () => clearInterval(t)
  }, [startedAt, gameState.reveal, endMs])

  const q = round.questions[gameState.question_index]
  if (!q || q.answer.mode !== 'anagram') return null
  const s = round.settings as { mode?: string; hintIntervalSec?: number }
  const paperMode = pack.settings?.play_mode === 'paper'
  const raceSet = s.mode === 'race'
  const race = raceSet && !paperMode
  const phrase = q.answer.phrase
  const { letters } = anagramQuestion(phrase, q.answer.order)
  const maxHints = anagramMaxHints(letters.length)
  const open = anagramHintsOpen({ nowMs: now, startedAtIso: startedAt,
    intervalSec: s.hintIntervalSec ?? 10, timerSec: round.timer_seconds, maxHints })
  const start = anagramStartIso(shown, q.id, startedAt)
  const rows = answers.filter(a => a.question_ref === `q-${q.id}` && a.answer_text)
    .sort((x, y) => (isoMicros(anagramAcceptedAt(x)) - isoMicros(anagramAcceptedAt(y)))
      || (x.team_id < y.team_id ? -1 : 1))
  // «скрыть ответы»: до показа в зале автопроверка и победитель не подсвечиваются
  const veil = hideOn && !gameState.reveal
  const winner = race && !veil ? anagramWinner(rows, phrase) : null
  const noServerTime = rows.some(a => !a.accepted_at)

  return (
    <div className="adm-an">
      <div className="adm-an-head">
        <span className="adm-brand">СКРЭМБЛ · {race ? 'ГОНКА' : 'ОБЫЧНЫЙ'}</span>
        <span className="adm-dim">подсказок открыто {open} / {maxHints}</span>
      </div>
      {raceSet && paperMode &&
        <div className="adm-dim">гонка на бумаге недоступна — раунд считается как обычный</div>}
      {paperMode
        ? <div className="adm-empty">команды пишут на бланк — ответов здесь нет</div>
        : rows.length === 0
          ? <div className="adm-empty">ответов пока нет</div>
          : rows.map(a => {
              const team = teams.find(t => t.id === a.team_id)
              const verdict = a.is_correct ?? (veil ? null : autocheck(q.answer, a.answer_text))
              const ms = anagramElapsedMs(a, start.iso)
              return (
                <div key={a.id} className={`adm-an-row${winner === a.team_id ? ' win' : ''}`}
                  style={{ borderLeftColor: team?.color ?? 'var(--dim)' }}>
                  <div className="adm-an-top">
                    <span className="adm-an-team" style={{ color: team?.color }}>
                      <TeamName team={team} markClass="pl-team-icon" /></span>
                    <span className="adm-an-time">{start.approx && Number.isFinite(ms) && ms >= 0 ? '≈ ' : ''}{formatRaceTime(ms)}</span>
                  </div>
                  <div className="adm-an-text">{a.answer_text}
                    {winner === a.team_id && <b className="adm-an-win"> ← балл</b>}</div>
                  <div className="adm-an-btns">
                    <button className={`adm-grade ok${verdict === true ? ' on' : ''}`}
                      onClick={() => void runAction('оценка ответа', () => room.patchAnswer(a.id, { is_correct: true }, { expected: a })).catch(quietStale)}>✓</button>
                    <button className={`adm-grade no${verdict === false ? ' on' : ''}`}
                      onClick={() => void runAction('оценка ответа', () => room.patchAnswer(a.id, { is_correct: false }, { expected: a })).catch(quietStale)}>✗</button>
                  </div>
                </div>
              )
            })}
      {!paperMode && noServerTime && rows.length > 0 &&
        <div className="adm-an-warn">⚠ время по часам телефонов — миграция 0015 не прогнана</div>}
      {race && gameState.reveal && winner &&
        <div className="adm-dim">смена оценки после показа поменяет победителя на табло</div>}
    </div>
  )
}
