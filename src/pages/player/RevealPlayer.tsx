import { AnswerStatus } from './AnswerStatus'
import { useEffect, useState } from 'react'
import { ConnectionDot } from '../../components/ConnectionDot'
import { useAnswers } from '../../hooks/useAnswers'
import type { useGameState } from '../../hooks/useGameState'
import { enqueueAnswer } from '../../lib/answerQueue'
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
  const [draft, setDraft] = useState('')
  const [sent, setSent] = useState<string | null>(null)
  const [sentPhase, setSentPhase] = useState<number | null>(null)
  const answers = useAnswers(gameState.game_id, gameState.round_number, 3000)
  // смена вопроса — сбрасываем черновик, иначе останется ответ на прошлый
  // (та же ловушка уже чинили в JeopardyPlayer)
  useEffect(() => { setDraft(''); setSent(null); setSentPhase(null) }, [q?.id])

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

  const mine = answers.find(a => a.team_id === team.id && a.question_ref === `q-${q.id}`)
  const prevPhase = revealSentPhase(sentPhase, mine)
  const shownAnswer = sent ?? (mine?.answer_text.trim() ? mine.answer_text : null)
  const form = revealFormState(rv.phase, prevPhase)

  const send = () => {
    void enqueueAnswer({
      team_id: team.id, game_id: gameState.game_id, question_ref: `q-${q.id}`,
      round_number: gameState.round_number, answer_text: draft.trim(),
      stake: typeof rv.phase === 'number' ? rv.phase : null,
    })
    setSent(draft.trim())
    setSentPhase(typeof rv.phase === 'number' ? rv.phase : null)
  }

  if (form === 'closed') {
    return (
      <div className="pl-root pl-calm">
        <PlayerHeader team={team} round={roundLabel} />
        <ConnectionDot />
        <div className="pl-list">
          <div className="pl-notice acc">3 ПОПЫТКИ · РАЗБОР</div>
          <div className="pl-card"><div className="pl-card-body">
            <div className="pl-sent">Ваш ответ: {shownAnswer ?? '—'}</div>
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
            <AnswerStatus teamId={team.id} questionRef={`q-${q.id}`}>Ответ принят в фазе {prevPhase}: {shownAnswer ?? '—'}</AnswerStatus>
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
              <button className="pl-send" disabled={!draft.trim() || draft.trim() === shownAnswer}
                onClick={send}>{shownAnswer ? 'Изменить ответ' : 'Отправить'}</button>
            </div>
            {shownAnswer && <AnswerStatus teamId={team.id} questionRef={`q-${q.id}`}>Отправлено: {shownAnswer}</AnswerStatus>}
            <div className="ed-hint">Ответ можно менять, пока идёт эта фаза; в следующей фазе он будет закрыт</div>
          </div>
        </div>
      </div>
    </div>
  )
}
