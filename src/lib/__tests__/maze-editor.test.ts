// ═══ «Лабиринт», этап 6 (10.139): редактор, проверка пакета, предпросмотр, прочие места механики, репетиция ═══
// Правила словами: границы настроек редактора — те же, что у игры (`mazeSettingsOf`/`mazeSetOver`), и редактор НЕ записывает то, что игра
// перечитала бы иначе; трек годен, когда есть аудио и верный ответ (темы нет); нехватка треков/тема/бумага — предупреждения;
// предпросмотр рисует состояние, которое боевой экран читает через `mazeOf` с `game_id: ''`; сверка репетиции сходится с боевым подсчётом.
import { describe, it, expect, vi } from 'vitest'
import { rng } from '../anagram'

vi.mock('../supabase', () => ({ supabase: {} }))
const store = vi.hoisted(() => ({ teams: [] as unknown[], answers: [] as { team_id: string; round_number: number; question_ref: string; stake?: number; is_correct?: boolean | null; answer_text?: string }[] }))
vi.mock('../transport', () => ({
  room: {
    listTeams: async () => store.teams,
    listAnswers: async () => store.answers,
    upsertAnswers: async (rows: typeof store.answers) => { store.answers.push(...rows) },
  },
}))
vi.mock('../gameActions', () => ({ registerTeam: vi.fn() }))

import {
  MAZE_EDIT_LIMITS, MAZE_ROUND_DEFAULTS, MAZE_TEAMS_HINT, fitMazeSetting, mazeCorrectAnswer, mazeSettingsPatch, mazeSettingsView, mazeTrackProblems,
  mazeTracksNeed, mazeTracksNote, mazeVariantWarnings, type MazeNumKey,
} from '../mazeEditor'
import { MAZE_LIMITS, mazeOf, mazePlaces, mazeScores, mazeSetOver, mazeSettingsOf, newMaze } from '../maze'
import { mazeScreen } from '../mazeView'
import { mazeDoors } from '../mazeGen'
import { MAZE_PREVIEW_STAGES, previewMazeState } from '../previewMaze'
import { previewGameState, previewStages, previewTeams } from '../previewState'
import { validatePack } from '../validate'
import { generateRoundRules } from '../roundRules'
import { metaLine } from '../roundMeta'
import { estimateRoundMinutes } from '../duration'
import { questionFields, reverseAllowed } from '../questionFields'
import { buildSlidePlan } from '../pptxExport'
import { exportAnswersCsv } from '../exportAnswers'
import { roundTileInfo, roundCounts } from '../../pages/editor/roundTile'
import { checkRoundScoring, seedRoundAnswers } from '../devSeed'
import { mazeSeedRows } from '../mazeSeed'
import { expectedMaze, isServiceRef, remapStakesRef } from '../devSeedCheck'
import { computeTotals } from '../totals'
import type { LoadedPack, LoadedRound } from '../packLoader'
import type { Question } from '../../types/quiz'

const track = (over: Partial<Question> & { correct?: string; accept?: string[] } = {}): Question => {
  const { correct = 'Мурка', accept, ...rest } = over
  return {
    id: `q${Math.random().toString(36).slice(2, 8)}`, round_id: 'r1', position: 0, question_text: '', hidden: false,
    media: { question: ['p/a.mp3'], answer: [] }, answer: { mode: 'free_text', correct, display: correct, ...(accept ? { accept } : {}) },
    answer_note: null, service: {}, is_final_question: false, status: 'ready', ...rest,
  } as Question
}
const tracks = (n: number) => Array.from({ length: n }, (_, i) => track({ id: `t${i}`, correct: `Ответ ${i}` }))
const round = (over: Record<string, unknown> = {}): LoadedRound => ({
  id: 'r1', pack_id: 'p1', position: 0, mechanic: 'maze', title_lines: ['ЛАБИРИНТ'], rules: ['Правило'], rules_audio: null, timer_seconds: 30,
  settings: { ...MAZE_ROUND_DEFAULTS, pathLen: 3 }, off_scoreboard: false, answers_reveal: 'after_round', meta_line_override: null, status: 'ready',
  questions: tracks(24), ...over,
}) as unknown as LoadedRound
const pack = (rounds: LoadedRound[], settings: Record<string, unknown> = {}, theme = 'classic'): LoadedPack =>
  ({ id: 'p1', name: 'Тест', theme, status: 'ready', settings, rounds }) as unknown as LoadedPack
const mazeProblems = (p: LoadedPack) => validatePack(p).filter(x => x.text.startsWith('Лабиринт')).map(x => x.text)

const KEYS = Object.keys(MAZE_EDIT_LIMITS) as MazeNumKey[]
const gameValue = (settings: unknown, key: MazeNumKey): number => {
  const c = mazeSettingsOf(settings)
  return key === 'place1' ? c.placePoints[0] : key === 'place2' ? c.placePoints[1] : key === 'place3' ? c.placePoints[2] : c[key]
}

describe('шаблон нового раунда и границы настроек', () => {
  it('шаблон: путь 10, пауза 3, показ 20, ответ 15, отрывок 15–30, 0,5, места 5/3/2, вслух, автопроверка включена — и игра читает его без изменений', () => {
    expect(MAZE_ROUND_DEFAULTS).toEqual({ pathLen: 10, pauseSec: 3, previewSec: 20, answerSec: 15, listenMin: 15, listenMax: 30, perCorrect: 0.5,
      placePoints: [5, 3, 2], chooseMode: 'voice', autoJudge: true, judgeParts: 'all' })
    expect(mazeSettingsOf(MAZE_ROUND_DEFAULTS)).toEqual(MAZE_ROUND_DEFAULTS)
    expect(mazeSettingsView(MAZE_ROUND_DEFAULTS)).toEqual(MAZE_ROUND_DEFAULTS)
  })
  it('границы редактора = границы игры (`MAZE_LIMITS`), шаги 0,5 у очков', () => {
    const L = MAZE_LIMITS
    expect(MAZE_EDIT_LIMITS.pathLen).toEqual({ min: L.pathLen[0], max: L.pathLen[1], step: 1 })
    expect(MAZE_EDIT_LIMITS.answerSec).toEqual({ min: 10, max: 60, step: 1 })
    expect(MAZE_EDIT_LIMITS.previewSec).toEqual({ min: 0, max: 60, step: 1 })
    expect(MAZE_EDIT_LIMITS.perCorrect.step).toBe(0.5); expect(MAZE_EDIT_LIMITS.place1.step).toBe(0.5)
    expect(MAZE_EDIT_LIMITS.pathLen.min).toBe(3); expect(MAZE_EDIT_LIMITS.pathLen.max).toBe(30)
  })
  it('время на ответ меньше 10 с — записывается 10 с объяснением; путь 2 → 3 и 31 → 30 с объяснением; ровно в границе — без заметки', () => {
    const cur = mazeSettingsView({})
    expect(fitMazeSetting('answerSec', 5, cur)).toMatchObject({ value: 10 }); expect(fitMazeSetting('answerSec', 5, cur).note).toMatch(/от 10 до 60/)
    expect(fitMazeSetting('answerSec', 10, cur)).toEqual({ value: 10, note: null })
    expect(fitMazeSetting('answerSec', 99, cur).value).toBe(60)
    expect(fitMazeSetting('pathLen', 2, cur)).toMatchObject({ value: 3 }); expect(fitMazeSetting('pathLen', 2, cur).note).toMatch(/не меньше 3/)
    expect(fitMazeSetting('pathLen', 31, cur)).toMatchObject({ value: 30 }); expect(fitMazeSetting('pathLen', 31, cur).note).toMatch(/не больше 30/)
    expect(fitMazeSetting('pathLen', 12, cur)).toEqual({ value: 12, note: null })
    expect(fitMazeSetting('previewSec', 0, cur)).toEqual({ value: 0, note: null })      // 0 — «без показа», допустимо
    expect(fitMazeSetting('pauseSec', 11, cur)).toMatchObject({ value: 10 })
    expect(fitMazeSetting('perCorrect', 11, cur)).toMatchObject({ value: 10 })
  })
  it('«от» не больше «до» и наоборот: значение остаётся прежним, подсказка объясняет', () => {
    const cur = mazeSettingsView({})        // 15…30
    const a = fitMazeSetting('listenMin', 40, cur)
    expect(a.value).toBe(15); expect(a.note).toMatch(/не может быть больше верхней/)
    const b = fitMazeSetting('listenMax', 10, cur)
    expect(b.value).toBe(30); expect(b.note).toMatch(/не может быть меньше нижней/)
    expect(fitMazeSetting('listenMax', 45, cur)).toEqual({ value: 45, note: null })
  })
  it('редактор не пишет того, что игра перечитала бы иначе: для любого ввода fit → запись → mazeSettingsOf даёт то же число (ВЕСЬ диапазон)', () => {
    for (const key of KEYS) {
      const { min, max } = MAZE_EDIT_LIMITS[key]
      for (let raw = min - 7; raw <= max + 7; raw += 0.5) {
        const base = mazeSettingsView({})
        const fit = fitMazeSetting(key, raw, base)
        expect(fit.value, `${key}=${raw}`).toBeGreaterThanOrEqual(min); expect(fit.value, `${key}=${raw}`).toBeLessThanOrEqual(max)
        const settings = { ...mazeSettingsPatch(key, fit.value, base) }
        expect(gameValue(settings, key), `${key}=${raw}`).toBe(fit.value)
        // и то же самое пульт делает на игре (`mazeSetOver`): одна копия правил
        const d = newMaze({ round: 0, game: 'g' }, ['a', 'b'], { a: 0, b: 0 }, rng(1))
        const over = mazeSetOver(d, mazeSettingsPatch(key, fit.value, base) as never, {})
        const viaGame = mazeSettingsOf({}, over?.over ?? d.over)
        const val = key === 'place1' ? viaGame.placePoints[0] : key === 'place2' ? viaGame.placePoints[1] : key === 'place3' ? viaGame.placePoints[2] : viaGame[key]
        expect(val, `пульт ${key}=${raw}`).toBe(fit.value)
      }
    }
  })
  it('таблица мест: правка одного места не теряет четвёртое; пустая таблица — по умолчанию', () => {
    const cur = mazeSettingsView({ placePoints: [5, 3, 2, 1] })
    expect(mazeSettingsPatch('place2', 4, cur)).toEqual({ placePoints: [5, 4, 2, 1] })
    expect(mazeSettingsPatch('place1', 6.5, mazeSettingsView({}))).toEqual({ placePoints: [6.5, 3, 2] })
  })
  it('вид настроек: нет записи — значения по умолчанию, автопроверка выключена (как у старого раунда)', () => {
    const v = mazeSettingsView({})
    expect(v).toMatchObject({ pathLen: 10, answerSec: 15, chooseMode: 'voice', autoJudge: false })
    expect(mazeSettingsView({ autoJudge: true, chooseMode: 'phones', answerSec: 20 })).toMatchObject({ autoJudge: true, chooseMode: 'phones', answerSec: 20 })
  })
})

describe('проверка трека и числа треков', () => {
  it('трек годен только с аудио и верным ответом (темы нет); не текстовый ответ — отдельная причина', () => {
    expect(mazeTrackProblems(track())).toEqual([])
    expect(mazeTrackProblems(track({ media: { question: [], answer: [] } } as never))).toEqual(['нет аудиофайла'])
    expect(mazeTrackProblems(track({ correct: '  ' }))).toEqual(['нет верного ответа'])
    expect(mazeTrackProblems(track({ answer: { mode: 'none', display: '' } } as never))).toContain('тип ответа должен быть текстовым')
    expect(mazeTrackProblems(track({ question_text: '' }))).toEqual([])
  })
  it('сколько нужно треков: минимум команды × путь, в среднем ×1,75, рекомендация ×2,5', () => {
    expect(mazeTracksNeed(3, 10)).toEqual({ min: 30, avg: 53, rec: 75 })
    expect(mazeTracksNeed(2, 3)).toEqual({ min: 6, avg: 11, rec: 15 })
    expect(MAZE_TEAMS_HINT).toBe(3)
  })
  it('предупреждения: меньше минимума — «раньше срока», меньше среднего — «может не хватить», достаточно — null', () => {
    expect(mazeTracksNote(29, 10)).toMatch(/нужно минимум 30.*раньше срока/)
    expect(mazeTracksNote(30, 10)).toMatch(/в среднем нужно ≈ 53/)
    expect(mazeTracksNote(52, 10)).toMatch(/рекомендуется 75/)
    expect(mazeTracksNote(53, 10)).toBeNull()
    expect(mazeTracksNote(7, 3, 2)).toMatch(/в среднем нужно ≈ 11/)
  })
  it('варианты: вариант одного трека, засчитывающийся на другом, — предупреждение; чистые варианты — нет', () => {
    const a = track({ correct: 'Мурка', accept: ['Мурка Мурка'] }), b = track({ correct: 'Мурка Мурка' })
    expect(mazeVariantWarnings([a, b]).length).toBeGreaterThan(0)
    expect(mazeVariantWarnings([track({ correct: 'Альфа', accept: ['Альфа-Центавра'] }), track({ correct: 'Бета' })])).toEqual([])
  })
  it('mazeCorrectAnswer: display — весь ответ, accept сохраняется, не текстовый ответ становится текстовым', () => {
    const a = mazeCorrectAnswer({ mode: 'free_text', correct: 'x', display: 'x', accept: ['Эй-си/ди-си'] } as never, ' AC/DC — Highway to Hell ') as { display: string; accept?: string[] }
    expect(a.display).toBe('AC/DC — Highway to Hell'); expect(a.accept).toEqual(['Эй-си/ди-си'])
    expect((mazeCorrectAnswer({ mode: 'none', display: '' } as never, 'Нирвана') as { mode: string }).mode).toBe('free_text')
  })
})

describe('проверка пакета: раунд лабиринта', () => {
  it('годный раунд — ни одной проблемы про лабиринт, нет «Дубль вопроса» (у треков нет текста) и ругани на таймер', () => {
    const p = pack([round({ questions: tracks(24) })])
    expect(mazeProblems(p)).toEqual([])
    expect(validatePack(p).filter(x => /Дубль|Пустой вопрос|Таймер/.test(x.text))).toEqual([])
    expect(validatePack(pack([round({ timer_seconds: 0, questions: tracks(24) })])).filter(x => /Таймер/.test(x.text))).toEqual([])
  })
  it('нет аудио/ответа — по проблеме на каждое с номером трека; «Нет вопросов» для лабиринта не выдаётся (свой текст)', () => {
    const qs = [track({ media: { question: [], answer: [] } } as never), track({ correct: '' }), ...tracks(10)]
    const out = validatePack(pack([round({ questions: qs })])).filter(x => x.text.startsWith('Лабиринт'))
    expect(out.find(x => x.text === 'Лабиринт: трек 1: нет аудиофайла')?.questionIdx).toBe(0)
    expect(out.find(x => x.text === 'Лабиринт: трек 2: нет верного ответа')?.questionIdx).toBe(1)
  })
  it('нет треков — одна проблема «нет треков»; скрытые не считаются', () => {
    expect(mazeProblems(pack([round({ questions: [] })]))).toEqual(['Лабиринт: нет треков'])
    const hidden = Array.from({ length: 12 }, (_, i) => track({ id: `h${i}`, hidden: true }))
    expect(mazeProblems(pack([round({ questions: hidden })]))).toEqual(['Лабиринт: нет треков'])
  })
  it('мало треков (при пути 10 и 3 командах): меньше 30 — жёстко, 30–52 — мягко; путь короче — нужно меньше', () => {
    const r10 = (n: number) => round({ settings: { ...MAZE_ROUND_DEFAULTS, pathLen: 10 }, questions: tracks(n) })
    expect(mazeProblems(pack([r10(20)])).join('|')).toMatch(/минимум 30/)
    expect(mazeProblems(pack([r10(40)])).join('|')).toMatch(/в среднем нужно ≈ 53/)
    expect(mazeProblems(pack([r10(53)]))).toEqual([])
  })
  it('«только для классики»: в другой теме — предупреждение, в классике — нет', () => {
    for (const t of ['potter', 'new_year', 'ny_book', 'ny_home', 'enchanted_forest'])
      expect(mazeProblems(pack([round()], {}, t)).join('|'), t).toMatch(/только для классики/)
    expect(mazeProblems(pack([round()], {}, 'classic'))).toEqual([])
    expect(mazeProblems(pack([round()], {}, 'theatre'))).toEqual([])
  })
  it('бумага — предупреждение; автопроверка включена — столкновение вариантов видно, выключена — нет', () => {
    expect(mazeProblems(pack([round()], { play_mode: 'paper' })).join('|')).toMatch(/бумага.*только вслух/)
    const qs = [track({ correct: 'Мурка', accept: ['Мурка Мурка'] }), track({ correct: 'Мурка Мурка' }), ...tracks(10)]
    expect(mazeProblems(pack([round({ questions: qs })])).join('|')).toMatch(/засчитался бы и на треке 2/)
    expect(mazeProblems(pack([round({ questions: qs, settings: { ...MAZE_ROUND_DEFAULTS, pathLen: 3, autoJudge: false } })])).join('|')).not.toMatch(/засчитался/)
  })
})

describe('предпросмотр: подставное состояние для боевого экрана', () => {
  const teams = previewTeams().map(t => t.id)
  it('стадии — по макету, девять штук; ключи те же, что строит previewMazeState; для механики они объявлены', () => {
    expect(MAZE_PREVIEW_STAGES.map(s => s.key)).toEqual(['preview', 'choose', 'pause', 'listen', 'answering', 'verdict-forward', 'verdict-dead', 'verdict-miss', 'done'])
    expect(previewStages('maze').map(s => s.key)).toEqual(MAZE_PREVIEW_STAGES.map(s => s.key))
  })
  const want: Record<string, string> = { preview: 'preview', choose: 'choose', pause: 'pause', listen: 'listen', answering: 'answering',
    'verdict-forward': 'verdict', 'verdict-dead': 'verdict', 'verdict-miss': 'verdict', done: 'done' }
  it('каждая стадия: состояние принадлежит фиктивной игре (game "") и номеру раунда; экран читает его через mazeOf; стадия — ожидаемая', () => {
    for (const s of MAZE_PREVIEW_STAGES) {
      const gs = previewGameState(pack([round()]), round(), 4, 2, s.key)
      expect(gs.game_id).toBe('')
      const d = mazeOf(gs.melody, { round: 4, game: '' })
      expect(d, s.key).not.toBeNull()
      expect(d!.stage, s.key).toBe(want[s.key])
      expect(d!.order).toEqual(teams.slice(0, 3))
      // модель экрана строится без ошибок
      expect(() => mazeScreen(d!, mazeSettingsOf({}))).not.toThrow()
      expect(mazeOf(gs.melody, { round: 5, game: '' })).toBeNull()
    }
  })
  it('исходы вердиктов: вперёд — forward, тупик — dead (дверь действительно тупик по генератору), промах — miss без закрытия', () => {
    const outcomeOf = (stage: string) => {
      const d = previewMazeState({}, 0, 0, stage, teams, 0, 12)
      const last = d.moves[d.moves.length - 1]
      const door = mazeDoors(d.seed, d.teamSeeds[last.team], last.fork).find(x => x.digit === last.door)!
      return { outcome: last.outcome, ok: last.ok, kind: door.kind, curTurn: d.cur!.turn, lastTurn: last.turn }
    }
    expect(outcomeOf('verdict-forward')).toMatchObject({ outcome: 'forward', ok: true, kind: 'forward' })
    expect(outcomeOf('verdict-dead')).toMatchObject({ outcome: 'dead', ok: true, kind: 'dead' })
    expect(outcomeOf('verdict-miss')).toMatchObject({ outcome: 'miss', ok: false })
    for (const s of ['verdict-forward', 'verdict-dead', 'verdict-miss']) { const o = outcomeOf(s); expect(o.curTurn).toBe(o.lastTurn) }
  })
  it('экран выбирает стадию: «Показ карты» — у команды ещё нет ходов; «Конец» — первая вышла и места 1-2-3 по очкам', () => {
    const p = previewMazeState({ pathLen: 5 }, 0, 0, 'preview', teams, 0)
    expect(p.moves).toEqual([]); expect(p.cur?.previewUntil).toBeTruthy()
    const d = previewMazeState({ pathLen: 5 }, 0, 0, 'done', teams, 0)
    expect(mazePlaces(d)).toEqual([teams[0], teams[1], teams[2]])
    const sc = mazeScores(d, mazeSettingsOf({}))
    expect(sc[teams[0]].pts).toBeGreaterThan(sc[teams[1]].pts); expect(sc[teams[1]].pts).toBeGreaterThan(sc[teams[2]].pts)
    for (const pl of [3, 10, 30]) expect(mazeOf({ maze: previewMazeState({ pathLen: pl }, 0, 0, 'done', teams, 0) }, { round: 0, game: '' })?.exits?.[teams[0]]).toBeGreaterThan(0)
  })
  it('дедлайны — в будущем и в пределах времени (70 % от настройки); номер трека — по кругу в пределах числа треков', () => {
    const now = 1_000_000
    const a = previewMazeState({ answerSec: 30, pauseSec: 5 }, 0, 0, 'answering', teams, now)
    expect(Date.parse(a.cur!.deadline!) - now).toBe(30 * 700)
    expect(Date.parse(previewMazeState({ pauseSec: 5 }, 0, 0, 'pause', teams, now).cur!.pauseUntil!) - now).toBe(5 * 700)
    for (let t = 0; t < 5; t++) for (const s of MAZE_PREVIEW_STAGES) {
      const d = previewMazeState({}, 0, t, s.key, teams, now, 5)
      for (const m of d.moves) { expect(m.track).toBeGreaterThanOrEqual(0); expect(m.track).toBeLessThan(5) }
      if (d.cur?.track != null) expect(d.cur.track).toBeLessThan(5)
    }
  })
})

describe('остальные места механики', () => {
  it('поля вопроса: один звуковой слот, озвучки нет, тип ответа задан; «наоборот» выключено', () => {
    expect(questionFields('maze')).toMatchObject({ fixedMode: true, questionMedia: true, voice: false, mediaMax: 1, mediaAccept: 'audio/*' })
    expect(reverseAllowed('maze', ['x.mp3'])).toBe(false)
  })
  it('правила из настроек: путь, выбор, пауза, ответ, очки (0,5 балла), места; число мелодий на пути в правилах НЕ называется', () => {
    const lines = generateRoundRules(round({ settings: { ...MAZE_ROUND_DEFAULTS, pathLen: 17, chooseMode: 'phones' } }) as never).map(l => l.text).join('\n')
    expect(lines).toMatch(/с телефона/); expect(lines).toMatch(/пауза 3 сек/); expect(lines).toMatch(/на ответ — 15 сек/)
    expect(lines).toMatch(/0,5 балла/); expect(lines).toMatch(/1 место — 5 баллов, 2 место — 3 балла, 3 место — 2 балла/)
    expect(lines).not.toMatch(/\b17\b/)
    expect(lines).toMatch(/опечатк/)           // автопроверка в шаблоне включена
  })
  it('подпись раунда и оценка времени: треки считаются, скрытые — нет, N в подписи нет; пустой раунд — 0 минут', () => {
    expect(metaLine(round({ questions: tracks(12) }))).toBe('12 ТРЕКОВ · ВЫБЕРИ ДОРОГУ · НАЙДИ ВЫХОД')
    expect(metaLine(round({ questions: tracks(1) }))).toMatch(/^1 ТРЕК /)
    expect(estimateRoundMinutes(round({ questions: [] }))).toBe(0)
    const m = estimateRoundMinutes(round({ settings: { ...MAZE_ROUND_DEFAULTS, pathLen: 10 } }))
    expect(m).toBeGreaterThan(20)
    expect(estimateRoundMinutes(round({ settings: { ...MAZE_ROUND_DEFAULTS, pathLen: 20 } }))).toBeGreaterThan(m)
  })
  it('плитка раунда: считает треки, «таймера» нет, показывает отличия (автопроверка, путь, выбор с телефонов, время ответа)', () => {
    const r = round({ settings: { ...MAZE_ROUND_DEFAULTS, chooseMode: 'phones', answerSec: 25 }, questions: tracks(12) })
    expect(roundCounts(r)).toMatchObject({ n: 12, unit: ['трек', 'трека', 'треков'] })
    const info = roundTileInfo(pack([r]), r, 'Лабиринт')
    const chips = info.chips.map(c => c.text)
    expect(chips).toEqual(expect.arrayContaining(['автопроверка', 'выбор с телефонов', 'ответ 25 с']))
    expect(chips.some(c => /мелодий на пути/.test(c))).toBe(true)
    expect(chips.some(c => /таймер/.test(c))).toBe(false)
  })
  it('презентация: раунд лабиринта в резервную презентацию не попадает (карту и туман на слайдах не воспроизвести)', () => {
    const plan = buildSlidePlan(pack([round({ title_lines: ['НЕ ПОПАДАЕТ'] })]))
    expect(plan.slides.some(s => s.heading === 'НЕ ПОПАДАЕТ')).toBe(false)
  })
  it('выгрузка ответов: служебные строки лабиринта подписаны', () => {
    const p = pack([round()]); const t = [{ id: 't1', name: 'Кома', color: '#fff' }] as never
    const row = (ref: string) => ({ id: ref, team_id: 't1', game_id: 'g', question_ref: ref, round_number: 0, answer_text: '1', stake: 3, is_correct: null, updated_at: '', created_at: '' })
    const csv = exportAnswersCsv(p, t, [row('q-maze-res-0'), row('q-maze-0-4-door'), row('q-maze-0-4')] as never)
    expect(csv).toMatch(/Лабиринт — итог команды/); expect(csv).toMatch(/Лабиринт — выбор двери/); expect(csv).toMatch(/Лабиринт — ответ на ходу/)
  })
})

describe('репетиция (?dev=1): сид и сверка сходятся с боевым подсчётом', () => {
  const demo = ['Тест-1', 'Тест-2', 'Тест-3'].map((name, i) => ({ id: `t${i}`, name, color: '#fff', game_id: 'g' }))
  it('служебная строка итога распознаётся и переписывается под раунд «из одного»', () => {
    expect(isServiceRef('q-maze-res-3')).toBe(true); expect(isServiceRef('q-maze-3-5')).toBe(false)
    expect(remapStakesRef('q-maze-res-4', 4)).toBe('q-maze-res-0'); expect(remapStakesRef('q-maze-res-3', 4)).toBe('q-maze-res-3')
    expect(remapStakesRef('q-maze-4-2', 4)).toBe('q-maze-4-2')
  })
  it('сид: строка на ход и итог на команду; итог = mazeScores; ходы идут по порядку 0,1,2…', () => {
    const r = round({ settings: { pathLen: 4 }, questions: tracks(30) })
    const rows = mazeSeedRows(r as never, 2, 'g', ['a', 'b', 'c'], rng(7), 'T')
    const moves = rows.filter(x => /^q-maze-2-\d+$/.test(x.question_ref))
    expect(moves.map(m => Number(m.question_ref.split('-')[3]))).toEqual(moves.map((_, i) => i))
    const res = rows.filter(x => x.question_ref === 'q-maze-res-2')
    expect(res.map(x => x.team_id).sort()).toEqual(['a', 'b', 'c'])
    expect(res.every(x => x.is_correct === null && x.stake != null)).toBe(true)
  })
  it('сид: меньше двух команд или нет треков — ничего', () => {
    expect(mazeSeedRows(round() as never, 0, 'g', ['a'], rng(1), 'T')).toEqual([])
    expect(mazeSeedRows(round({ questions: [] }) as never, 0, 'g', ['a', 'b'], rng(1), 'T')).toEqual([])
  })
  it('60 прогонов (путь 3/5/8, треков 6…40, места/очки за верный меняются): ожидание по правилам словами совпадает с computeTotals; бывают и не вышедшие', async ({ onTestFinished }) => {
    // Без фиксированных ходов иногда ни одна из 60 партий не даёт ничьей.
    // Сброс перед каждой партией отделяет ходы от генерации тестовых треков.
    const random = vi.spyOn(Math, 'random')
    onTestFinished(() => random.mockRestore())
    let unexited = 0, tieExit = 0
    for (let run = 0; run < 60; run++) {
      const pathLen = [3, 5, 8][run % 3]
      const settings = { ...MAZE_ROUND_DEFAULTS, pathLen, perCorrect: run % 4 === 0 ? 1 : 0.5, placePoints: run % 5 === 0 ? [7, 4, 1.5] : [5, 3, 2] }
      const r = round({ position: 0, settings, questions: tracks(6 + (run * 7) % 35) })
      const p = pack([r])
      store.teams = demo; store.answers = []
      random.mockImplementation(rng(run + 1))
      const res = await seedRoundAnswers(p, 0, 'g')
      expect(res.rows).toBeGreaterThanOrEqual(3)                              // минимум три итога
      const resRows = store.answers.filter(a => a.question_ref === 'q-maze-res-0')
      expect(resRows).toHaveLength(3)
      unexited += resRows.filter(a => JSON.parse(a.answer_text ?? '{}').exitTurn == null).length
      const exited = resRows.map(a => JSON.parse(a.answer_text ?? '{}')).filter(j => j.exitTurn != null)
      if (new Set(exited.map(j => j.moves)).size < exited.length) tieExit++
      const rows = await checkRoundScoring(p, 0, 'g')
      expect(rows).toHaveLength(3)
      for (const row of rows) expect(row.diff, `${row.team}: ожидали ${row.expected}, вышло ${row.actual} (запуск ${run})`).toBe(0)
    }
    expect(unexited).toBeGreaterThan(0)       // ветка «не вышла» проверена
    expect(tieExit).toBeGreaterThan(0)        // и ветка равного числа ходов (место решает очередь)
  })
  it('сверка ловит расхождение: испорченный итог (лишние очки) даёт diff ≠ 0', async () => {
    const r = round({ settings: { ...MAZE_ROUND_DEFAULTS, pathLen: 3 }, questions: tracks(20) })
    store.teams = demo; store.answers = []
    await seedRoundAnswers(pack([r]), 0, 'g')
    const res = store.answers.find(a => a.question_ref === 'q-maze-res-0')!
    res.stake = (res.stake ?? 0) + 1
    const rows = await checkRoundScoring(pack([r]), 0, 'g')
    expect(rows.some(x => x.diff !== 0)).toBe(true)
  })
  it('expectedMaze не зависит от игрового кода: считает по строкам (ручной пример)', () => {
    // t0 вышла за 3 хода, t1 — за 3 (позже), t2 не вышла (1 развилка). верные: t0 — 2, t1 — 3, t2 — 1
    const mk = (team: string, ref: string, ok: boolean | null, extra: Record<string, unknown> = {}) =>
      ({ id: ref + team, team_id: team, game_id: 'g', question_ref: ref, round_number: 1, answer_text: '', is_correct: ok, updated_at: '', created_at: '', ...extra })
    const info = (team: string, o: Record<string, unknown>) => mk(team, 'q-maze-res-1', null, { answer_text: JSON.stringify({ order: ['t0', 't1', 't2'], ...o }), stake: 99 })
    const answers: { round_number: number; question_ref: string }[] = [
      info('t0', { moves: 3, exitTurn: 6, forwards: 3 }), info('t1', { moves: 3, exitTurn: 7, forwards: 3 }), info('t2', { moves: 3, exitTurn: null, forwards: 1 }),
      mk('t0', 'q-maze-1-0', true), mk('t0', 'q-maze-1-3', true), mk('t0', 'q-maze-1-6', false),
      mk('t1', 'q-maze-1-1', true), mk('t1', 'q-maze-1-4', true), mk('t1', 'q-maze-1-7', true),
      mk('t2', 'q-maze-1-2', true), mk('t2', 'q-maze-1-5', false), mk('t2', 'q-maze-1-8', null),
    ]
    expect(expectedMaze({}, 1, 't0', answers as never)).toBe(2 * 0.5 + 5)
    expect(expectedMaze({}, 1, 't1', answers as never)).toBe(3 * 0.5 + 3)
    expect(expectedMaze({}, 1, 't2', answers as never)).toBe(1 * 0.5 + 2)
    expect(expectedMaze({ perCorrect: 1, placePoints: [10, 4] }, 1, 't2', answers as never)).toBe(1 * 1 + 0)
    // боевой подсчёт читает stake итога: в этом примере он 99 → зажат в 100, не 99 — сверка бы разошлась, а не совпала
    const totals = computeTotals(pack([round()]), [{ id: 't0' } as never], answers.map(a => ({ ...a, round_number: 0, question_ref: remapStakesRef(a.question_ref, 1) })) as never)
    expect(totals.get('t0')).toBe(99)
  })
})
