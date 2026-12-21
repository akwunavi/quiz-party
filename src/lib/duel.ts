// ═══ «Дуэль мелодий»: переходы состояния `melody.duel` (10.125, HANDOFF §3hd). Чистая логика: без сети и часов ═══
// Время (deadline, серверное «сейчас»), жребий (`rng`) и точка старта отрывка приходят снаружи. Каждый переход
// принимает свежее состояние и возвращает НОВОЕ или null — «нечего писать» (не та стадия, не тот ход, повтор).
// Так повторный клик/дубль таймера на втором экране не откатывает и не задваивает эффект (CLAUDE.md §5, мешок `melody`).
// Запись в базу (CAS через `updateMelodyBag`) — этап 2; здесь только расчёт.
//
// Ход матча: idle/result → topic (объявлена тема) → bidding (торг) → listen (играет победитель торга, `win.sec` с)
//   → answering (его ответ; верно — result, 2 очка; неверно/«Пас» — listen2) → listen2 (вторая слушает с ТОЙ ЖЕ точки)
//   → answering2 (верно — 1 очко) → result. Остальные команды тройки очков не получают и не играют.
import type { Answer, DuelBid, DuelMatch, DuelResult, DuelSettings, DuelState, MelodyState } from '../types/quiz'
import { DUEL_MAX_BID, duelBidTurn, duelOutcome, placeBid, placePass } from './duelAuction'
import { planCircle, rankByScore } from './duelSchedule'

export interface DuelScope { round: number; game: string }
export const DUEL_FIRST_POINTS = 2
export const DUEL_SECOND_POINTS = 1
export const DUEL_SECOND_LISTEN_SEC = 10
/** Время на ответ: по умолчанию и минимум (успеть набрать на телефоне), с. */
export const DUEL_ANSWER_SEC = 20

/** Привязка к раунду и игре: мешок между раундами не чистится, ключи повторяются (HANDOFF §3gv, 10.115). Старая/чужая запись — null. */
export function duelOf(m: MelodyState | undefined | null, scope: DuelScope): DuelState | null {
  const d = m?.duel
  if (!d || d.round !== scope.round || d.game !== scope.game) return null
  return d
}

/** Настройки раунда с переопределением на игре (`DuelState.over`, пульт на стадии темы): время на ответ и режим торга. `paper` (игра
 *  `play_mode: paper`, этап 7) — торг ВСЕГДА вслух, что бы ни лежало в раунде/`over`. */
export const duelSettingsOf = (s: unknown, over?: DuelState['over'], paper = false): Required<Pick<DuelSettings, 'secondListenSec' | 'maxBidSec' | 'circles' | 'answerSec'>> & DuelSettings => {
  const x = { ...((s ?? {}) as DuelSettings), ...(over?.answerSec != null ? { answerSec: over.answerSec } : {}),
    ...(over?.bidMode ? { bidMode: over.bidMode } : {}), ...(paper ? { bidMode: 'voice' as const } : {}) }   // paper: телефонов нет — торг только вслух
  const num = (v: unknown, def: number, lo: number, hi: number) => {
    const n = Number(v)
    return Number.isFinite(n) && n > 0 ? Math.min(hi, Math.max(lo, Math.round(n))) : def
  }
  return { ...x, secondListenSec: num(x.secondListenSec, DUEL_SECOND_LISTEN_SEC, 1, 60),
    maxBidSec: num(x.maxBidSec, DUEL_MAX_BID, 1, 30), circles: num(x.circles, 1, 1, 20),
    answerSec: num(x.answerSec, DUEL_ANSWER_SEC, DUEL_ANSWER_SEC, 300) }
}

/** Матч, который идёт сейчас (или null, если расписание кончилось). */
export function duelMatchOf(d: DuelState): DuelMatch | null {
  return d.schedule[d.circle]?.[d.match] ?? null
}

/** Ключ строки ответа для подсчёта: `q-duel-<раунд>-<трек>` (HANDOFF §3hd). */
export const duelRowRef = (round: number, track: number) => `q-duel-${round}-${track}`

/** Свежее состояние: стадия idle, первый круг уже спланирован (по баллам на начало раунда). */
export function newDuel(
  scope: DuelScope, teams: string[], startScores: Record<string, number>, circles: number, rng: () => number,
): DuelState {
  const ranked = rankByScore(teams, startScores)
  return {
    round: scope.round, game: scope.game, startScores: { ...startScores }, pts: Object.fromEntries(teams.map(t => [t, 0])),
    circles: Math.max(1, Math.floor(circles) || 1), schedule: [planCircle(ranked, [], startScores, rng)],
    circle: 0, match: 0, track: -1, stage: 'idle', bids: [], done: [],
  }
}

/** idle/result → topic следующего матча. Круг кончился — планируется следующий (по очкам раунда); круги кончились — `done`. */
export function duelNext(d: DuelState, rng: () => number, tracks?: number): DuelState | null {
  if (d.stage !== 'idle' && d.stage !== 'result') return null
  // трек с номером следующего матча в раунде есть? Нет (мало треков / пустой раунд) — дуэль кончается, а не зависает на отрывке (10.132)
  if (tracks != null && d.track + 1 >= tracks) return duelEnd(d)
  let { circle, match } = d
  let schedule = d.schedule
  if (d.stage === 'result') {
    match += 1
    if (match >= (schedule[circle]?.length ?? 0)) {
      circle += 1; match = 0
      if (circle >= d.circles) return { ...d, circle, match, stage: 'done', bids: [], win: undefined, order: undefined, turn: undefined, deadline: undefined, judge: undefined }
      if (!schedule[circle]) {
        const teams = Object.keys(d.pts)
        const next = planCircle(rankByScore(teams, d.pts), schedule, d.startScores, rng)
        if (next.length === 0) return { ...d, circle, match: 0, stage: 'done' }
        schedule = [...schedule, next]
      }
    }
  }
  if (!schedule[circle]?.[match]) return null
  return { ...d, schedule, circle, match, track: d.track + 1, stage: 'topic', bids: [], win: undefined, order: undefined,
    turn: undefined, startSec: undefined, deadline: undefined, judge: undefined, voided: undefined }
}

/** Аварийное завершение дуэли (кнопка пульта в любой стадии): очки уже сыгранных матчей остаются, идущий матч не засчитывается. */
export function duelEnd(d: DuelState): DuelState | null {
  if (d.stage === 'done') return null
  return { ...d, stage: 'done', bids: [], win: undefined, order: undefined, turn: undefined, startSec: undefined, deadline: undefined, judge: undefined }
}

/** topic → bidding. */
export function duelOpenBids(d: DuelState): DuelState | null {
  return d.stage === 'topic' ? { ...d, stage: 'bidding', bids: [] } : null
}

function afterBid(d: DuelState, bids: DuelBid[], m: DuelMatch): DuelState {
  const out = duelOutcome(m.teams, bids)
  if (!out) return { ...d, bids }
  return { ...d, bids, stage: 'listen', snippet: undefined, win: { team: out.winner, sec: out.sec }, order: out.order, turn: 0, judge: undefined }
}

/** Ставка команды (в её ход). Итог торга сам переводит матч в `listen`. */
export function duelBid(d: DuelState, team: string, sec: number, max = DUEL_MAX_BID): DuelState | null {
  const m = duelMatchOf(d)
  if (d.stage !== 'bidding' || !m) return null
  const bids = placeBid(m.teams, d.bids, team, sec, max)
  return bids ? afterBid(d, bids, m) : null
}

/** «Пас» команды (в её ход, не раньше первой ставки). */
export function duelPass(d: DuelState, team: string): DuelState | null {
  const m = duelMatchOf(d)
  if (d.stage !== 'bidding' || !m) return null
  const bids = placePass(m.teams, d.bids, team)
  return bids ? afterBid(d, bids, m) : null
}

/** «Закрыть торг»: ведущему не нужно ждать пасов — оставшиеся команды пасуют по очереди хода (после первой ставки), торг
 *  заканчивается тем, кто держит наименьшую ставку; места позади — в порядке пасов. null — нечего писать (не торг / ставок ещё нет). */
export function duelCloseBids(d: DuelState): DuelState | null {
  let cur: DuelState = d
  for (let i = 0; i < 8 && cur.stage === 'bidding'; i++) {
    const team = duelTurnTeam(cur)
    const next = team ? duelPass(cur, team) : null
    if (!next) break
    cur = next
  }
  return cur !== d && cur.stage !== 'bidding' ? cur : null
}

/** Настройки на игре (до торга: стадии `idle`/`topic`): время на ответ (минимум и шаг — как в `duelSettingsOf`) и режим торга.
 *  Ничего не изменилось — null. */
export function duelSetOver(d: DuelState, patch: NonNullable<DuelState['over']>): DuelState | null {
  if (d.stage !== 'idle' && d.stage !== 'topic') return null
  const next: NonNullable<DuelState['over']> = { ...d.over }
  if (patch.answerSec != null && Number.isFinite(patch.answerSec)) next.answerSec = Math.min(300, Math.max(DUEL_ANSWER_SEC, Math.round(patch.answerSec)))
  if (patch.bidMode === 'voice' || patch.bidMode === 'phones') next.bidMode = patch.bidMode
  if (next.answerSec === d.over?.answerSec && next.bidMode === d.over?.bidMode) return null
  return { ...d, over: next }
}

/** Чей сейчас ход торга (null — не торг или торг закончен). */
export function duelTurnTeam(d: DuelState): string | null {
  const m = duelMatchOf(d)
  return d.stage === 'bidding' && m ? duelBidTurn(m.teams, d.bids) : null
}

/** Команда, которая сейчас слушает/отвечает (null вне этих стадий). */
export function duelActiveTeam(d: DuelState): string | null {
  if (d.stage !== 'listen' && d.stage !== 'answering' && d.stage !== 'listen2' && d.stage !== 'answering2') return null
  return d.order?.[d.turn ?? 0] ?? null
}

/** Точка старта отрывка: выбирается ОДИН раз (первая команда), вторая слушает с неё же. Уже выбрана — null. */
export function duelSetStart(d: DuelState, startSec: number): DuelState | null {
  if (d.startSec != null || !Number.isFinite(startSec) || startSec < 0) return null
  return d.stage === 'listen' ? { ...d, startSec } : null
}

/** listen → answering / listen2 → answering2: отрывок отыгран, идёт приём ответа до `deadline`. */
export function duelStartAnswer(d: DuelState, deadline: string): DuelState | null {
  if (d.stage === 'listen') return { ...d, stage: 'answering', snippet: undefined, deadline, judge: undefined }
  if (d.stage === 'listen2') return { ...d, stage: 'answering2', snippet: undefined, deadline, judge: undefined }
  return null
}

function finish(d: DuelState, res: DuelResult['res']): DuelState {
  const pts = { ...d.pts }
  for (const r of res) pts[r.team] = (pts[r.team] ?? 0) + r.pts
  const row: DuelResult = { track: d.track, circle: d.circle, res, order: d.order }
  return { ...d, stage: 'result', pts, done: [...d.done.filter(x => x.track !== d.track), row], deadline: undefined, judge: undefined }
}

/** Все участники матча с очками (кто не отвечал — 0, `correct: null`). */
function resultRows(d: DuelState, answered: { team: string; pts: number; correct: boolean }[]): DuelResult['res'] {
  const teams = duelMatchOf(d)?.teams ?? []
  const byTeam = new Map(answered.map(a => [a.team, a]))
  return teams.map(t => byTeam.get(t) ?? { team: t, pts: 0, correct: null })
}

/** Вердикт по текущему ответу (автопроверка, ведущий или «Пас» у ответа = `correct: false`).
 *  `team` — защита «откуда жали»: вердикт чужой команде/ушедшему ходу не пишется. */
export function duelVerdict(d: DuelState, correct: boolean, team?: string): DuelState | null {
  const who = d.order?.[d.turn ?? 0]
  if (!who || (team != null && team !== who)) return null
  if (d.stage === 'answering') {
    if (correct) return finish(d, resultRows(d, [{ team: who, pts: DUEL_FIRST_POINTS, correct: true }]))
    if (!d.order || d.order.length < 2) return finish(d, resultRows(d, [{ team: who, pts: 0, correct: false }]))
    return { ...d, stage: 'listen2', snippet: undefined, turn: 1, deadline: undefined, judge: undefined }
  }
  if (d.stage === 'answering2') {
    const first = d.order![0]
    const rows = [{ team: first, pts: 0, correct: false }, { team: who, pts: correct ? DUEL_SECOND_POINTS : 0, correct }]
    return finish(d, resultRows(d, rows))
  }
  return null
}

// «Всё-таки верно» у первой после балла второй автоматически НЕ начисляем (решение ведущего 5): после `result` — только `q-adjust`.
// Если вторая НЕ получила очко (обе промахнулись) — дописать очки можно: `duelReopenResult` (этап 2, 10.126).

/** «Всё-таки верно» у ПЕРВОЙ, пока вторая ещё слушает/отвечает (вердикта второй нет): матч закрывается очками первой. */
export function duelOverrideFirst(d: DuelState, team: string): DuelState | null {
  if ((d.stage !== 'listen2' && d.stage !== 'answering2') || d.order?.[0] !== team) return null
  return finish(d, resultRows(d, [{ team, pts: DUEL_FIRST_POINTS, correct: true }]))
}

/** Кто взял очко в сыгранном матче трека (null — никто). */
export function duelTrackWinner(d: Pick<DuelState, 'done'>, track: number): string | null {
  return d.done.find(r => r.track === track)?.res.find(x => x.correct === true)?.team ?? null
}

/** «Всё-таки верно» после `result`, когда НИКТО не взял очко: команде дописываются очки её места (первая 2, вторая 1).
 *  Очко уже у кого-то (в том числе у второй) — null: автоматически не начисляем (решение ведущего 5). */
export function duelReopenResult(d: DuelState, track: number, team: string): DuelState | null {
  const row = d.done.find(r => r.track === track)
  if (!row || row.res.some(x => x.correct === true)) return null
  const place = (row.order ?? (track === d.track ? d.order : undefined))?.indexOf(team) ?? -1
  const pts = place === 0 ? DUEL_FIRST_POINTS : place === 1 ? DUEL_SECOND_POINTS : 0
  if (pts === 0) return null
  const res = row.res.map(x => (x.team === team ? { ...x, pts, correct: true } : x))
  if (!res.some(x => x.team === team)) return null
  return { ...d, pts: { ...d.pts, [team]: (d.pts[team] ?? 0) + pts },
    done: d.done.map(r => (r.track === track ? { ...r, res } : r)) }
}

/** Отмена последней ставки/«Пас» (ведущий ошибся при вводе вслух). Возможна в торге и пока отрывок не начали играть. */
export function duelUndoBid(d: DuelState, at?: string): DuelState | null {
  if (d.bids.length === 0) return null
  const ok = d.stage === 'bidding' || (d.stage === 'listen' && (d.turn ?? 0) === 0 && d.startSec == null)
  if (!ok) return null
  const gone = d.bids[d.bids.length - 1]
  // ставка пришла со строки телефона — запоминаем: устаревший опрос проектора не вернёт её обратно (10.132)
  const voided = at ? [...(d.voided ?? []), { track: d.track, team: gone.team, text: gone.sec == null ? DUEL_PASS_TEXT : String(gone.sec), at }].slice(-24) : d.voided
  return { ...d, stage: 'bidding', bids: d.bids.slice(0, -1), win: undefined, order: undefined, turn: undefined, voided }
}

/** Ставка с телефона = строка ответа `q-duel-<раунд>-<трек>-bid` команды: `answer_text` — секунды или `pass` (в подсчёт не идёт:
 *  `is_correct` пустой = 0). Строка перезаписывается при каждой ставке команды; чужая/старая ставка сама не проходит
 *  (ставка строго меньше предыдущей, трек в ссылке, ход строго по очереди). */
export const duelBidRef = (round: number, track: number) => `q-duel-${round}-${track}-bid`
export const DUEL_PASS_TEXT = 'pass'

/** Строка телефона — отменённая ставка (написана не позже отмены)? Без метки времени строки — считаем отменённой. */
export function isVoided(d: Pick<DuelState, 'voided' | 'track'>, team: string, text: string, rowAt?: string | null): boolean {
  const t = text.trim().toLowerCase()
  const key = /^\d+$/.test(t) ? String(Number(t)) : t
  return (d.voided ?? []).some(v => v.track === d.track && v.team === team && v.text === key
    && (!rowAt || !(Date.parse(rowAt) > Date.parse(v.at))))
}

/** Свернуть ставки с телефонов в журнал торга: пока у команды, чей ход, есть годная строка — применить. null — нечего писать. */
export function duelFoldBids(d: DuelState, rows: (Pick<Answer, 'team_id' | 'question_ref' | 'answer_text'> & Partial<Pick<Answer, 'accepted_at' | 'updated_at'>>)[],
  round: number, max = DUEL_MAX_BID): DuelState | null {
  let cur = d
  let changed = false
  for (let i = 0; i < 24; i++) {
    const team = duelTurnTeam(cur)
    if (!team) break
    const row = rows.find(r => r.team_id === team && r.question_ref === duelBidRef(round, cur.track))
    const txt = row?.answer_text?.trim().toLowerCase()
    if (!txt) break
    if (isVoided(cur, team, txt, row?.accepted_at ?? row?.updated_at)) break
    const next = txt === DUEL_PASS_TEXT ? duelPass(cur, team) : /^\d{1,3}$/.test(txt) ? duelBid(cur, team, Number(txt), max) : null
    if (!next) break
    cur = next
    changed = true
  }
  return changed ? cur : null
}

/** Ряды для подсчёта (`answers`): по строке на команду, отвечавшую в матче. `stake` = очки (1–2), `is_correct` = исход. */
export function duelAnswerRows(d: DuelState, round: number): { question_ref: string; team: string; is_correct: boolean; stake: number }[] {
  const out: { question_ref: string; team: string; is_correct: boolean; stake: number }[] = []
  for (const r of d.done) for (const x of r.res) {
    if (x.correct == null) continue
    out.push({ question_ref: duelRowRef(round, r.track), team: x.team, is_correct: x.correct, stake: x.correct ? x.pts : 0 })
  }
  return out
}

/** Номера треков, угаданных кем-то верно (хоть первой, хоть второй командой) — для банка (`duelPool`). */
export function duelGuessedTracks(d: Pick<DuelState, 'done'>): number[] {
  return [...new Set(d.done.filter(r => r.res.some(x => x.correct === true)).map(r => r.track))]
}
