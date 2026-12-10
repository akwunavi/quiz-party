// ═══ «Лабиринт»: что показывает ТЕЛЕФОН игрока — чистые решения без DOM, сети и часов (10.138, HANDOFF §3he, этап 5) ═══
// Компонент `pages/player/MazePlayer.tsx` только раскладывает готовое по разметке. Лабиринта на телефоне НЕТ и числа развилок/пути
// тоже (решение 5): только цифры дверей ТЕКУЩЕЙ развилки команды. Телефон состояние НЕ пишет: только две строки `answers` —
// выбор двери (`q-maze-<раунд>-<ход>-door`, режим `chooseMode: 'phones'`, только в свой ход) и ответ (`q-maze-<раунд>-<ход>`).
// Поля `stake` в обеих строках нет. Время приходит снаружи (серверные часы): дедлайн ответа — из состояния, не от нажатия.
// Образец — `lib/duelPlayer.ts`.
import type { Answer, MazeState } from '../types/quiz'
import type { PendingAnswer } from './answerQueue'
import { mazeClosedDoors, mazeDoorRef, mazeExited, mazeMoveRef } from './maze'
import { mazeDoors } from './mazeGen'

export type MazePlayerKind =
  | 'wait'          // лабиринт ещё не начался / состояния нет
  | 'preview'       // на проекторе показ карты команды («смотрите на экран»)
  | 'choose'        // мой ход, выбор «с телефонов»: сетка дверей
  | 'choose_sent'   // дверь ушла — ждём, пока проектор её примет
  | 'choose_voice'  // мой ход, дверь называют вслух
  | 'pause'         // пауза перед треком (моя команда): кольцо и цифра двери
  | 'listen'        // трек играет, поле ответа уже открыто
  | 'answer'        // отрывок кончился: таймер и поле
  | 'answer_sent'   // ответ принят — поле заблокировано
  | 'answer_late'   // время вышло, ничего не набрано — поле заблокировано
  | 'ok'            // верно, дорога открылась
  | 'dead'          // верно, но тупик: +очки, ход сгорел
  | 'miss'          // не угадали
  | 'exited'        // моя команда вышла, остальные доигрывают круг
  | 'other'         // ходит другая команда (или моей нет в игре)
  | 'done'          // раунд сыгран: место и очки

export interface MazePlayerInput {
  d: MazeState | null
  team: string
  /** режим выбора двери «с телефонов» (`mazeSettingsOf(settings, d.over).chooseMode === 'phones'`) */
  phones: boolean
  /** моя дверь уже отправлена на ЭТОМ ходе (см. `mazeDoorSubmitted`) */
  doorSubmitted: boolean
  /** ответ уже отправлен (локально или строка на сервере) */
  answerSent: boolean
  /** секунд до дедлайна ответа (`answerLeft().left`) */
  left: number
}

export interface MazePlayerScreen {
  kind: MazePlayerKind
  /** сейчас ход моей команды */
  mine: boolean
  /** чей ход */
  actor: string | null
  stage: MazeState['stage']
}

export function mazePlayerScreen(i: MazePlayerInput): MazePlayerScreen {
  const { d, team } = i
  if (!d) return { kind: 'wait', mine: false, actor: null, stage: 'idle' }
  const actor = d.cur && d.stage !== 'idle' && d.stage !== 'done' ? d.cur.team : null
  const mine = actor === team
  const out = (kind: MazePlayerKind): MazePlayerScreen => ({ kind, mine, actor, stage: d.stage })
  if (d.stage === 'done') return out('done')
  if (d.stage === 'idle') return out('wait')
  if (!d.order.includes(team)) return out('other')              // зашла после сева: в лабиринте её нет
  if (d.stage === 'preview') return out('preview')
  if (!mine) return out(mazeExited(d, team) ? 'exited' : 'other')
  switch (d.stage) {
    case 'choose': return out(!i.phones ? 'choose_voice' : i.doorSubmitted ? 'choose_sent' : 'choose')
    case 'pause': return out('pause')
    case 'listen': return out(i.answerSent ? 'answer_sent' : 'listen')
    case 'answering': return out(i.answerSent ? 'answer_sent' : i.left <= 0 ? 'answer_late' : 'answer')
    default: {
      const o = mazeLastOutcome(d)
      return out(o === 'forward' ? 'ok' : o === 'dead' ? 'dead' : 'miss')
    }
  }
}

/** Итог последнего хода на стадии вердикта (если это именно текущий ход). */
export function mazeLastOutcome(d: MazeState): 'forward' | 'dead' | 'miss' | null {
  const last = d.moves[d.moves.length - 1]
  return d.stage === 'verdict' && last && d.cur && last.turn === d.cur.turn ? last.outcome : null
}

export interface MazePhoneDoor { digit: number; closed: boolean }
/** Двери текущей развилки ходящей команды: цифры и закрытые (тупики, где команда уже была). Какая верная — не знаем и не выдаём:
 *  цифры берутся из `mazeDoors` (то же, что на пульте), без сборки карты. Не стадия выбора/паузы — null. */
export function mazePhoneDoors(d: MazeState, team: string): MazePhoneDoor[] | null {
  const cur = d.cur
  if (!cur || cur.team !== team || (d.stage !== 'choose' && d.stage !== 'pause')) return null
  const closed = new Set(mazeClosedDoors(d, team, cur.fork))
  return mazeDoors(d.seed, d.teamSeeds[team] ?? 0, cur.fork).map(x => ({ digit: x.digit, closed: closed.has(x.digit) }))
}

/** Сколько отмен моего выбора на этом ходе сделал ведущий. */
export const mazeVoidCount = (d: MazeState, team: string): number =>
  (d.voided ?? []).filter(v => v.turn === d.cur?.turn && v.team === team).length

/** Строка выбора двери годна: стадия выбора, мой ход, цифра есть на развилке и не закрыта, не отменена ведущим. */
export function mazeDoorRowValid(d: MazeState, team: string, text: string | null | undefined, rowAt?: string | null): boolean {
  const cur = d.cur
  const t = text?.trim()
  if (d.stage !== 'choose' || !cur || cur.team !== team || !t || !/^\d{1,2}$/.test(t)) return false
  const key = String(Number(t))
  if ((d.voided ?? []).some(v => v.turn === cur.turn && v.team === team && v.text === key
    && (!rowAt || !(Date.parse(rowAt) > Date.parse(v.at))))) return false
  const digit = Number(t)
  return !!mazePhoneDoors(d, team)?.some(x => x.digit === digit && !x.closed)
}

/** Выбор двери уже отправлен на ЭТОМ ходе. Три источника: годная строка на сервере (после перезагрузки и со второго телефона
 *  команды), письмо ещё в очереди (`pending`), либо недавняя отправка с этого телефона на том же ходе (`localTurn`) — пока строка
 *  не доехала по опросу. Ведущий отменил выбор (`voided` вырос) — кнопки снова живы. */
export function mazeDoorSubmitted(o: {
  d: MazeState; team: string; rowText: string | null | undefined; rowAt?: string | null; pending: boolean
  localTurn: number | null; localAt: number; nowMs: number; graceMs?: number
  /** сколько отмен моего выбора на этом ходе было при отправке (`mazeVoidCount`) */
  localVoid?: number
}): boolean {
  const cur = o.d.cur
  if (o.d.stage !== 'choose' || !cur || cur.team !== o.team) return false
  if (mazeDoorRowValid(o.d, o.team, o.rowText, o.rowAt)) return true
  if (o.pending) return true
  if (mazeVoidCount(o.d, o.team) > (o.localVoid ?? 0)) return false
  return o.localTurn != null && o.localTurn === cur.turn && o.nowMs - o.localAt < (o.graceMs ?? 10_000)
}

type Ids = { team: string; game: string; round: number; turn: number }
/** Строка очереди для выбора двери: `answer_text` — цифра. Ключа `stake` нет. */
export function mazeDoorPending(o: Ids, digit: number): PendingAnswer {
  return { team_id: o.team, game_id: o.game, question_ref: mazeDoorRef(o.round, o.turn), round_number: o.round, answer_text: String(digit) }
}
/** Строка очереди для ответа на ход. Ключа `stake` нет. */
export function mazeAnswerPending(o: Ids, text: string): PendingAnswer {
  return { team_id: o.team, game_id: o.game, question_ref: mazeMoveRef(o.round, o.turn), round_number: o.round, answer_text: text }
}

/** Что отправить, когда время ответа вышло: набранное (непустое), если ещё ничего не отправлено; иначе null. */
export function mazeAutoSubmit(draft: string, left: number, sent: boolean): string | null {
  if (sent || left > 0) return null
  const t = draft.trim()
  return t ? t : null
}

type Rows = Pick<Answer, 'team_id' | 'question_ref' | 'answer_text'> & Partial<Pick<Answer, 'accepted_at' | 'updated_at'>>
/** Моя строка ответа на ход (текст) — для «ответ принят». */
export function mazeMyAnswer(rows: Rows[], team: string, round: number, turn: number): string | null {
  const t = rows.find(r => r.team_id === team && r.question_ref === mazeMoveRef(round, turn))?.answer_text?.trim()
  return t || null
}
/** Моя строка выбора двери на ход. */
export function mazeMyDoorRow(rows: Rows[], team: string, round: number, turn: number): Rows | undefined {
  return rows.find(r => r.team_id === team && r.question_ref === mazeDoorRef(round, turn))
}

// ─ черновик ответа: ключ ЖИВЁТ В САМОМ значении (CLAUDE.md §5, ловушка про черновики) ─
// Префикс `qp-answers-` — чтобы `forgetPlayerData` (новая игра) стирал и его. Ключ по ХОДУ: трек может выпасть команде повторно.
export const MAZE_DRAFT_LS = 'qp-answers-maze-draft'
export const mazeDraftKey = (game: string, round: number, turn: number, team: string) => `${game}|${round}|${turn}|${team}`

/** Прочитать черновик: чужой ключ (другой ход/раунд/игра) — пусто, не «переезжает». */
export function readMazeDraft(key: string, store?: Pick<Storage, 'getItem'>): string {
  try {
    const raw = (store ?? localStorage).getItem(MAZE_DRAFT_LS)
    const v = raw ? JSON.parse(raw) as { key?: string; text?: string } : null
    return v && v.key === key && typeof v.text === 'string' ? v.text : ''
  } catch { return '' }
}
export function writeMazeDraft(key: string, text: string, store?: Pick<Storage, 'setItem'>): void {
  try { (store ?? localStorage).setItem(MAZE_DRAFT_LS, JSON.stringify({ key, text })) } catch { /* приватный режим */ }
}
