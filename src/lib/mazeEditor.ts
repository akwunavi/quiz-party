// ═══ «Лабиринт»: редактор — шаблон раунда, границы настроек, проверка пакета (10.139, HANDOFF §3he, этап 6) ═══
// Чистая логика без сети и React. Один трек = один вопрос раунда (`pack_questions`): звук — `media.question[0]`, верный ответ —
// `answer.correct` (free_text), «принимаем также» — `answer.accept`. Темы у трека НЕТ (в отличие от дуэли): залу объявлять нечего,
// трек выпадает жребием. Границы настроек — РОВНО те же, что у игры и пульта: зажим делает `mazeAdmin.fitMazeSetting` на пустом состоянии
// (одна копия правил, тест гоняет весь диапазон и сверяет с `mazeSettingsOf`), здесь — объяснения и шаблон нового раунда.
import type { MazeState, MazeSettings, Question } from '../types/quiz'
import { MAZE_DEFAULTS, MAZE_LIMITS, MAZE_MAX_PLACES, mazeSettingsOf, type MazeCfg } from './maze'
import { fitMazeSetting as fitMazeAdminSetting, mazeSettingDefs, mazePatchFor, type MazeSettingDef, type MazeSettingKey } from './mazeAdmin'
import { hasQuestionAudio } from './questionFields'
import { variantCollisions } from './melodyJudge'

export type MazeEditorSettings = Required<Pick<MazeSettings, 'pathLen' | 'pauseSec' | 'previewSec' | 'answerSec' | 'listenMin' | 'listenMax'
  | 'perCorrect' | 'placePoints' | 'chooseMode' | 'autoJudge' | 'judgeParts'>>

/** Настройки НОВОГО раунда лабиринта. `autoJudge: true` — РЕКОМЕНДАЦИЯ (как у дуэли: ответ набирается на телефоне, без автопроверки каждый
 *  ответ судить руками); у уже созданных раундов значение не трогаем. `judgeParts: 'all'` — безопаснее: одна часть ответа уходит на проверку ведущему. */
export const MAZE_ROUND_DEFAULTS: MazeEditorSettings = {
  pathLen: MAZE_DEFAULTS.pathLen, pauseSec: MAZE_DEFAULTS.pauseSec, previewSec: MAZE_DEFAULTS.previewSec, answerSec: MAZE_DEFAULTS.answerSec,
  listenMin: MAZE_DEFAULTS.listenMin, listenMax: MAZE_DEFAULTS.listenMax, perCorrect: MAZE_DEFAULTS.perCorrect,
  placePoints: [...MAZE_DEFAULTS.placePoints], chooseMode: 'voice', autoJudge: true, judgeParts: 'all',
}

export type MazeNumKey = MazeSettingKey
/** Границы числовых настроек (включительно): те же `MAZE_LIMITS`, что у игры. `place*` — очки за 1/2/3 место. */
export const MAZE_EDIT_LIMITS: Record<MazeNumKey, { min: number; max: number; step: number }> = (() => {
  const L = MAZE_LIMITS
  return {
    pathLen: { min: L.pathLen[0], max: L.pathLen[1], step: 1 },
    perCorrect: { min: L.perCorrect[0], max: L.perCorrect[1], step: 0.5 },
    place1: { min: L.place[0], max: L.place[1], step: 0.5 },
    place2: { min: L.place[0], max: L.place[1], step: 0.5 },
    place3: { min: L.place[0], max: L.place[1], step: 0.5 },
    pauseSec: { min: L.pauseSec[0], max: L.pauseSec[1], step: 1 },
    answerSec: { min: L.answerSec[0], max: L.answerSec[1], step: 1 },
    previewSec: { min: L.previewSec[0], max: L.previewSec[1], step: 1 },
    listenMin: { min: L.listenMin[0], max: L.listenMin[1], step: 1 },
    listenMax: { min: L.listenMax[0], max: L.listenMax[1], step: 1 },
  }
})()

/** Пустое состояние для зажима «вне игры»: никто не ходил — длину пути менять можно в любых границах. */
const NO_GAME: MazeState = { seed: 0, teamSeeds: {}, order: [], startScores: {}, turn: 0, stage: 'idle', moves: [], guessed: [] }

/** Настройки раунда для показа в редакторе: ровно то, что прочтёт игра (`mazeSettingsOf`, не бумага). */
export function mazeSettingsView(settings: unknown): MazeEditorSettings {
  const g: MazeCfg = mazeSettingsOf(settings)
  return { ...g, placePoints: [...g.placePoints] }
}

/** Значение настройки → в допустимые границы + объяснение, если пришлось менять (`note` пуст — принято как есть).
 *  `cur` — текущие настройки раунда (нужны «от»/«до» отрывка: одно не может обогнать другое). Те же слова, что на пульте. */
export function fitMazeSetting(key: MazeNumKey, raw: number, cur: MazeEditorSettings): { value: number; note: string | null } {
  const r = fitMazeAdminSetting(NO_GAME, key, Number(raw), cur)
  return { value: r.value, note: r.note ?? null }
}

/** Что писать в `pack_rounds.settings` при смене настройки: таблица мест уходит целиком, остальное — одним полем. */
export function mazeSettingsPatch(key: MazeNumKey, value: number, cur: Pick<MazeEditorSettings, 'placePoints'>): Record<string, unknown> {
  return mazePatchFor(key, value, cur) as Record<string, unknown>
}

/** Подписи/границы полей для формы: те же определения, что на пульте (`mazeSettingDefs`). */
export const mazeEditorDefs = (cfg: MazeEditorSettings): MazeSettingDef[] => mazeSettingDefs(cfg)

/** Очки за 4-е место (если ведущий задал таблицу из четырёх значений на пульте/в раунде) — редактор его не теряет: показывает как есть. */
export const mazeExtraPlaces = (cfg: Pick<MazeEditorSettings, 'placePoints'>): number[] => cfg.placePoints.slice(3, MAZE_MAX_PLACES)

// ── проверки пакета ─────────────────────────────────────

/** Трек раунда — вопрос со звуком и верным ответом (темы нет). */
export interface MazeTrackLike { question_text?: string; media: Question['media']; answer: Question['answer']; hidden?: boolean }

/** Ответ трека при правке «верного ответа»: `display` = ВЕСЬ ответ, варианты написания живут в `accept` (как у дуэли, 10.132). */
export function mazeCorrectAnswer(prev: Question['answer'], v: string): Question['answer'] {
  const base = prev.mode === 'free_text' ? prev : { mode: 'free_text' as const }
  return { ...base, mode: 'free_text', correct: v, display: v.trim() } as Question['answer']
}

/** Чего не хватает треку для игры (пусто — трек годен). Обязательны аудио и верный ответ. */
export function mazeTrackProblems(q: MazeTrackLike): string[] {
  const out: string[] = []
  if (!hasQuestionAudio(q.media.question)) out.push('нет аудиофайла')
  if (q.answer.mode !== 'free_text') out.push('тип ответа должен быть текстовым')
  else if (!q.answer.correct.trim()) out.push('нет верного ответа')
  return out
}

/** Число команд, из которого считаем нужное число треков, пока в редакторе игры нет (на пульте «команд 3» — типичный состав). */
export const MAZE_TEAMS_HINT = 3
/** На одну мелодию пути в среднем уходит ≈ 1,75 трека (промахи возвращаются в пул, тупики сгорают), в худшем случае ≈ 2,5 (решение 12.4). */
export const MAZE_TRACKS_AVG = 1.75
export const MAZE_TRACKS_WORST = 2.5

/** Сколько треков нужно: минимум (каждая мелодия пути — свой трек), в среднем, рекомендация (худший случай). */
export function mazeTracksNeed(teams: number, pathLen: number): { min: number; avg: number; rec: number } {
  const base = teams * pathLen
  return { min: base, avg: Math.ceil(base * MAZE_TRACKS_AVG), rec: Math.ceil(base * MAZE_TRACKS_WORST) }
}

/** Хватает ли треков: предупреждение текстом или null. Жёсткое — меньше «команды × мелодии» (раунд закончится раньше срока),
 *  мягкое — меньше среднего расхода (≈ 1,75 на мелодию). Рекомендация во всех текстах — 2,5 на мелодию с запасом. */
export function mazeTracksNote(tracks: number, pathLen: number, teams = MAZE_TEAMS_HINT): string | null {
  const need = mazeTracksNeed(teams, pathLen)
  const c = `команд ${teams}, ${pathLen} мелодий на пути`
  if (tracks < need.min) return `Треков ${tracks}: на ${c} нужно минимум ${need.min} — раунд закончится раньше срока (рекомендуется ${need.rec})`
  if (tracks < need.avg) return `Треков ${tracks}: на ${c} в среднем нужно ≈ ${need.avg}, может не хватить (рекомендуется ${need.rec})`
  return null
}

/** Предупреждения автопроверки: тот же анализ, что у «Угадай мелодии» (`variantCollisions`). */
export function mazeVariantWarnings(qs: readonly MazeTrackLike[]): string[] {
  const tracks = qs.map(q => q.answer.mode === 'free_text' ? { correct: q.answer.correct, accept: q.answer.accept } : { correct: '' })
  const seen = new Set<string>(), out: string[] = []
  for (const c of variantCollisions([{ tracks }])) {
    const k = `${c.from.i}|${c.to.i}|${c.text.toLowerCase()}`
    if (seen.has(k)) continue
    seen.add(k)
    out.push(`трек ${c.from.i + 1}: вариант «${c.text}» засчитался бы и на треке ${c.to.i + 1}`)
  }
  return out
}

/** Тема оформления, в которой лабиринт выглядит как задумано. Остальные темы получают классическую сцену (решение плана 12б). */
export const MAZE_THEME_OK = 'classic'
