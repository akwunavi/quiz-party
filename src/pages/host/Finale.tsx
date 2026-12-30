import { exactScreen } from '../../lib/navGuard'
import type { GameState } from '../../types/quiz'
import { SecretFinale } from './SecretFinale'
import { HostActions } from '../../components/screens/ProjectorControls'
import { useFinaleMusic } from './useFinaleMusic'
import { TheatreFinale, TheatreFinaleIntro } from '../../theatre/Results'
import { quietStale } from '../../lib/navGuard'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { displayRoundNumber, type LoadedPack } from '../../lib/packLoader'
import { resetGame } from '../../lib/gameActions'
import { isForestTheme } from '../../forest/config'
import { teamTone } from '../../forest/rounds/views'
import { hueOf } from '../../forest/util'
import { ForestBoard, ForestFin, ForestFinaleIntro } from '../../forest/stage5/game5'
import { boardRowsFrom, podiumSlots, type BoardView } from '../../forest/stage5/views'
import { BOOK_FINALE_TITLE, bookFinaleVariant } from '../../ny/book/copy'
import { finaleMode, finaleSettings, finaleSnapshot, finaleFrom, legacyShowTickAllowed } from '../../lib/finalePlan'
import { finaleGoto, finaleGotoRetry } from '../../lib/finaleActions'
import { BookTeamCard } from '../../ny/book/BookTeamCard'
import { AwardMedal } from '../../components/AwardMedal'
import { useTeams } from '../../hooks/useTeams'
import { useFitText } from '../../hooks/useFitText'
import { FinMedal } from '../../components/FinMedal'
import { Title } from './Title'
import { useAnswers } from '../../hooks/useAnswers'
import { tableSize } from './tableSize'
import { FinalCinematic } from '../../components/FinalCinematic'
import { TeamMark } from '../../components/TeamMark'
function NewGameButton({ gameState }: { gameState: GameState }) {
  return <button onClick={() => { if (confirm('Начать новую игру?')) void resetGame(gameState.game_id, exactScreen(gameState)).catch(() => alert('Сброс не подтверждён. Проверьте состояние игры на пульте.')) }}>⟲ Новая игра</button>
}

export function Finale({ pack, gameState }: {
  pack: LoadedPack
  gameState: GameState
}) {
  const gameId = gameState.game_id
  const teams = useTeams(gameId)
  const answers = useAnswers(gameId)
  const mode = finaleMode(gameState)
  const { totals, roundScores, rows, places, scored, plan: planRaw } = finaleSnapshot(pack, teams, answers, mode)
  const bar = mode === 'bar'
  const secret = mode === 'secret'
  const { game_id: finGameId, round_number: finRound } = gameState
  const epoch = finaleSettings(gameState)?.epoch ?? 0
  const step = gameState.question_index ?? 0

  // Кинематографическая вставка — один раз за игру, сразу по входу в фазу
  // finale (после того как последний ответ озвучен и ведущий продвинул
  // игру дальше), ДО ретроспективы по раундам и показа победителя. Флаг
  // живёт в состоянии компонента, не в БД: Finale не размонтируется между
  // шагами финала, ref/state этого достаточно. Без галочки в редакторе
  // (settings.show_final_cinematic) сразу считается «уже показана» —
  // поведение пакетов без нужной настройки не меняется, как и у интро.
  const [cinematicDone, setCinematicDone] = useState(!pack.settings?.show_final_cinematic)

  // Заставка звучит сама, фоновый трек ждёт её окончания.
  useFinaleMusic(pack, cinematicDone)

  // та же обёртка + подгон, что у промежуточного табло: ступени tableSize()
  // калиброваны по ширине и не знают про реальную высоту невысоких экранов.
  // titleRef — тот же «клапан», что и там: не влезло даже на минимальном
  // кегле таблицы — подгон ужимает заголовок «РЕЗУЛЬТАТЫ» над ней.
  // minScale ниже общего дефолта (0.45): для таблицы итогов полнота списка
  // команд важнее размера шрифта (см. комментарий у MIN_SCALE в
  // useFitText.ts — опция для этого и заводилась, но ни один вызов её не
  // передавал, и на телевизоре с реально уменьшенной высотой экрана
  // последняя команда обрезалась вместо того, чтобы просто стать мельче).
  const finTitleRef = useRef<HTMLHeadingElement>(null)
  const fitFinTable = useFitText<HTMLTableElement>(
    [rows.length], { shrinkBefore: finTitleRef, minScale: 0.3 },
  )

  // раунды, идущие в зачёт, и победитель каждого из них
  const roundWinners = scored.map(({ r, i }) => {
    let best: (typeof teams)[number] | null = null, bestVal = -Infinity
    for (const t of teams) {
      const v = roundScores.get(t.id)?.[i] ?? 0
      if (v > bestVal) { bestVal = v; best = t }
    }
    return { round: r, idx: i, team: best, score: bestVal }
  })

  // ── СЦЕНАРИЙ «ШОУ»: нарезка раундов по 3 сек → победитель (10 сек) → таблица
  const SLIDE = 3_000, WINNER = 10_000
  const winnerStep = roundWinners.length
  const nextLegacy = () => void finaleGoto(finaleFrom(gameState), step + 1).catch(quietStale)
  useEffect(() => {
    // не тикает, пока играет кинематографическая вставка — иначе шаги
    // ретро успевают проскочить за спиной у зрителя
    if (!legacyShowTickAllowed({ bookFin: secret, bar, step, winnerStep, cinematicDone })) return
    const ms = step === winnerStep ? WINNER : SLIDE
    const from = { game_id: finGameId, round_number: finRound, phase: 'finale', question_index: step, finaleEpoch: epoch }
    let cancelled = false
    const t = setTimeout(() => void finaleGotoRetry(from, step + 1, () => cancelled).catch(quietStale), ms)
    return () => { cancelled = true; clearTimeout(t) }
  }, [secret, bar, step, winnerStep, cinematicDone, finGameId, finRound, epoch])

  // Полная таблица раскрывается от последнего места к первому, с
  // ускорением — та же интрига, что у промежуточного табло, только резче
  // (зал уже смотрит на финал, ждать нечего). deps НЕ включают rows
  // целиком: массив пересоздаётся на каждый REST-поллинг, эффект
  // перезапускался бы на каждый тик, а не только при реальной смене шага.
  const [revealedFin, setRevealedFin] = useState(0)
  useEffect(() => {
    setRevealedFin(0)
    if (secret || rows.length === 0) return
    let cancelled = false
    let n = 0
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      if (cancelled) return
      n += 1
      setRevealedFin(n)
      if (n >= rows.length) return
      timer = setTimeout(tick, Math.max(320, 900 - 90 * n))
    }
    timer = setTimeout(tick, Math.max(320, 900 - 90 * n))
    return () => { cancelled = true; clearTimeout(timer) }
  }, [rows.length, step, bar, secret])

  // Все хуки выше уже отработали — гейт можно ставить здесь: и сценарий
  // «бар» (медали 3→2→1→таблица), и сценарий «шоу» (ретро по раундам →
  // победитель → таблица) начинаются ПОСЛЕ этой строки.
  const forest = isForestTheme(pack.theme)
  if (!cinematicDone) return pack.theme === 'theatre'
    ? <TheatreFinaleIntro onDone={() => setCinematicDone(true)} />
    : forest ? <ForestFinaleIntro hues={teams.map(t => hueOf(t.color))} onDone={() => setCinematicDone(true)} />
    : <FinalCinematic onDone={() => setCinematicDone(true)} />

  if (planRaw) return <SecretFinale key={epoch} pack={pack} teams={teams} plan={planRaw}
    gameState={gameState} newGame={<NewGameButton gameState={gameState} />} />

  if (pack.theme === 'theatre') {
    const end = bar ? places.length : winnerStep + 1
    return <>
      <TheatreFinale places={places} pack={pack} rows={rows} scores={roundScores} bar={bar} step={step} revealed={revealedFin} winners={roundWinners}/>
      <HostActions>{step < end
        ? <button onClick={nextLegacy}>Дальше →</button>
        : <NewGameButton gameState={gameState} />}</HostActions>
    </>
  }
  // ── «Волшебный лес»: те же шаги, места, очки и таймеры, рисунок этапа 5 (forest/stage5/Finale.tsx) ──
  if (forest) {
    const newGame = (
      <HostActions>
        <NewGameButton gameState={gameState} />
      </HostActions>
    )
    const colIdx = scored.map(x => x.i)
    const table: BoardView = {
      kind: 'final', title: 'Итоги игры', sub: 'разбивка по раундам', flip: false,
      cols: colIdx.map(i => displayRoundNumber(pack, i)), rows: boardRowsFrom(rows, roundScores, colIdx, teamTone),
    }
    const tableScreen = <><ForestBoard view={table} reveal={revealedFin} flipKey={null} />{newGame}</>
    const next = nextLegacy
    if (bar) {
      if (step >= places.length) return tableScreen
      const shown = new Set(places.slice(0, step + 1))
      const slots = podiumSlots(rows, teamTone, hueOf).filter(s => shown.has(s.place))
      return <ForestFin view={{ state: 'medals', slots }} step={`medals-${step}`} only={places[step] - 1} onClick={next} />
    }
    if (step < winnerStep) {
      const cards = roundWinners.map(w => ({
        n: displayRoundNumber(pack, w.idx), name: w.round.title_lines.join(' ').replace(/\s+/g, ' ').trim(),
        team: w.team ? { name: w.team.name, color: teamTone(w.team.color) } : null, pts: w.team ? w.score : 0,
      }))
      return <ForestFin view={{ state: 'retro', cards, shown: step + 1 }} step={`retro-${step}`} only={step} onClick={next} />
    }
    if (step === winnerStep) {
      const champs = rows.filter(r => r.place === 1)
      return <ForestFin view={{ state: 'winner', names: champs.map(r => ({ name: r.team.name, color: teamTone(r.team.color) })), sum: champs[0]?.total ?? 0, hues: teams.map(t => hueOf(t.color)) }}
        step="winner" onClick={next} />
    }
    return tableScreen
  }

  const colors = ['#ffd700', '#ff2fa0', '#00e5ff', '#b6ff3c', '#ff8c42']
  const fireworks = (
    <>
      {Array.from({ length: 5 }, (_, bi) => (
        <div key={bi} className="fw-burst" style={{
          left: `${12 + bi * 19}%`, top: `${18 + (bi % 3) * 14}%`,
        }}>
          <span className="fw-flash" style={{
            background: `radial-gradient(circle, ${colors[bi % colors.length]}55, transparent 70%)`,
            ['--dur' as string]: `${2.2 + bi * 0.3}s`, ['--delay' as string]: `${bi * 0.45}s`,
          }} />
          {Array.from({ length: 10 }, (_, si) => (
            <span key={si} className="fw-spark" style={{
              background: colors[(bi + si) % colors.length],
              ['--a' as string]: `${si * 36}deg`,
              ['--dur' as string]: `${2.2 + bi * 0.3}s`, ['--delay' as string]: `${bi * 0.45}s`,
            }} />
          ))}
        </div>
      ))}
    </>
  )

  // «Книга» (прототип этапа 2): заголовок «Глава последняя. Наши победители», названия раундов в шапке, три варианта
  // оформления (?bkfin=1|2|3 — только для согласования). Ранжирование не меняется.
  const book = pack.theme === 'ny_book'
  const finCls = book ? ` bk-fin bk-fin-v${bookFinaleVariant()}` : ''
  const finTitle = book ? [...BOOK_FINALE_TITLE] : ['РЕЗУЛЬТАТЫ']
  const fullTable = (
    <div className="fin-breakdown">
      <div className="mono-tag">РАЗБИВКА ПО РАУНДАМ</div>
      <div className="fin-table-wrap">
      <table ref={fitFinTable} className={`fin-table${tableSize(rows.length)}`} style={{ '--half': Math.ceil(rows.length / 2) } as CSSProperties}>
        {/* ДВЕ пустые колонки: место и название команды. Была одна —
            заголовки раундов съезжали влево на целый столбец. */}
        <thead><tr><th /><th>Команда</th>{pack.rounds.map((r, i) => !r.off_scoreboard &&
          <th key={r.id}>Р{displayRoundNumber(pack, i)}{book &&
            <small className="fin-rname">{r.title_lines.join(' ').replace(/\s+/g, ' ').trim()}</small>}</th>)}<th>{book ? 'Итого' : 'Σ'}</th></tr></thead>
        <tbody>
          {/* Строки — ВСЕ и ВСЕГДА (та же причина, что у табло): подгон
              кегля меряет постоянную разметку, не растущую по одной
              строке. Раскрытие — от последнего места к первому. */}
          {rows.map(({ team: t, place, shared }, idx) => {
            const isIn = idx >= rows.length - revealedFin
            return (
            <tr key={t.id} style={{ '--tc': t.color } as CSSProperties} className={`fin-row${place <= 3 ? ' top3' : ''}${
              place === 1 ? ' fin-first' : ''}${isIn ? ' is-in' : ' is-veiled'}`}>
              <td className="fin-pos">{place <= 3 && <FinMedal place={place as 1 | 2 | 3} />}{place}{shared && <span className="sb-eq">=</span>}</td>
              <td style={{ color: t.color }}>{pack.theme === 'ny_book' ? <BookTeamCard em ch={1.9} name={t.name} color={t.color} icon={t.icon} /> : <span className="sb-name">{t.name}</span>}</td>
              {pack.rounds.map((r, ri) => !r.off_scoreboard && (
                <td key={r.id}>{roundScores.get(t.id)?.[ri] ?? 0}</td>
              ))}
              <td><b>{totals.get(t.id) ?? 0}</b></td>
            </tr>
          )})}
        </tbody>
      </table>
      </div>
    </div>
  )

  // ── СЦЕНАРИЙ «БАР»: 3 место → 2 → 1 → таблица, каждый шаг по команде ведущего
  if (bar) {
    // Идём по МЕСТАМ (3 → 2 → 1), а не по позициям в списке: при ничьей
    // одно место могут занимать несколько команд, и все они выходят вместе.
    // Раньше список мест был жёстко [3,2,1] — с плотной нумерацией (см.
    // lib/ranking.ts) третьего места иногда просто НЕ существует (мало
    // команд или общая ничья), и шаг «3 место» показывал пустой прочерк,
    // а с точки зрения ведущего — «место пропущено». Берём места, которые
    // РЕАЛЬНО есть в rows, не больше трёх (медали и цвета есть только под
    // 1/2/3 место, см. AwardMedal).
    if (step >= places.length) return (
      <div className={`host-screen grid-bg fin-screen${finCls}`}>
        {fireworks}
        <div className="mono-tag">ИТОГИ ИГРЫ</div>
        <Title ref={finTitleRef} theme={pack.theme} lines={finTitle} />
        {fullTable}
        <HostActions>
          <NewGameButton gameState={gameState} />
        </HostActions>
      </div>
    )
    const place = places[step]
    const winners = rows.filter(r => r.place === place)
    return (
      <div className="host-screen grid-bg fin-screen" onClick={nextLegacy}>
        {place === 1 && fireworks}
        <div className="mono-tag">НАГРАЖДЕНИЕ</div>
        <div className={`fin-award p${place}`}>
          <div className="fin-award-place">{place} МЕСТО</div>
          <div className="fin-award-medal"><AwardMedal theme={pack.theme} place={place} /></div>
          {winners.length > 0
            ? winners.map(r => (
                book
                  ? <div key={r.team.id} className="fin-award-name bk-aw">{r.team.icon && <TeamMark className="bk-aw-mark" icon={r.team.icon} color={r.team.color} />}{r.team.name}</div>
                  : <div key={r.team.id} className="fin-award-name"
                    style={{ color: r.team.color }}>{r.team.name}</div>
              ))
            : <div className="fin-award-name">—</div>}
        </div>
      </div>
    )
  }

  // ── СЦЕНАРИЙ «ШОУ» ──
  if (step < winnerStep) {
    const w = roundWinners[step]
    return (
      <div className="host-screen grid-bg fin-screen" onClick={nextLegacy}>
        <div className="mono-tag">ВСПОМИНАЕМ ИГРУ</div>
        <div className="fin-slide">
          <div className="fin-slide-round">
            Раунд {displayRoundNumber(pack, w.idx)} · {w.round.title_lines.join(' ')}
          </div>
          <div className="fin-slide-label">лучший результат</div>
          {book && w.team
            ? <div className="fin-slide-team bk-aw">{w.team.icon && <TeamMark className="bk-aw-mark" icon={w.team.icon} color={w.team.color} />}{w.team.name}</div>
            : <div className="fin-slide-team" style={{ color: w.team?.color }}>
              {w.team?.name ?? '—'}
            </div>}
        </div>
        {/* полоска времени: видно, сколько осталось до следующего слайда */}
        <div className="fin-progress" key={step}><i style={{ animationDuration: '3s' }} /></div>
        <div className="fin-dots">
          {roundWinners.map((_, i) => <span key={i} className={i === step ? 'on' : ''} />)}
        </div>
      </div>
    )
  }

  if (step === winnerStep) {
    // победителей может быть несколько — ничья на первом месте
    const champs = rows.filter(r => r.place === 1)
    return (
      <div className="host-screen grid-bg fin-screen" onClick={nextLegacy}>
        {fireworks}
        <div className="mono-tag">
          {champs.length > 1 ? 'ПОБЕДИТЕЛИ ИГРЫ' : 'ПОБЕДИТЕЛЬ ИГРЫ'}
        </div>
        <div className="fin-award p1">
          <div className="fin-award-medal"><AwardMedal theme={pack.theme} place={1} /></div>
          {champs.length > 0
            ? champs.map(r => (
                book
                  ? <div key={r.team.id} className="fin-award-name bk-aw">{r.team.icon && <TeamMark className="bk-aw-mark" icon={r.team.icon} color={r.team.color} />}{r.team.name}</div>
                  : <div key={r.team.id} className="fin-award-name"
                    style={{ color: r.team.color }}>{r.team.name}</div>
              ))
            : <div className="fin-award-name">—</div>}
          <div className="fin-award-score">{champs[0]?.total ?? 0}</div>
        </div>
        <div className="fin-progress" key="w"><i style={{ animationDuration: '10s' }} /></div>
      </div>
    )
  }

  return (
    <div className={`host-screen grid-bg fin-screen${finCls}`}>
      {fireworks}
      <div className="mono-tag">ИТОГИ ИГРЫ</div>
      <Title ref={book ? finTitleRef : undefined} theme={pack.theme} lines={finTitle} />
      {fullTable}
      <HostActions>
        <NewGameButton gameState={gameState} />
      </HostActions>
    </div>
  )
}
