import { useEffect, useState, type ReactNode } from 'react'
import { useHideAnswers } from '../hooks/useHideAnswers'
import { PEEK_MS } from '../lib/hideAnswers'

/**
 * Значение правильного ответа на пульте. Флаг выключен или зал уже видит
 * ответ (`revealed`) — показываем как есть. Иначе — кнопка-плашка: нажатие
 * открывает ответ на PEEK_MS и снова прячет. `resetKey` (вопрос/трек/плитка)
 * сбрасывает подглядывание. Хуки — до любого return (React #310).
 */
export function SecretAnswer({ revealed, resetKey, force, children }: {
  revealed: boolean
  resetKey: string
  /** скрывать независимо от флага «скрыть ответы» (карточка спорного ответа автопроверки мелодии, 10.114) */
  force?: boolean
  children: ReactNode
}) {
  const [hide] = useHideAnswers()
  const [peeking, setPeeking] = useState(false)
  useEffect(() => { setPeeking(false) }, [resetKey])
  useEffect(() => {
    if (!peeking) return
    const t = setTimeout(() => setPeeking(false), PEEK_MS)
    return () => clearTimeout(t)
  }, [peeking])

  if (!(hide || force) || revealed || peeking) return <>{children}</>
  return (
    <button type="button" className="adm-secret"
      aria-label="Подсмотреть ответ на 1,5 секунды"
      onClick={() => setPeeking(true)}>ответ скрыт · показать</button>
  )
}
