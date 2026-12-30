import { MainButton } from './Dock'
import { useEffect, useState } from 'react'
import { useGameState } from '../../hooks/useGameState'
import { type LoadedPack } from '../../lib/packLoader'
import { revealAnswer, gotoAnswers, startAnswerTime, setPhase } from '../../lib/gameActions'
import { runAction, runHostAction } from '../../lib/actionStatus'
import { afterRoundPlan } from '../../lib/afterRound'
import { autocheck } from '../../lib/autocheck'
import { quietStale, screenFrom } from '../../lib/navGuard'
import { type Answer, type Team } from '../../types/quiz'
import { TeamName } from '../../components/TeamName'
import { SecretAnswer } from '../../components/SecretAnswer'
import { useHideAnswers } from '../../hooks/useHideAnswers'
import { correctOf } from './correctOf'

// ── Проверка ответов (перенос AdminAnswersView) ──
export function AnswersView({ pack, round, gameState, answers, teams, onGrade }: {
  pack: LoadedPack
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  answers: Answer[]; teams: Team[]
  onGrade: (a: Answer, correct: boolean) => Promise<void>
}) {
  const step = gameState.question_index
  const questions = round.questions.filter(q => !q.hidden)
  const total = questions.length
  const q = questions[step]
  const [ungraded,setUngraded]=useState(false)
  const rows = answers.filter(a => a.question_ref === `q-${q?.id}`)
  const exit = afterRoundPlan(pack, gameState)
  const [hideOn] = useHideAnswers()
  const paperMode = pack.settings?.play_mode === 'paper'
  const recapOn = !!(round.settings as { recap_before_answers?: boolean }).recap_before_answers

  // Запасное автораскрытие. Основной таймер (3 с) — на проекторе (ShowAnswers); если его вкладка спит/скрыта, ответ
  // раньше не раскрывался вообще. Пульт ведущего дублирует его с запасом (6 с): запись идёт с `from`, а уже
  // достигнутое состояние navGuard не пишет повторно — двойного раскрытия и повторных анимаций нет.
  const revealed = gameState.reveal
  useEffect(() => {
    if (revealed || !q) return
    const from = screenFrom(gameState)
    const t = setTimeout(() => { void revealAnswer(from).catch(quietStale) }, 6000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealed, step, gameState.round_number, gameState.game_id, gameState.pause_ms, q?.id])

  return (
    <div className="adm-answers">
      <div className="adm-answers-head">
        <div className="adm-brand">ОТВЕТЫ КОМАНД</div>
        <div className="adm-dim">ВОПРОС {step + 1} / {total}</div>
      </div>
      {q && <div className="adm-correct">Верный:{' '}
        <SecretAnswer revealed={!!gameState.reveal} resetKey={`a-${q.id}`}><b>{correctOf(q)}</b></SecretAnswer></div>}

      {/* На бумаге команды пишут на бланк, а не в телефон — ответов в базе
          на КАЖДЫЙ вопрос физически нет, только итоговый балл за раунд
          (см. «Команды → Внести баллы»). Обычное «ответов нет» тут читалось
          бы как сбой, а не как норма для этого режима. */}
      {rows.length === 0 && (
        <div className="adm-empty">{paperMode
          ? 'команды пишут на бланк — сверки по ответам здесь нет'
          : 'ответов нет'}</div>
      )}
      {rows.length>0&&<button className="adm-btn" aria-pressed={ungraded} onClick={()=>setUngraded(!ungraded)}>
        {ungraded?'Все ответы':'Без оценки'} · {ungraded?rows.length:rows.filter(a=>a.is_correct==null).length}
      </button>}
      {rows.filter(a=>!ungraded||a.is_correct==null).map(a => {
        const team = teams.find(t => t.id === a.team_id)
        // Пока ведущий не оценил сам — подсказка автопроверки, тем же
        // приёмом, что уже красит разбор ответов на проекторе для зала
        // (a.is_correct ?? autocheck(...), см. HostScreen.tsx:ShowAnswers).
        // Нажатие любой из кнопок — это уже РЕШЕНИЕ ведущего, а не догадка.
        const hint = a.is_correct == null && q && !(hideOn && !gameState.reveal) ? autocheck(q.answer, a.answer_text) : null
        return (
          <div key={a.id} className="adm-answer" style={{
            borderLeft: `4px solid ${a.is_correct === true ? '#22c55e' : a.is_correct === false ? '#ef4444' : (team?.color ?? '#333')}`,
          }}>
            <div className="adm-answer-top">
              <span style={{ color: team?.color, fontWeight: 700 }}>
                <TeamName team={team} markClass="pl-team-icon" /></span>
              <span className="adm-answer-text">{a.answer_text || '—'}
                {a.stake != null && <span className="acc"> · ст.{a.stake}</span>}</span>
            </div>
            {hint != null && <div className="adm-dim">Подсказка · {hint ? 'верно' : 'неверно'}</div>}
            <div style={{ display: 'flex', gap: 8 }}>
              <button aria-pressed={a.is_correct === true} className={`adm-grade ok${a.is_correct === true ? ' on' : ''}`}
                onClick={() => {if(a.is_correct==null||a.is_correct===true||confirm('Изменить уже выставленную оценку?'))void onGrade(a, true).catch(quietStale)}}>✓ ВЕРНО</button>
              <button aria-pressed={a.is_correct === false} className={`adm-grade no${a.is_correct === false ? ' on' : ''}`}
                onClick={() => {if(a.is_correct==null||a.is_correct===false||confirm('Изменить уже выставленную оценку?'))void onGrade(a, false).catch(quietStale)}}>✗ НЕВЕРНО</button>
            </div>
          </div>
        )
      })}

      <div className="adm-answers-nav">
        {/* На первом вопросе разбора «Назад» раньше просто гас — вернуться
            во «время ответов» или к повтору вопросов было некуда, хотя
            маршрут туда есть (см. RoundView.goBack). */}
        <button className="adm-btn" onClick={() => {
          // 9.78: только если разбор всё ещё на этом вопросе (lib/navGuard.ts)
          const from = screenFrom(gameState)
          if (step > 0) { runHostAction('предыдущий ответ', () => gotoAnswers(step - 1, true, from)); return }
          if (recapOn) runHostAction('назад к повтору вопросов', () => setPhase('recap', from))
          else runHostAction('назад ко времени ответов', () => startAnswerTime(from))
        }}>← НАЗАД</button>
        {/* Пока ответ не раскрыт, главное действие — раскрыть его (раньше кнопки на пульте не было вовсе:
            раскрытие зависело от авто-таймера на проекторе). Повторное нажатие безопасно: патч уже достигнутого
            состояния ничего не пишет (navGuard.targetReached), анимации не перезапускаются. */}
        {!gameState.reveal ? (
          <MainButton className="adm-btn primary" onClick={() => runHostAction('показ ответа', () => revealAnswer(screenFrom(gameState)))}>
            ПОКАЗАТЬ ОТВЕТ</MainButton>
        ) : (
        <MainButton className="adm-btn primary" onClick={() => {
          if (step < total - 1) {
            runHostAction('следующий ответ', () => gotoAnswers(step + 1, false, screenFrom(gameState))); return
          }
          void runAction(exit.label, exit.run).catch(quietStale)
        }}>{step < total - 1 ? 'СЛЕД. ВОПРОС →' : exit.button.toUpperCase()}</MainButton>
        )}
      </div>
    </div>
  )
}
