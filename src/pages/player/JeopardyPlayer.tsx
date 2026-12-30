import { useAnswers } from '../../hooks/useAnswers'
import { AnswerStatus } from './AnswerStatus'
import { useEffect, useState } from 'react'
import { ConnectionDot } from '../../components/ConnectionDot'
import type { useGameState } from '../../hooks/useGameState'
import { enqueueAnswer } from '../../lib/answerQueue'
import { activeJeopardyTile, jeopardyRef, jpLocate } from '../../lib/jeopardyRef'
import type { LoadedPack } from '../../lib/packLoader'
import type { Team, JeopardyTheme } from '../../types/quiz'
import { PlayerHeader } from './PlayerHeader'

/** Своя игра у игрока: ведущий открывает плитку — команда пишет ответ.
 *  Ответ уходит с меткой плитки, которую ведущий видит в модалке по скорости. */
export function JeopardyPlayer({ team, gameState, roundLabel, round }: {
  team: Team; roundLabel: string
  round?: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const [edit, setDraft] = useState<string | null>(null)
  const [submitted, setSent] = useState<string | null>(null)
  // Пустой таймер, чужой номер или отсутствующая в пакете плитка —
  // то же ожидание, что на пульте и проекторе.
  const themes = (round?.settings as { themes?: JeopardyTheme[] })?.themes ?? []
  const flat = activeJeopardyTile(gameState)
  const at = flat == null ? null : jpLocate(themes, flat)
  const open = at != null
  const sheet = useAnswers(open ? gameState.game_id : null, gameState.round_number, 3000, team.id)
  const ref = jeopardyRef(gameState.round_number, gameState.question_index)
  const saved = sheet.find(a => a.game_id === gameState.game_id && a.team_id === team.id &&
    a.round_number === gameState.round_number && a.question_ref === ref)?.answer_text
  const sent = submitted ?? saved
  const revealed = !!gameState.melody?.jp?.answer
  const draft = revealed ? (sent ?? '') : (edit ?? sent ?? '')
  const value = at?.tile.value
  useEffect(() => { setDraft(null); setSent(null) }, [gameState.game_id, team.id, ref, open])

  if (!open) return (
    <div className="pl-root pl-calm">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        <div className="pl-notice acc">СВОЯ ИГРА</div>
        <div className="pl-card">
          <div className="pl-card-body" style={{ textAlign: 'center' }}>
            <div className="pl-wait">Ждём, пока ведущий откроет плитку</div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="pl-root">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        <div className="pl-notice acc">СВОЯ ИГРА · СЛУШАЙ ТРЕК НА ЭКРАНЕ</div>
        <div className="pl-card">
          <div className="pl-qlabel">
            ОТВЕТ НА ПЛИТКУ{value != null && <b className="pl-tile-value">{value}</b>}
          </div>
          <div className="pl-card-body">
            <div className="pl-input-col">
              <input value={draft} readOnly={revealed} onChange={e => setDraft(e.target.value)} placeholder="Ответ" />
              <button className="pl-send" disabled={revealed || !draft.trim() || draft.trim() === sent} onClick={() => {
                if (revealed) return
                void enqueueAnswer({
                  team_id: team.id, game_id: gameState.game_id,
                  // ключ с номером раунда: два раунда «Своей игры» в одном
                  // паке иначе перетирали ответы друг друга (см. lib/jeopardyRef.ts)
                  question_ref: ref,
                  round_number: gameState.round_number, answer_text: draft.trim(),
                })
                setSent(draft.trim())
              }}>{sent ? 'Изменить ответ' : 'Отправить'}</button>
            </div>
            {sent && draft.trim() === sent && <AnswerStatus teamId={team.id} questionRef={ref} confirmed={saved === sent} text={sent} />}
            <div className="ed-hint">Кто ответит быстрее — тот выше в списке у ведущего</div>
          </div>
        </div>
      </div>
    </div>
  )
}
