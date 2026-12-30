// Индикатор связи игрока и предупреждение о повторной отправке из очереди.
import { useEffect, useState } from 'react'
import { subscribeQueue, type QueueState } from '../lib/answerQueue'

export function ConnectionDot() {
  const [state, setState] = useState<QueueState>({ pending: 0, lastError: false })
  const [online, setOnline] = useState(() => typeof navigator === 'undefined' || navigator.onLine !== false)
  useEffect(() => {
    const unsub = subscribeQueue(setState)
    const on = () => setOnline(true), off = () => setOnline(false)
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    return () => { unsub(); window.removeEventListener('online', on); window.removeEventListener('offline', off) }
  }, [])
  const trouble = !online || state.lastError
  return (
    <>
      <span className="pl-connection" title={!online ? 'нет связи' : state.lastError ? 'ошибка отправки' : state.pending ? 'ожидаем отправки' : 'онлайн'} style={{
        position: 'fixed', top: 10, right: 10, width: 10, height: 10, borderRadius: 5,
        background: trouble ? '#f43f5e' : state.pending ? '#f59e0b' : '#22c55e', zIndex: 50,
      }} />
      {state.pending > 0 && (trouble || state.volatile) && (
        <div style={{
          position: 'fixed', bottom: 0, left: 0, right: 0, padding: 8,
          background: '#f43f5e', color: '#fff', textAlign: 'center', zIndex: 50,
        }} role="alert">{state.volatile ? 'Ответ пока в памяти. Не закрывайте страницу до отправки.' : 'Ошибка отправки — повторяю…'}</div>
      )}
    </>
  )
}
