import type { MelodyState } from '../types/quiz'

// Во время отрывка и полного прослушивания второй командой ответ уже разрешён.
// Дедлайн отрывка относится к звуку. Отсчёт ответа начинается после него.
export function melodyAnswerEnd(m: MelodyState): number {
  if (m.answerClosed) return -1
  if (m.stage === 'snippet' || (m.stage === 'passed' && !m.deadline)) return 0
  if (m.stage !== 'answering' && m.stage !== 'passed') return -1
  const time = Date.parse(m.deadline ?? '')
  return Number.isFinite(time) && time > 0 ? time : -1
}
