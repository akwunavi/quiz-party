import { useEffect, useRef, useState } from 'react'
import type { Answer, DuelSettings, GameState } from '../types/quiz'
import { duelActiveTeam, duelOf, duelRowRef } from '../lib/duel'
import { duelNeedsHeal } from '../lib/duelAdmin'
import { duelScopeOf, autoJudgeDuel, healDuelWin, passDuel } from '../lib/duelActions'
import { currentDuelJudge, planDuelJudge, DUEL_MISS_PASS_MS } from '../lib/duelJudgeFlow'
import { ADMIN_HEAL_DELAY_MS, ADMIN_JUDGE_DELAY_MS, ADMIN_MISS_PASS_MS, HEAL_DELAY_MS, missWaitMs } from '../lib/melodyJudgeFlow'
import { serverNow } from '../lib/serverClock'

/** Автопроверка ответа в «Дуэли мелодий» — ОДНА на проектор и пульт (как `useMelodyAutoJudge`):
 *  1) ответ отвечающей команды судится `judgeMelody`, запись — `autoJudgeDuel` (CAS; `ok` → очки сразу);
 *  2) явный промах: через паузу ход уходит сам (`passDuel` с условием «вердикт всё ещё промах»);
 *  3) починка: вердикт в состоянии есть, а в строке ответа нет — дописать (`healDuelWin`).
 *  Проектор пишет сразу, пульт — запасным путём с задержкой (проектор может спать). Два экрана вместе безопасны: CAS и «такой
 *  вердикт уже есть». Телефон не пишет никогда. Хуки безусловны (React #310): условия — внутри эффектов. */
export function useDuelAutoJudge(o: {
  gameState: GameState
  settings: DuelSettings
  track: { correct: string; accept?: string[] } | undefined
  answers: Answer[]
  /** false на бумаге и при выключенной автопроверке */
  enabled: boolean
  /** предпросмотр редактора (подставное состояние): не пишет вообще ничего, в т.ч. починку (этап 6) */
  readOnly?: boolean
  who: 'projector' | 'admin'
}): void {
  const { gameState, settings, track, answers, enabled, who, readOnly } = o
  const scope = duelScopeOf(gameState)
  const d = duelOf(gameState.melody, scope)
  const stageOk = d?.stage === 'answering' || d?.stage === 'answering2'
  const team = d ? duelActiveTeam(d) : null
  const ans = d && team ? answers.find(a => a.team_id === team && a.question_ref === duelRowRef(gameState.round_number, d.track)) : undefined
  const judge = d ? currentDuelJudge(d, scope) : null
  const text = ans?.answer_text?.trim() ?? ''

  const gsRef = useRef(gameState); gsRef.current = gameState
  const ansRef = useRef(ans); ansRef.current = ans
  const answersRef = useRef(answers); answersRef.current = answers
  const [vis, setVis] = useState(0)
  const [retry, setRetry] = useState(0)
  useEffect(() => {
    const on = () => setVis(v => v + 1)
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])

  const judgeDelay = who === 'admin' ? ADMIN_JUDGE_DELAY_MS : 0
  const passMs = who === 'admin' ? ADMIN_MISS_PASS_MS : DUEL_MISS_PASS_MS
  const healDelay = who === 'admin' ? ADMIN_HEAL_DELAY_MS : HEAL_DELAY_MS
  const bump = () => setRetry(n => (n < 3 ? n + 1 : n))
  // счётчик повторов — на ОДИН ответ: сменился трек/ход/ответ — отсчёт заново
  useEffect(() => { setRetry(0) }, [d?.track, d?.turn, ans?.id])

  // 1) вердикт по ответу
  useEffect(() => {
    if (!d) return
    const res = planDuelJudge({ enabled, d, ans, track, parts: settings.judgeParts, scope })
    if (!res || !ans || document.hidden) return
    const t = window.setTimeout(() => {
      const a = ansRef.current
      if (!a || a.id !== ans.id) return
      void autoJudgeDuel(gsRef.current, a, res)
        .then(st => { if (st === 'conflict') window.setTimeout(bump, 1500) })
        .catch(() => { window.setTimeout(bump, 3000) })
    }, judgeDelay)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, stageOk, d?.track, d?.turn, team, !!judge, ans?.id, ans?.is_correct, text, ans?.accepted_at, vis, retry])

  // 2) явный промах → ход уходит сам
  const miss = enabled && stageOk && judge && judge.verdict === 'miss' && judge.by !== 'host' ? judge : null
  useEffect(() => {
    if (!miss || document.hidden) return
    const only = { track: miss.track, turn: miss.turn, team: miss.team }
    const t = window.setTimeout(() => {
      void passDuel(gsRef.current, ansRef.current, { onlyIfJudge: only }).catch(() => { /* ход уже ушёл — не ошибка */ })
    }, missWaitMs(miss.at, serverNow(), passMs))
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [miss?.track, miss?.turn, miss?.team, miss?.at, vis])

  // 3) починка потерянного patchAnswer
  const needHeal = duelNeedsHeal(gameState, answers)
  useEffect(() => {
    if (readOnly || !needHeal || document.hidden) return
    const t = window.setTimeout(() => {
      void healDuelWin(gsRef.current, answersRef.current).catch(() => { /* повторится на следующем опросе */ })
    }, healDelay)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needHeal, d?.done.length, vis])
}
