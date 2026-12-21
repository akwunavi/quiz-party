import type { GameState, Team } from '../../types/quiz'
import { HostActions } from '../../components/screens/ProjectorControls'
import { Stage } from '../../theatre/Stage'
import { TheatreBoard } from '../../theatre/Results'
import { quietStale } from '../../lib/navGuard'
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { displayRoundNumber, type LoadedPack } from '../../lib/packLoader'
import { useResultSheet } from '../../hooks/useResultSheet'
import { isForestTheme } from '../../forest/config'
import { teamTone } from '../../forest/rounds/views'
import { ForestBoard } from '../../forest/stage5/game5'
import { boardRowsFrom } from '../../forest/stage5/views'
import { BookFinale, useFinaleFrame } from '../../ny/book/BookFinale'
import { finaleSettings, type FinalePlan, autoPolicy, autoRemainingMs, clampStep, finalePlanSignature, finaleFrom, nextStepLabel, raceRunning } from '../../lib/finalePlan'
import { finaleGoto, finaleGotoRetry } from '../../lib/finaleActions'
import { useFitText } from '../../hooks/useFitText'
import { tableSize } from './tableSize'
import { Hint, useHint } from '../../components/Hint'
import { serverNow } from '../../lib/serverClock'
/** Переходы по шагам «Тайного победителя» после заставки. Смена сценария
 * создаёт новый экземпляр, поэтому подтверждение пропуска и таймер не переносятся. */
export function SecretFinale({ pack, teams, plan, gameState, newGame }: {
  pack: LoadedPack
  teams: Team[]
  plan: FinalePlan
  gameState: GameState
  newGame: React.ReactNode
}) {
  const { game_id: finGameId, round_number: finRound, question_index: step } = gameState
  const settings = finaleSettings(gameState)
  const epoch = settings?.epoch ?? 0
  // Одинаковый результат опроса не должен перезапускать анимацию текущего шага.
  const planSig = finalePlanSignature(plan)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const finPlan = useMemo(() => plan, [planSig])
  const finStep = clampStep(finPlan, step)
  const finAuto = !!settings?.auto
  const gap = settings?.gapSec ?? 15
  const finHint = useHint()
  const [finDone, setFinDone] = useState<{ step: number; sig: string; at: number } | null>(null)
  const onFinDone = useCallback((s: number) => setFinDone({ step: s, sig: planSig, at: serverNow() }), [planSig])
  // смена шага или данных плана — «отыграл» больше не считается: возврат «← Назад» на сыгранный шаг не должен тут же сработать автопереходом (ревью 10.84)
  useEffect(() => { setFinDone(null) }, [finStep, planSig])
  useEffect(() => {
    // следующий шаг сам: гонка → завеса всегда, остальное — если включён флаг (15 с после конца шага, по часам БАЗЫ); тап ведущего перебивает
    if (!finDone || finDone.step !== finStep || finDone.sig !== planSig) return
    const pol = autoPolicy(finPlan, finStep, finAuto)
    if (pol.kind !== 'auto') return
    const delay = finPlan.steps[finStep]?.kind === 'race' && finPlan.steps[finStep+1]?.kind === 'veil' ? pol.delayMs : gap*1000
    const since = Math.max(finDone.at, serverNow())
    let timer: ReturnType<typeof setTimeout>, dead = false
    const tick = () => {
      const left = autoRemainingMs(since, delay, serverNow())
      if (left > 0) { timer = setTimeout(tick, Math.min(left, 1000)); return }
      void finaleGotoRetry({ game_id: finGameId, round_number: finRound, question_index: step, phase: 'finale', finaleEpoch: epoch }, finStep + 1, () => dead).catch(quietStale)
    }
    timer = setTimeout(tick, Math.min(delay, 1000))
    return () => { dead = true; clearTimeout(timer) }
  }, [finPlan, planSig, finDone, finStep, step, finAuto, gap, finGameId, finRound, epoch])
  const finArmed = useRef(0)   // второй тап «дальше» за 6 с во время гонки пропускает её

  const from = finaleFrom(gameState)   // сырой question_index, не подрезанный finStep (ревью 10.88)
  const last = finPlan.steps.length - 1
  const nextLabel = nextStepLabel(finPlan, finStep)
  const racing = raceRunning(finPlan, finStep, finDone?.step === finStep && finDone.sig === planSig)
  const buttons = (
    <>
      {finStep < last && <button className="ghost" onClick={() => {
        if (confirm('Пропустить анимацию и сразу показать итоговую таблицу?')) void finaleGoto({ ...from, question_index: undefined }, last).catch(quietStale)
      }}>⏭ Закончить сразу</button>}
      {nextLabel && <button onClick={() => {
        if (racing && Date.now() - finArmed.current > 6000) {
          finArmed.current = Date.now()
          finHint.show('Идёт гонка открытых раундов — она переключится сама. Нажми ещё раз, чтобы пропустить, или «Закончить сразу» — до таблицы.'); return
        }
        void finaleGoto(from, finStep + 1).catch(quietStale)
      }}>{nextLabel}</button>}
      {finStep >= last && newGame}
      <Hint text={finHint.text} />
    </>
  )
  if (pack.theme !== 'ny_book') return <SecretBoard pack={pack} plan={finPlan} step={finStep} onDone={onFinDone}
    teams={teams} actions={buttons} />
  return <BookFinale plan={finPlan} step={finStep} onDone={onFinDone} actions={buttons}
    teams={teams.map(t => ({ id: t.id, name: t.name, color: t.color, icon: t.icon }))} />
}

// Текущие места и очки приходят из того же плана, что в «Книге».
// До таблицы берём только значения текущего кадра, без итогового рейтинга.
function SecretBoard({ pack, teams, plan, step, onDone, actions }: {
  pack: LoadedPack; teams: Team[]; plan: FinalePlan; step: number
  onDone: (step: number) => void; actions: React.ReactNode
}) {
  const frame = useFinaleFrame(plan, step, onDone)
  const plain = pack.theme !== 'theatre' && !isForestTheme(pack.theme)
  const sheet = useResultSheet(plan.finalOrder.length, plan.table.cols.length, plain && frame.table)
  const fit = useFitText<HTMLTableElement>([plan, frame, sheet.page], { minScale: .3 })
  const activeRound = Object.values(frame.rows).find(r => !r.drum && r.delta?.sub)?.delta?.sub
  const title = frame.label || (frame.flash
    ? (plan.finalOrder.filter(id => plan.place.get(id) === 1).length > 1 ? 'Победители игры' : 'Победитель игры')
    : activeRound ? `Тайный победитель · ${activeRound}` : 'Тайный победитель')
  // Та же точность, что у меток прироста, в том числе при сложении дробных баллов.
  const displayPoints = (value: number) => Math.round(value * 100) / 100
  const byId = new Map(teams.map(t => [t.id, t]))
  const ids = frame.table ? plan.finalOrder : [...plan.teamIds].sort((a,b) => frame.rows[a].slot - frame.rows[b].slot)
  const data = ids.flatMap(id => {
    const team = byId.get(id)
    if (!team) return []
    const row = frame.rows[id]
    const place = frame.table ? plan.place.get(id) : row.rank
    const total = frame.table ? plan.total.get(id) : row.score
    return [{ team, place: place ?? 0, total: displayPoints(total ?? 0), shared: frame.table && ids.some(other => other !== id && plan.place.get(other) === place), delta: row.drum ? '…' : row.delta?.text ?? '', hidden: total == null }]
  })
  const scores = new Map((frame.table ? plan.table.rows : []).map(r => [r.id, plan.scoredIdx.reduce<number[]>((out,idx,j) => {
    out[idx] = displayPoints(r.parts[j])
    return out
  }, [])]))
  const buttons = <HostActions>{actions}</HostActions>
  if (pack.theme === 'theatre') {
    if (frame.table) return <><TheatreBoard rows={data} scores={scores} pack={pack} revealed={data.length}/>{buttons}</>
    return <><Stage title="Финал игры" label={title}>
      <section className="th-fin-scene th-fin-board">
        <table ref={fit} className="th-fin-table th-secret-live" style={{ '--th-fin-rows': Math.max(5, data.length) } as CSSProperties}>
          <thead><tr><th className="th-fin-place">Место</th><th className="th-fin-name">Команда</th><th>Баллы</th><th>Итого</th></tr></thead>
          <tbody>{data.map(r => <tr key={r.team.id} className="th-fin-line" data-place={r.place}>
            <td className="th-fin-place">{r.place || '·'}</td><td className="th-fin-name">{r.team.name}</td>
            <td>{r.delta}</td><td>{r.hidden ? '?' : r.total}</td>
          </tr>)}</tbody>
        </table>
      </section>
    </Stage>{buttons}</>
  }
  if (isForestTheme(pack.theme)) {
    const cols = frame.table ? plan.scoredIdx : []
    const rows = boardRowsFrom(data, scores, cols, teamTone)
    return <><ForestBoard reveal={rows.length} flipKey={null} view={{
      kind:'final', title:'Финал игры', sub:title, flip:false,
      cols:cols.map(i => displayRoundNumber(pack,i)),
      rows:rows.map((r,i) => ({...r, secret: frame.table ? undefined : { hidden:data[i].hidden, delta:data[i].delta } })),
    }}/>{buttons}</>
  }
  const visible = frame.table ? data.slice(sheet.rowStart, sheet.rowEnd) : data
  const cols = plan.table.cols.slice(sheet.colStart, sheet.colEnd)
  return <div className="host-screen grid-bg fin-screen secret-results">
    <div className="mono-tag">{title}{frame.table && sheet.count > 1 && ` · ${sheet.page + 1} / ${sheet.count}`}</div>
    <div className="fin-breakdown"><div className="fin-table-wrap">
      <table ref={fit} className={`fin-table${tableSize(visible.length)}`} style={{ '--half':Math.ceil(visible.length/2) } as CSSProperties}>
        <thead><tr><th/><th>Команда</th>
          {frame.table ? cols.map(c => <th key={c.idx}>Р{c.num}</th>) : <th>Баллы</th>}<th>Σ</th>
        </tr></thead>
        <tbody>{visible.map(r => <tr key={r.team.id} className={`fin-row is-in${r.place===1?' fin-first':''}`} style={{'--tc':r.team.color} as CSSProperties}>
          <td className="fin-pos">{r.place || '·'}</td><td className="secret-name"><span className="sb-name">{r.team.name}</span></td>
          {frame.table ? cols.map(c => <td key={c.idx}>{scores.get(r.team.id)?.[c.idx]}</td>) : <td>{r.delta}</td>}
          <td><b>{r.hidden ? '?' : r.total}</b></td>
        </tr>)}</tbody>
      </table>
    </div></div>{buttons}
  </div>
}
