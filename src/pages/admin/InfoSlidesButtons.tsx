import { infoNavigation } from '../../lib/infoNavigation'
import { useState } from 'react'
import { useGameState } from '../../hooks/useGameState'
import { type LoadedPack } from '../../lib/packLoader'
import { showSlide } from '../../lib/gameActions'
import { runAction } from '../../lib/actionStatus'
import { exactScreen, quietStale } from '../../lib/navGuard'

/** Показ слайдов-брифингов из админки. Работает в ЛЮБОЙ фазе: слайд не
 *  привязан к раунду, и вернуться можно туда же, откуда ушёл. */
export function InfoSlidesButtons({ pack, gameState }: {
  pack: LoadedPack
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const slides = pack.settings?.info_slides ?? []
  const [open, setOpen] = useState(false)
  if (slides.length === 0) return null
  const active = gameState.phase === 'info'
  return (
    <div className="adm-slides">
      <button className="adm-link" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {active ? 'Слайд на экране' : 'Показать слайд'}
      </button>
      {open && (
        <div className="adm-slide-list">
          {slides.map((sl, i) => (
            <button key={sl.id} className="adm-btn"
              onClick={() => {
                void runAction('показ слайда', () => showSlide(i, exactScreen(gameState))).catch(quietStale)
                setOpen(false)
              }}>
              {i + 1}. {sl.title || 'без названия'}
            </button>
          ))}
          {active && (
            <button className="adm-btn primary"
              onClick={() => { void runAction('возврат к раунду', infoNavigation(pack, gameState).toRound).catch(quietStale); setOpen(false) }}>
              ← ВЕРНУТЬСЯ К РАУНДУ
            </button>
          )}
        </div>
      )}
    </div>
  )
}
