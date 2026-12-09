// ═══ «Дуэль мелодий»: что рисует проектор — модель экрана из состояния `melody.duel` (10.127, HANDOFF §3hd, этап 3) ═══
// Чистая логика без DOM, сети и часов: компонент `pages/rounds/DuelRound.tsx` только раскладывает готовые числа по разметке.
// Все «состояния» экрана выводятся из `DuelState` — отдельных флагов в базе нет (CLAUDE.md §5: состояние механики в общем состоянии).
import type { DuelSettings, DuelState } from '../types/quiz'
import { duelActiveTeam, duelMatchOf, duelSettingsOf, duelTrackWinner, duelTurnTeam } from './duel'

export type DuelPhase = 'idle' | 'topic' | 'bidding' | 'play' | 'answer' | 'result' | 'done'

export interface DuelTeamView {
  id: string
  /** баллы в игре: на начало раунда + очки дуэлей. Во время «монеты» (`pending`) очки текущего матча ещё не прибавлены */
  pts: number
  /** очки, которые команда получила в ЭТОМ матче (для монеты и «подпрыгивания» счёта) */
  gain: number
  /** последняя названная ставка, с */
  bid: number | null
  /** её прошлая ставка, пока она думает над новой (рисуется зачёркнутой рядом с «? с») */
  was: number | null
  passed: boolean
  /** её ход в торге: «? с», дрожание рамки */
  thinking: boolean
  /** слушает отрывок или отвечает */
  on: boolean
  /** итог: угадала / не угадала (null — не играла/ещё не известно) */
  res: 'ok' | 'bad' | null
  /** проигравшая в разборе: приглушается */
  dim: boolean
}

export interface DuelView {
  phase: DuelPhase
  teams: DuelTeamView[]
  /** число долей циферблата = верхняя граница торга */
  segs: number
  /** сколько долей горит (0 — циферблат без отрывка) */
  lit: number
  /** чей цвет у долей (держатель наименьшей ставки / играющая команда / победитель) */
  holder: string | null
  /** позиция ползунка на шкале, с; null — ползунка нет */
  hand: number | null
  /** сколько секунд звучит отрывок сейчас (listen/listen2), иначе null */
  playSec: number | null
  /** команда, которая слушает/отвечает */
  actor: string | null
  /** победитель матча (взял очко) и сколько очков */
  winner: string | null
  winPts: number
  /** вторая попытка (listen2/answering2): у первой уже «не угадала» */
  second: boolean
  /** число в центре циферблата вне ответа: ставка/длина отрывка; null — значок «⚔» */
  num: number | null
}

const ofTeam = (d: DuelState, id: string, pend: boolean, w: DuelState['done'][number] | undefined): DuelTeamView => {
  const bids = d.bids.filter(b => b.team === id)
  const nums = bids.filter(b => b.sec != null).map(b => b.sec as number)
  const turn = duelTurnTeam(d)
  const res = w?.res.find(x => x.team === id)
  const gain = res?.pts ?? 0
  return {
    id, bid: nums.length ? nums[nums.length - 1] : null, was: turn === id && nums.length ? nums[nums.length - 1] : null,
    passed: bids.some(b => b.sec == null), thinking: turn === id,
    on: duelActiveTeam(d) === id,
    res: res?.correct === true ? 'ok' : res?.correct === false ? 'bad' : null,
    gain, dim: false,
    pts: (d.startScores[id] ?? 0) + (d.pts[id] ?? 0) - (pend ? gain : 0),
  }
}

/** `pending` — очки текущего результата ещё «в полёте» (монета не долетела): счёт показывается без них. */
export function duelView(d: DuelState, settings?: Pick<DuelSettings, 'maxBidSec' | 'secondListenSec'>, pending = false): DuelView {
  const st = duelSettingsOf(settings)
  const segs = st.maxBidSec
  const match = duelMatchOf(d)
  const ids = match?.teams ?? []
  const stage = d.stage
  const w = stage === 'result' ? d.done.find(r => r.track === d.track) : undefined
  const teams = ids.map(id => ofTeam(d, id, pending && stage === 'result', w))
  const winner = stage === 'result' ? duelTrackWinner(d, d.track) : null
  const winPts = winner ? (w?.res.find(x => x.team === winner)?.pts ?? 0) : 0
  const second = stage === 'listen2' || stage === 'answering2'
  // первая команда, промахнувшаяся перед второй попыткой, ещё не записана в `done` — но экран обязан показать «не угадала»
  if (second && d.order?.[0]) { const t = teams.find(x => x.id === d.order![0]); if (t) t.res = 'bad' }
  if (stage === 'result') for (const t of teams) t.dim = !!winner && t.id !== winner
  const phase: DuelPhase = stage === 'idle' ? 'idle' : stage === 'topic' ? 'topic' : stage === 'bidding' ? 'bidding'
    : stage === 'listen' || stage === 'listen2' ? 'play' : stage === 'answering' || stage === 'answering2' ? 'answer'
      : stage === 'result' ? 'result' : 'done'
  const nums = d.bids.filter(b => b.sec != null).map(b => b.sec as number)
  const low = nums.length ? Math.min(...nums) : null
  const lastNum = [...d.bids].reverse().find(b => b.sec != null)
  const actor = duelActiveTeam(d)
  let lit = 0, hand: number | null = null, num: number | null = null, holder: string | null = null, playSec: number | null = null
  if (phase === 'bidding') { lit = low ?? segs; hand = lit; num = lit; holder = lastNum?.team ?? null }
  else if (phase === 'play' || phase === 'answer') {
    const sec = second ? st.secondListenSec : (d.win?.sec ?? segs)
    lit = Math.min(segs, sec); hand = lit; num = phase === 'play' ? sec : null; holder = actor
    if (phase === 'play') playSec = sec
  } else if (phase === 'result') { holder = winner; lit = winner ? segs : 0 }
  return { phase, teams, segs, lit, holder, hand, playSec, actor, winner, winPts, second, num }
}

/** Доля остатка времени на ответ (0…1) и целые секунды до дедлайна. Время приходит снаружи (серверные часы). */
export function answerLeft(deadlineIso: string | undefined, nowMs: number, totalSec: number): { left: number; frac: number } {
  const dl = deadlineIso ? new Date(deadlineIso).getTime() : NaN
  if (!Number.isFinite(dl)) return { left: 0, frac: 0 }
  const leftMs = Math.max(0, dl - nowMs)
  return { left: Math.ceil(leftMs / 1000), frac: totalSec > 0 ? Math.min(1, leftMs / (totalSec * 1000)) : 0 }
}

/** Ответ на показ: `display` (строка или список) либо `correct` — без `accept` (варианты на экран не выводятся). */
export function duelAnswerText(answer: { mode?: string; display?: string | string[]; correct?: string } | undefined | null): string {
  if (!answer) return ''
  const disp = Array.isArray(answer.display) ? answer.display.filter(Boolean).join(' / ') : (answer.display ?? '')
  return (disp || answer.correct || '').trim()
}

/** Трек для автопроверки (`melodyJudge`): верный ответ и «принимаем также» из ответа вопроса; не `free_text` — null. */
export function duelTrackOf(q: { answer?: { mode?: string; correct?: string; accept?: string[] } | null } | undefined | null): { correct: string; accept?: string[] } | undefined {
  const a = q?.answer
  if (!a || a.mode !== 'free_text' || !a.correct) return undefined
  return { correct: a.correct, accept: a.accept }
}
