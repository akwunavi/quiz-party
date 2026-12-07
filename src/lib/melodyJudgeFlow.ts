// ═══ Автопроверка мелодии (10.114, этап Б3): чистые помощники без сети и часов ═══
// Запись — lib/melodyActions.ts (CAS), вердикт по тексту — lib/melodyJudge.ts. Здесь только то, что нужно
// ВСЕМ экранам одинаково: «какой вердикт сейчас у этого ответа», как обновить `judge`/`jlog`, сколько ждать.
import type { Answer, JudgeReason, JudgeVerdict, MelodyState } from '../types/quiz'
import { judgeAnswerLate, judgeMelody, type JudgeResult } from './melodyJudge'

export type JudgeEntry = NonNullable<MelodyState['judge']>

/** Явный промах: проектор показывает «НЕВЕРНО» столько, потом ход уходит сам (решение ведущего). */
export const MISS_PASS_MS = 3000
/** Пульт — запасной путь на случай, когда проектор спит/свёрнут: ждёт дольше проектора, CAS не даст записать дважды. */
export const ADMIN_JUDGE_DELAY_MS = 4000
export const ADMIN_MISS_PASS_MS = 6000
export const HEAL_DELAY_MS = 2500
export const ADMIN_HEAL_DELAY_MS = 5000

/** Раунд и игра экрана (10.118): вердикт из ДРУГОГО раунда/игры не считается своим — ключи треков `0-0` повторяются в каждом раунде,
 *  а мешок `melody` между раундами кнопкой пульта не чистится. */
export interface JudgeScope { round: number; game: string }
export const judgeScopeOf = (gs: { round_number: number; game_id: string }): JudgeScope => ({ round: gs.round_number, game: gs.game_id })

/** Вердикт относится к ЭТОЙ паре «трек · ход · команда». Текст не сравниваем: судится только первый увиденный ответ,
 *  смена текста после вердикта вердикт не отменяет (бэклог про триггер 0012). */
export function judgeMatches(j: MelodyState['judge'], key: string | undefined, turn: number, team: string | undefined,
  scope?: JudgeScope): j is JudgeEntry {
  if (!j || !key || !team || j.key !== key || j.turn !== turn || j.team !== team) return false
  // с `scope` вердикт без раунда/игры (старая запись) тоже чужой
  return !scope || (j.round === scope.round && j.game === scope.game)
}

/** Вердикт по текущему ответу (или null — ещё не судили / вердикт чужой). */
export function currentJudge(m: MelodyState, scope?: JudgeScope): JudgeEntry | null {
  const team = m.order?.[m.turn ?? 0]
  return judgeMatches(m.judge, m.key, m.turn ?? 0, team, scope) ? m.judge! : null
}

/** Явный промах без вмешательства ведущего: на проекторе — «НЕВЕРНО», через MISS_PASS_MS ход уходит сам. */
export function autoMissOf(m: MelodyState, scope?: JudgeScope): JudgeEntry | null {
  const j = currentJudge(m, scope)
  return j && j.verdict === 'miss' && j.by !== 'host' ? j : null
}

/** Положить вердикт в мешок: `judge` + строка в журнале `jlog[ключ трека]` (одна на команду — свежая заменяет). */
export function withJudge(cur: MelodyState, e: JudgeEntry): MelodyState {
  const log = cur.jlog ?? {}
  const rows = (log[e.key] ?? []).filter(r => r.team !== e.team)
  return {
    ...cur, judge: e,
    jlog: { ...log, [e.key]: [...rows, { team: e.team, text: e.text, verdict: e.verdict, by: e.by ?? 'auto', round: e.round, game: e.game }] },
  }
}

/** Ведущий сам поставил вердикт (✓ / ✗): если по этому ответу уже был вердикт автомата — перезаписать его вердиктом ведущего.
 *  Вердикта нет (автопроверка выключена) — мешок не трогаем, журнал не заводим. */
export function withHostJudge(cur: MelodyState, verdict: JudgeVerdict, scope?: JudgeScope): MelodyState {
  const j = currentJudge(cur, scope)
  if (!j) return cur
  return withJudge(cur, { ...j, verdict, by: 'host' })
}

/** Записи журнала трека. С `scope` (раунд и игра экрана, 10.115) — только строки ЭТОГО раунда: после «ЗАВЕРШИТЬ РАУНД» старые
 *  строки не показываются и не цепляются к одноимённому треку нового раунда (ключи `0-0` повторяются). Строка без раунда/игры
 *  (старая запись) в журнал с `scope` не попадает. */
export function jlogOf(m: MelodyState, key: string, scope?: { round: number; game: string }) {
  const rows = m.jlog?.[key] ?? []
  return scope ? rows.filter(r => r.round === scope.round && r.game === scope.game) : rows
}

/** Слова для пульта, без цитаты правильного ответа. */
export function judgeStatusText(j: { verdict: JudgeVerdict; reason?: JudgeReason }): string {
  if (j.verdict === 'ok') return 'верно'
  if (j.verdict === 'maybe') return 'на проверке'
  return 'промах'
}

export const JUDGE_VERDICT_MARK: Record<JudgeVerdict, string> = { ok: '✓', maybe: '?', miss: '✗' }

/** Секунды ставки команды из строки `q-mel-<ключ>-bid` (когда лота нет — правила ставок выключены). */
export function bidSecFromAnswers(answers: Answer[], key: string, team: string): number {
  return Number(answers.find(a => a.team_id === team && a.question_ref === `q-mel-${key}-bid`)?.answer_text) || 0
}

/** Сколько ещё ждать до автопередачи хода после промаха (мс от серверного «сейчас»). */
export function missWaitMs(at: string, nowMs: number, passMs: number): number {
  const t = Date.parse(at)
  const left = (Number.isFinite(t) ? t : nowMs) + passMs - nowMs
  return Math.min(passMs, Math.max(0, left))
}

/** Что должна судить автопроверка СЕЙЧАС (или `null` — нечего): стадия приёма ответа, ответ текущей команды, ещё без вердикта и
 *  без оценки ведущего, не пустой, не опоздавший (серверный `accepted_at` позже окна; нет `accepted_at` — не наказываем).
 *  Единая точка для проектора и пульта (хук `useMelodyAutoJudge`) и для тестов. */
export function planAutoJudge(o: {
  enabled: boolean; m: MelodyState; ans: Answer | undefined
  track: { correct: string; accept?: string[] } | undefined; parts?: 'any' | 'all'; scope?: JudgeScope
}): JudgeResult | null {
  const { m, ans, track } = o
  const turn = m.turn ?? 0
  const team = m.order?.[turn]
  if (!o.enabled || !track || !m.key || !team || (m.stage !== 'answering' && m.stage !== 'passed')) return null
  if (judgeMatches(m.judge, m.key, turn, team, o.scope)) return null
  if (!ans || ans.team_id !== team || ans.is_correct != null || !ans.answer_text?.trim()) return null
  if (judgeAnswerLate(ans.accepted_at, m.deadline)) return null
  return judgeMelody(ans.answer_text, track, { parts: o.parts })
}
