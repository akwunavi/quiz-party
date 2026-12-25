import { SecretAnswer } from '../../components/SecretAnswer'
import { useAnswers } from '../../hooks/useAnswers'
import type { useGameState } from '../../hooks/useGameState'
import { useNow } from '../../hooks/useNow'
import { useTeams } from '../../hooks/useTeams'
import { runAction } from '../../lib/actionStatus'
import { gotoQuestion } from '../../lib/gameActions'
import { navFrom, quietStale } from '../../lib/navGuard'
import type { LoadedPack } from '../../lib/packLoader'
import { revealForQuestion, revealNext, revealShouldShorten } from '../../lib/reveal'
import { saveReveal } from '../../lib/revealActions'
import { revealPointsFor } from '../../lib/scoring'
import { room } from '../../lib/transport'
import type { Answer, MelodyState, RevealSettings } from '../../types/quiz'
import { MainButton } from './Dock'

/** Пульт «3 попытки» (9.45) — фаза/таймер/ответы команд + ручные оценки.
 *
 *  Переходы фаз — общие с проектором (lib/reveal.ts + revealActions.ts):
 *  здесь фаза двигается ТОЛЬКО кнопкой, автоперехода по таймеру нет —
 *  он есть на проекторе (RevealRound.tsx), и если бы оба экрана дёргали
 *  переход одновременно, фаза могла бы перепрыгнуть через одну. */
export function RevealControls({ pack, round, gameState, isLast, onFinish }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  isLast: boolean
  onFinish: () => void
}) {
  const s = round.settings as RevealSettings
  const teams = useTeams(gameState.game_id)
  const answers = useAnswers(gameState.game_id, gameState.round_number)
  const q = round.questions[gameState.question_index]
  const bag: MelodyState = gameState.melody ?? {}
  const rv = revealForQuestion(bag.rv, q?.id)
  const rows = q ? answers.filter(a => a.question_ref === `q-${q.id}`) : []
  // хуки — все до ранних return (React #310, см. CLAUDE.md)
  const now = useNow(250)

  const grade = (a: Answer, correct: boolean) =>
    void runAction('оценка ответа', () => room.patchAnswer(a.id, { is_correct: correct }, { expected: a })).catch(quietStale)

  if (!q) return <div className="adm-dim">В этом раунде нет вопросов</div>

  if (rv.phase === 'review') {
    return (
      <div className="adm-blitz">
        <div className="adm-dim">РАЗБОР ОТВЕТА</div>
        <div className="adm-correct">
          <SecretAnswer revealed resetKey={`rv-${q.id}`}>{q.answer.mode === 'crossword_word' ? q.answer.word : '—'}</SecretAnswer></div>
        {rows.map(a => {
          const team = teams.find(t => t.id === a.team_id)
          return (
            <div key={a.id} className="adm-tile-row">
              <span style={{ color: team?.color, fontWeight: 700 }}>{team?.name ?? '—'}</span>
              <span className="adm-tile-ans">{a.answer_text || '—'} · фаза {a.stake ?? '—'}</span>
              <button className={`adm-grade ok${a.is_correct === true ? ' on' : ''}`}
                onClick={() => grade(a, true)}>✓</button>
              <button className={`adm-grade no${a.is_correct === false ? ' on' : ''}`}
                onClick={() => grade(a, false)}>✗</button>
            </div>
          )
        })}
        <div className="adm-row-btns">
          {isLast
            ? <MainButton className="adm-btn primary" onClick={onFinish}>ЗАВЕРШИТЬ РАУНД →</MainButton>
            : <MainButton className="adm-btn primary"
                onClick={() => void runAction('следующий вопрос', () => gotoQuestion(gameState.question_index + 1, navFrom(gameState)))}>
                ДАЛЬШЕ →</MainButton>}
        </div>
      </div>
    )
  }

  const phase = rv.phase ?? 1
  const left = rv.startedAt && rv.phaseSec
    ? Math.max(0, Math.ceil(rv.phaseSec - (now - new Date(rv.startedAt).getTime()) / 1000))
    : null
  const nextLabel = phase === 3 ? 'К РАЗБОРУ →' : 'СЛЕДУЮЩАЯ ФАЗА →'

  return (
    <div className="adm-blitz">
      <div className="adm-dim">ФАЗА {phase} · {left === null ? 'ожидание таймера' : `осталось ${left} сек`} · {revealPointsFor(phase)} балла</div>
      {rows.length === 0 && <div className="adm-dim">ответов пока нет</div>}
      {rows.map(a => {
        const team = teams.find(t => t.id === a.team_id)
        return (
          <div key={a.id} className="adm-tally">
            <span style={{ color: team?.color }}>{team?.name ?? '—'}</span>
            <span className="adm-dim">ответила · фаза {a.stake ?? '—'}</span>
          </div>
        )
      })}
      <div className="adm-row-btns">
        <MainButton className="adm-btn primary" onClick={() => {
          const shorten = revealShouldShorten(phase, pack.settings?.play_mode === 'paper', teams, rows)
          void runAction('следующая фаза', () => saveReveal(gameState, revealNext(rv, s, shorten))).catch(quietStale)
        }}>{nextLabel}</MainButton>
      </div>
    </div>
  )
}
