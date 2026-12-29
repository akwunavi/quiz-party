import { useEffect, useRef, useState } from 'react'
import { useNow } from '../../hooks/useNow'
import { playerClockPaused, playerNow } from '../../lib/playerClock'

const preference = 'qp-closing-vibration'
function enabled() {
  try { return localStorage.getItem(preference) !== 'off' }
  catch { return true }
}

/** Сигнал только у открытой формы. Вибрация может быть недоступна
 * или запрещена браузером, поэтому оставшееся время видно всегда. */
export function ClosingNotice({ end, answered }: { end: number; answered: boolean }) {
  // Тики обновляют отсчёт. Новый срок после паузы приходит между тиками,
  // и его сразу надо сравнить с размороженными часами.
  useNow(200)
  const now = playerNow()
  const [on, setOn] = useState(enabled)
  const signalled = useRef(0)
  const canVibrate = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function'
  const seconds = Math.max(0, Math.ceil((end - now) / 1000))
  useEffect(() => {
    if (playerClockPaused() || seconds !== 5 || signalled.current === end) return
    signalled.current = end
    const left = end - playerNow()
    if (!canVibrate || !on || answered || document.hidden || left <= 4000 || left > 5000) return
    try { navigator.vibrate([80, 80, 80]) } catch { /* Системный запрет */ }
  }, [answered, canVibrate, end, on, seconds])

  const toggle = () => {
    setOn(!on)
    try { localStorage.setItem(preference, on ? 'off' : 'on') }
    catch { /* До смены экрана */ }
  }
  return <div className="pl-closing">
    <span role="timer" className={seconds <= 5 && !answered ? 'urgent' : undefined}>
      {seconds > 0 ? `Осталось ${seconds} с` : 'Время вышло'}
    </span>
    {canVibrate && <button type="button" aria-pressed={on} aria-label="Вибрация за пять секунд"
      onClick={toggle}>Вибрация {on ? 'вкл' : 'выкл'}</button>}
  </div>
}
