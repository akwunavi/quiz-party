import { useNow } from '../../hooks/useNow'
import { useGameState } from '../../hooks/useGameState'
import { metaLine, type LoadedPack } from '../../lib/packLoader'
import { reverseFailText } from '../../lib/wavReverse'
import { type Answer, type Team } from '../../types/quiz'
import { TeamName } from '../../components/TeamName'
import { SecretAnswer } from '../../components/SecretAnswer'
import { correctOf } from './correctOf'

// ── Шпаргалка ведущего по фазам (перенос QuestionTextOnly) ──
export function QuestionTextOnly({ round, gameState }: {
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const step = gameState.question_index
  const phase = gameState.phase
  if (phase === 'round_intro') return (
    <div className="adm-centered">
      <div className="adm-h1">{round.title_lines.join(' ')}</div>
      <div className="adm-dim">{metaLine(round)}</div>
      <div style={{ textAlign: 'left', maxWidth: 340, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {round.rules.map((r, i) => <div key={i} style={{ fontSize: 14, opacity: .8 }}>{i + 1}. {r}</div>)}
      </div>
    </div>
  )
  if (phase === 'answer_time') return (
    <div className="adm-centered"><div className="adm-h1 ok">ОЖИДАЮ ОТВЕТЫ</div></div>
  )
  if (phase === 'scoreboard') return (
    <div className="adm-centered"><div className="adm-h1">ТАБЛО</div>
      <div className="adm-dim">команды смотрят промежуточные результаты</div></div>
  )
  if (phase === 'break') return (
    <div className="adm-centered"><div className="adm-h1">ПЕРЕРЫВ</div>
      <div className="adm-dim">по кнопке ниже игра пойдёт дальше</div></div>
  )
  if (phase === 'question') {
    const q = round.questions[step]
    // Текст вопроса и ответ — с выравниванием по правому краю (запрошено
    // отдельно): картинку/медиа сюда сознательно не выводим, это шпаргалка
    // для чтения вслух, а не копия экрана зала.
    return (
      <div className="adm-qgame">
        <div className="adm-dim" style={{ textAlign: 'right' }}>ВОПРОС {step + 1} / {round.questions.length}</div>
        <div className="adm-qtext">{q?.question_text || '(без текста — только медиа на проекторе)'}</div>
        {q && <div className="adm-correct">Верный:{' '}
          <SecretAnswer revealed={!!gameState.reveal} resetKey={`q-${q.id}`}><b>{correctOf(q)}</b></SecretAnswer></div>}
        {q?.answer_note && <div className="adm-dim" style={{ textAlign: 'right' }}>
          <SecretAnswer revealed={!!gameState.reveal} resetKey={`n-${q.id}`}>{q.answer_note}</SecretAnswer></div>}
        {/* «Наоборот» (10.88): проектор пишет сюда итог разворота; не получилось — звук вопроса не играет вовсе */}
        {q?.media.reverse && (gameState.melody?.reverse?.qid === q.id && gameState.melody.reverse.state === 'failed'
          ? <div className="adm-audio-chip bad" role="status">⚠ «Наоборот»: звук вопроса НЕ играет — {reverseFailText(gameState.melody.reverse.reason)}. Читайте вопрос сами</div>
          : <div className="adm-audio-chip ok" role="status">↺ Звук вопроса играет задом наперёд</div>)}
      </div>
    )
  }
  return null
}

// ── «Ответили N из M» (перенос AnsweredIndicator) ──
export function AnsweredIndicator({ round, gameState, answers, teams }: {
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  answers: Answer[]; teams: Team[]
}) {
  const q = round.questions[gameState.question_index]
  const filled = [...teams].sort((x, y) => x.name.localeCompare(y.name)).map(t => ({
    team: t,
    done: answers.some(a => a.team_id === t.id && a.question_ref === `q-${q?.id}` && a.answer_text?.trim()),
  }))
  const doneCount = filled.filter(f => f.done).length
  return (
    <details className="remote-replies">
      <summary>Ответили <strong>{doneCount} / {teams.length}</strong></summary>
      <progress value={doneCount} max={Math.max(1,teams.length)} />
      <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
        {filled.map(({ team, done }) => (
          <span key={team.id} className={`adm-chip${done ? ' done' : ''}`}>
            {done ? '✓ ' : ''}<TeamName team={team} markClass="pl-team-icon" />
          </span>
        ))}
      </div>
    </details>
  )
}

/** «Время ответов» (8.62): голый счётчик секунд — те же startedAt/seconds,
 *  что и у стилизованного таймера на проекторе (lib/gameActions.ts:
 *  startAnswerTime пишет timer_started_at), просто без колец и подсветки —
 *  и по сколько вопросов раунда сдала каждая команда, не по одному вопросу
 *  за раз, как AnsweredIndicator: во «время ответов» отвечают на весь
 *  раунд сразу. */
export function AnswerTimeBoard({ round, gameState, answers, teams, showTally }: {
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  answers: Answer[]; teams: Team[]
  /** На бумаге команды пишут на бланк — в базе нет данных, кто сколько
   *  сдал, список был бы всегда «0 из N». */
  showTally: boolean
}) {
  const seconds = (round.settings as { answerTimeSeconds?: number }).answerTimeSeconds ?? 60
  const now = useNow(500)
  const startedAt = gameState.timer_started_at ? new Date(gameState.timer_started_at).getTime() : null
  const left = startedAt ? Math.max(0, Math.ceil(seconds - (now - startedAt) / 1000)) : seconds
  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')

  const refs = new Set(round.questions.filter(q => !q.hidden).map(q => `q-${q.id}`))
  const total = refs.size
  const tally = [...teams].sort((a, b) => a.name.localeCompare(b.name)).map(t => ({
    team: t,
    done: answers.filter(a => a.team_id === t.id && refs.has(a.question_ref) && a.answer_text?.trim()).length,
  }))

  return (
    <div style={{ textAlign: 'center', width: '100%' }}>
      <div className="adm-counter" style={{ fontSize: 40, color: left <= 10 ? '#ef4444' : undefined }}>
        {mm}:{ss}
      </div>
      <div className="adm-dim">до конца времени на ответы</div>
      {showTally && <details className="remote-replies"><summary>Команды · {teams.length}</summary><div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 14 }}>
        {tally.map(({ team, done }) => (
          <div key={team.id} style={{ display: 'flex', justifyContent: 'space-between',
            fontSize: 14, borderBottom: '1px solid #1c2740', paddingBottom: 6 }}>
            <span style={{ color: team.color }}><TeamName team={team} markClass="pl-team-icon" /></span>
            <span className="adm-dim">{done} / {total}</span>
          </div>
        ))}
      </div></details>}
    </div>
  )
}
