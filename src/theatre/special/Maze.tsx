import type { CSSProperties } from 'react'
import type { MazeCfg } from '../../lib/maze'
import type { Maze as MapData } from '../../lib/mazeGen'
import type { MazeVisible, MazeScreen } from '../../lib/mazeView'
import type { Team, MazeState } from '../../types/quiz'
import { Stage } from '../Stage'
import { Fit, num, Scores, usePage, Wave } from './Common'
import { RouteMap } from './Map'

const labels = { idle: 'До начала', preview: 'Показ карты', choose: 'Выбор двери', pause: 'Пауза', listen: 'Отрывок', answering: 'Время на ответ', verdict: 'Вердикт', done: 'Итоги раунда' }
export function Maze({ audioPaused, d, cfg, scr, maze, vis, viewTeam, teams, now, answer, collapsed, soundEnd }: {
  audioPaused?: boolean
  d: MazeState; cfg: MazeCfg; scr: MazeScreen; maze: MapData; vis: MazeVisible; viewTeam: string
  teams: Team[]; now: number; answer: string; collapsed: boolean; soundEnd?: number
}) {
  const { stage, cur } = d
  const name = (id: string) => teams.find(t => t.id === id)?.name ?? '—'
  const { start, marker } = usePage(scr.cards.length - 1, 4)
  if (scr.finished) return <Scores title="Лабиринт" caption="Место в лабиринте · общий счёт"
    rows={scr.cards.map(t => ({ ...t, id: t.team, name: name(t.team) })).sort((a, b) => (a.place ?? Infinity) - (b.place ?? Infinity))} />
  const preview = stage === 'preview'
  const active = scr.cards.filter(c => c.team === viewTeam)
  const rest = scr.cards.filter(c => c.team !== viewTeam).slice(start, start + 4)
  const hall = stage === 'choose' || stage === 'idle'
  const fork = cur?.fork ?? 0
  const doors = vis.doors.filter(d => d.fork === fork && (hall || d.digit === scr.digit)).sort((a, b) => a.digit - b.digit)
  const good = scr.answer === 'text'
  const message = preview ? 'Запомните путь к звезде'
    : stage === 'choose' ? cfg.chooseMode === 'phones' ? 'Выберите дверь на телефоне' : 'Назовите номер двери'
    : stage === 'pause' ? 'Приготовьтесь'
    : stage === 'verdict' ? good ? (scr.outcome === 'dead' ? 'Тупик' : vis.exited ? 'Выход найден' : 'Путь открыт') + ' · +' + num(cfg.perCorrect)
      : 'Дверь осталась закрыта' : ''
  const total = preview ? cfg.previewSec : stage === 'pause' ? cfg.pauseSec : stage === 'listen' ? cur?.listenSec : stage === 'answering' ? cfg.answerSec : undefined
  const until = stage === 'listen' ? soundEnd : Date.parse((preview ? cur?.previewUntil : stage === 'pause' ? cur?.pauseUntil : cur?.deadline) ?? '')
  const left = total != null && until ? Math.max(0, Math.min(total, Math.ceil((until - now) / 1000))) : total
  const paused = audioPaused && stage === 'listen'
  return <Stage title="Лабиринт" label={paused ? 'Пауза' : labels[stage]} seconds={paused ? undefined : left} total={total}>
    <section className={'th-maze' + (collapsed ? ' settled' : '')} data-phase={stage}>
      <Fit className="th-special-title" text={stage === 'idle' ? 'За кулисами' : name(viewTeam)} />
      <div className="th-floor">
        {stage !== 'idle' && <div className="th-road">
          <RouteMap maze={maze} vis={vis} preview={preview} fork={collapsed && scr.outcome === 'forward' ? undefined : fork} />
        </div>}
        {!preview && <div className="th-doors">
          {doors.map(door => <div key={door.digit} style={{ '--from': `${(door.digit - (maze.forks[fork].doors.length + 1) / 2) * 13}cqw` } as CSSProperties}
            className={'th-door' + (door.state === 'dead' || stage === 'verdict' && scr.outcome !== 'forward' ? ' shut' : '')}>
            <b>{door.digit}</b>
          </div>)}
          {stage === 'listen' && !paused ? <div className="th-maze-cue"><Wave /></div> : good || stage === 'answering' ?
            <Fit className="th-maze-cue" text={good ? answer : '•••'} /> : null}
        </div>}
      </div>
      <Fit className="th-caption" text={message} />
      {!preview && <div className="th-cast">
        {[...active, ...rest].map(c => <div key={c.team}>
          <Fit text={name(c.team)} /><b>{c.exited ? '★ ' : ''}{num(c.pts)}</b>
        </div>)}{marker}
      </div>}
    </section>
  </Stage>
}
