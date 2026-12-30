// ═══ Слой темы: обёртка с CSS-классом + снег для «Нового года» ═══
// Снег — только на проекторе (isProjector), телефоны получают лишь палитру (ТЗ 8б).
import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import { applyChromeFrom, applyPageChrome, DEFAULT_CHROME } from '../lib/pageChrome'
import { useBookPageTurn } from '../ny/book/pageTurn'
import type { ThemeKey } from '../types/quiz'
import { NewYearScene } from './NewYearScene'
import { NyBackdrop, NyFx } from '../ny/NyScene'
import { isNyTheme, nyDensity } from '../ny/density'
import { nyNavEnabled } from '../ny/config'
import type { TurnSnap } from '../ny/book/motion'
import { isForestTheme } from '../forest/config'
// Лес грузится отдельным куском и только на проекторе в этой теме: телефоны и пульт его не тянут
const ForestFrame = lazy(() => import('../forest/shell').then(m => ({ default: m.ForestFrame })))

export function ThemeLayer({ theme, isPlayer, isProjector, phase, plain, paper, turn, noChrome, children }: {
  theme: ThemeKey; isPlayer?: boolean; isProjector?: boolean
  /** Не трогать цвет рамки страницы (theme-color/фон html) — предпросмотр в редакторе. */
  noChrome?: boolean
  /** «Книга» (прототип этапа 2): снимок для перелистывания страницы при смене вопроса */
  turn?: TurnSnap | null
  /** Игра на бумаге (бар): ведущий управляет с проектора, поэтому кнопки на нём остаются видны (пока — только в этом режиме). */
  paper?: boolean
  /** Новогодние темы: вопрос без картинок и вариантов — самый «пустой» экран. */
  plain?: boolean
  /** Фаза игры (gameState.phase) — управляет ТОЛЬКО плотностью сцены
   *  через [data-phase] на корне .mg-scene (34-magic-environment.css),
   *  раскладку экранов не трогает. */
  phase?: string
  children: React.ReactNode
}) {
  const ny = isNyTheme(theme)
  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  useBookPageTurn(rootRef, stageRef, turn, theme === 'ny_book' && !!isProjector)
  // 10.91: фон html и theme-color — цвет темы (полоса над контентом/под вырезом на телефоне). Хук — ДО раннего return (Лес).
  useLayoutEffect(() => {
    if (noChrome) return
    applyChromeFrom(rootRef.current)
    return () => applyPageChrome(DEFAULT_CHROME)
  }, [theme, phase, noChrome])
  // Лес на проекторе: всё содержимое живёт в кадре 1920×1080 с единым холстом леса (forest/shell.tsx)
  if (isForestTheme(theme) && isProjector) {
    return (
      <div ref={rootRef} className={`theme-${theme} fo-root${nyNavEnabled() || paper ? ' fo-nav' : ''}`}>
        <Suspense fallback={null}><ForestFrame>{children}</ForestFrame></Suspense>
      </div>
    )
  }
  return (
    <div ref={rootRef} className={`theme-${theme}${theme==='theatre' && nyNavEnabled() ? " th-nav" : ""}${ny && nyNavEnabled() ? ' ny-nav' : ''}`}
      data-player={isPlayer && theme === 'theatre' ? 'theatre' : undefined}
      data-ny-density={ny ? nyDensity(theme, phase, plain) : undefined}>
      {ny && isProjector && <NyBackdrop theme={theme} phase={phase} plain={plain} />}
      {theme === 'classic' && isProjector && <CyberScene />}
      {theme === 'new_year' && isProjector && <>
        <NewYearScene />
        {/* сани Деда Мороза: редкий пролёт по небу */}
        <div className="ny-sleigh" aria-hidden>🦌🦌🛷🎅</div>
      </>}
      {theme === 'potter' && isProjector && <MagicScene phase={phase} />}
      {children}
      {ny && isProjector && <NyFx theme={theme} phase={phase} plain={plain} />}
      {theme === 'ny_book' && isProjector && <div ref={stageRef} className="bk-turn2" aria-hidden="true" />}
    </div>
  )
}



/** Magic: «Хрустальный шар» + «Блуждающий огонёк» — пылинки в свете,
 *  редкие вспышки дальней магии, два еле заметных вращающихся кольца на
 *  заднем плане и один блуждающий огонёк, лениво облетающий экран.
 *  Никакой франшизной символики: только абстрактный «магический» декор. */
function MagicScene({ phase }: { phase?: string }) {
  return (
    <div className="mg-scene" data-phase={phase} aria-hidden>
      {/* Пылинки в узких коридорах вдоль краёв — та же причина, что была у
          свечей: центральная колонка держит текст вопроса и плитки, там
          декор мешает читать даже за слоем ниже контента. */}
      {Array.from({ length: 16 }, (_, i) => {
        const right = i % 2 === 1
        const lane = 1 + Math.floor(i / 2) * 3
        const left = right ? 100 - lane - 3 : lane
        const top = 14 + ((i * 11) % 74)
        return (
          <span key={`d${i}`} className="mg-dust" style={{
            left: `${left}%`, top: `${top}%`,
            animationDelay: `${(i % 6) * 0.6}s`,
            animationDuration: `${5 + (i % 4)}s`,
          }} />
        )
      })}
      {/* Редкие дальние вспышки — «эхо» магии где-то за кадром */}
      {Array.from({ length: 4 }, (_, i) => (
        <span key={`f${i}`} className="mg-flare" style={{
          left: `${12 + i * 26}%`, top: `${18 + ((i * 23) % 60)}%`,
          animationDelay: `${i * 2.3}s`,
        }} />
      ))}
      {/* Два еле заметных магических кольца в противоположных углах,
          вращаются в разные стороны — чистая атмосфера, не таймер. */}
      <span className="mg-ring mg-ring--a" />
      <span className="mg-ring mg-ring--b" />
      {/* Блуждающий огонёк: единственный, лениво облетает экран. */}
      <div className="mg-wisp">
        <span className="mw-wing l" />
        <span className="mw-core" />
        <span className="mw-wing r" />
      </div>
    </div>
  )
}


/** Киберпанк: дрон-светлячок патрулирует экран, оставляя неоновый след. */
function CyberScene() {
  return (
    <div className="cb-scene" aria-hidden>
      <div className="cb-drone"><span className="cb-trail" /><span className="cb-dot" /></div>
    </div>
  )
}
