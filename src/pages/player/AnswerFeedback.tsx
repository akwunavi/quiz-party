import { useEffect, useState } from 'react'
import type { useGameState } from '../../hooks/useGameState'
import { rateQuestion, saveRoundComment } from '../../lib/ratings'
import type { Team } from '../../types/quiz'

/** Оценка ОДНОГО вопроса, 1..10. Живёт внутри карточки и раскрывается
 *  вместе с ней, поэтому на экране всегда ровно тот вопрос, который перед
 *  глазами. Переголосовать можно сколько угодно, пока идёт раунд.
 *  Ошибки записи глотаем: обратная связь не должна мешать отвечать. */
export function QuestionRating({ team, gameState, questionId }: {
  team: Team
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  questionId: string
}) {
  const [mark, setMark] = useState<number | null>(null)
  // 8.59: шкала из 10 кнопок раньше висела на экране всегда, отвлекая от
  // самого вопроса — теперь свёрнута под шеврон (не дропдаун: это не выбор
  // ОДНОГО значения из закрытого списка, как цвет/значок команды, а
  // необязательное лёгкое действие тут же, рядом с вопросом — открывать
  // для него отдельную шторку было бы лишним слоем). Раскрыта — до выбора
  // оценки, после выбора сама схлопывается: смотреть там больше не на что.
  const [open, setOpen] = useState(false)
  // новый раунд — своя оценка, чужая на экране путала бы
  useEffect(() => { setMark(null); setOpen(false) }, [gameState.round_number])

  const rate = (v: number) => {
    setMark(v)
    setOpen(false)
    void rateQuestion({
      teamId: team.id, gameId: gameState.game_id,
      roundNumber: gameState.round_number,
      questionRef: `q-${questionId}`, rating: v,
    }).catch(() => {})
  }
  return (
    <div className="pl-fb-q">
      <button type="button" className="pl-fb-toggle" onClick={() => setOpen(v => !v)}>
        <span className="pl-fb-qtext">
          {mark ? `Ваша оценка: ${mark}` : 'Оцените вопрос'}
        </span>
        <span className={`pl-fb-chevron${open ? ' open' : ''}`}>▾</span>
      </button>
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

/** Комментарий к раунду — один на весь раунд, поле под списком вопросов.
 *  Открыт, пока раунд не кончится. */
export function RoundComment({ team, gameState }: {
  team: Team
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const [comment, setComment] = useState('')
  const [saved, setSaved] = useState(false)
  useEffect(() => { setComment(''); setSaved(false) }, [gameState.round_number])

  const send = () => {
    setSaved(true)
    void saveRoundComment({
      teamId: team.id, gameId: gameState.game_id,
      roundNumber: gameState.round_number, comment,
    }).catch(() => {})
  }
  return (
    <div className="pl-feedback">
      <div className="pl-fb-head"><b>Комментарий к раунду</b></div>
      <div className="pl-fb-comment">
        <textarea rows={3} value={comment} placeholder="По желанию — что понравилось, что нет"
          onChange={e => { setComment(e.target.value); setSaved(false) }}
          onBlur={send} />
        <button disabled={saved} onClick={send}>{saved ? 'Сохранено' : 'Отправить'}</button>
      </div>
    </div>
  )
}
