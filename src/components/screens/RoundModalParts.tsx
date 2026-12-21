import { BookTimer } from '../../ny/book/BookTimer'
import { MagicCircleTimer } from '../MagicCircleTimer'

/** Эти ступени управляют кеглем ответа и имени победителя в «Книге». */
export function modalTextSize(text?: string) {
  const n = text?.length ?? 0
  return n <= 14 ? 's' : n <= 30 ? 'm' : n <= 60 ? 'l' : 'xl'
}

/** Обрамление задаёт ScrollModal. Здесь нужны только подпись и текст,
 * без дополнительного свитка обычной AnswerPlate. */
export function ModalAnswer({ kind, answer, points }: {
  kind: 'jeopardy' | 'melody' | 'correct'
  answer?: string
  points?: number
}) {
  const jp = kind === 'jeopardy'
  const stamp = kind === 'correct' || points !== undefined
  const label = kind === 'correct' ? 'ВЕРНО ✓' : stamp ? `ВЕРНО ✓ · +${points}` : 'ПРАВИЛЬНЫЙ ОТВЕТ'
  return (
    <div className={kind === 'melody' ? 'answer-reveal' : 'answer-reveal hud-frame'}
      style={kind === 'correct' ? undefined : { padding: jp ? '12px 18px' : '18px 28px' }}>
      <div className={stamp ? 'answer-label is-stamp ok' : 'answer-label'}>{label}</div>
      <div className="answer-main" data-n={modalTextSize(answer)}
        style={jp ? { fontSize: 'clamp(24px,3vw,40px)' } : undefined}>{answer}</div>
    </div>
  )
}

/** Только отображение. Дедлайн «Мелодии» и максимум времени плитки
 * «Своей игры» по-прежнему принадлежат разным игровым механикам. */
export function ModalTimer({ theme, kind, left, total, running }: {
  theme?: string
  kind: 'jeopardy' | 'melody'
  left: number
  total: number
  running: boolean
}) {
  const jp = kind === 'jeopardy'
  const low = left <= 5
  if (theme === 'ny_book') {
    const frac = total ? Math.max(0, Math.min(1, left / total)) : 0
    return <div className={`${jp ? 'jp' : 'mel'}-count bk-mel-timer`}>
      <BookTimer t={{ seconds: jp ? Math.max(left, total) : total, left, frac, low, zero: left <= 0, running }} />
    </div>
  }
  if (jp) return <div className={`jp-count${running ? ' on' : ''}`}>{String(left).padStart(2, '0')}</div>
  return <div className="mel-count">{theme === 'potter'
    ? <MagicCircleTimer left={left} seconds={total} low={low} />
    : left}</div>
}
