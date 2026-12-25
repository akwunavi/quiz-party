import { serverNow } from './serverClock'

// Снимок только при открытии вопроса. Изменение времени с пульта
// во время показа не должно перематывать уже играющий файл.
export function questionMediaStart(startedAt: string | null | undefined, seconds: number) {
  if (!startedAt) return 0
  const elapsed = Math.max(0, (serverNow() - Date.parse(startedAt)) / 1000)
  return elapsed < seconds ? elapsed : null
}
