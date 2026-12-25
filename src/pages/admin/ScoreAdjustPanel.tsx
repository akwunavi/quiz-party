import { ScoreConflict } from '../../lib/transport/scoreConflict'
import { Hint, useHint } from '../../components/Hint'
import { useEffect, useState } from 'react'
import { displayRoundNumber, type LoadedPack } from '../../lib/packLoader'
import { runAction } from '../../lib/actionStatus'
import { isStakesServiceRef } from '../../lib/stakesPenalty'
import { room } from '../../lib/transport'
import type { Answer, Team } from '../../types/quiz'

/** Ручная корректировка баллов (8.56) — на случай, если автоподсчёт где-то
 *  сбойнул (задвоенный проход, забытая оценка). Пишет запись answers с
 *  ключом `q-adjust-<раунд>` (тот же приём, что у бумажных баллов) —
 *  computeTotals/computeRoundScores читают её и прибавляют поверх обычного
 *  счёта раунда, см. lib/totals.ts. Список ниже — уже применённые
 *  корректировки, их можно снять кнопкой «убрать» (обнуляет ставку). */
export function ScoreAdjustPanel({ pack, gameId, teams, answers, refresh, refreshing }: {
  refresh: () => void; refreshing: boolean
  pack: LoadedPack; gameId: string; teams: Team[]; answers: Answer[]
}) {
  const hint = useHint(12000)
  const [teamId, setTeamId] = useState(teams[0]?.id ?? '')
  useEffect(() => {
    if (!teamId && teams.length) setTeamId(teams[0].id)
  }, [teams, teamId])
  const [ri, setRi] = useState(() => pack.rounds.findIndex(r => !r.off_scoreboard))
  const scored = !!pack.rounds[ri] && !pack.rounds[ri].off_scoreboard
  const [delta, setDelta] = useState('')
  const [note, setNote] = useState('')
  const [saving, setBusy] = useState(false)
  const busy = saving || refreshing

  // Подпись совпадает с табло. Значение select и ключ записи используют индекс в пакете.
  const roundLabel = (index: number) => pack.rounds[index]?.off_scoreboard
    ? 'Вне зачёта' : `Р${displayRoundNumber(pack, index)}`

  const existing = answers.filter(a =>
    a.question_ref.startsWith('q-adjust-') && !isStakesServiceRef(a.question_ref)
    && Number(a.stake ?? 0) !== 0)

  const [base, setBase] = useState<{ team: string; round: number; expected: Answer | null }>()
  const snapshot = (team: string, round: number) => ({
    team, round, expected: answers.find(a => a.team_id === team && a.question_ref === `q-adjust-${round}`) ?? null,
  })
  const begin = () => {
    if (!base) setBase(snapshot(teamId, ri))
  }
  const write = async (tId: string, roundIdx: number, stake: number, text: string, expected: Answer | null) => {
    try {
      await runAction('корректировка баллов', () => room.upsertAnswers([{
        team_id: tId, game_id: gameId, question_ref: `q-adjust-${roundIdx}`,
        round_number: roundIdx, answer_text: text, stake, is_correct: true,
        updated_at: new Date().toISOString(),
      }], { expected }))
      refresh()
      return null
    } catch (err) {
      if (err instanceof ScoreConflict) refresh()
      return err instanceof Error ? err : new Error(String(err))
    }
  }

  const save = async () => {
    if (busy) return
    if (!scored) return hint.show('Выберите зачётный раунд.')
    const n = Number(delta)
    if (!teams.some(t => t.id === teamId)) return hint.show('Выбери команду.')
    if (delta.trim() === '' || !Number.isFinite(n) || n === 0) {
      return hint.show('Введи число очков, отличное от нуля — можно со знаком минус.')
    }
    setBusy(true)
    try {
      const edit = base?.team === teamId && base.round === ri ? base : snapshot(teamId, ri)
      const error = await write(teamId, ri, n, note.trim(), edit.expected)
      if (error instanceof ScoreConflict) {
        setBase(undefined)
        return hint.show(error.message)
      }
      if (error) return hint.show(`Не сохранено: ${error.message}. Проверь связь и нажми ещё раз.`)
      hint.clear()
      setBase(undefined); setDelta(''); setNote('')
    } finally { setBusy(false) }
  }

  const remove = async (a: Answer, index: number) => {
    if (busy) return
    setBusy(true)
    try {
      const error = await write(a.team_id, index, 0, '', a)
      if (error instanceof ScoreConflict) return hint.show(error.message)
      if (error) return hint.show(`Не сохранено: ${error.message}. Проверь связь и нажми ещё раз.`)
      hint.clear()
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
        <select disabled={busy} value={teamId} onChange={e => { setTeamId(e.target.value); setBase(snapshot(e.target.value, ri)) }}>
          {teamId && !teams.some(t => t.id === teamId) && <option disabled value={teamId}>—</option>}
          {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <select disabled={busy} value={ri} onChange={e => { setRi(Number(e.target.value)); setBase(snapshot(teamId, Number(e.target.value))) }}>
          {pack.rounds.map((r, i) => (
            <option key={r.id} disabled={r.off_scoreboard} value={i}>{roundLabel(i)} · {(r.title_lines ?? []).join(' ') || '—'}</option>
          ))}
        </select>
        <input disabled={busy} type="number" placeholder="+5 или -3" value={delta}
          onChange={e => { begin(); setDelta(e.target.value) }} />
        <input disabled={busy} type="text" placeholder="комментарий (необязательно)" value={note}
          onChange={e => { begin(); setNote(e.target.value) }} />
        <button className="adm-btn" disabled={busy || !scored} onClick={() => void save()}>Сохранить</button>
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
                <span className="adm-dim">{roundLabel(rNum)}</span>
                <span className={stake > 0 ? 'adm-adjust-plus' : 'adm-adjust-minus'}>
                  {stake > 0 ? `+${stake}` : stake}
                </span>
                {a.answer_text && <span className="adm-dim">{a.answer_text}</span>}
                <button className="adm-link" disabled={busy} onClick={() => void remove(a, rNum)}>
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
