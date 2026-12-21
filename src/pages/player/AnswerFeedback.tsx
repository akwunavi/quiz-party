import { useRef, useState } from 'react'
import type { useGameState } from '../../hooks/useGameState'
import { rateQuestion, saveRoundComment } from '../../lib/ratings'
import type { Team } from '../../types/quiz'

type FeedbackProps = {
  team: Team
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}
type Status = 'idle' | 'editing' | 'saving' | 'saved' | 'error'

// Форма монтируется заново при смене раунда, оценка — при смене вопроса.
// Записи одного поля идут по порядку. Новая правка сразу отменяет старую подпись.
function useFeedbackSave() {
  const [status, setStatus] = useState<Status>('idle')
  const revision = useRef(0)
  const tail = useRef(Promise.resolve())
  const edit = () => {
    revision.current++
    setStatus('editing')
  }
  const save = (write: () => Promise<void>) => {
    const id = ++revision.current
    setStatus('saving')
    tail.current = tail.current.then(async () => {
      try {
        await write()
        if (id === revision.current) setStatus('saved')
      } catch {
        if (id === revision.current) setStatus('error')
      }
    })
  }
  return { status, edit, save }
}

export function QuestionRating({ team, gameState, questionId }: FeedbackProps & { questionId: string }) {
  const [mark, setMark] = useState<number | null>(null)
  const [open, setOpen] = useState(false)
  const { status, save } = useFeedbackSave()
  const rate = (rating: number) => {
    setMark(rating)
    setOpen(false)
    save(() => rateQuestion({
      teamId: team.id, gameId: gameState.game_id, roundNumber: gameState.round_number,
      questionRef: `q-${questionId}`, rating,
    }))
  }
  return (
    <div className="pl-fb-q">
      <button type="button" className="pl-fb-toggle" aria-expanded={open} onClick={() => setOpen(v => !v)}>
        <span className="pl-fb-qtext" aria-live="polite">
          {status === 'saving' ? `Сохраняем оценку ${mark}…`
            : status === 'error' ? `Оценка ${mark} не сохранена`
            : status === 'saved' ? `Ваша оценка: ${mark}` : 'Оцените вопрос'}
        </span>
        <span className={`pl-fb-chevron${open ? ' open' : ''}`}>▾</span>
      </button>
      {status === 'error' && mark != null && (
        <button type="button" className="ghost" onClick={() => rate(mark)}>Повторить отправку оценки</button>
      )}
      {open && (
        <div className="pl-fb-scale">
          {Array.from({ length: 10 }, (_, k) => k + 1).map(v => (
            <button key={v} className={`pl-fb-dot${mark === v ? ' on' : ''}`}
              onClick={() => rate(v)}>{v}</button>
          ))}
        </div>
      )}
    </div>
  )
}

export function RoundComment({ team, gameState }: FeedbackProps) {
  const [comment, setComment] = useState('')
  const { status, edit, save } = useFeedbackSave()
  const send = () => {
    if (status !== 'editing' && status !== 'error') return
    save(() => saveRoundComment({
      teamId: team.id, gameId: gameState.game_id, roundNumber: gameState.round_number, comment,
    }))
  }
  return (
    <div className="pl-feedback">
      <div className="pl-fb-head"><b>Комментарий к раунду</b></div>
      <div className="pl-fb-comment">
        <textarea rows={3} value={comment} placeholder="По желанию — что понравилось, что нет"
          onChange={e => { setComment(e.target.value); edit() }}
          onBlur={e => { if (e.relatedTarget !== e.currentTarget.nextElementSibling) send() }} />
        <button type="button" disabled={status !== 'editing' && status !== 'error'} onClick={send} aria-live="polite">
          {status === 'saving' ? 'Сохраняем…' : status === 'saved' ? (comment.trim() ? 'Сохранено' : 'Удалено')
            : status === 'error' ? 'Повторить' : 'Отправить'}
        </button>
        {status === 'error' && <span role="alert">Изменения не сохранены. Повторите отправку.</span>}
      </div>
    </div>
  )
}
