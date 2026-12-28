import { AnswerStatus } from './AnswerStatus'
import { useEffect, useState } from 'react'
import { BulldogPicker } from '../../components/BulldogPicker'
import { ConnectionDot } from '../../components/ConnectionDot'
import { useAnswerSheet } from '../../hooks/useAnswers'
import type { useGameState } from '../../hooks/useGameState'
import { enqueueAnswer, dropPending } from '../../lib/answerQueue'
import { effectiveBet, raceOf, raceRef } from '../../lib/bulldog/bets'
import { dogNames } from '../../lib/bulldog/config'
import type { LoadedRound } from '../../lib/packLoader'
import type { Team, RaceSettings } from '../../types/quiz'
import { PlayerHeader } from './PlayerHeader'

/** Скачки: команда жмёт номер бульдога 1–5, пока ставки открыты. */
export function RacePlayer({ team, gameState, round, roundLabel }: {
  team: Team; roundLabel: string; round: LoadedRound
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const race = raceOf(gameState.melody, gameState.round_number, gameState.game_id)
  const names = dogNames(round.settings as RaceSettings)
  const ref = raceRef(gameState.round_number)
  // Ответы читаем всегда: пока выбор открыт — счётчики и своя ставка, дальше (бег, финиш) — только чтобы показать ставку, ЗАФИКСИРОВАННУЮ
  // на сервере (реже, 4 с). Локальная память телефона ставкой не считается после закрытия выбора: перезагрузка не «оживляет» выбор,
  // который до сервера не дошёл (сервер принимает ставку только до «Старта», миграция 0017).
  const stage = race.stage
  const betting = stage === 'betting'
  const { rows: answers, counts } = useAnswerSheet(gameState.game_id, gameState.round_number, betting || !stage ? 2000 : 4000, team.id, true)
  const all = answers.filter(a => a.question_ref === ref)
  const mine = all.find(a => a.team_id === team.id)
  const lsKey = `qp-race-${gameState.game_id}-${ref}-${team.id}`
  const [local, setLocal] = useState<number | null>(() => {
    try { const n = Number(localStorage.getItem(lsKey)); return n >= 1 && n <= 5 ? n : null }
    catch { return null }
  })
  const serverBet = mine ? Number(mine.answer_text) || null : null
  const bet = effectiveBet(stage, local, serverBet)
  useEffect(() => {
    if (stage && !betting) { dropPending(team.id, ref); try { localStorage.removeItem(lsKey) } catch { /* приватный режим */ } }
  }, [stage, betting, team.id, ref, lsKey])
  const pick = (n: number) => {
    if (!betting) return
    setLocal(n)
    try { localStorage.setItem(lsKey, String(n)) } catch { /* выбор остаётся в памяти */ }
    void enqueueAnswer({
      team_id: team.id, game_id: gameState.game_id, question_ref: ref,
      round_number: gameState.round_number, answer_text: String(n),
    })
  }
  return (
    <div className="pl-root">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        {!stage && <div className="pl-wait" style={{ padding: 30 }}>ЖДЁМ ОТКРЫТИЯ ВЫБОРА</div>}
        {stage === 'betting' && (
          <div className="pl-card"><div className="pl-qlabel">ВЫБЕРИТЕ СВОЕГО БУЛЬДОГА</div>
            <div className="pl-card-body">
              <div className="mel-points-hint">1 место — 5 баллов · 2 — 4 · … · 5 — 1</div>
              <BulldogPicker names={names} counts={counts} selected={bet} locked={false} onPick={pick} />
              {bet != null && <AnswerStatus teamId={team.id} questionRef={ref} text={String(bet)} confirmed={serverBet === bet} />}
            </div>
          </div>
        )}
        {stage === 'preparing' && <div className="pl-wait" style={{ padding: 30 }}>
          ГОТОВИМ ГОНКУ — ВЫБОР ЗАКРЫТ 🏁<div style={{ marginTop: 10, fontSize: '.7em' }}>{bet ? <>Ваш бульдог: №{bet} {names[bet - 1]}</> : 'Смотрите на экран'}</div></div>}
        {stage === 'running' && <div className="pl-wait" style={{ padding: 30 }}>
          БЕГУТ! СМОТРИТЕ НА ЭКРАН 🏁<div style={{ marginTop: 10, fontSize: '.7em' }}>{bet ? <>Ваш бульдог: №{bet} {names[bet - 1]}</> : counts.some(n => n > 0) ? 'Ваш выбор не успел дойти до старта' : null}</div></div>}
        {stage === 'done' && <div className="pl-wait" style={{ padding: 30 }}>
          ЗАБЕГ ОКОНЧЕН — БАЛЛЫ НАЧИСЛЕНЫ
          {mine && Number(mine.stake) > 0 && <div style={{ marginTop: 10, fontSize: '.7em' }}>Ваш бульдог №{mine.answer_text} {names[Number(mine.answer_text) - 1]}: +{mine.stake}</div>}</div>}
      </div>
    </div>
  )
}
