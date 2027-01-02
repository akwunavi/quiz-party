import { AnswerStatus } from './AnswerStatus'
import { useEffect, useState } from 'react'
import type { useGameState } from '../../hooks/useGameState'
import { useNow } from '../../hooks/useNow'
import { enqueueAnswer, receiptState } from '../../lib/answerQueue'
import { playerNow } from '../../lib/playerClock'
import { useBlitz } from '../../lib/blitzApi'
import { blitzAnswerVisible, currentTeam, GRACE_MS, liveLeft, MAX_ATTEMPTS, SKIP_MARK, NEXT_DELAY_MS } from '../../lib/blitzState'
import type { LoadedPack } from '../../lib/packLoader'
import type { Team } from '../../types/quiz'

/** Блиц на телефоне.
 *
 *  Ходит одна команда за раз. Своей команде показываем вопрос и поле
 *  ответа, остальным — «ждите вашего хода»: они не должны видеть вопрос
 *  заранее, иначе подготовятся к нему на своём ходу. Имя соперника тоже
 *  не показываем — раньше сюда попадал его id из базы, а он команде ни о
 *  чём не говорит; кто отвечает, видно на проекторе.
 *
 *  ФОРМА ПОЯВЛЯЕТСЯ ВМЕСТЕ С ВОПРОСОМ. Между ходами `current` пуст, и
 *  раньше команда пять секунд смотрела на пустое поле и многоточие вместо
 *  вопроса — казалось, что телефон завис.
 *
 *  Состояние отправки берётся из состояния раунда, а не из локального
 *  флага: пока проектор не подтвердил приём (`lastAnswer`), пишем
 *  «отправляем», после — вердикт и обратный отсчёт окна на исправление.
 *  Команда должна видеть, ушёл ли ответ, и сколько секунд осталось,
 *  чтобы его поправить. */
export function BlitzPlayer({ team, gameState, round }: {
  team: Team
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  round: LoadedPack['rounds'][number]
}) {
  const { state } = useBlitz(gameState.game_id, gameState.round_number)
  const [value, setValue] = useState('')
  const [sentText, setSentText] = useState<string | null>(null)
  const [skipSent, setSkipSent] = useState(false)
  // Секунды окна на исправление тикают локально: состояние в базе
  // опрашивается раз в секунду, и отсчёт по нему дёргался бы.
  const now = useNow(250)

  const cur = state?.current ?? null
  const qid = cur?.questionId
  const myTurn = !!state && currentTeam(state) === team.id
  const q = qid ? round.questions.find(x => x.id === qid) : undefined

  // Новый вопрос — чистое поле. Иначе прошлый ответ остаётся на экране и
  // команда случайно отправляет его снова.
  useEffect(() => { setValue(''); setSentText(null); setSkipSent(false) }, [qid])
  // Новая попытка по тому же вопросу: отметку «отправлено» снимаем, а
  // текст оставляем — чаще правят опечатку, чем пишут ответ заново.
  useEffect(() => { setSentText(null) }, [cur?.attempts])

  if (!state) return <div className="pl-wait">Раунд ещё не начался</div>
  if (state.finished) return <div className="pl-wait">Раунд окончен</div>

  if (!myTurn) {
    return (
      <div className="pl-blitz waiting">
        <div className="pl-bz-head">Ждите вашего хода</div>
        <div className="pl-bz-dim">Вопрос соперника — на проекторе</div>
      </div>
    )
  }

  // Ход наш, но вопрос ещё не выехал на экран: формы быть не должно.
  if (!cur || !q) {
    return (
      <div className="pl-blitz waiting ready" style={{ ['--tc' as string]: team.color }}>
        <div className="pl-bz-head">Ваш ход</div>
        <div className="pl-bz-dim">Вопрос сейчас появится на экране</div>
      </div>
    )
  }

  const attemptsLeft = Math.max(0, MAX_ATTEMPTS - cur.attempts)
  const verdict = cur.verdict
  // После показа ключа залу исправление и пропуск уже невозможны,
  // в том числе в коротком окне после последней ошибки.
  const done = blitzAnswerVisible(cur)
  // Ответ дошёл до ведущего, когда он попал в состояние раунда.
  const delivered = sentText != null && cur.lastAnswer === sentText
  const editLeft = cur.pausedAt != null
    ? Math.max(0, Math.ceil((cur.pausedAt + NEXT_DELAY_MS - now) / 1000))
    : 0

  const text = value.trim()
  const canSend = !done && !!text && text !== sentText && text !== cur.lastAnswer
  const ref = `q-${q.id}`
  const retryUntil = cur.pausedAt != null ? cur.pausedAt + NEXT_DELAY_MS
    : cur.shownAt + GRACE_MS + (state.left[team.id] ?? 0)
  const canRetry = (at: number) => !done && !skipSent && !delivered && text === sentText &&
    at < retryUntil && liveLeft(state, team.id, at) > 0
  const send = (retry = false) => {
    if (retry) {
      if (!canRetry(playerNow()) || receiptState(team.id, ref) !== 'unconfirmed') return
    } else {
      if (!canSend) return
      setSentText(text)
    }
    void enqueueAnswer({
      team_id: team.id, game_id: gameState.game_id,
      question_ref: ref,
      round_number: gameState.round_number,
      answer_text: text,
      ...(retry && { expiresAt: retryUntil }),
    })
  }

  return (
    <div className="pl-blitz mine" style={{ ['--tc' as string]: team.color }}>
      <div className="pl-bz-head">Ваш ход</div>
      <div className="pl-bz-q">{q.question_text}</div>

      {done ? (
        verdict === 'ok' ? <div className="pl-bz-verdict ok">Верно ✓</div>
          : <div className="pl-bz-state bad">Неверно · попыток осталось: 0</div>
      ) : (
        <>
          <input value={value} placeholder="Ответ"
            onChange={e => setValue(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') send() }} />
          <button className="pl-bz-send" onClick={() => send()}
            disabled={!canSend}>
            {sentText ? 'Отправить исправление' : 'Отправить'}
          </button>

          {/* Одна строка состояния вместо двух разных подписей: команда
              должна с одного взгляда понимать, что происходит с её ответом. */}
          {sentText == null && (
            <div className="pl-bz-state">Попыток осталось: {attemptsLeft}</div>
          )}
          {sentText != null && text === sentText && <AnswerStatus teamId={team.id} questionRef={ref}
            text={sentText} confirmed={delivered} onRetry={canRetry(now) ? () => send(true) : undefined} />}
          {delivered && verdict === 'no' && (
            <div className="pl-bz-state bad">
              «{sentText}» — неверно · осталось попыток: {Math.max(0, attemptsLeft - 1)}
              {editLeft > 0 && <> · исправить можно ещё {editLeft} с</>}
            </div>
          )}
        </>
      )}

      {/* Скип — решение КОМАНДЫ, а не ведущего: она одна знает, знает ли
          ответ. Кнопка видна ВСЁ время, пока ход не закрыт: раньше она
          пропадала после первой ошибки, и сдаться было нечем. */}
      {!done && (
        <button className="pl-bz-skip" disabled={skipSent} onClick={() => {
          if (!confirm('Пропустить вопрос? Это минус одно очко.')) return
          setSkipSent(true)
          void enqueueAnswer({
            team_id: team.id, game_id: gameState.game_id,
            question_ref: `q-${q.id}`,
            round_number: gameState.round_number,
            answer_text: SKIP_MARK,
          })
        }}>{skipSent ? 'Пропускаем…' : 'Пропустить · −1'}</button>
      )}
    </div>
  )
}
