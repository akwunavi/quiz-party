import { useEffect, useState } from 'react'
import { AfterRoundActions } from '../../components/AfterRoundNav'
import { MagicCircleTimer } from '../../components/MagicCircleTimer'
import { HostActions } from '../../components/screens/ProjectorControls'
import { isForestTheme } from '../../forest/config'
import { ForestFin } from '../../forest/stage5/game5'
import { mmss } from '../../forest/stage5/views'
import { hueOf } from '../../forest/util'
import { useTeams } from '../../hooks/useTeams'
import { createAudio } from '../../lib/audioSource'
import { finishGame } from '../../lib/gameActions'
import { breakSeconds, COUNTING_SECONDS, intermissionSecondsLeft } from '../../lib/intermission'
import { mediaUrl } from '../../lib/media'
import { navFrom, quietStale } from '../../lib/navGuard'
import type { LoadedPack } from '../../lib/roundMeta'
import { useNow } from '../../hooks/useNow'
import { TheatreWait } from '../../theatre/Results'
import type { GameState } from '../../types/quiz'
import { Deco, Title } from './Title'

// Сразу показываем остаток после перезагрузки. Интервал только обновляет
// показания, а переход дальше всегда остаётся за ведущим.
function useCountdown(startedAt: string | null, seconds: number) {
  const now = useNow(500)
  const [fallback] = useState(now)
  const parsed = startedAt ? Date.parse(startedAt) : NaN
  const start = Number.isFinite(parsed) ? parsed : fallback
  return intermissionSecondsLeft(start + seconds * 1000 - now)
}

/** Перерыв: гигантский таймер обратного отсчёта (по мотивам старого BreakScreen). */
export function BreakScreen({ pack, round, gameState }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: GameState
}) {
  const seconds = breakSeconds(round)
  const left = useCountdown(gameState.timer_started_at, seconds)
  // «Волшебный лес»: тот же отсчёт (timer_started_at), крупные часы на поляне
  if(pack.theme==='theatre')return <>
    <TheatreWait seconds={left} total={seconds}/>
    <AfterRoundActions pack={pack} gameState={gameState} />
  </>
  if (isForestTheme(pack.theme)) return (
    <>
      <ForestFin view={{ state: 'break', clock: mmss(left), sub: 'Антракт · скоро продолжим' }} step="break" />
      <AfterRoundActions pack={pack} gameState={gameState} />
    </>
  )
  return (
    <div className="host-screen grid-bg break-screen">
      {/* Р3: у Magic крупного «ПЕРЕРЫВ» достаточно — подпись-дублёр не
          рендерим вовсе (не прячем CSS-ом, просто не выводим). */}
      {pack.theme !== 'potter' && <div className="mono-tag accent">АНТРАКТ</div>}
      <Title theme={pack.theme} lines={['ПЕРЕРЫВ']} />
      <Deco theme={pack.theme} />
      {pack.theme === 'potter' &&
        <MagicCircleTimer left={left} seconds={seconds} low={left <= 30} />}
      <div className="break-timer">{mmss(left)}</div>
      <AfterRoundActions pack={pack} gameState={gameState} />
    </div>
  )
}

/** «Считаем баллы» — игра в баре.
 *
 *  Ведущий собрал бланки и сводит результаты; это несколько минут, за которые
 *  зал не должен смотреть в пустой экран. Отсчёт идёт вниз от пяти минут, но
 *  сам ничего не переключает: закончил считать раньше — жмёшь «К итогам»,
 *  затянулось — экран спокойно висит с нулями, а не выкидывает зал в финал
 *  посреди подсчёта. Уйти можно и отсюда, и из админки. */
export function CountingScreen({ pack, gameState }: {
  pack: LoadedPack
  gameState: GameState
}) {
  const seconds = COUNTING_SECONDS
  const left = useCountdown(gameState.timer_started_at, seconds)
  // Музыка: своя для финала, иначе общая фоновая — тишина в баре читается
  // как «что-то сломалось».
  useEffect(() => {
    const src = pack.settings?.finale_music ?? pack.settings?.bg_music
    if (!src || document.hidden) return
    const a = createAudio(); a.src = mediaUrl(src)
    a.loop = true; a.volume = .55
    a.play().catch(() => {})
    return () => { try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
  }, [pack.settings?.finale_music, pack.settings?.bg_music])
  // бутоны команд на поляне «Леса» (только для рисунка): в других темах лишний опрос не нужен
  const teams = useTeams(isForestTheme(pack.theme) ? gameState.game_id : null)

  const finishActions = (
    <HostActions>
      <button onClick={() => void finishGame(gameState.pack_id, true, navFrom(gameState)).catch(quietStale)}>К итогам →</button>
    </HostActions>
  )
  // «Волшебный лес»: «огоньки собираются к бутону» (этап 5, Финал · Ожидание) + тот же отсчёт
  if(pack.theme==='theatre')return <>
    <TheatreWait counting seconds={left} total={seconds}/>
    {finishActions}
  </>
  if (isForestTheme(pack.theme)) return (
    <>
      <ForestFin view={{ state: 'antic', hues: teams.map(t => hueOf(t.color)), title: 'Подводим итоги', sub: 'Скоро объявим победителей', clock: mmss(left) }} step={`antic-${teams.length > 0}`} />
      {finishActions}
    </>
  )
  return (
    <div className="host-screen grid-bg break-screen counting-screen">
      <div className="mono-tag accent">ПОДВОДИМ ИТОГИ</div>
      <Title theme={pack.theme} lines={['СЧИТАЕМ', 'БАЛЛЫ']} />
      <Deco theme={pack.theme} />
      {pack.theme === 'potter' &&
        <MagicCircleTimer left={left} seconds={seconds} low={left <= 30} />}
      <div className="break-timer">{mmss(left)}</div>
      <div className="counting-sub">Скоро объявим победителей</div>
      {finishActions}
    </div>
  )
}
