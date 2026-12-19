import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { displayRoundNumber, type LoadedPack, type LoadedRound } from '../lib/roundMeta'
import type { RankRow } from '../lib/ranking'
import type { Team } from '../types/quiz'
import { useFitText } from '../hooks/useFitText'
import { asset, Stage } from './Stage'
import './results/finale.css'

// Artwork and timings from the approved theatre repertoire 96853c22.
// The host supplies the ranking and reveal cursor. Only physical sheet
// rotation lives here, so changing a page can never advance the game.
type Scored = {
  pack: LoadedPack
  rows: RankRow[]
  scores: Map<string, number[]>
  revealed: number
}

const points = (v: number) => String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−')
const vars = (custom: Record<string, number | string>) => custom as CSSProperties

function useSheet(count: number, rotate: boolean, delayMs = 8000) {
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    if (!rotate || count <= 1) return
    const handle = window.setInterval(() => setOffset(i => (i + 1) % count), delayMs)
    return () => window.clearInterval(handle)
  }, [count, rotate, delayMs])
  return offset % Math.max(1, count)
}

function Page({ page, count }: { page: number; count: number }) {
  return count > 1 ? <span className="th-fin-page">{page + 1} / {count}</span> : null
}

function Empty() {
  return <section className="th-fin-scene th-fin-empty"><p className="th-fin-notice">Команды ещё не зарегистрированы</p></section>
}

export function TheatreBoard({ pack, rows, scores, revealed, round }: Scored & { round?: number }) {
  const cols = pack.rounds.flatMap((r, i) => !r.off_scoreboard &&
    (round === undefined || i <= round || rows.some(({team}) => scores.get(team.id)?.[i])) ? [i] : [])
  const long = rows.some(({ team }) => team.name.length > 35)
  const rowSize = long ? 8 : 12
  const wide = rows.some(({team}) => cols.some(i => points(scores.get(team.id)?.[i] ?? 0).length > 4))
  const colSize = wide ? 3 : 5
  const across = Math.max(1, Math.ceil(cols.length / colSize))
  const count = Math.ceil(rows.length / rowSize) * across
  const complete = revealed >= rows.length
  const sheet = useSheet(count, complete)
  const firstHidden = Math.max(0, rows.length - revealed)
  const page = complete || !rows.length ? sheet : Math.floor(Math.min(rows.length - 1, firstHidden) / rowSize) * across
  const offset = Math.floor(page / across) * rowSize
  const visible = rows.slice(offset, offset + rowSize)
  const start = page % across * colSize
  const columns = cols.slice(start, start + colSize)
  const signature = visible.map(({team, total, place}) => [team.name, total, place, ...columns.map(i => scores.get(team.id)?.[i])].join('|')).join('\n')
  const fit = useFitText<HTMLTableElement>([signature, page], { minScale: .55 })
  return <Stage title={round === undefined ? 'Финал игры' : 'Промежуточные итоги'}
    label={round === undefined ? 'Итоговая таблица' : complete ? 'Табло открыто' : 'Раскрытие табло'}>
    {!rows.length ? <Empty /> : <section className="th-fin-scene th-fin-board">
      <table ref={fit} className="th-fin-table" aria-label="Разбивка очков по раундам"
        style={vars({ '--th-fin-rows': Math.max(visible.length, 5) })}>
        <thead><tr>
          <th className="th-fin-place">Место</th><th className="th-fin-name">Команда</th>
          {columns.map(i => <th key={i} title={pack.rounds[i].title_lines.join(' ')}>Р{displayRoundNumber(pack,i)}</th>)}
          <th className="th-fin-total">Итого</th>
        </tr></thead>
        <tbody>
          {visible.map(({ team, total, place, shared }, i) => <tr key={team.id} data-place={place}
            className="th-fin-line" data-hidden={offset + i < firstHidden} aria-hidden={offset + i < firstHidden}>
            <td className="th-fin-place">{place}{shared && '='}</td>
            <td className="th-fin-name">{team.name}</td>
            {columns.map(idx => <td key={idx}>{points(scores.get(team.id)?.[idx] ?? 0)}</td>)}
            <td className="th-fin-total">{points(total)}</td>
          </tr>)}
        </tbody>
      </table>
      <Page page={page} count={count} />
    </section>}
  </Stage>
}

const corners = Array.from({length: 80}, (_, i) => {
  const a = i * Math.PI / 40
  const r = i % 2 ? 60 : 62
  return (80 + r * Math.cos(a)) + ',' + (80 + r * Math.sin(a))
}).join(' ')

function Medal({ place }: { place: number }) {
  return <div className="th-fin-medal" data-place={place} aria-hidden="true">
    <svg viewBox="0 0 160 160">
      <path d="M53 22 58 2 80 13 102 2 107 22 90 45H70Z" className="th-fin-medal-ribbon" />
      <path d="m64 110-22 46 21-4 9 7 11-27 12 27 9-7 21 4-23-46Z" className="th-fin-medal-ribbon" />
      <polygon points={corners} className="th-fin-medal-edge" />
      <circle cx="80" cy="80" r="55" className="th-fin-medal-face" />
      <circle cx="80" cy="80" r="49" className="th-fin-medal-line" />
      <circle cx="80" cy="80" r="44" className="th-fin-medal-bead" />
      <path d="M61 114Q37 90 51 59M99 114Q123 90 109 59" className="th-fin-medal-stem" />
      <path d="M54 105q-18-2-14-12 9 1 17 10m-9-15q-13-7-10-15 9 4 12 13m0-14q-7-11-3-18 7 6 5 17m54 34q18-2 14-12-9 1-17 10m9-15q13-7 10-15-9 4-12 13m0-14q7-11 3-18-7 6-5 17" className="th-fin-medal-leaves" />
      <text x="80" y="94" textAnchor="middle" className="th-fin-medal-rank">{['','I','II','III'][place]}</text>
    </svg>
  </div>
}

function Sparkles() {
  return <div className="th-fin-confetti" aria-hidden="true">
    {Array.from({ length: 38 }, (_, i) => <i key={i} style={vars({
      '--th-fin-x': 4 + i * 43 % 93 + '%', '--th-fin-y': 12 + i * 19 % 66 + '%',
      '--th-fin-a': i * 31 % 180 + 'deg', '--th-fin-duration': 1.3 + i % 7 * .18 + 's'
    })} />)}
  </div>
}

function Award({ rows, place, show }: { rows: RankRow[]; place: number; show: boolean }) {
  const winners = rows.filter(r => r.place === place)
  const capacity = winners.some(({team}) => team.name.length > 35) ? 6 : 8
  const count = Math.ceil(winners.length / capacity)
  const page = useSheet(count, true, show && count ? Math.floor(10000 / count) : 6000)
  const visible = winners.slice(page * capacity, (page + 1) * capacity)
  if (!winners.length) return <Empty />
  return <section className="th-fin-scene th-fin-award th-fin-scenery">
    {place === 1 && <Sparkles />}
    <div className="th-fin-award-focus">
      <Medal place={place} />
      <div className="th-fin-award-names" data-many={visible.length >= 2}>
        {visible.map(({team}) => <strong key={team.id} className="th-fin-award-name">{team.name}</strong>)}
      </div>
      {show && <div className="th-fin-award-score">{points(winners[0].total)} очков</div>}
    </div>
    <Page page={page} count={count} />
  </section>
}

interface Winner { round: LoadedRound; idx: number; team: Team | null; score: number }

function Retrospective({ pack, winners, step }: { pack: LoadedPack; winners: Winner[]; step: number }) {
  const { round, idx, team, score } = winners[step]
  const title = round.title_lines.join(' ')
  const fit = useFitText<HTMLElement>([title, team?.name], { items: 'h3,strong' })
  return <section className="th-fin-scene th-fin-retro th-fin-scenery">
    <div className="th-fin-wrap">
      <article ref={fit} className="th-fin-retro-card">
        <span className="th-fin-retro-marker">Раунд {displayRoundNumber(pack, idx)}</span>
        <h3>{title}</h3>
        <span className="th-fin-retro-score">Лучший результат · {team ? points(score) : '—'}</span>
        <strong className="th-fin-award-name">{team?.name ?? '—'}</strong>
      </article>
    </div>
    <div className="th-fin-retro-progress">{winners.map((w, i) => <i key={w.idx} data-progress={i < step ? 'done' : i === step ? 'active' : 'next'} />)}</div>
  </section>
}

export function TheatreFinale({ bar, step, winners, ...data }: Scored & { bar: boolean; step: number; winners: Winner[] }) {
  const places = [...new Set(data.rows.map(r => r.place))].filter(p => p <= 3).sort((a,b) => b - a)
  const place = bar ? places[step] : step === winners.length ? 1 : undefined
  if (place) return <Stage title="Финал игры" label={bar ? ['','Первое место','Второе место','Третье место'][place] : 'Победители'}>
    <Award rows={data.rows} place={place} show={!bar} key={place} />
  </Stage>
  if (!bar && winners[step]) return <Stage title="Финал игры" label="Вспоминаем игру">
    {data.rows.length ? <Retrospective pack={data.pack} winners={winners} step={step} /> : <Empty />}
  </Stage>
  return <TheatreBoard {...data} />
}

export function TheatreFinaleIntro({ onDone }: { onDone: () => void }) {
  const done = useRef(onDone)
  useEffect(() => { done.current = onDone }, [onDone])
  useEffect(() => {
    const handle = window.setTimeout(() => done.current(), 5600)
    return () => window.clearTimeout(handle)
  }, [])
  return <Stage title="Финал игры" label="Вступление">
    <section className="th-fin-scene th-fin-overture th-fin-scenery">
      <Medal place={1} /><p className="th-fin-notice">Подводим итоги</p>
    </section>
  </Stage>
}

export function TheatreWait({ seconds, total, counting = false }: { seconds: number; total: number; counting?: boolean }) {
  return <Stage title={counting ? 'Подсчёт' : 'Антракт'} label={counting ? 'Подсчёт очков' : seconds ? 'Перерыв' : 'Звонок'} seconds={seconds} total={total}>
    <section className="th-fin-scene th-fin-letter">
      <span className="th-fin-hanger"><img src={asset('moon.webp')} alt="" /></span>
      <div><strong>{counting ? 'Считаем баллы' : seconds ? 'Антракт' : 'Третий звонок'}</strong>
        <p>{counting ? 'Жюри подводит итоги' : 'Возвращаемся в зал'}</p>
      </div>
    </section>
  </Stage>
}
