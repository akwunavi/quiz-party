import { exactScreen } from '../../lib/navGuard'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Hint, useHint } from '../../components/Hint'
import { TeamName } from '../../components/TeamName'
import { useAnswers } from '../../hooks/useAnswers'
import type { useGameState } from '../../hooks/useGameState'
import { runHostAction } from '../../lib/actionStatus'
import { chooseFinale, finaleGoto, setFinaleAuto } from '../../lib/finaleActions'
import {
  clampStep, finaleFrom, finaleMode, finaleSettings, finaleSnapshot, nextStepLabel, raceRunning, type FinalePlan,
} from '../../lib/finalePlan'
import { getRoomId } from '../../lib/room'
import { isLocalMode } from '../../lib/transport/mode'
import { supabase } from '../../lib/supabase'
import { recordFinal, resetGame } from '../../lib/gameActions'
import type { LoadedPack } from '../../lib/packLoader'
import { teamAnswerCounts } from '../../lib/stakesPenalty'
import type { Team } from '../../types/quiz'
import { MainButton } from './Dock'
import { ResultsPanel } from './ResultsPanel'

function HistoryStatus({ game, pack }: { game: string; pack: string }) {
  const [status, setStatus] = useState<'checking' | 'failed' | 'saving' | 'saved'>('checking')
  const roomId = getRoomId()
  useEffect(() => {
    let alive = true
    // Дать завершиться запросу ведущего. При просмотре на другом пульте только чтение.
    const timer = setTimeout(async () => {
      try {
        const { data, error } = await supabase.from('pack_plays').select('game_id')
          .eq('pack_id', pack).eq('game_id', game).maybeSingle()
        if (alive) setStatus(!error && data?.game_id === game ? 'saved' : 'failed')
      } catch { if (alive) setStatus('failed') }
    }, 1500)
    return () => { alive = false; clearTimeout(timer) }
  }, [game, pack])
  if (status === 'saved' || status === 'checking') return null
  return <div className="adm-box" role="status">
    Запись игры в историю не подтверждена
    <button className="adm-btn" disabled={status === 'saving'} onClick={async () => {
      setStatus('saving')
      try { await recordFinal(roomId, game, pack); setStatus('saved') }
      catch { setStatus('failed') }
    }}>{status === 'saving' ? 'Сохраняем…' : 'Повторить сохранение'}</button>
  </div>
}

// ── Финал ──
export function FinalePanel({ pack, gameId, teams, gameState }: {
  pack: LoadedPack | null; gameId: string; teams: Team[]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']> | null
}) {
  const answers = useAnswers(gameId)
  const mode = gameState ? finaleMode(gameState) : 'secret'
  const bar = mode === 'bar'
  const step = gameState?.question_index ?? 0
  const snapshot = useMemo(() => pack ? finaleSnapshot(pack, teams, answers, mode) : null,
    [pack, teams, answers, mode])
  const scoredRounds = snapshot?.scored.length ?? 0
  const places = snapshot?.places ?? []
  return (
    <div className="adm-pad">
      <div className="adm-h1">ФИНАЛ</div>
      {!isLocalMode() && gameState?.pack_id && <HistoryStatus key={gameId + gameState.pack_id}
        game={gameId} pack={gameState.pack_id} />}
      <div className="adm-dim">Команд: {teams.length} · ответов: {answers.length}</div>
      {pack && <div className="adm-dim">Пакет: {pack.name}</div>}

      {pack && gameState && <>
        <div className="adm-box">
          <div className="adm-dim">СЦЕНАРИЙ</div>
          {(['secret', 'show', 'bar'] as const).map(key =>
            <button type="button" key={key} className={`adm-btn${mode === key ? ' primary' : ''}`}
              aria-pressed={mode === key} disabled={mode === key}
              onClick={() => {if(confirm('Начать другой сценарий финала с первого шага?'))runHostAction('сценарий финала', () => chooseFinale(gameState, key))}}>
              {{ secret: 'ТАЙНЫЙ ПОБЕДИТЕЛЬ', show: 'ШОУ (АВТО)', bar: 'НАГРАЖДЕНИЕ (БАР)' }[key]}
            </button>)}
          <div className="adm-dim">Другой сценарий начнётся с первого шага.</div>
        </div>
        {snapshot?.plan
          ? <SecretFinaleControls plan={snapshot.plan} gameState={gameState} />
          : <div className="adm-box">
            <div className="adm-dim">
              {bar ? `Награждение · шаг ${Math.min(step + 1, places.length + 1)} из ${places.length + 1}`
                : `Авто: ${scoredRounds} слайдов по 3 сек → победитель (10 сек) → общая таблица.`}
            </div>
            <div className="adm-two">
              <button className="adm-btn" disabled={step <= 0}
                onClick={() => runHostAction('шаг финала', () => finaleGoto(finaleFrom(gameState), step - 1))}>← НАЗАД</button>
              <MainButton className="adm-btn primary" disabled={step >= (bar ? places.length : scoredRounds + 1)}
                onClick={() => runHostAction('шаг финала', () => finaleGoto(finaleFrom(gameState), step + 1))}>
                {bar ? (step < places.length - 1 ? 'СЛЕДУЮЩИЙ ПОБЕДИТЕЛЬ →' : 'ПОКАЗАТЬ ТАБЛИЦУ →') : 'ДАЛЬШЕ →'}
              </MainButton>
            </div>
          </div>}
      </>}

      {/* Команды (8.62) — таблица результатов/коррекция/оценки были видны
          на любой фазе игры и до этой правки, финал не исключение. */}
      {pack && gameState && <ResultsPanel pack={pack} gameState={gameState} teams={teams} />}

      {/* Кнопка очистки ОДНА на всю админку — она в лобби, где и нужна
          перед игрой. Здесь был её дубль с тем же действием: две кнопки
          с одинаковым смыслом только путали. */}
      {/* Почему у команды столько баллов — видно здесь, а не «на глаз».
          Главная причина нулей: ответ есть, но ведущий не нажал верно/неверно. */}
      <details className="adm-why">
        <summary>Почему такие баллы?</summary>
        {teams.map(t => {
          const { total, graded, pending } = teamAnswerCounts(answers, t.id)
          return (
            <div key={t.id} className="adm-why-row">
              <span style={{ color: t.color }}><TeamName team={t} markClass="pl-team-icon" /></span>
              <span className="adm-dim">
                ответов {total} · оценено {graded}
                {pending > 0 && ` · НЕ ОЦЕНЕНО ${pending}`}
              </span>
            </div>
          )
        })}
        <div className="adm-dim">Неоценённые ответы баллов не приносят.</div>
      </details>

      <button className="adm-link danger" onClick={() => {
        if (confirm('Начать новую игру?\n\nКоманды и ответы сохранятся в базе. '
          + 'История прошлых игр останется доступна.')) runHostAction('новая игра', () => resetGame(gameId, gameState ? exactScreen(gameState) : undefined))
      }}>⟲ НОВАЯ ИГРА</button>
    </div>
  )
}

// ── Тайный победитель с раскрытием закрытых раундов (10.84, HANDOFF §3gm): шаг — question_index, флаг «автоматически» — melody.fin.auto ──
function SecretFinaleControls({ plan, gameState }: {
  plan: FinalePlan
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const hint = useHint()
  const armed = useRef(0)
  const step = clampStep(plan, gameState.question_index)
  const last = plan.steps.length - 1
  const label = nextStepLabel(plan, step)
  const auto = !!finaleSettings(gameState)?.auto
  const from = finaleFrom(gameState)   // сырой question_index из базы, не подрезанный step (ревью 10.88)
  // пульт не знает, доиграла ли гонка на проекторе: первое нажатие объясняет, второе (за 6 с) пропускает
  const racing = raceRunning(plan, step, false)
  return (
    <div className="adm-box">
      <div className="adm-dim">РАСКРЫТИЕ ИТОГОВ · ШАГ {step + 1} ИЗ {last + 1}</div>
      <div className="adm-dim">
        {plan.hasReveal
          ? `Открытых раундов: ${plan.openRounds.length}, закрытых: ${plan.closedRounds.length}. Сначала гонка открытых раундов (сама), потом команды раскрываются от последнего места по открытому счёту к первому.`
          : 'Закрытых раундов нет (после последнего табло ничего не сыграно): гонка по раундам и таблица.'}
      </div>
      <div className="adm-two">
        <button className="adm-btn"
          onClick={() => {
            if (step <= 0) { hint.show('Это начало финала — назад некуда.'); return }
            runHostAction('шаг финала', () => finaleGoto(from, step - 1))
          }}>← НАЗАД</button>
        <MainButton className="adm-btn primary"
          onClick={() => {
            if (!label) { hint.show('Это последний шаг — таблица уже на экране.'); return }
            if (racing && Date.now() - armed.current > 6000) {
              armed.current = Date.now()
              hint.show('Идёт гонка открытых раундов — она переключится сама. Нажми ещё раз, чтобы пропустить, или «Закончить сразу» — до таблицы.'); return
            }
            runHostAction('шаг финала', () => finaleGoto(from, step + 1))
          }}>{label ?? 'ТАБЛИЦА НА ЭКРАНЕ'}</MainButton>
      </div>
      <button className="adm-btn" onClick={() => {
        if (step >= last) { hint.show('Таблица уже на экране.'); return }
        if (confirm('Пропустить анимацию и сразу показать итоговую таблицу?'))
          runHostAction('шаг финала', () => finaleGoto({ ...from, question_index: undefined }, last))
      }}>⏭ ЗАКОНЧИТЬ СРАЗУ</button>
      <label className="adm-check">
        <input type="checkbox" checked={auto}
          onChange={e => runHostAction('автораскрытие', () => setFinaleAuto(gameState, e.target.checked))} />
        Автоматическое раскрытие
      </label>
      <label>Пауза раскрытия
        <select value={finaleSettings(gameState)?.gapSec ?? 15} onChange={e=>{
          const seconds=Number(e.target.value)
          runHostAction('интервал раскрытия',()=>setFinaleAuto(gameState,auto,seconds))
        }}>{Array.from({length:60},(_,i)=><option key={i} value={i+1}>{i+1} с</option>)}</select>
      </label>
      <div className="adm-dim">
        {auto ? 'Следующая команда раскроется автоматически. Кнопка выше позволяет не ждать.'
          : 'Каждую следующую команду раскрываешь ты: нажми кнопку здесь или на проекторе. Анимация одной команды идёт сама.'}
      </div>
      <Hint text={hint.text} />
    </div>
  )
}
