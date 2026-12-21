import type { CSSProperties } from 'react'
import { SecretAnswer } from '../../components/SecretAnswer'
import { duelAnswerTime } from '../../lib/duelAdmin'
import { judgeReasonText } from '../../lib/melodyJudge'
import { ADMIN_MISS_PASS_MS, judgeStatusText, missWaitMs } from '../../lib/melodyJudgeFlow'
import type { Answer, DuelJudge, MazeJudge } from '../../types/quiz'

interface Props {
  round: 'duel' | 'maze'
  resetKey: string
  paper: boolean
  answering: boolean
  name?: string
  color: string
  answer?: Answer | null
  correct: string
  deadline?: string
  seconds: number
  left: { left: number; frac: number }
  now: number
  autoJudge: boolean
  judge: DuelJudge | MazeJudge | null
  grade: (correct: boolean) => void
}

function judgeText(judge: Props['judge'], now: number) {
  if (!judge) return 'проверяем…'
  const status = judgeStatusText(judge)
  if (judge.verdict === 'miss') {
    const seconds = Math.ceil(missWaitMs(judge.at, now, ADMIN_MISS_PASS_MS) / 1000)
    return `${status} · ход уйдёт не позже чем через ${seconds} с`
  }
  return judge.verdict === 'maybe' ? `${status} · ${judgeReasonText(judge)}` : status
}

/** Во время прослушивания показываем только строку команды. Ключ ответа
 * и кнопки оценки доступны после перехода к приёму ответов. */
export function RoundAnswer({
  round, resetKey, paper, answering, name = '—', color, answer, correct,
  deadline, seconds, left, now, autoJudge, judge, grade,
}: Props) {
  const prefix = round === 'duel' ? 'dla' : 'mza'
  const text = answer?.answer_text?.trim()
  const took = duelAnswerTime(answer ?? undefined, deadline, seconds)
  const review = autoJudge && judge?.verdict === 'maybe'
  const tone = !judge || review ? 'wait' : judge.verdict === 'ok' ? 'ok' : 'bad'
  return <>
    <div className={`${prefix}-ans${answering ? ' on' : ''}`} style={{ '--c': color } as CSSProperties} data-testid={`${round}-answer`}>
      <div className={`${prefix}-cap`}>{paper ? `Отвечает ${name} · вслух` : `Ответ ${name} · виден только вам`}</div>
      {!paper && <div className={`${prefix}-ans-t`}>{text ? `«${text}»` : '—'}</div>}
      {answering && <>
        <div className={`${prefix}-tbar`} style={{ '--w': `${Math.round(left.frac * 100)}%` } as CSSProperties}><i /></div>
        <div className={`${prefix}-sm`}>осталось {left.left} из {seconds} с{took != null && <> · ответили за {String(took).replace('.', ',')} с</>}</div>
        {autoJudge && answer?.answer_text && answer.is_correct == null && (
          <div className={`${prefix}-judge ${tone}`} role="status" data-testid={`${round}-judge`}>
            Автопроверка: {judgeText(judge, now)}
          </div>
        )}
        <div className={`${prefix}-key`}>Верный:{' '}
          <SecretAnswer force={review} revealed={false} resetKey={resetKey}>
            <b>{correct || '—'}</b>
          </SecretAnswer>
        </div>
      </>}
    </div>
    {answering && <div className={`${prefix}-row ${prefix}-verdict`}>
      <button type="button" className={`${prefix}-yes`} data-testid={`${round}-yes`} onClick={() => grade(true)}>
        {review ? '✓ Засчитать' : '✓ Верно'}
      </button>
      <button type="button" className={`${prefix}-no`} data-testid={`${round}-no`} onClick={() => grade(false)}>✗ Нет</button>
    </div>}
  </>
}
