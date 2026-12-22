import {updateMelodyBag} from '../../lib/sessionBag'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AfterRoundActions, AfterRoundNav } from '../../components/AfterRoundNav'
import { AwardMedal } from '../../components/AwardMedal'
import { isForestTheme } from '../../forest/config'
import { teamTone } from '../../forest/rounds/views'
import { ForestBoard } from '../../forest/stage5/game5'
import { boardRowsFrom, playedCols, type BoardView } from '../../forest/stage5/views'
import { useAnswers } from '../../hooks/useAnswers'
import { useFitText } from '../../hooks/useFitText'
import type { useGameState } from '../../hooks/useGameState'
import { useTeams } from '../../hooks/useTeams'
import { displayRoundNumber, type LoadedPack } from '../../lib/roundMeta'
import { previousOrder, standings } from '../../lib/standings'
import { BookInterim } from '../../ny/book/BookResults'
import { TheatreBoard } from '../../theatre/Results'
import { tableSize } from './tableSize'

export function ScoreboardScreen({ pack, gameState }: {
  pack: LoadedPack
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const teams = useTeams(gameState.game_id)
  const answers = useAnswers(gameState.game_id)
  const board = useMemo(() => standings(pack, teams, answers), [pack, teams, answers])
  const { totals, roundScores: perRound, scored, rows } = board
  useEffect(()=>{
    if(!rows.length||!pack.rounds.some(r=>r.mechanic==='wager'))return
    const game=gameState.game_id, places=Object.fromEntries(rows.map(r=>[r.team.id,r.place]))
    const same=(prev:typeof gameState.melody)=>prev?.lastBoard?.game===game && Object.keys(prev.lastBoard.places).length===rows.length && rows.every(r=>prev.lastBoard!.places[r.team.id]===r.place)
    if(same(gameState.melody))return
    void updateMelodyBag(gameState,bag=>same(bag)?null:{...bag,lastBoard:{game,places}},3,
      snap=>snap.game_id===game&&snap.phase==='scoreboard'&&snap.round_number===gameState.round_number).catch(console.error)
  },[gameState,pack,rows])
  const [revealed, setRevealed] = useState(0)
  useEffect(() => {
    setRevealed(0)
    if (!rows.length) return
    let count = 0
    const timer = setInterval(() => {
      setRevealed(++count)
      if (count >= rows.length) clearInterval(timer)
    }, 2200)
    return () => clearInterval(timer)
  }, [rows.length])
  // Ступени tableSize() считают по ЧИСЛУ КОМАНД и калиброваны по ширине
  // (vw). На невысоких экранах (1366×768, 1600×900) при восьми командах и
  // восьми раундах нижняя строка всё равно уезжала под кнопку «Дальше»:
  // формула не знает про реальную высоту экрана. Досчитывает useFitText —
  // тот же приём, что и для текста вопроса: таблица лежит в подрезанной по
  // высоте обёртке (.sb-table-wrap, flex: 1 1 0 + overflow: hidden) и
  // довписывается в неё замером, а не только формулой.
  // Заголовок — «клапан» на случай, если даже минимальный кегль таблицы не
  // влезает (много команд на невысоком экране): подгон сперва жмёт саму
  // таблицу, а если и так не влезло — ужимает title, освобождая высоту
  // соседу по flex-колонке. Полный список команд важнее размера заголовка.
  const titleRef = useRef<HTMLHeadingElement>(null)
  const fitTable = useFitText<HTMLTableElement>(
    [rows.length, scored.length], { shrinkBefore: titleRef },
  )
  const flip = pack.theme === 'classic' || pack.theme === 'potter'
  const forest = isForestTheme(pack.theme)
  const previous = useMemo(() => flip || forest
    ? previousOrder(teams, answers, gameState.round_number, board) : [],
  [flip, forest, teams, answers, gameState.round_number, board])
  const rowRefs = useRef(new Map<string, HTMLTableRowElement>())
  const flipped = useRef(false)
  // Опрос может обновить строки раньше конца движения. Завершаем анимацию
  // по её таймеру или при уходе с табло, независимо от частоты опроса.
  const stopFlip = useRef<(() => void) | null>(null)
  useLayoutEffect(() => () => {
    stopFlip.current?.()
    flipped.current = false
  }, [flip])
  useLayoutEffect(() => {
    if (!flip || !rows.length || revealed < rows.length || flipped.current) return
    flipped.current = true
    // reduced-motion: считаем шаг сделанным (флаг выше уже выставлен), но
    // саму сдвижку не проигрываем вовсе — ни JS-transform, ни CSS. Кроме
    // случая, когда ведущий явно попросил эффекты кнопкой «✨» — тот же
    // `fx-force-motion` на <html>, что и в 32-cyber-motion.css, см.
    // ScreenFx.tsx (это личный экран ведущего, не чужая страница).
    const forced = typeof document !== 'undefined' &&
      document.documentElement.classList.contains('fx-force-motion')
    if (!forced && typeof matchMedia === 'function' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const prevIndex = new Map(previous.map((id, i) => [id, i]))
    const moved: HTMLTableRowElement[] = []
    rows.forEach(({ team: t }, newIdx) => {
      const el = rowRefs.current.get(t.id)
      if (!el) return
      const oldIdx = prevIndex.get(t.id) ?? newIdx
      const delta = oldIdx - newIdx
      if (delta === 0) return
      const h = el.getBoundingClientRect().height
      el.style.transition = 'none'
      el.style.transform = `translateY(${delta * h}px)`
      el.classList.add('sb-flip')
      moved.push(el)
    })
    if (!moved.length) return
    void moved[0].offsetHeight
    const reset = () => moved.forEach(el => {
      el.style.transition = ''
      el.style.transform = ''
    })
    const frame = requestAnimationFrame(reset)
    const finish = () => {
      cancelAnimationFrame(frame)
      reset()
      moved.forEach(el => el.classList.remove('sb-flip'))
      stopFlip.current = null
    }
    const timer = setTimeout(finish, 900)
    stopFlip.current = () => { clearTimeout(timer); finish() }
  }, [flip, revealed, rows, previous])
  // «Волшебный лес»: листья на ветви (этап 5). Те же строки/места/очки, тот же счётчик раскрытия (по строке в 2.2 с);
  // колонки — сыгранные раунды (и любые, где уже есть очки).
  if(pack.theme==='theatre')return <>
    <TheatreBoard rows={rows} scores={perRound} pack={pack} round={gameState.round_number} revealed={revealed}/>
    <AfterRoundActions pack={pack} gameState={gameState} />
  </>
  if (forest) {
    const colIdx = scored.map(x => x.i)
    const n = playedCols(colIdx, gameState.round_number, rows.map(r => colIdx.map(i => (perRound.get(r.team.id) ?? [])[i] ?? 0)))
    const shown = colIdx.slice(0, n)
    const hasPrev = colIdx.some(i => i < gameState.round_number)
    const view: BoardView = {
      kind: 'regular', title: 'Табло', sub: `после раунда ${n} из ${scored.length}`, flip: false,
      cols: shown.map(i => displayRoundNumber(pack, i)),
      rows: boardRowsFrom(rows, perRound, shown, teamTone, hasPrev
        ? { order: previous } : undefined),
    }
    return (
      <>
        <ForestBoard view={view} reveal={revealed} flipKey={hasPrev ? String(gameState.round_number) : null} />
        <AfterRoundActions pack={pack} gameState={gameState} />
      </>
    )
  }
  // «Книга» (28.11.2026): пьедестал + список, без колонок раундов и без плитки-подложки; места/суммы/прирост — те же данные
  if (pack.theme === 'ny_book') {
    const scoredNow = !pack.rounds[gameState.round_number]?.off_scoreboard
    return <BookInterim rows={rows} revealed={revealed} total={r => totals.get(r.team.id) ?? 0}
      delta={r => scoredNow ? (perRound.get(r.team.id) ?? [])[gameState.round_number] ?? 0 : null}
      actions={<AfterRoundNav pack={pack} gameState={gameState} />} />
  }
  return (
    <div className="host-screen grid-bg sb-screen">
      <div className="mono-tag">ПОЛОЖЕНИЕ КОМАНД</div>
      {/* заголовок намеренно НЕ через Title: он был крупнее самой таблицы */}
      <h2 className="sb-title" ref={titleRef}>ПРОМЕЖУТОЧНЫЕ РЕЗУЛЬТАТЫ</h2>
      {/* Кегль крупный, ступени по числу команд — это первый, грубый подгон
          под ширину. Обёртка ниже держит границы по высоте, а useFitText
          довписывает то, что ступени не учли. */}
      <div className="sb-table-wrap">
      <table ref={fitTable} className={`score-table${tableSize(rows.length)}`}>
        <thead>
          <tr>
            <th></th><th>Команда</th>
            {scored.map(({ r }, i) => <th key={r.id}>Р{i + 1}</th>)}
            <th>Σ</th>
          </tr>
        </thead>
        <tbody>
          {/* ВСЕ строки рендерятся ВСЕГДА (константная разметка) — иначе
              useFitText мерил бы таблицу из нуля строк на первом кадре и
              подгонял кегль по пустоте (баг 8.47). Раскрытие — только
              видимостью: строка «в игре», если её индекс попал в последние
              `revealed` мест снизу списка (последнее место открывается
              первым, лидер — последним). */}
          {rows.map(({ team: t, place, shared, total }, idx) => {
            const isIn = idx >= rows.length - revealed
            return (
            <tr key={t.id} ref={el => {
              if (el) rowRefs.current.set(t.id, el); else rowRefs.current.delete(t.id)
            }} className={`sb-row${isIn ? ' is-in' : ' is-veiled'}${place === 1 ? ' leader' : ''}`}>
              {/* при равных очках место общее: 1, 2, 2, 3. Медаль — та же
                  тематическая, что на экране награждения (components/
                  AwardMedal.tsx): цифра места уже нарисована на самом
                  элементе, --medal-size ужат под ячейку таблицы. Для мест
                  ниже третьего своей картинки нет — как и раньше, просто
                  номер места текстом. */}
              <td>{place <= 3
                ? <span className="sb-medal"><AwardMedal theme={pack.theme} place={place} /></span>
                : place}{shared && <span className="sb-eq">=</span>}</td>
              <td style={{ color: t.color, fontFamily: 'var(--font-display)' }}>
                <span className="sb-name">{t.name}</span></td>
              {scored.map(({ r, i }) => <td key={r.id}>{perRound.get(t.id)?.[i] ?? 0}</td>)}
              <td className="total">{total}</td>
            </tr>
          )})}
        </tbody>
      </table>
      </div>
      <AfterRoundActions pack={pack} gameState={gameState} />
    </div>
  )
}
