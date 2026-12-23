import { useEffect, useState, useSyncExternalStore } from 'react'
import { receiptState, subscribeQueue } from '../../lib/answerQueue'

export function AnswerReceipt({ teamId, questionRef, text, saved, complete, locked }: {
  teamId: string; questionRef: string; text?: string; saved?: string; complete: boolean; locked: boolean
}) {
  const receipt = useSyncExternalStore(subscribeQueue, () => receiptState(teamId, questionRef))
  // Поздний результат опроса может подтвердить запись уже после сетевого сбоя.
  const state = receipt === 'unconfirmed' && saved ? 'idle' : receipt
  const delivered = state === 'idle' && !!saved && saved === text
  const [delayed, setDelayed] = useState(false)
  useEffect(() => {
    setDelayed(false)
    if (!text || delivered || state !== 'idle') return
    const id = setTimeout(() => setDelayed(true), 10000)
    return () => clearTimeout(id)
  }, [text, delivered, state])
  if (state === 'idle' && !text) return null
  const label = state === 'expired' ? 'Время вышло. Подтверждения нет'
    : state === 'unconfirmed' ? 'Ответ не подтверждён. Сообщите ведущему'
    : state === 'retry' ? 'В очереди · повторим автоматически'
    : state === 'pending' ? 'Отправляем…'
    : delivered ? (complete ? 'Ответ доставлен' : 'Часть ответа доставлена')
    : saved ? 'Последний ответ на сервере' : 'Ждём подтверждения'
  return <div role="status" className="pl-receipt" data-confirmed={delivered}>
    <strong>{label}</strong>
    <span>{state === 'idle' && saved ? saved : text}</span>
    {delivered && !locked && <small>{complete ? 'Можно изменить' : 'Продолжайте выбор'}</small>}
    {delayed && !delivered && state === 'idle' &&
      <small>Новый ответ не подтверждён. Сообщите ведущему.</small>}
  </div>
}
