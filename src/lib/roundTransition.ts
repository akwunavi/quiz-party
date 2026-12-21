import type { BagResult } from './sessionBag'

type TransitionOptions = {
  /** Задержка до первой записи. Без неё запись начинается синхронно. */
  afterMs?: number
  retryMs?: number
  retries?: number
  /** Обычно skipped завершает попытки. При отставании снимка раунд
   * может вернуть задержку до повторной проверки этого же хода. */
  retrySkippedMs?: () => number | undefined
}

/** Повтор автоматического перехода проектора при конфликте или сетевой
 * ошибке. Проверки раунда и хода выполняет переданное действие при каждой
 * записи. Отмена не прерывает уже отправленный запрос. */
export function retryRoundTransition(
  write: () => Promise<BagResult>,
  { afterMs, retryMs = 2000, retries = 30, retrySkippedMs }: TransitionOptions = {},
) {
  let cancelled = false
  let timer: ReturnType<typeof setTimeout> | undefined

  async function attempt(left: number) {
    if (cancelled) return
    let delay: number | undefined = retryMs
    try {
      const result = await write()
      if (cancelled || result.status === 'written') return
      if (result.status === 'skipped') delay = retrySkippedMs?.()
    } catch {
      // Ошибка транспорта расходует тот же бюджет повторов, что и конфликт.
    }
    if (!cancelled && left > 0 && delay !== undefined) {
      timer = setTimeout(() => void attempt(left - 1), delay)
    }
  }

  if (afterMs === undefined) void attempt(retries)
  else timer = setTimeout(() => void attempt(retries), Math.max(0, afterMs))
  return () => {
    cancelled = true
    clearTimeout(timer)
  }
}
