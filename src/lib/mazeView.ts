// ═══ «Лабиринт»: модель экрана без DOM (10.133, HANDOFF §3he): туман и карточки команд ═══
// Всё выводится из `MazeState` и лабиринта команды — экраны ничего не хранят у себя. Число мелодий на пути (N) в модели
// НЕ участвует и на экране не показывается (решение ведущего 12.5): ни «из N», ни пипсов.
import type { MazeMove, MazeState } from '../types/quiz'
import { mazeScores, mazeMovesOf, mazeNextTeam, mazePlaces, type MazeCfg } from './maze'
import { MAZE_FOG, type Cell, type Maze } from './mazeGen'

const keyOf = (m: Maze, c: Cell) => c.y * m.w + c.x

export interface MazeDoorView {
  fork: number; digit: number; cell: Cell
  /** open — дорога, по которой прошли; dead — тупик, открыт и закрыт навсегда; fresh — ещё не пробовали */
  state: 'open' | 'dead' | 'fresh'
}
export interface MazeVisible {
  /** пройденный хребет от старта до головы */
  trail: Cell[]
  head: Cell
  /** видимые клетки (ключ y*w+x): хребет, первые клетки дорог, целиком открытые тупики, выход после выхода */
  revealed: Set<number>
  doors: MazeDoorView[]
  exit?: Cell
  exited: boolean
}

/** Что видно команде при её ходах `moves` (только ходы ЭТОЙ команды) на её лабиринте. */
export function mazeVisible(maze: Maze, moves: MazeMove[]): MazeVisible {
  const forwards = moves.filter(m => m.outcome === 'forward').length
  const exited = forwards >= maze.forks.length
  const f = Math.min(forwards, maze.forks.length - 1)
  const headIdx = exited ? maze.spine.length - 1 : maze.forks[f].idx
  const trail = maze.spine.slice(0, headIdx + 1)
  const revealed = new Set<number>(trail.map(c => keyOf(maze, c)))
  const doors: MazeDoorView[] = []
  const upTo = exited ? maze.forks.length - 1 : f
  for (let i = 0; i <= upTo; i++) {
    for (const d of maze.forks[i].doors) {
      const tried = moves.filter(m => m.fork === i && m.door === d.digit && m.ok)
      const state: MazeDoorView['state'] = tried.some(m => m.outcome === 'dead') ? 'dead' : tried.some(m => m.outcome === 'forward') ? 'open' : 'fresh'
      doors.push({ fork: i, digit: d.digit, cell: d.cells[0], state })
      for (const c of d.cells.slice(0, MAZE_FOG)) revealed.add(keyOf(maze, c))
      if (state === 'dead') for (const c of [...d.cells, ...(d.extra ?? [])]) revealed.add(keyOf(maze, c))
    }
  }
  return { trail, head: maze.spine[headIdx], revealed, doors, ...(exited ? { exit: maze.exit } : {}), exited }
}

export interface MazeCard { team: string; pts: number; active: boolean; exited: boolean; place: number | null }
export interface MazeScreen {
  stage: MazeState['stage']
  activeTeam: string | null
  /** выбранная дверь (цифра) — маяк, из которого растёт модалка */
  digit: number | null
  /** модалка с треком: пауза, отрывок, ответ, вердикт */
  modal: boolean
  /** ответ в модалке: «•••» до вердикта, текст после «верно», ничего после «неверно» */
  answer: 'dots' | 'text' | 'none' | null
  /** исход последнего хода на стадии вердикта */
  outcome: MazeMove['outcome'] | null
  cards: MazeCard[]
  finished: boolean
}

/** Модель экрана. Очки карточек: баллы на начало раунда + верные × perCorrect; очки за места добавляются, когда раунд закончен. */
export function mazeScreen(d: MazeState, cfg: Pick<MazeCfg, 'perCorrect' | 'placePoints'>): MazeScreen {
  const finished = d.stage === 'done'
  const sc = mazeScores(d, cfg)
  const active = d.cur && d.stage !== 'idle' && !finished ? d.cur.team : null
  const modal = d.stage === 'pause' || d.stage === 'listen' || d.stage === 'answering' || d.stage === 'verdict'
  const last = d.moves[d.moves.length - 1]
  const outcome = d.stage === 'verdict' && last && d.cur && last.turn === d.cur.turn ? last.outcome : null
  return {
    stage: d.stage, activeTeam: active, digit: modal ? d.cur?.door ?? null : null, modal,
    answer: !modal ? null : d.stage !== 'verdict' ? 'dots' : outcome === 'miss' ? 'none' : 'text',
    outcome, finished,
    cards: d.order.map(t => ({
      team: t, active: t === active, exited: d.exits?.[t] != null, place: finished ? sc[t]?.place ?? null : null,
      pts: (d.startScores[t] ?? 0) + (finished ? sc[t]?.pts ?? 0 : (sc[t]?.correct ?? 0) * cfg.perCorrect),
    })),
  }
}

/** Чья карта на экране: ходящая команда (выбор…вердикт, показ карты); до старта — первая в очереди; после конца — победитель. */
export function mazeViewTeam(d: MazeState): string | null {
  if (d.stage === 'done') return mazePlaces(d)[0] ?? d.order[0] ?? null
  if (d.cur && d.stage !== 'idle') return d.cur.team
  return mazeNextTeam(d) ?? d.order[0] ?? null
}

/** Ходы команды для РИСОВАНИЯ карты: пока на экране модалка вердикта (`hideCurrent`), исход текущего хода на карте ещё не показан
 *  (карта «опаздывает» за модалкой: сначала ✓/✗, потом модалка сворачивается в цифру и дорога открывается). */
export function mazeDisplayMoves(d: MazeState, team: string, hideCurrent: boolean): MazeMove[] {
  const mv = mazeMovesOf(d, team)
  if (!hideCurrent || d.stage !== 'verdict' || !d.cur || d.cur.team !== team) return mv
  return mv.filter(m => m.turn !== d.cur!.turn)
}

/** Выбор дверей на развилке команды: номер развилки, цифры и закрытые (тупики) — для маяков. */
export function mazeBeaconDoors(maze: Maze, moves: MazeMove[]): { fork: number; doors: { digit: number; dead: boolean; cell: Cell }[] } | null {
  const f = moves.filter(m => m.outcome === 'forward').length
  const fork = maze.forks[f]
  if (!fork) return null
  const dead = new Set(moves.filter(m => m.fork === f && m.outcome === 'dead').map(m => m.door))
  return { fork: f, doors: fork.doors.map(x => ({ digit: x.digit, dead: dead.has(x.digit), cell: x.cells[0] })) }
}

export { mazeMovesOf }
