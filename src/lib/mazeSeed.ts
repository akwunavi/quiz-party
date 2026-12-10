// ═══ «Лабиринт»: ответы демо-команд для репетиции (`?dev=1`, 10.139, HANDOFF §3he, этап 6) ═══
// Чистая функция без сети: прогоняет раунд НАСТОЯЩИМИ переходами (`maze.ts`) со случайными вердиктами и возвращает строки так же,
// как их пишет игра: по строке на ход (`q-maze-<раунд>-<ход>`, `is_correct`) и по строке-итогу на команду (`q-maze-res-<раунд>`,
// `stake` = очки). К JSON итога репетиция добавляет `forwards` и `order` (в игре их нет): независимая сверка (`devSeedCheck.ts`) без них
// не расставила бы места не вышедших команд. Сверка НЕ импортирует maze.ts/totals.ts — это единственный вход игровой логики сюда.
import type { Question } from '../types/quiz'
import {
  mazeChoose, mazeClosedDoors, mazeListenDone, mazeMoveRef, mazeOpenTurn, mazeResRef, mazeScores, mazeSettingsOf, mazeStartListen, mazeVerdict, newMaze,
  mazeForwards,
} from './maze'
import { mazeDoors } from './mazeGen'

export interface MazeSeedRow {
  team_id: string; game_id: string; question_ref: string; round_number: number; answer_text: string
  is_correct: boolean | null; stake?: number; updated_at: string
}

/** Верный текст ответа трека (как у остальных механик сида) и заведомо неверный. */
const correctText = (q: Question | undefined): string => {
  const a = q?.answer
  const first = a && a.mode === 'free_text' ? (a.correct ?? '').split(' / ')[0]?.trim() : ''
  return first && first !== '—' ? first : 'верный ответ'
}

export function mazeSeedRows(
  round: { settings: unknown; questions: Question[] }, roundNumber: number, gameId: string, teamIds: string[],
  rng: () => number, at: string, luck = 0.65, wrong: string[] = ['не знаем', 'вариант наугад', 'тестовый ответ', '42'],
): MazeSeedRow[] {
  const tracks = round.questions.filter(q => !q.hidden)
  if (teamIds.length < 2 || tracks.length === 0) return []
  const cfg = mazeSettingsOf(round.settings)
  let d = newMaze({ round: roundNumber, game: gameId }, teamIds, Object.fromEntries(teamIds.map(t => [t, 0])), rng)
  const rows: MazeSeedRow[] = []
  for (let guard = 0; guard < 4000; guard++) {
    const open = mazeOpenTurn(d, tracks.length)
    if (!open) break
    d = open
    if (d.stage === 'done' || !d.cur) break
    const cur = d.cur
    const closed = new Set(mazeClosedDoors(d, cur.team, cur.fork))
    const free = mazeDoors(d.seed, d.teamSeeds[cur.team] ?? 0, cur.fork).filter(x => !closed.has(x.digit))
    const door = free[Math.min(free.length - 1, Math.floor(rng() * free.length))]
    const chosen = mazeChoose(d, cur.team, door.digit, tracks.length, rng, at)
    if (!chosen) break
    d = chosen
    if (d.stage === 'done' || !d.cur) break
    const track = d.cur.track ?? 0
    d = mazeListenDone(mazeStartListen(d, 0, cfg.listenMin) ?? d, at) ?? d
    const ok = rng() < luck
    const v = mazeVerdict(d, cur.team, ok, 'host', at, cfg)
    if (!v) break
    d = v
    rows.push({
      team_id: cur.team, game_id: gameId, question_ref: mazeMoveRef(roundNumber, cur.turn), round_number: roundNumber,
      answer_text: ok ? correctText(tracks[track]) : wrong[Math.floor(rng() * wrong.length)], is_correct: ok, updated_at: at,
    })
  }
  // итоги: к строкам игры добавлены `forwards` и `order` (только репетиция, см. шапку)
  const done = d.stage === 'done' ? d : { ...d, stage: 'done' as const, cur: undefined }
  const sc = mazeScores(done, cfg)
  for (const team of done.order) {
    rows.push({
      team_id: team, game_id: gameId, question_ref: mazeResRef(roundNumber), round_number: roundNumber, is_correct: null, updated_at: at,
      stake: sc[team]?.pts ?? 0,
      answer_text: JSON.stringify({
        place: sc[team]?.place ?? 0, correct: sc[team]?.correct ?? 0, moves: done.moves.filter(m => m.team === team).length,
        exitTurn: done.exits?.[team] ?? null, forwards: mazeForwards(done, team), order: done.order,
      }),
    })
  }
  return rows
}
