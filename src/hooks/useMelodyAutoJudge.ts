import { useEffect, useRef, useState } from 'react'
import type { Answer, GameState, MelodySettings } from '../types/quiz'
import { autoJudgeMelody, healMelodyWin, passMelody } from '../lib/melodyActions'
import { melodyBidSec } from '../lib/melody'
import {
  ADMIN_HEAL_DELAY_MS, ADMIN_JUDGE_DELAY_MS, ADMIN_MISS_PASS_MS, HEAL_DELAY_MS, MISS_PASS_MS,
  autoMissOf, currentJudge, judgeScopeOf, missWaitMs, planAutoJudge,
} from '../lib/melodyJudgeFlow'
import { serverNow } from '../lib/serverClock'

/** Автопроверка ответа на трек «Угадай мелодию» (10.114). Три эффекта, ОДНИ на проектор и пульт:
 *  1) ответ текущей команды судится `judgeMelody` и пишется `autoJudgeMelody` (CAS; `ok` → сразу `reveal`);
 *  2) явный промах: через MISS_PASS_MS ход уходит сам (`passMelody` с условием «вердикт всё ещё промах»);
 *  3) починка: на `reveal` у победителя нет `is_correct` (сеть упала между CAS и patchAnswer) — дописать.
 *  Проектор пишет сразу, пульт — запасной путь с задержкой: проектор может спать/быть свёрнут. Два экрана вместе не
 *  страшны — CAS + «такой вердикт уже есть» пропускает второго. Телефон не пишет НИКОГДА (триггер БД 0012 пускает только редактора).
 *  Свёрнутая вкладка молчит (`document.hidden`), вернулась — эффекты перепроверяются. Хуки — безусловно (React #310). */
export function useMelodyAutoJudge(o: {
  gameState: GameState
  settings: MelodySettings
  track: { correct: string; accept?: string[] } | undefined
  answers: Answer[]
  /** false в предпросмотре, на бумаге и при выключенной автопроверке */
  enabled: boolean
  who: 'projector' | 'admin'
}): void {
  const { gameState, settings, track, enabled, who } = o
  const answers = o.answers.filter(a => a.game_id === gameState.game_id && a.round_number === gameState.round_number)
  const m = gameState.melody ?? {}
  const turn = m.turn ?? 0
  const currentId = m.order?.[turn]
  const stageOk = m.stage === 'answering' || m.stage === 'passed'
  const ans = answers.find(a => a.question_ref === `q-mel-${m.key}` && a.team_id === currentId)
  const bids = answers.filter(a => a.question_ref === `q-mel-${m.key}-bid`)
  const scope = judgeScopeOf(gameState)
  const judge = currentJudge(m, scope)
  const text = ans?.answer_text?.trim() ?? ''

  const gsRef = useRef(gameState); gsRef.current = gameState
  const ansRef = useRef(ans); ansRef.current = ans
  const answersRef = useRef(answers); answersRef.current = answers
  const bidSecRef = useRef(0); bidSecRef.current = melodyBidSec(bids, m)
  const [vis, setVis] = useState(0)
  const [retry, setRetry] = useState(0)
  useEffect(() => {
    const on = () => setVis(v => v + 1)
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])

  const judgeDelay = who === 'admin' ? ADMIN_JUDGE_DELAY_MS : 0
  const passMs = who === 'admin' ? ADMIN_MISS_PASS_MS : MISS_PASS_MS
  const healDelay = who === 'admin' ? ADMIN_HEAL_DELAY_MS : HEAL_DELAY_MS
  const bump = () => setRetry(n => (n < 3 ? n + 1 : n))
  // счётчик повторов — на ОДИН ответ: сменился трек/ход/ответ — отсчёт заново (10.115)
  useEffect(() => { setRetry(0) }, [m.key, turn, ans?.id])

  // 1) вердикт по ответу
  useEffect(() => {
    const res = planAutoJudge({ enabled, m, ans, track, parts: settings.judgeParts, scope })
    if (!res || !ans || document.hidden) return
    const t = window.setTimeout(() => {
      const a = ansRef.current
      if (!a || a.id !== ans.id) return
      void autoJudgeMelody(gsRef.current, a, res, bidSecRef.current)
        .then(st => { if (st === 'conflict') window.setTimeout(bump, 1500) })
        .catch(() => { window.setTimeout(bump, 3000) })
    }, judgeDelay)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, stageOk, m.key, turn, currentId, !!judge, ans?.id, ans?.is_correct, text, ans?.accepted_at, vis, retry])

  // 2) явный промах → ход уходит сам
  const miss = autoMissOf(m, scope)
  useEffect(() => {
    if (!enabled || !stageOk || !miss || document.hidden) return
    const only = { key: miss.key, turn: miss.turn, team: miss.team }
    const t = window.setTimeout(() => {
      void passMelody(gsRef.current, ansRef.current, { onlyIfJudge: only }).catch(() => { /* ход уже ушёл — не ошибка */ })
    }, missWaitMs(miss.at, serverNow(), passMs))
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, stageOk, miss?.key, miss?.turn, miss?.team, miss?.at, vis])

  // 3) починка потерянного patchAnswer победителя
  const winRow = m.stage === 'reveal' ? answers.find(a => a.team_id === m.wonTeam && a.question_ref === `q-mel-${m.key}`) : undefined
  useEffect(() => {
    if (!enabled || m.stage !== 'reveal' || !m.wonTeam || !winRow || winRow.is_correct != null || document.hidden) return
    const t = window.setTimeout(() => {
      void healMelodyWin(gsRef.current, answersRef.current).catch(() => { /* повторится на следующем опросе */ })
    }, healDelay)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, m.stage, m.key, m.wonTeam, winRow?.id, winRow?.is_correct, vis])
}
