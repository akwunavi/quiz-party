import { markTiming, useLiveTiming } from '../../hooks/useLiveTiming'
import { ClosingNotice } from './ClosingNotice'
import { AnswerStatus } from './AnswerStatus'
import { useState, useSyncExternalStore } from 'react'
import { ConnectionDot } from '../../components/ConnectionDot'
import { useAnswers } from '../../hooks/useAnswers'
import type { useGameState } from '../../hooks/useGameState'
import { enqueueAnswer, deliveryState, lastReceipt, pendingAnswer, subscribeQueue } from '../../lib/answerQueue'
import type { LoadedRound } from '../../lib/packLoader'
import { useLiveWindow } from '../../hooks/useLiveWindow'
import { windowState } from '../../lib/liveWindow'
import { playerNow } from '../../lib/playerClock'
import { revealDeadline, revealSwitchAt, revealForQuestion, revealFormState, revealSentPhase } from '../../lib/reveal'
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
  const end = revealDeadline(rv)
  const ended = useLiveWindow(0, end, 'reveal') === 'closed'
  const ref = `q-${q?.id}`
  const answers = useAnswers(gameState.game_id, gameState.round_number, 3000, team.id)
  const delivery = useSyncExternalStore(subscribeQueue, () => deliveryState(team.id, ref), () => 'idle')
  const ack = useSyncExternalStore(subscribeQueue, () => lastReceipt(team.id, ref), () => undefined)
  const pending = delivery === 'pending'
  // PlayerPage меняет key при смене вопроса. Если вкладку перезагрузили
  // без сети, восстанавливаем последнюю попытку из очереди этой команды.
  const [attempt, setAttempt] = useState(() => {
    const row = pendingAnswer(team.id, ref)
    return { text: row?.answer_text ?? null, phase: row?.stake ?? null, before: answers }
  })
  const [edit, setDraft] = useState<string | null>(null)
  const { text: sent, phase: sentPhase } = attempt

  const mine = answers.find(a => a.game_id === gameState.game_id && a.round_number === gameState.round_number && a.team_id === team.id && a.question_ref === ref)
  // Триггер 0019 может пропустить запись без HTTP-ошибки. Подтверждаем
  // только прочитанный ответ. Если сервер сменил фазу, его номер важнее.
  // Сверка очереди может завершиться раньше следующего опроса формы.
  const source = mine ?? (ack?.receiptKind === 'reveal' && ack.game_id === gameState.game_id
    && ack.round_number === gameState.round_number && ack.answer_text === sent
    ? { answer_text: ack.answer_text, stake: ack.stake ?? null } : undefined)
  const saved = source?.answer_text.trim() || null
  const prevPhase = revealSentPhase(saved || delivery === 'unconfirmed' ? null : sentPhase, source)
  const unconfirmed = !!sent && sent !== saved
  const checking = unconfirmed && delivery !== 'unconfirmed' && answers === attempt.before
  const rejected = delivery === 'unconfirmed' || delivery === 'expired'
  const shownAnswer = rejected ? saved ?? sent : sent ?? saved
  const draft = edit ?? shownAnswer ?? ''
  const receipt = shownAnswer && <AnswerStatus teamId={team.id} questionRef={ref}
    text={shownAnswer} confirmed={shownAnswer === saved} />
  const form = revealFormState(rv.phase, prevPhase)

  useLiveTiming('reveal', form === 'open' ? end : 0, ended ? 'closed' : 'open',
    mine?.stake === rv.phase ? mine?.accepted_at ?? mine?.updated_at : undefined)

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

  const points = revealPointsFor(typeof rv.phase === 'number' ? rv.phase : null)
  const sameAttempt = draft.trim() === sent
  const retry = unconfirmed && sameAttempt && !pending && !checking
  const send = () => {
    if (windowState(playerNow(), 0, end) !== 'open') return
    markTiming('reveal', 'tap', end)
    void enqueueAnswer({
      receiptKind: 'reveal',
      ...(rv.phase === 3 && end ? { expiresAt: revealSwitchAt(rv) } : {}),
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
          {rv.phase === 'review' && saved && shownAnswer === saved && mine?.is_correct != null &&
            <strong role="status" style={{ color: mine.is_correct ? 'var(--ok)' : 'var(--danger)' }}>
              {mine.is_correct ? 'Верно' : 'Неверно'}
            </strong>}
          <div className="pl-card"><div className="pl-card-body">
            <div>Ваш ответ · {shownAnswer ?? '—'} {receipt}</div>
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
            <div>Ваш ответ · {shownAnswer ?? '—'} {receipt}</div>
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
          <div className="pl-qlabel">ЗА ВЕРНЫЙ ОТВЕТ — {String(points).replace('.', ',')} {points === 1 ? 'БАЛЛ' : 'БАЛЛА'}</div>
          <div className="pl-card-body">
            {!!end && <ClosingNotice end={end} answered={!!saved || pending} />}
            <div className="pl-input-col">
              <input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Слово" />
              <button className="pl-send" disabled={ended || !draft.trim() || (sameAttempt && !retry) || (!sent && draft.trim() === saved)}
                onClick={send}>{ended ? 'Приём закрыт' : retry ? 'Повторить отправку' : shownAnswer ? 'Изменить ответ' : 'Отправить'}</button>
            </div>
            {draft.trim() === shownAnswer && receipt}
            <div className="ed-hint">{ended ? (rv.phase === 3 ? 'Ждём разбор' : 'Ждём следующую попытку') : 'Ответ можно менять до конца этой фазы'}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
