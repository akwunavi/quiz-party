// ═══ «Лабиринт»: что показывает ПУЛЬТ ведущего — чистые решения без DOM, сети и часов (10.137, HANDOFF §3he, этап 4) ═══
// Компонент `pages/admin/MazeControls.tsx` только раскладывает готовые решения по разметке: на какой ленте стадий мы, какая кнопка
// главная, какие двери есть у команды, кому доступно «всё-таки верно», в каких границах настройка. Образец — `lib/duelAdmin.ts`.
// Важно: в решениях пульта НЕТ вида двери (вперёд/тупик) — пульт знает только цифры и закрытые двери; верный выбор не подсказываем.
import type { Answer, MazeOver, MazeState } from '../types/quiz'
import { MAZE_LIMITS, MAZE_MAX_PLACES, fitMazePathLen, mazeClosedDoors, mazeMoveRef, mazeMovesOf, type MazeCfg } from './maze'
import { mazeDoors } from './mazeGen'
import type { MazeOverrideTarget } from './mazeActions'

/** Лента стадий пульта: Дверь · Пауза · Отрывок · Ответ · Итог. До выбора двери (в том числе показ карты) — «Дверь», конец — «Итог». */
export const MAZE_STEPS = ['Дверь', 'Пауза', 'Отрывок', 'Ответ', 'Итог'] as const
export function mazeStep(d: Pick<MazeState, 'stage'>): number {
  switch (d.stage) {
    case 'idle': case 'preview': case 'choose': return 0
    case 'pause': return 1
    case 'listen': return 2
    case 'answering': return 3
    default: return 4
  }
}

/** Номер круга ходящей команды: сколько её ходов уже сыграно + 1 (у вышедших команд круги не «съезжают», в отличие от `turn / команд`). */
export function mazeCircle(d: MazeState): number {
  const t = d.cur?.team ?? d.order[0]
  return t ? mazeMovesOf(d, t).length + (d.stage === 'verdict' ? 0 : 1) : 1
}

export type MazeMainKind = 'start' | 'skip_preview' | 'choosing' | 'pausing' | 'playing' | 'waiting' | 'next' | 'finish'
/** Главная кнопка внизу. `live` — состояние, а не действие (выбор двери ждём, пауза, отрывок играет, ждём ответ): кнопка живая — по
 *  нажатию объяснит, но ничего не пишет. `team` — чьё имя в подписи, `sec` — секунды в подписи. */
export interface MazeMain { kind: MazeMainKind; live: boolean; team: string | null; sec: number | null }

export function mazeMain(d: MazeState, o: { nowMs: number; answerLeftSec?: number }): MazeMain {
  const team = d.cur?.team ?? null
  const left = (iso?: string) => (iso ? Math.max(0, Math.ceil((Date.parse(iso) - o.nowMs) / 1000)) : 0)
  switch (d.stage) {
    case 'idle': return { kind: 'start', live: false, team: null, sec: null }
    case 'preview': return { kind: 'skip_preview', live: false, team, sec: left(d.cur?.previewUntil) }
    case 'choose': return { kind: 'choosing', live: true, team, sec: null }
    case 'pause': return { kind: 'pausing', live: true, team, sec: left(d.cur?.pauseUntil) }
    case 'listen': return { kind: 'playing', live: true, team, sec: d.cur?.listenSec ?? null }
    case 'answering': return { kind: 'waiting', live: true, team, sec: o.answerLeftSec ?? 0 }
    case 'verdict': return { kind: 'next', live: false, team, sec: left(d.cur?.nextAt) }
    default: return { kind: 'finish', live: false, team: null, sec: null }
  }
}

export interface MazeDoorChoice { digit: number; closed: boolean; chosen: boolean }
export interface MazeDoorPanel { team: string; fork: number; doors: MazeDoorChoice[] }
/** Сетка дверей на стадиях выбора (`choose`) и паузы (`pause`: выбранная подсвечена, можно передумать). Число дверей и цифры — как у
 *  лабиринта команды (`mazeDoors` — те же цифры, что в `forkOf(buildMaze(...))`; сверено тестом), закрытые — дороги-тупики, где команда
 *  уже была. Какая дверь верная — не выдаём. Остальные стадии — null. */
export function mazeDoorChoices(d: MazeState): MazeDoorPanel | null {
  const cur = d.cur
  if (!cur || (d.stage !== 'choose' && d.stage !== 'pause')) return null
  const closed = new Set(mazeClosedDoors(d, cur.team, cur.fork))
  const doors = mazeDoors(d.seed, d.teamSeeds[cur.team] ?? 0, cur.fork)
    .map(x => ({ digit: x.digit, closed: closed.has(x.digit), chosen: d.stage === 'pause' && cur.door === x.digit }))
  return { team: cur.team, fork: cur.fork, doors }
}

/** Строка ответа команды в ходе (`q-maze-<раунд>-<ход>`). */
export const mazeAnswerRow = (answers: Answer[], round: number, turn: number | undefined, team: string | null | undefined): Answer | undefined =>
  team && turn != null ? answers.find(a => a.team_id === team && a.question_ref === mazeMoveRef(round, turn)) : undefined

/** «✓ Всё-таки верно»: пока ход ещё висит на вердикте и он оказался промахом (дальше ход уходит сам — позиция задним числом не
 *  переписывается, см. `overrideMazeMiss`). Есть строка ответа — она цель; нет (ответ вслух, «Пас» по времени) — команда + ссылка на ход,
 *  строку «(вслух)» создаст запись после CAS. Иначе null. */
export function mazeOverrideTarget(d: MazeState, answers: Answer[], round: number): MazeOverrideTarget | null {
  const cur = d.cur
  const last = d.moves[d.moves.length - 1]
  if (d.stage !== 'verdict' || !cur || !last || last.turn !== cur.turn || last.team !== cur.team || last.ok) return null
  return mazeAnswerRow(answers, round, cur.turn, cur.team) ?? { team_id: cur.team, question_ref: mazeMoveRef(round, cur.turn) }
}

/** Итог хода для плашки на вердикте: чем кончился последний ход. */
export function mazeLastOutcome(d: MazeState): 'forward' | 'dead' | 'miss' | null {
  const last = d.moves[d.moves.length - 1]
  return d.stage === 'verdict' && last && d.cur && last.turn === d.cur.turn ? last.outcome : null
}

// ── настройки ───────────────────────────────────────────
export type MazeSettingKey = 'pathLen' | 'perCorrect' | 'place1' | 'place2' | 'place3' | 'pauseSec' | 'answerSec' | 'previewSec' | 'listenMin' | 'listenMax'
export interface MazeSettingDef { key: MazeSettingKey; label: string; value: number; step: number; min: number; max: number; unit: string }

/** Строки блока настроек: подпись, текущее значение, шаг и границы (те же, что в `mazeSettingsOf`/`mazeSetOver`). */
export function mazeSettingDefs(cfg: MazeCfg): MazeSettingDef[] {
  const L = MAZE_LIMITS
  const place = (i: number): MazeSettingDef => ({ key: `place${i + 1}` as MazeSettingKey, label: `Очки за ${i + 1} место`, value: cfg.placePoints[i] ?? 0, step: 1, min: L.place[0], max: L.place[1], unit: '' })
  return [
    { key: 'pathLen', label: 'Мелодий на пути', value: cfg.pathLen, step: 1, min: L.pathLen[0], max: L.pathLen[1], unit: '' },
    place(0), place(1), place(2),
    { key: 'perCorrect', label: 'За верный ответ', value: cfg.perCorrect, step: 0.5, min: L.perCorrect[0], max: L.perCorrect[1], unit: '' },
    { key: 'pauseSec', label: 'Пауза перед треком', value: cfg.pauseSec, step: 1, min: L.pauseSec[0], max: L.pauseSec[1], unit: ' с' },
    { key: 'listenMin', label: 'Отрывок, от', value: cfg.listenMin, step: 5, min: L.listenMin[0], max: L.listenMin[1], unit: ' с' },
    { key: 'listenMax', label: 'Отрывок, до', value: cfg.listenMax, step: 5, min: L.listenMax[0], max: L.listenMax[1], unit: ' с' },
    { key: 'answerSec', label: 'Время на ответ', value: cfg.answerSec, step: 5, min: L.answerSec[0], max: L.answerSec[1], unit: ' с' },
    { key: 'previewSec', label: 'Показ карты', value: cfg.previewSec, step: 5, min: L.previewSec[0], max: L.previewSec[1], unit: ' с' },
  ]
}

const round05 = (n: number) => Math.round(n * 2) / 2
const fmtN = (n: number) => String(n).replace('.', ',')

/** Допустимое значение настройки и объяснение, если поставлено не то, что просили (границы, замороженная длина пути, «от» не больше «до»).
 *  `note` пишется в подсказку (`useHint`), а не в тишину: серая кнопка молчит. Не изменилось — `value === текущее`, `note` есть. */
export function fitMazeSetting(d: MazeState, key: MazeSettingKey, want: number, cfg: MazeCfg): { value: number; note?: string } {
  const L = MAZE_LIMITS
  const num = (v: number, lim: readonly [number, number], step: number) => Math.min(lim[1], Math.max(lim[0], Math.round(v / step) * step))
  switch (key) {
    case 'pathLen': {
      if (want > L.pathLen[1]) return { value: cfg.pathLen === L.pathLen[1] ? cfg.pathLen : L.pathLen[1], note: `Длина пути — не больше ${L.pathLen[1]} мелодий.` }
      if (want < L.pathLen[0]) return { value: cfg.pathLen === L.pathLen[0] ? cfg.pathLen : L.pathLen[0], note: `Длина пути — не меньше ${L.pathLen[0]} мелодий.` }
      return fitMazePathLen(d, want, cfg.pathLen)
    }
    case 'perCorrect': {
      const v = num(want, L.perCorrect, 0.5)
      return v !== round05(want) ? { value: v, note: `За верный ответ — от ${L.perCorrect[0]} до ${L.perCorrect[1]} очков, шаг 0,5.` } : { value: v }
    }
    case 'place1': case 'place2': case 'place3': {
      const v = num(want, L.place, 0.5)
      return v !== round05(want) ? { value: v, note: `Очки за место — от ${L.place[0]} до ${L.place[1]}.` } : { value: v }
    }
    case 'pauseSec': {
      const v = num(want, L.pauseSec, 1)
      return v !== Math.round(want) ? { value: v, note: `Пауза перед треком — от ${L.pauseSec[0]} до ${L.pauseSec[1]} секунд: короче не успеть выдохнуть, длиннее зал заскучает.` } : { value: v }
    }
    case 'answerSec': {
      const v = num(want, L.answerSec, 1)
      return v !== Math.round(want) ? { value: v, note: `Время на ответ — от ${L.answerSec[0]} до ${L.answerSec[1]} секунд: меньше не успеют набрать на телефоне, больше — зал заскучает.` } : { value: v }
    }
    case 'previewSec': {
      const v = num(want, L.previewSec, 1)
      return v !== Math.round(want) ? { value: v, note: `Показ карты — от ${L.previewSec[0]} до ${L.previewSec[1]} секунд (0 — без показа).` } : { value: v }
    }
    case 'listenMin': {
      const v = num(want, L.listenMin, 1)
      // «от» не больше «до» проверяется ПЕРВЫМ: зажатое в границы значение тоже может обогнать «до» (игра читала бы тогда другое число, 10.139)
      if (v > cfg.listenMax) return { value: cfg.listenMin, note: `Нижняя граница отрывка не может быть больше верхней (${cfg.listenMax} с) — сначала поднимите «до».` }
      if (v !== Math.round(want)) return { value: v, note: `Отрывок — не короче ${L.listenMin[0]} и не длиннее ${L.listenMin[1]} секунд.` }
      return { value: v }
    }
    case 'listenMax': {
      const v = num(want, L.listenMax, 1)
      if (v < cfg.listenMin) return { value: cfg.listenMax, note: `Верхняя граница отрывка не может быть меньше нижней (${cfg.listenMin} с) — сначала опустите «от».` }
      if (v !== Math.round(want)) return { value: v, note: `Отрывок — не длиннее ${L.listenMax[1]} секунд.` }
      return { value: v }
    }
  }
}

/** Запись настройки на игре (`setMazeOver`): таблица мест уходит целиком (до `MAZE_MAX_PLACES` значений), остальное — одним полем. */
export function mazePatchFor(key: MazeSettingKey, value: number, cfg: Pick<MazeCfg, 'placePoints'>): MazeOver {
  if (key === 'place1' || key === 'place2' || key === 'place3') {
    const i = Number(key.slice(5)) - 1
    const table = [...cfg.placePoints]
    while (table.length <= i) table.push(0)
    table[i] = value
    return { placePoints: table.slice(0, MAZE_MAX_PLACES) }
  }
  return { [key]: value } as MazeOver
}

/** Подпись значения настройки: целое или с запятой, с единицей. */
export const mazeSettingText = (def: Pick<MazeSettingDef, 'value' | 'unit'>): string => `${fmtN(def.value)}${def.unit}`
