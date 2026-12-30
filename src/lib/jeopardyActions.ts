// Общие команды «Своей игры» для пульта и проектора.
import { getRoomId } from './room'
import { room, type SessionPatch } from './transport'
import { StaleNavError, quietStale } from './navGuard'
import { serverIso } from './serverClock'
import { activeJeopardyTile, jeopardyRef, jpOpen, jpClose, jpShowAnswer, jpReplay } from './jeopardyRef'
import type { GameState } from '../types/quiz'

export { activeJeopardyTile }

function allOpened(gs: GameState) {
  const raw = (gs as GameState & { jeopardy_opened?: unknown }).jeopardy_opened
  return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string') : []
}

/** На доске по-прежнему короткие ключи «тема-плитка». В сессии добавляем
 *  номер раунда, чтобы две «Свои игры» не гасили плитки друг друга. */
export function jeopardyOpened(gameState: GameState): string[] {
  const prefix = `${gameState.round_number}:`
  return [...new Set(allOpened(gameState)
    .filter(key => !key.includes(':') || key.startsWith(prefix))
    .map(key => key.startsWith(prefix) ? key.slice(prefix.length) : key))]
}

// У старых отметок номера раунда нет. При записи привязываем их к
// текущей доске, сохраняя известные отметки остальных раундов.
function scopedOpened(gs: GameState, added?: string) {
  const prefix = `${gs.round_number}:`
  const keys = new Set(allOpened(gs).map(key => key.includes(':') ? key : prefix + key))
  if (added != null) keys.add(prefix + added)
  return [...keys]
}

type TileCommand =
  | { kind: 'open'; flat: number; key?: string }
  | { kind: 'close'; key: string }
  | { kind: 'show' }
  | { kind: 'replay' }

function sameBoard(a: GameState, b: GameState) {
  return a.game_id === b.game_id && a.pack_id === b.pack_id && a.round_number === b.round_number
    && a.phase === 'question' && b.phase === 'question' && !a.paused_at && !b.paused_at
    && a.pause_ms === b.pause_ms
}

/** Пока опрос отстаёт, показываем подтверждённую сервером версию. Новые данные
 *  с другого пульта имеют приоритет, даже если локальный запрос завершился позже. */
export function jeopardyView(polled: GameState, saved: GameState | null) {
  return saved && sameBoard(polled, saved) && (saved.state_rev ?? -1) > (polled.state_rev ?? -1)
    ? saved : polled
}

/** Плитка, номер вопроса, таймер телефона и отметка на доске меняются вместе.
 *  Вернуть null — повтор уже выполненной команды, без сброса таймера и ответа. */
function tilePatch(base: GameState, cur: GameState, cmd: TileCommand): SessionPatch | null {
  if (!sameBoard(base, cur)) throw new StaleNavError()
  const bag = cur.melody ?? {}
  const active = activeJeopardyTile(cur)
  const expected = activeJeopardyTile(base)
  const opened = jeopardyOpened(cur)
  const replay = bag.jp?.replay ?? 0
  const expectedReplay = base.melody?.jp?.replay ?? 0
  // Один старт может быть записан как Z на клиенте и как +00:00 в Postgres.
  const sameStart = cur.timer_started_at === base.timer_started_at
    || Date.parse(cur.timer_started_at ?? '') === Date.parse(base.timer_started_at ?? '')
  if (cmd.kind === 'open') {
    if (active === cmd.flat) return null
    if (active != null || expected != null || !sameStart || !Number.isInteger(cmd.flat) || cmd.flat < 0
      || cur.question_index !== base.question_index || (cmd.key && opened.includes(cmd.key))
      || replay !== expectedReplay) throw new StaleNavError()
    return {
      question_index: cmd.flat, timer_started_at: serverIso(), reveal: false,
      melody: jpOpen(bag, cmd.flat),
      ...(allOpened(cur).some(key => !key.includes(':')) && { jeopardy_opened: scopedOpened(cur) }),
    }
  }

  if (cmd.kind === 'close' && active == null && opened.includes(cmd.key)) return null
  if (active == null || active !== expected || !sameStart) throw new StaleNavError()
  if (cmd.kind === 'show' && bag.jp?.answer) return null
  // Показ ответа и повтор меняют состояние той же плитки без смены
  // timer_started_at. Не закрываем и не раскрываем новый показ старым кликом.
  if (!!bag.jp?.answer !== !!base.melody?.jp?.answer) throw new StaleNavError()
  // Потеря подтверждения CAS: один запрошенный повтор уже выполнен.
  if (cmd.kind === 'replay' && replay === expectedReplay + 1) return null
  if (replay !== expectedReplay) throw new StaleNavError()
  if (cmd.kind === 'show') return { melody: jpShowAnswer(bag) }
  if (cmd.kind === 'replay') return { melody: jpReplay(bag) }
  return {
    timer_started_at: null, reveal: false, melody: jpClose(bag),
    jeopardy_opened: scopedOpened(cur, cmd.key),
  }
}

async function writeTile(base: GameState, cmd: TileCommand): Promise<GameState> {
  const roomId = getRoomId()
  let cur = await room.readSession(roomId)
  for (let attempt = 0; attempt < 3; attempt++) {
    if (!cur || roomId !== getRoomId()) throw new StaleNavError()
    const patch = tilePatch(base, cur, cmd)
    if (!patch) return cur
    let rev: number | undefined = cur.state_rev
    if (typeof rev === 'number') {
      const result = await room.casSession(roomId, rev, patch)
      if (!result.ok) {
        cur = result.current
        continue
      }
      rev = result.stateRev
    } else {
      // Только для старых установок без миграции 0014, сразу после чтения.
      if (base.state_rev != null) throw new StaleNavError()
      await room.patchSession(roomId, patch)
    }
    if (cmd.kind === 'open' && patch.timer_started_at) {
      void room.markQuestionShown({
        gameId: cur.game_id, roundNumber: cur.round_number,
        questionRef: jeopardyRef(cur.round_number, cmd.flat), shownAt: patch.timer_started_at,
      }).catch(quietStale)
    }
    return { ...cur, ...patch, state_rev: rev }
  }
  throw new StaleNavError()
}

export const openJeopardyTile = (gs: GameState, flat: number, key?: string) =>
  writeTile(gs, { kind: 'open', flat, key })

export const showJeopardyAnswer = (gs: GameState) => writeTile(gs, { kind: 'show' })
export const replayJeopardyTile = (gs: GameState) => writeTile(gs, { kind: 'replay' })

export const closeJeopardyTile = (gs: GameState, key: string, _opened?: string[]) =>
  writeTile(gs, { kind: 'close', key })
