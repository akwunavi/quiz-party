// ═══ Кнопка «дальше» после интерактивного раунда ═══
// Общая для «Своей игры», скачек и (после 8.62) их admin-панелей — раньше
// каждая механика прыгала в следующий раунд НАПРЯМУЮ, и настроенные для
// раунда табло/перерыв молча пропускались. Маршрут считает один и тот же
// модуль (lib/flow.ts), так что ни один экран не может с ним разойтись.
// Лежит в components/, а не в HostScreen.tsx — импорт оттуда утащил бы весь
// проектор в чужой чанк (см. CLAUDE.md, раздел про разрез бандла).
import { HostActions } from './screens/ProjectorControls'
import { afterRoundStep } from '../lib/flow'
import { afterRoundPlan } from '../lib/afterRound'
import { quietStale } from '../lib/navGuard'
import type { LoadedPack } from '../lib/packLoader'
import type { GameState } from '../types/quiz'

export function AfterRoundNav({ pack, gameState }: {
  pack: LoadedPack
  gameState: GameState
}) {
  const step = afterRoundStep(pack, gameState.round_number, gameState.phase)
  const label = step.label.replace(' →', '').toLowerCase()
  const run = () => void afterRoundPlan(pack, gameState).run().catch(quietStale)
  return <button onClick={run}>
    {label.charAt(0).toUpperCase() + label.slice(1)} →
  </button>
}

/** Отдельная панель, когда переход после раунда — единственное действие. */
export function AfterRoundActions(props: { pack: LoadedPack; gameState: GameState }) {
  return <HostActions><AfterRoundNav {...props} /></HostActions>
}
