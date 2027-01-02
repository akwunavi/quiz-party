import { Hint, useHint } from '../../components/Hint'
import { useGameState } from '../../hooks/useGameState'
import { type LoadedPack } from '../../lib/packLoader'
import { runAction } from '../../lib/actionStatus'
import { computeStakesPenalty, stakesRoundClosed, gameViewOf } from '../../lib/stakesPenalty'
import { setStakesWaive } from '../../lib/stakesPenaltyActions'
import { type Answer, type Team } from '../../types/quiz'

/** Штраф за непоставленные ставки (10.85, HANDOFF §3gn): по каждой команде —
 *  сколько вычитается (или «будет −N», пока раунд не закрыт), разбивка по
 *  вопросам и кнопка «НЕ ШТРАФОВАТЬ / ВЕРНУТЬ». Размер считает
 *  lib/stakesPenalty.ts из строк answers — тот же, что в итогах. */
export function StakesPenaltyPanel({ pack, round, gameState, teams, answers }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  teams: Team[]; answers: Answer[]
}) {
  const hint = useHint(8000)
  const ri = gameState.round_number
  const playMode = pack.settings?.play_mode
  const results = teams.map(t => ({ t, r: computeStakesPenalty(round, ri, t.id, answers, playMode) }))
  const warnings = [...new Set(results.flatMap(x => x.r.warnings))]
  const closed = stakesRoundClosed(round, ri, gameViewOf(pack, gameState)) || results.some(x => x.r.closed)
  const toggle = async (teamId: string, waive: boolean) => {
    try { await runAction('штраф за ставки', () => setStakesWaive(gameState.game_id, teamId, ri, waive)) }
    catch (e) { hint.show(`Не сохранено: ${e instanceof Error ? e.message : 'нет связи'}. Нажми ещё раз.`) }
  }
  return (
    <div className="adm-box stk-pen">
      <div className="adm-dim">ШТРАФ ЗА СТАВКИ · {closed ? 'начислен' : 'предпросмотр: пока идёт приём ответов минуса нет'}</div>
      {warnings.map(w => <div key={w} className="adm-warn">{w}</div>)}
      <div className="adm-dim">Команды без ответов тоже штрафуются: тестовые, дубли и «призраки» удали до конца раунда или нажми «НЕ ШТРАФОВАТЬ».</div>
      {results.map(({ t, r }) => (
        <div key={t.id} className="stk-pen-row">
          <span className="stk-pen-team" style={{ color: t.color }}>{t.name}</span>
          <span className={`stk-pen-sum${r.applied > 0 ? ' on' : ''}`}>
            {r.status === 'no_rows' && !r.closed && closed && results.some(x => x.r.closed) ? 'пришла после закрытия раунда — без штрафа'
              : r.status === 'no_rows' && !r.waived ? `нет ответов и ставок — ${r.applied > 0 ? 'штраф' : 'будет штраф'} −${r.amount}, можно отменить`
              : r.waived ? (r.amount > 0 ? `отменён (был −${r.amount})` : 'нет штрафа')
              : r.amount === 0 ? 'нет штрафа'
              : r.applied > 0 ? `−${r.applied}` : `будет −${r.amount}`}
          </span>
          {r.lines.length > 0 && (
            <span className="stk-pen-lines adm-dim">
              {r.lines.map(l => `В${l.index + 1}: ${l.kind === 'unused' ? 'нет ставки' : 'пустой ответ'} −${l.value}`).join(' · ')}
            </span>
          )}
          {(r.amount > 0 || r.waived) && (
            <button className="adm-link" onClick={() => void toggle(t.id, !r.waived)}>
              {r.waived ? 'ВЕРНУТЬ ШТРАФ' : 'НЕ ШТРАФОВАТЬ'}
            </button>
          )}
        </div>
      ))}
      <Hint text={hint.text} />
    </div>
  )
}
