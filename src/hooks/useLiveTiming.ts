import { useEffect, useRef } from 'react'
import { clockSynced, serverNow } from '../lib/serverClock'

type Form = 'bid' | 'reveal'
type Event = 'wake' | 'phase' | 'open' | 'tap' | 'readback' | 'closed'

// Только текущая вкладка. Не записываем команду, текст, ставку и ключи игры.
// Метки доступны в Performance и исчезают при перезагрузке страницы.
export function markTiming(form: Form, event: Event, end: number, start = 0) {
  if (!end || typeof performance === 'undefined') return
  const name = 'qp.' + form + '.' + event
  const now = serverNow()
  try {
    if (performance.getEntriesByName(name, 'mark').length >= 100) performance.clearMarks(name)
    performance.mark(name, { detail: {
      end, leftMs: end - now, sinceStartMs: start ? now - start : null,
      synced: clockSynced(), hidden: document.hidden,
    } })
  } catch { /* Метки не должны влиять на приём ответов. */ }
}

export function useLiveTiming(form: Form, end: number, state: 'waiting' | 'open' | 'closed',
  acceptedAt?: string, start = 0) {
  const phase = useRef(0)
  useEffect(() => {
    if (!end || phase.current === end) return
    phase.current = end
    markTiming(form, 'phase', end, start)
  }, [form, end, start])
  useEffect(() => {
    if (state !== 'waiting') markTiming(form, state, end, start)
  }, [form, end, start, state])
  useEffect(() => {
    if (acceptedAt) markTiming(form, 'readback', end, start)
  }, [form, end, start, acceptedAt])
}
