// ═══ «Лабиринт»: подставное состояние для предпросмотра редактора (10.139, HANDOFF §3he, этап 6) ═══
// Предпросмотр рисует БОЕВОЙ экран проектора (`MazeBoard`) на состоянии `melody.maze`, собранном здесь по стадиям макета:
// показ карты → выбор двери → пауза → отрывок → ответ → вердикт (вперёд / тупик / промах) → конец. Ничего не пишется и не играет —
// экран в режиме `preview` не делает ни записей, ни звука (каждый эффект начинается с `if (preview || …) return`).
// Чистая функция: время приходит снаружи. Какая дверь верная — берём из генератора (`mazeDoors`), как в настоящей игре.
import type { MazeMove, MazeState } from '../types/quiz'
import { mazeDoors } from './mazeGen'
import { mazeSettingsOf } from './maze'

export const MAZE_PREVIEW_STAGES = [
  { key: 'preview', label: 'Показ карты' },
  { key: 'choose', label: 'Выбор двери' },
  { key: 'pause', label: 'Пауза' },
  { key: 'listen', label: 'Отрывок' },
  { key: 'answering', label: 'Время на ответ' },
  { key: 'verdict-forward', label: 'Верно · вперёд' },
  { key: 'verdict-dead', label: 'Верно · тупик' },
  { key: 'verdict-miss', label: 'Неверно' },
  { key: 'done', label: 'Конец' },
] as const

/** `nowMs` — серверное «сейчас» (дедлайны), `teams` — id фиктивных команд (≥ 3), `track` — номер трека (среди не скрытых вопросов раунда),
 *  `tracks` — сколько их всего (номер трека на других ходах берётся по кругу). */
export function previewMazeState(
  settings: unknown, round: number, track: number, stage: string, teams: string[], nowMs: number, tracks = 1,
): MazeState {
  const cfg = mazeSettingsOf(settings)
  const order = teams.slice(0, 3)
  const [a, b, c] = order
  const seed = 20260909, teamSeeds: Record<string, number> = { [a]: 1111, [b]: 2222, [c]: 3333 }
  const tr = (i: number) => (tracks > 0 ? ((track + i) % tracks + tracks) % tracks : 0)
  const doors = (team: string, fork: number) => mazeDoors(seed, teamSeeds[team], fork)
  const fwd = (team: string, fork: number) => doors(team, fork).find(x => x.kind === 'forward')!.digit
  const dead = (team: string, fork: number) => doors(team, fork).find(x => x.kind === 'dead')!.digit
  const mv = (turn: number, team: string, fork: number, door: number, outcome: MazeMove['outcome'], i: number): MazeMove =>
    ({ turn, team, fork, door, track: tr(i), ok: outcome !== 'miss', outcome, by: 'auto' })
  const iso = (ms: number) => new Date(nowMs + ms).toISOString()
  const base: MazeState = {
    round, game: '', seed, teamSeeds, order, startScores: { [a]: 14, [b]: 17, [c]: 9 }, turn: 0, stage: 'idle', moves: [], guessed: [],
  }
  // в середине раунда: первая команда прошла развилку 0, вторая — развилку 0, третья наткнулась на тупик; ход 3 — снова первой на развилке 1
  const mid: MazeMove[] = [mv(0, a, 0, fwd(a, 0), 'forward', 0), mv(1, b, 0, fwd(b, 0), 'forward', 1), mv(2, c, 0, dead(c, 0), 'dead', 2)]
  const cur = { team: a, turn: 3, fork: 1 }
  const midState: MazeState = { ...base, turn: 3, moves: mid, guessed: mid.filter(m => m.ok).map(m => m.track) }
  switch (stage) {
    case 'preview': {
      const total = Math.max(1, cfg.previewSec)   // как считает экран; previewSec = 0 («без показа») на этой стадии даёт почти пустое кольцо
      return { ...base, stage: 'preview', cur: { team: a, turn: 0, fork: 0, previewUntil: iso(total * 700) } }   // на экране «Показ» осталось ~70 % времени
    }
    case 'choose': return { ...midState, stage: 'choose', cur }
    case 'pause': return { ...midState, stage: 'pause', cur: { ...cur, door: fwd(a, 1), track: tr(3), pauseUntil: iso(cfg.pauseSec * 700) } }
    case 'listen': return { ...midState, stage: 'listen', cur: { ...cur, door: fwd(a, 1), track: tr(3), startSec: 0, listenSec: cfg.listenMin } }
    case 'answering':
      return { ...midState, stage: 'answering', cur: { ...cur, door: fwd(a, 1), track: tr(3), startSec: 0, listenSec: cfg.listenMin, deadline: iso(cfg.answerSec * 700) } }
    case 'verdict-forward': case 'verdict-dead': case 'verdict-miss': {
      const outcome = stage === 'verdict-forward' ? 'forward' : stage === 'verdict-dead' ? 'dead' : 'miss'
      const door = outcome === 'dead' ? dead(a, 1) : fwd(a, 1)
      const move = mv(3, a, 1, door, outcome, 3)
      return { ...midState, stage: 'verdict', turn: 3, moves: [...mid, move], guessed: [...midState.guessed, ...(move.ok ? [move.track] : [])],
        cur: { ...cur, door, track: move.track, startSec: 0, listenSec: cfg.listenMin, nextAt: iso(10 * 60_000) } }
    }
    case 'done': {
      // первая вышла (N верных «вперёд»), вторая и третья — на развилках 2 и 1: места 1-2-3
      const n = cfg.pathLen
      const done: MazeMove[] = []
      let turn = 0
      const lead: Record<string, number> = { [a]: n, [b]: Math.min(2, n - 1), [c]: 1 }
      for (let k = 0; k < n; k++) for (const t of order) {
        if (k < lead[t]) { done.push(mv(turn, t, k, fwd(t, k), 'forward', turn)); turn++ }
      }
      const exitTurn = [...done].reverse().find(m => m.team === a)?.turn ?? 0
      return { ...base, stage: 'done', turn, moves: done, guessed: done.map(m => m.track), exits: { [a]: exitTurn }, lastTurn: turn }
    }
    default: return base
  }
}
