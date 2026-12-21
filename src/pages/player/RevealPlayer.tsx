import { AnswerStatus } from './AnswerStatus'
import { useState, useSyncExternalStore } from 'react'
import { ConnectionDot } from '../../components/ConnectionDot'
import { useAnswers } from '../../hooks/useAnswers'
import type { useGameState } from '../../hooks/useGameState'
import { enqueueAnswer, hasPending, pendingAnswer, subscribeQueue } from '../../lib/answerQueue'
import type { LoadedRound } from '../../lib/packLoader'
import { revealForQuestion, revealFormState, revealSentPhase } from '../../lib/reveal'
import { revealPointsFor } from '../../lib/scoring'
import type { Team } from '../../types/quiz'
import { PlayerHeader } from './PlayerHeader'
import { Waiting } from './Waiting'

/** «3 попытки» у игрока: поле ответа. Внутри ОДНОЙ фазы ответ можно менять (лимит max_edits тут не при чём — у механики своя цена ответа по фазе);
 *  ответ, принятый в прошлой фазе, в следующих фазах менять нельзя — форма недоступна до разбора (`revealFormState`, lib/reveal.ts).
 *  Источник «уже отвечали» — своя отправка (она ещё может лететь в очереди) ИЛИ строка в базе (переживает перезагрузку страницы). */
export function RevealPlayer({ team, gameState, round, roundLabel }: {
  team: Team; roundLabel: string
  round: LoadedRound
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const q = round.questions[gameState.question_index]
  const rv = revealForQuestion(gameState.melody?.rv, q?.id)
  const ref = `q-${q?.id}`
  const answers = useAnswers(gameState.game_id, gameState.round_number, 3000, team.id)
  const pending = useSyncExternalStore(subscribeQueue, () => hasPending(team.id, ref), () => false)
  // PlayerPage меняет key при смене вопроса. Если вкладку перезагрузили
  // без сети, восстанавливаем последнюю попытку из очереди этой команды.
  const [attempt, setAttempt] = useState(() => {
    const row = pendingAnswer(team.id, ref)
    return { text: row?.answer_text ?? null, phase: row?.stake ?? null, before: answers }
  })
  const [draft, setDraft] = useState(attempt.text ?? '')
  const { text: sent, phase: sentPhase } = attempt

  if (!q) return <Waiting team={team} message="СМОТРИ НА ЭКРАН" />

  if (!rv.phase) return (
    <div className="pl-root pl-calm">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        <div className="pl-notice acc">3 ПОПЫТКИ</div>
        <div className="pl-card"><div className="pl-card-body" style={{ textAlign: 'center' }}>
          <div className="pl-wait">Ждём начала</div>
        </div></div>
      </div>
    </div>
  )

  const mine = answers.find(a => a.team_id === team.id && a.question_ref === ref)
  // Триггер 0019 может пропустить запись без HTTP-ошибки. Подтверждаем
  // только прочитанный ответ. Если сервер сменил фазу, его номер важнее.
  const saved = mine?.answer_text.trim() || null
  const prevPhase = revealSentPhase(saved ? null : sentPhase, mine)
  const unconfirmed = !!sent && sent !== saved
  const checking = unconfirmed && answers === attempt.before
  const shownAnswer = saved ?? sent
  const warning = checking ? `Проверяем ответ: ${sent}`
    : unconfirmed ? `Ответ не подтверждён: ${sent}${saved ? '. На сервере: ' + saved : ''}` : null
  const form = revealFormState(rv.phase, prevPhase)

  const sameAttempt = draft.trim() === sent
  const retry = unconfirmed && sameAttempt && !pending && !checking
  const send = () => {
    void enqueueAnswer({
      team_id: team.id, game_id: gameState.game_id, question_ref: ref,
      round_number: gameState.round_number, answer_text: draft.trim(),
      stake: typeof rv.phase === 'number' ? rv.phase : null,
    })
    setAttempt({ text: draft.trim(), phase: typeof rv.phase === 'number' ? rv.phase : null, before: answers })
  }

  if (form === 'closed') {
    return (
      <div className="pl-root pl-calm">
        <PlayerHeader team={team} round={roundLabel} />
        <ConnectionDot />
        <div className="pl-list">
          <div className="pl-notice acc">3 ПОПЫТКИ · РАЗБОР</div>
          <div className="pl-card"><div className="pl-card-body">
            <AnswerStatus teamId={team.id} questionRef={ref}>{warning ?? `Ваш ответ: ${saved ?? '—'}`}</AnswerStatus>
          </div></div>
        </div>
      </div>
    )
  }

  if (form === 'locked') {
    return (
      <div className="pl-root pl-calm">
        <PlayerHeader team={team} round={roundLabel} />
        <ConnectionDot />
        <div className="pl-list">
          <div className="pl-notice acc">3 ПОПЫТКИ · ФАЗА {rv.phase}</div>
          <div className="pl-card"><div className="pl-card-body" data-testid="reveal-locked">
            <AnswerStatus teamId={team.id} questionRef={ref}>{warning ?? `Ответ принят в фазе ${prevPhase}: ${saved}`}</AnswerStatus>
            <div className="ed-hint">Менять ответ в следующих фазах нельзя — ждём разбор</div>
          </div></div>
        </div>
      </div>
    )
  }

  return (
    <div className="pl-root">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        <div className="pl-notice acc">3 ПОПЫТКИ · ФАЗА {rv.phase}</div>
        <div className="pl-card">
          <div className="pl-qlabel">ЗА ВЕРНЫЙ ОТВЕТ — {revealPointsFor(typeof rv.phase === 'number' ? rv.phase : null)} БАЛЛА</div>
          <div className="pl-card-body">
            <div className="pl-input-col">
              <input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Слово" />
              <button className="pl-send" disabled={!draft.trim() || (sameAttempt && !retry) || (!sent && draft.trim() === saved)}
                onClick={send}>{retry ? 'Повторить отправку' : shownAnswer ? 'Изменить ответ' : 'Отправить'}</button>
            </div>
            {shownAnswer && <AnswerStatus teamId={team.id} questionRef={ref}>{warning ?? `Отправлено: ${saved}`}</AnswerStatus>}
            <div className="ed-hint">Ответ можно менять, пока идёт эта фаза; в следующей фазе он будет закрыт</div>
          </div>
        </div>
      </div>
    </div>
  )
}
