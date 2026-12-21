import { DUEL_FIRST_POINTS, DUEL_SECOND_POINTS } from '../../lib/duel'
import type { DuelTeamView, DuelView } from '../../lib/duelView'
import type { DuelState, Team } from '../../types/quiz'
import { Stage } from '../Stage'
import { Fit, num, Scores, Wave } from './Common'

function status(t: DuelTeamView, view: DuelView, next?: string) {
  if (t.res === 'ok') return '+' + num(t.gain)
  if (t.res === 'bad') return 'Промах'
  if (t.thinking) return t.was == null ? 'Ваш ход' : <><s>{t.was}</s> Ваш ход</>
  if (t.on) return view.second ? `За ${DUEL_SECOND_POINTS} балл` : `За ${DUEL_FIRST_POINTS} балла`
  if (t.id === next && (view.phase === 'play' || view.phase === 'answer')) return 'Вторая попытка'
  if (t.passed) return 'Пас'
  if (view.phase === 'bidding' && t.bid != null) return t.bid + ' сек'
  return ''
}

const labels = { idle: 'До начала', topic: 'Тема', bidding: 'Торг', play: 'Отрывок', answer: 'Время на ответ', result: 'Разбор', done: 'Итоги раунда' }
export function Duel({ audioPaused, view, d, teams, topic, answer, note, paper, left, total }: {
  audioPaused?: boolean
  view: DuelView; d: DuelState; teams: Team[]; topic: string; answer: string; note?: string | null
  paper: boolean; left?: number; total?: number
}) {
  const { phase, second } = view
  const name = (id: string) => teams.find(t => t.id === id)?.name ?? '—'
  if (phase === 'done') return <Scores title="Дуэль мелодий" caption="Баллы за дуэли"
    rows={Object.entries(d.pts).map(([id, pts]) => ({ id, name: name(id), pts })).sort((a, b) => b.pts - a.pts)} />
  const matchCount = d.schedule[d.circle]?.length ?? 0
  const circle = `Круг ${d.circle + 1} из ${d.circles}` + (matchCount > 1 ? ` · Матч ${d.match + 1} из ${matchCount}` : '')
  const cue = phase === 'bidding' ? view.holder ? `Меньше ${view.hand} сек или пас?` : `От 1 до ${view.segs} сек`
    : phase === 'answer' ? paper ? 'Ответ вслух' : 'Ответ на телефоне'
    : phase === 'result' ? [!view.winner && 'Никто не угадал', note].filter(Boolean).join(' · ')
    : phase === 'topic' ? circle : ''
  const paused = audioPaused && phase === 'play'
  return <Stage title="Дуэль мелодий" label={paused ? 'Пауза' : second ? 'Попытка 2' : labels[phase]} className="theatre-duel" seconds={paused ? undefined : left} total={total}>
    <section className="th-duet">
      <Fit className="th-special-title" text={phase === 'idle' ? circle : phase === 'result' ? answer : topic} />
      <div className="th-pianos" data-count={view.teams.length}>
        {view.teams.map(t => <div key={t.id} className={'th-piano' + (t.on || t.thinking || t.res === 'ok' ? ' turn' : '') + (t.res === 'bad' ? ' failed' : '')}>
          <Fit text={name(t.id)} />
          <em>{num(t.pts)} баллов</em>
          <span>{status(t, view, d.order?.[1])}</span>
        </div>)}
      </div>
      <div className="th-duet-cue">{phase === 'play' && !paused ? <Wave /> : <Fit text={cue} />}</div>
    </section>
  </Stage>
}
