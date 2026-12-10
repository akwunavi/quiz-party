import { useEffect, useRef, useState } from 'react'
import type { Answer, GameState } from '../types/quiz'
import { mazeMoveRef, mazeOf, mazeResultsStale, type MazeCfg } from '../lib/maze'
import { mazeScopeOf, autoJudgeMaze, healMazeResults, passMaze, type MazeCtx } from '../lib/mazeActions'
import { currentMazeJudge, planMazeJudge, MAZE_MISS_PASS_MS } from '../lib/mazeJudgeFlow'
import { ADMIN_HEAL_DELAY_MS, ADMIN_JUDGE_DELAY_MS, ADMIN_MISS_PASS_MS, HEAL_DELAY_MS, missWaitMs } from '../lib/melodyJudgeFlow'
import { serverNow } from '../lib/serverClock'

/** Автопроверка ответа в «Лабиринте» — ОДНА на проектор и пульт (копия `useDuelAutoJudge`, 10.136):
 *  1) ответ ходящей команды судится `judgeMelody`, запись — `autoJudgeMaze` (CAS; `ok` → вердикт сразу);
 *  2) явный промах: через паузу ход уходит сам (`passMaze` с условием «вердикт всё ещё промах»);
 *  3) починка итогов: раунд `done`, а строк-итогов нет или очки в них не те (`healMazeResults`).
 *  Проектор пишет сразу, пульт — запасным путём с задержкой. Два экрана вместе безопасны: CAS и «такой вердикт уже есть».
 *  Телефон не пишет никогда. Хуки безусловны (React #310): условия — внутри эффектов. */
export function useMazeAutoJudge(o: {
  gameState: GameState
  cfg: MazeCfg
  ctx: MazeCtx
  track: { correct: string; accept?: string[] } | undefined
  answers: Answer[]
  /** false на бумаге и при выключенной автопроверке */
  enabled: boolean
  /** предпросмотр редактора: не пишет вообще ничего, в т.ч. починку */
  readOnly?: boolean
  who: 'projector' | 'admin'
}): void {
  const { gameState, cfg, ctx, track, answers, enabled, who, readOnly } = o
  const scope = mazeScopeOf(gameState)
  const d = mazeOf(gameState.melody, scope)
  const stageOk = d?.stage === 'answering'
  const team = d?.cur?.team ?? null
  const ans = d && team && d.cur ? answers.find(a => a.team_id === team && a.question_ref === mazeMoveRef(gameState.round_number, d.cur!.turn)) : undefined
  const judge = d ? currentMazeJudge(d, scope) : null
  const text = ans?.answer_text?.trim() ?? ''

  const gsRef = useRef(gameState); gsRef.current = gameState
  const ansRef = useRef(ans); ansRef.current = ans
  const answersRef = useRef(answers); answersRef.current = answers
  const ctxRef = useRef(ctx); ctxRef.current = ctx
  const [vis, setVis] = useState(0)
  const [retry, setRetry] = useState(0)
  useEffect(() => {
    const on = () => setVis(v => v + 1)
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])

  const judgeDelay = who === 'admin' ? ADMIN_JUDGE_DELAY_MS : 0
  const passMs = who === 'admin' ? ADMIN_MISS_PASS_MS : MAZE_MISS_PASS_MS
  const healDelay = who === 'admin' ? ADMIN_HEAL_DELAY_MS : HEAL_DELAY_MS
  const bump = () => setRetry(n => (n < 3 ? n + 1 : n))
  // счётчик повторов — на ОДИН ответ: сменился ход/ответ — отсчёт заново
  useEffect(() => { setRetry(0) }, [d?.cur?.turn, ans?.id])

  // 1) вердикт по ответу
  useEffect(() => {
    if (readOnly || !d) return
    const res = planMazeJudge({ enabled, d, ans, track, parts: cfg.judgeParts, scope })
    if (!res || !ans || document.hidden) return
    const t = window.setTimeout(() => {
      const a = ansRef.current
      if (!a || a.id !== ans.id) return
      void autoJudgeMaze(gsRef.current, a, res, ctxRef.current)
        .then(st => { if (st === 'conflict') window.setTimeout(bump, 1500) })
        .catch(() => { window.setTimeout(bump, 3000) })
    }, judgeDelay)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, stageOk, d?.cur?.turn, team, !!judge, ans?.id, ans?.is_correct, text, ans?.accepted_at, vis, retry])

  // 2) явный промах → ход уходит сам
  const miss = !readOnly && enabled && stageOk && judge && judge.verdict === 'miss' && judge.by !== 'host' ? judge : null
  useEffect(() => {
    if (!miss || document.hidden) return
    const only = { track: miss.track, turn: miss.turn, team: miss.team }
    const t = window.setTimeout(() => {
      void passMaze(gsRef.current, ansRef.current, ctxRef.current, { onlyIfJudge: only }).catch(() => { /* ход уже ушёл — не ошибка */ })
    }, missWaitMs(miss.at, serverNow(), passMs))
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [miss?.track, miss?.turn, miss?.team, miss?.at, vis])

  // 3) починка итогов
  // Сбой записи сам эффект не перезапускает (`needHeal` остаётся true) — поэтому счётчик `healTry`: до 6 повторов с нарастающей паузой.
  const needHeal = !!d && d.stage === 'done' && mazeResultsStale(d, answers, gameState.round_number, cfg)
  const [healTry, setHealTry] = useState(0)
  useEffect(() => { if (!needHeal) setHealTry(0) }, [needHeal])
  useEffect(() => {
    if (readOnly || !needHeal || document.hidden) return
    const t = window.setTimeout(() => {
      void healMazeResults(gsRef.current, answersRef.current, ctxRef.current)
        .catch(() => { setHealTry(n => (n < 6 ? n + 1 : n)) })
    }, healDelay + healTry * 3000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needHeal, vis, healTry])
}
