import { useEffect, useRef, useState } from 'react'
import { runAction } from '../lib/actionStatus'
import { serverNow } from '../lib/serverClock'
import { readClock, shiftClock, type RemoteClockProps } from '../lib/remoteClock'

function useRemoteClock(props: RemoteClockProps) {
  const [, tick] = useState(0)
  const clock = readClock(props, serverNow())
  const active = !!clock?.seconds
  useEffect(() => {
    if (!active) return
    const id = window.setInterval(() => tick(n => n + 1), 250)
    return () => window.clearInterval(id)
  }, [active])
  return clock
}

export function RemoteSeconds(props: RemoteClockProps) {
  const clock = useRemoteClock(props)
  return clock ? <span style={{ fontVariantNumeric: 'tabular-nums' }}>{clock.seconds} с</span> : null
}

export function RemoteClock(props: RemoteClockProps) {
  const clock = useRemoteClock(props)
  const lock = useRef(false)
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState<number>()
  const [error, setError] = useState('')
  const rev = props.gameState.state_rev
  useEffect(() => { setError('') }, [rev])
  const waiting = sent !== undefined && sent === rev
  const change = async (delta: 5 | -5) => {
    if (lock.current || waiting) return
    lock.current = true
    setBusy(true)
    setError('')
    try {
      await runAction('Сдвиг таймера', () => shiftClock(props, delta))
      setSent(rev)
    } catch (e) {
      setError(e instanceof Error && !(e instanceof TypeError) ? e.message : 'Нет связи. Проверьте таймер.')
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  if (!clock) return null
  return <section aria-label="Таймер">
    <div className="adm-row-btns" style={{ alignItems: 'center', justifyContent: 'center' }}>
      {!clock.reason && <button type="button" className="adm-btn" disabled={!clock.minus || busy || waiting}
        onClick={() => void change(-5)}>−5 с</button>}
      <strong style={{ fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', fontSize: 24 }}>{clock.seconds} с</strong>
      {!clock.reason && <button type="button" className="adm-btn" disabled={!clock.plus || busy || waiting}
        onClick={() => void change(5)}>+5 с</button>}
    </div>
    <div role="status" className="adm-dim">{error || (busy ? 'Отправляем…' : waiting ? 'Сохранено. Обновляем отсчёт…'
      : clock.reason || (!clock.plus ? 'Добавить время можно через 5 секунд после старта.' : ''))}</div>
  </section>
}
