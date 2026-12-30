import { useState } from 'react'
import { Hint, useHint } from '../../components/Hint'
import { SecretAnswer } from '../../components/SecretAnswer'
import type { useGameState } from '../../hooks/useGameState'
import { useTeams } from '../../hooks/useTeams'
import { runAction } from '../../lib/actionStatus'
import { blitzResults } from '../../lib/blitz'
import { useBlitz, saveBlitz, saveBlitzResults } from '../../lib/blitzApi'
import { afterBlitzFinished, blitzShownIds } from '../../lib/blitzPool'
import {
  initBlitz, showQuestion, answerCorrect, answerWrong, skip, pauseForCheck,
  resumeAfterCheck, finishNoQuestions, pickNext, remainingCount, currentTeam, toResults,
  MAX_ATTEMPTS, blitzAnswerVisible, type BlitzState,
} from '../../lib/blitzState'
import { hideQuestion, markPlayed } from '../../lib/editorApi'
import type { LoadedPack } from '../../lib/packLoader'
import { serverNow } from '../../lib/serverClock'
import { MainButton } from './Dock'

/** Пульт ведущего для блица.
 *
 *  Все действия идут через чистые переходы из blitzState: админка только
 *  вызывает их и сохраняет результат. Логику здесь не дублируем — иначе
 *  проектор и пульт разойдутся, как это уже было с маршрутом после раунда.
 *
 *  Вопрос показывается ведущим вручную, а не автоматически: ему нужно
 *  успеть прочитать вопрос вслух и убедиться, что команда готова. */
export function BlitzControls({ round, gameState, onFinished }: {
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  /** Обычная навигация «раунд закончен, идём дальше» — та же функция, что
   *  и у остальных механик (RoundView.endRound). Показывается ТОЛЬКО когда
   *  блиц действительно завершён (state.finished): пока он идёт, кнопка
   *  «дальше» тут не при чём, а тут же рядом есть другая — досрочный обрыв
   *  (см. ниже) — раньше обе стояли одновременно с одинаковым текстом. */
  onFinished: () => void
}) {
  const { state, setState, ready } = useBlitz(gameState.game_id, gameState.round_number)
  const teams = useTeams(gameState.game_id)
  const [busy, setBusy] = useState(false)
  // хук до ранних return — иначе React #310 (см. CLAUDE.md)
  const hint = useHint()

  const settings = round.settings as { teamSeconds?: number; timeoutPenalty?: number }
  const bank = round.questions.map(q => ({ id: q.id, hidden: q.hidden }))
  const cur = state?.current
  const q = cur ? round.questions.find(x => x.id === cur.questionId) : undefined
  const active = state ? currentTeam(state) : undefined
  const activeName = teams.find(t => t.id === active)?.name ?? '—'

  const push = async (next: BlitzState) => {
    setBusy(true)
    setState(next)                       // мгновенно в интерфейсе
    try {
      await runAction('ход блица', async () => {
        await saveBlitz(gameState.game_id, gameState.round_number, next, gameState.pause_ms)
        // Раунд закрылся — отправляем БАЛЛЫ за места в общий зачёт.
        // Очки живут в blitz_state, а общий подсчёт читает только answers,
        // поэтому итог кладём готовой строкой `q-blitz`.
        if (next.finished && !state?.finished) {
          // Одним upsert'ом через общую saveBlitzResults — здесь стояла
          // построчная запись через очередь ответов, которая на параллельных
          // вызовах теряет команды (см. HANDOFF §5 и коммент у функции).
          await saveBlitzResults(gameState.game_id, gameState.round_number,
            blitzResults(toResults(next), settings.timeoutPenalty ?? 10))
          // 9.80 (ревью): итог пишет тот, кто нажал — значит и банк блица
          // обновляет он же (досрочное «прервать» жмут именно здесь).
          // В фоне: ошибка банка не должна выглядеть как сбой хода блица.
          void afterBlitzFinished(round.id, blitzShownIds(state, next)).catch(err =>
            console.warn('банк блица: не обновился —', err instanceof Error ? err.message : err))
        }
      })
    } catch { /* runAction показывает отказ. «Дальше» повторно сверяет итог. */ }
    finally { setBusy(false) }
  }

  // ── Раунд ещё не начат: кубик выбирает первую команду ──
  if (!state) {
    return (
      <div className="adm-blitz">
        <div className="adm-dim">БЛИЦ · кубик выбирает, кто начинает…</div>
        {/* Кубик бросается САМ через 3 секунды на проекторе (BlitzScreen.tsx,
            эффект «1. Кубик бросается САМ»). Эта кнопка — не «начать», а «не
            ждать»: подпись «БРОСИТЬ КУБИК И НАЧАТЬ» выглядела так, будто без
            неё раунд не тронется, и ведущий жал её ровно тогда же, когда это
            делал проектор — два экрана писали состояние одновременно. */}
        <button className="adm-btn" disabled={busy || !ready}
          onClick={() => {
            // Блиц — игра по кругу: одной команде ходить не с кем.
            if (teams.length < 2) return hint.show(teams.length === 0
              ? 'Ни одной команды. Заведи их в блоке «КОМАНДЫ» или дай залу подключиться по QR.'
              : 'Для блица нужны минимум две команды: ход передаётся по кругу.')
            const order = [...teams].sort(() => Math.random() - 0.5).map(t => t.id)
            setBusy(true)
            void runAction('ход блица', () => saveBlitz(gameState.game_id, gameState.round_number,
              initBlitz(order, settings.teamSeconds ?? 60), gameState.pause_ms, true))
              .catch(() => { /* runAction */ }).finally(() => setBusy(false))
          }}>
          ПРОПУСТИТЬ БРОСОК
        </button>
        <div className="adm-dim">кубик бросится сам через 3 секунды</div>
        {teams.length < 2 && <div className="adm-dim">нужно минимум две команды</div>}
        <Hint text={hint.text} />
      </div>
    )
  }

  if (state.finished) {
    const rows = blitzResults(toResults(state), settings.timeoutPenalty ?? 10)
    return (
      <div className="adm-blitz">
        <div className="adm-dim">БЛИЦ ОКОНЧЕН</div>
        {state.timedOutTeam && (
          <div className="adm-bz-warn">
            время вышло у «{teams.find(t => t.id === state.timedOutTeam)?.name}» ·
            штраф {settings.timeoutPenalty ?? 10} очков
          </div>
        )}
        <table className="adm-dev-table">
          <thead><tr><th>команда</th><th>очки</th><th>место</th><th>баллы</th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.teamId}>
                <td>{teams.find(t => t.id === r.teamId)?.name ?? r.teamId}</td>
                <td>{r.points}</td>
                <td>{r.place}{r.shared ? '=' : ''}</td>
                <td>{r.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <MainButton className="adm-btn primary" disabled={busy} onClick={onFinished}>ДАЛЬШЕ →</MainButton>
      </div>
    )
  }

  const left = remainingCount(bank, state.used)

  return (
    <div className="adm-blitz">
      <div className="adm-dim">ХОД: {activeName} · в банке {left}</div>

      {/* Вопрос тоже выезжает сам, через 5 секунд после хода (NEXT_DELAY_MS
          на проекторе) — кнопка ускоряет ожидание, а не запускает раунд. */}
      {!cur && (
        <button className="adm-btn" disabled={busy || left === 0}
          onClick={() => {
            const next = pickNext(bank, state.used)
            if (!next) return void push(finishNoQuestions(state))
            // Отметка «отыгран» ставится в момент ПОКАЗА и переживает игру:
            // ведущий увидит её в редакторе и решит, убирать ли вопрос.
            void markPlayed(next.id, round.id).catch(() => {})
            void push(showQuestion(state, next.id, serverNow()))
          }}>
          {left === 0 ? 'ВОПРОСЫ КОНЧИЛИСЬ' : 'ПОКАЗАТЬ ВОПРОС СЕЙЧАС'}
        </button>
      )}
      {!cur && left > 0 && <div className="adm-dim">вопрос выедет сам через 5 секунд</div>}

      {cur && (
        <>
          {/* Верный ответ у ведущего перед глазами: он и решает спорные */}
          <div className="adm-bz-q">{q?.question_text}</div>
          <div className="adm-bz-answer">Верный ответ:{' '}
            <SecretAnswer revealed={blitzAnswerVisible(cur)} resetKey={`bz-${cur.questionId}`}>
              <b>{displayAnswerText(q)}</b></SecretAnswer></div>
          {/* Что реально прислала команда — раньше не показывалось вообще,
              хотя текст уже лежит в cur.lastAnswer: ведущий решал «верно/
              неверно» вслепую, глядя только на правильный ответ. */}
          <div className="adm-bz-answer" style={{color: cur.lastAnswer ? 'var(--fg)' : 'var(--muted)'}}>
            {cur.lastAnswer ? <>Ответ команды: <b>{cur.lastAnswer}</b></> : 'Ждём ответ команды'}
          </div>
          <div className="adm-dim">попытка {cur.attempts + 1} из {MAX_ATTEMPTS}</div>
          {/* Вердикт предустановлен автопроверкой — тем же результатом, что
              проектор уже посчитал сам (cur.verdict приходит из autocheck,
              см. BlitzScreen.tsx, «3. АВТОПРОВЕРКА»). Обе кнопки остаются
              живыми: нужно уметь поправить ложное «верно», а не только
              подтвердить его. */}
          <div className="adm-dev-row">
            <button className={`adm-grade ok${cur.verdict === 'ok' ? ' on' : ''}`} disabled={busy}
              onClick={() => void push(answerCorrect(state, serverNow()))}>✓ ВЕРНО</button>
            <button className={`adm-grade no${cur.verdict === 'no' ? ' on' : ''}`} disabled={busy}
              onClick={() => void push(answerWrong(state, serverNow()))}>✗ НЕВЕРНО</button>
          </div>
          <div className="adm-dev-row">
            <button className="adm-btn" disabled={busy}
              onClick={() => void push(skip(state, serverNow()))}>СКИП −1</button>
            <button className="adm-btn" disabled={busy}
              onClick={() => void push(pauseForCheck(state, serverNow()))}>⏸ ПАУЗА</button>
            <button className="adm-btn" disabled={busy}
              onClick={() => void push(resumeAfterCheck(state, serverNow()))}>▶ ДАЛЬШЕ</button>
          </div>
        </>
      )}

      {/* Раньше называлась так же, как соседняя кнопка «ЗАВЕРШИТЬ РАУНД» у
          других механик — а делает другое: не «идём дальше», а «оборвать
          блиц прямо сейчас, до истечения времени/вопросов». Разные подписи,
          чтобы не перепутать посреди раунда. */}
      <button className="adm-btn" disabled={busy}
        onClick={() => { if (confirm('Прервать блиц досрочно? Раунд закроется по текущим очкам.'))
          void push(finishNoQuestions(state)) }}>
        ⏹ ПРЕРВАТЬ БЛИЦ ДОСРОЧНО
      </button>

      <UsedQuestions round={round} used={state.used} />
    </div>
  )
}

/** Отыгранные вопросы с кнопкой «убрать навсегда».
 *
 *  Две пометки намеренно разные. «Сгорел» живёт в состоянии раунда и
 *  действует только эту игру — так вопросы не повторяются за вечер.
 *  «Убран навсегда» — это флаг hidden у самого вопроса, и ставит его
 *  ведущий руками. Система помечает, решает человек. */
function UsedQuestions({ round, used }: {
  round: LoadedPack['rounds'][number]; used: string[]
}) {
  const [open, setOpen] = useState(false)
  const [gone, setGone] = useState<string[]>([])
  const [pending, setPending] = useState(false)
  const hint = useHint()
  if (used.length === 0) return null
  const items = used
    .map(id => round.questions.find(q => q.id === id))
    .filter((q): q is NonNullable<typeof q> => !!q)

  return (
    <div className="adm-bz-used">
      <button className="adm-link" onClick={() => setOpen(o => !o)}>
        ОТЫГРАНО: {used.length}
      </button>
      <Hint text={hint.text} />
      {open && items.map(q => {
        const removed = gone.includes(q.id) || q.hidden
        return (
          <div key={q.id} className={`adm-bz-used-row${removed ? ' gone' : ''}`}>
            <span>{q.question_text.slice(0, 60)}</span>
            <button className="adm-btn" disabled={removed || pending}
              onClick={async () => {
                if (pending || !confirm('Убрать вопрос из банка навсегда?')) return
                setPending(true)
                try {
                  await hideQuestion(q.id, true, round.id)
                  setGone(g => [...g, q.id])
                } catch { hint.show('Не удалось убрать вопрос. Проверьте связь и расположение вопроса.') }
                finally { setPending(false) }
              }}>
              {removed ? 'убран' : 'убрать'}
            </button>
          </div>
        )
      })}
    </div>
  )
}

/** Текст верного ответа для пульта: у блица вопросы простые, но формат
 *  ответа общий для всего проекта. */
function displayAnswerText(q?: { answer: unknown }): string {
  const a = q?.answer as { display?: string | string[]; correct?: string; phrase?: string } | undefined
  if (!a) return '—'
  if (Array.isArray(a.display)) return a.display.join(' / ')
  return a.display ?? a.correct ?? a.phrase ?? '—'
}
