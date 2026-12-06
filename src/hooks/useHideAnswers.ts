import { useCallback, useSyncExternalStore } from 'react'
import { HIDE_EVENT, readHideFlag, setHideFlag } from '../lib/hideAnswers'

function subscribe(cb: () => void) {
  window.addEventListener('storage', cb)
  window.addEventListener(HIDE_EVENT, cb)
  return () => {
    window.removeEventListener('storage', cb)
    window.removeEventListener(HIDE_EVENT, cb)
  }
}

/** [скрывать ли ответы, переключатель]. Хук безусловный — ставить ДО ранних return. */
export function useHideAnswers(): [boolean, (on: boolean) => void] {
  const hidden = useSyncExternalStore(subscribe, readHideFlag, () => false)
  const set = useCallback((on: boolean) => setHideFlag(on), [])
  return [hidden, set]
}
