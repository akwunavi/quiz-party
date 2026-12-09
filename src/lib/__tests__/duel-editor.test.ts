// ═══ «Дуэль мелодий», этап 6 (10.130): редактор, проверка пакета, предпросмотр, прочие места механики ═══
// Правила словами: время на ответ — не меньше 20 с (ввод на телефоне), и редактор НЕ записывает то, что игра потом перечитала бы иначе;
// трек годен, когда есть тема, аудио и верный ответ; нехватка треков/дубль темы/бумага — предупреждения; предпросмотр рисует состояние,
// которое боевой экран читает через `duelOf` с `game_id: ''`; сверка репетиции сходится с боевым подсчётом.
import { describe, it, expect, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

vi.mock('../supabase', () => ({ supabase: {} }))
const store = vi.hoisted(() => ({ teams: [] as unknown[], answers: [] as { team_id: string; round_number: number; question_ref: string; stake?: number; is_correct?: boolean | null }[] }))
vi.mock('../transport', () => ({
  room: {
    listTeams: async () => store.teams,
    listAnswers: async () => store.answers,
    upsertAnswers: async (rows: typeof store.answers) => { store.answers.push(...rows) },
  },
}))
vi.mock('../gameActions', () => ({ registerTeam: vi.fn() }))

import {
  DUEL_LIMITS, DUEL_ROUND_DEFAULTS, duelDuplicateTopics, duelSettingsView, duelTrackProblems, duelTracksNote, duelVariantWarnings, fitDuelSetting,
  type DuelNumKey,
} from '../duelEditor'
import { duelOf, duelSettingsOf } from '../duel'
import { duelView } from '../duelView'
import { previewBidSeconds, previewDuelState, DUEL_PREVIEW_STAGES } from '../previewDuel'
import { previewGameState, previewStages, previewTeams } from '../previewState'
import { validatePack } from '../validate'
import { generateRoundRules } from '../roundRules'
import { metaLine } from '../roundMeta'
import { estimateRoundMinutes } from '../duration'
import { questionFields, reverseAllowed } from '../questionFields'
import { buildSlidePlan } from '../pptxExport'
import { roundTileInfo, roundCounts } from '../../pages/editor/roundTile'
import { checkRoundScoring, seedRoundAnswers } from '../devSeed'
import type { LoadedPack, LoadedRound } from '../packLoader'
import type { Question } from '../../types/quiz'

const track = (over: Partial<Question> & { correct?: string; accept?: string[] } = {}): Question => {
  const { correct = 'Мурка', accept, ...rest } = over
  return {
    id: `q${Math.random().toString(36).slice(2, 8)}`, round_id: 'r1', position: 0, question_text: 'Блатной шансон', hidden: false,
    media: { question: ['p/a.mp3'], answer: [] }, answer: { mode: 'free_text', correct, display: correct, ...(accept ? { accept } : {}) },
    answer_note: null, service: {}, is_final_question: false, status: 'ready', ...rest,
  } as Question
}
const round = (over: Record<string, unknown> = {}): LoadedRound => ({
  id: 'r1', pack_id: 'p1', position: 0, mechanic: 'melody_duel', title_lines: ['ДУЭЛЬ'], rules: ['Правило'], rules_audio: null, timer_seconds: 30,
  settings: { ...DUEL_ROUND_DEFAULTS }, off_scoreboard: false, answers_reveal: 'after_round', meta_line_override: null, status: 'ready',
  questions: [track({ id: 'a', question_text: 'Тема 1', correct: 'Альфа' }), track({ id: 'b', question_text: 'Тема 2', correct: 'Бета' })], ...over,
}) as unknown as LoadedRound
const pack = (rounds: LoadedRound[], settings: Record<string, unknown> = {}): LoadedPack =>
  ({ id: 'p1', name: 'Тест', theme: 'classic', status: 'ready', settings, rounds }) as unknown as LoadedPack
const duelProblems = (p: LoadedPack) => validatePack(p).filter(x => x.text.startsWith('Дуэль:')).map(x => x.text)

describe('шаблон нового раунда и зажим настроек', () => {
  it('шаблон: 10/10/вслух/1 круг/20 с/автопроверка включена (рекомендация)/целиком — и игра читает его без изменений', () => {
    expect(DUEL_ROUND_DEFAULTS).toEqual({ secondListenSec: 10, maxBidSec: 10, bidMode: 'voice', circles: 1, answerSec: 20, autoJudge: true, judgeParts: 'all' })
    const g = duelSettingsOf(DUEL_ROUND_DEFAULTS)
    expect([g.secondListenSec, g.maxBidSec, g.circles, g.answerSec]).toEqual([10, 10, 1, 20])
  })
  it('время на ответ меньше 20 с — записывается 20 с объяснением про телефон; ровно 20 и больше — как есть', () => {
    for (const v of [0, 5, 19]) {
      const f = fitDuelSetting('answerSec', v)
      expect(f.value).toBe(20)
      expect(f.note).toMatch(/минимум 20 секунд/)
      expect(f.note).toMatch(/телефоне/)
    }
    expect(fitDuelSetting('answerSec', 20)).toEqual({ value: 20, note: null })
    expect(fitDuelSetting('answerSec', 45)).toEqual({ value: 45, note: null })
    expect(fitDuelSetting('answerSec', 301)).toMatchObject({ value: 300 })
  })
  it('границы остальных настроек: торг 2–30, вторая слушает 1–60, кругов 1–20; нечисло — нижняя граница с объяснением', () => {
    expect(fitDuelSetting('maxBidSec', 1)).toMatchObject({ value: 2 })
    expect(fitDuelSetting('maxBidSec', 31)).toMatchObject({ value: 30 })
    expect(fitDuelSetting('secondListenSec', 0)).toMatchObject({ value: 1 })
    expect(fitDuelSetting('secondListenSec', 61)).toMatchObject({ value: 60 })
    expect(fitDuelSetting('circles', 0)).toMatchObject({ value: 1 })
    expect(fitDuelSetting('circles', 21)).toMatchObject({ value: 20 })
    expect(fitDuelSetting('circles', NaN)).toMatchObject({ value: 1 })
    expect(fitDuelSetting('circles', 2.6)).toEqual({ value: 3, note: null })
  })
  it('редактор не пишет того, что игра перечитала бы иначе: для любого ввода fit → duelSettingsOf возвращает то же число', () => {
    for (const k of Object.keys(DUEL_LIMITS) as DuelNumKey[])
      for (let raw = -3; raw <= 320; raw++) {
        const { value } = fitDuelSetting(k, raw)
        expect(duelSettingsOf({ [k]: value })[k]).toBe(value)
      }
  })
  it('вид настроек: нет записи — значения по умолчанию, автопроверка выключена (как у старого раунда); записанное читается как в игре', () => {
    expect(duelSettingsView({})).toMatchObject({ secondListenSec: 10, maxBidSec: 10, circles: 1, answerSec: 20, bidMode: 'voice', autoJudge: false, judgeParts: 'all' })
    expect(duelSettingsView(undefined).answerSec).toBe(20)
    expect(duelSettingsView({ answerSec: 5, bidMode: 'phones', autoJudge: true, judgeParts: 'any', circles: 3 }))
      .toMatchObject({ answerSec: 20, bidMode: 'phones', autoJudge: true, judgeParts: 'any', circles: 3 })
  })
})

describe('проверка трека, тем и числа треков', () => {
  it('трек годен только с темой, аудио и верным ответом; не текстовый ответ — отдельная причина', () => {
    expect(duelTrackProblems(track())).toEqual([])
    expect(duelTrackProblems(track({ question_text: '  ' }))).toEqual(['нет темы'])
    expect(duelTrackProblems(track({ media: { question: [], answer: [] } }))).toEqual(['нет аудиофайла'])
    expect(duelTrackProblems(track({ media: { question: ['p/a.jpg'], answer: [] } }))).toEqual(['нет аудиофайла'])
    expect(duelTrackProblems(track({ correct: ' ' }))).toEqual(['нет верного ответа'])
    expect(duelTrackProblems(track({ answer: { mode: 'none', display: '' } } as never))).toEqual(['тип ответа должен быть текстовым'])
    expect(duelTrackProblems(track({ question_text: '', correct: '', media: { question: [], answer: [] } }))).toHaveLength(3)
  })
  it('дубль темы: без учёта регистра и пробелов, пустые темы не считаются', () => {
    const qs = [track({ question_text: 'Зима  в песнях' }), track({ question_text: 'зима в песнях' }), track({ question_text: '' }), track({ question_text: '' }), track({ question_text: 'Лето' })]
    expect(duelDuplicateTopics(qs)).toEqual([{ topic: 'Зима в песнях', tracks: [1, 2] }])
  })
  it('треков мало: для 1 круга хватает 1 на 2–3 команды, 2 на 4–5, 3 на 6; сообщение называет нужное число (тот же расчёт, что у игры)', () => {
    expect(duelTracksNote(0, 1)).toMatch(/нужно минимум 1/)
    expect(duelTracksNote(1, 1)).toMatch(/2–3 команды.*нужно 2/)
    expect(duelTracksNote(2, 1)).toMatch(/2–5 команд.*нужно 3/)
    expect(duelTracksNote(3, 1)).toBeNull()
    expect(duelTracksNote(3, 2)).toMatch(/нужно минимум 2|2–3 команды/)
    expect(duelTracksNote(1, 2)).toMatch(/нужно минимум 2 \(даже для двух команд\)/)
    expect(duelTracksNote(2, 5)).toMatch(/5 кругов/)
    expect(duelTracksNote(18, 3)).toBeNull()
  })
  it('варианты: вариант одного трека, засчитывающийся на другом, — предупреждение; чистые варианты — нет', () => {
    const a = track({ correct: 'Мурка' }), b = track({ correct: 'Мурка', accept: undefined })
    expect(duelVariantWarnings([a, track({ correct: 'Ласковый май' })])).toEqual([])
    expect(duelVariantWarnings([a, b]).length).toBeGreaterThan(0)
    expect(duelVariantWarnings([a, b])[0]).toMatch(/трек 1: вариант «Мурка» засчитался бы и на треке 2/)
  })
})

describe('проверка пакета: раунд дуэли', () => {
  it('годный раунд — ни одной проблемы про дуэль и нет «Дубль вопроса», таймер раунда не ругает', () => {
    const r = round({ timer_seconds: 5, questions: [track({ id: 'a', question_text: 'Тема', correct: 'Альфа' }), track({ id: 'b', question_text: 'Другая', correct: 'Бета' }), track({ id: 'c', question_text: 'Третья', correct: 'Гамма' })] })
    const probs = validatePack(pack([r])).map(x => x.text)
    expect(probs.filter(t => /Дуэль|Дубль|Таймер/.test(t))).toEqual([])
  })
  it('нет темы/аудио/ответа — по проблеме на каждое с номером трека; номер вопроса указывает на строку', () => {
    const r = round({ questions: [track({ id: 'a', question_text: '', correct: '' }), track({ id: 'b', media: { question: [], answer: [] } })] })
    const p = validatePack(pack([r])).filter(x => x.text.startsWith('Дуэль:'))
    const texts = p.map(x => x.text)
    expect(texts).toContain('Дуэль: трек 1: нет темы')
    expect(texts).toContain('Дуэль: трек 1: нет верного ответа')
    expect(texts).toContain('Дуэль: трек 2: нет аудиофайла')
    expect(p.find(x => x.text.includes('трек 2'))?.questionIdx).toBe(1)
  })
  it('нет треков — проблема; скрытые треки не считаются', () => {
    expect(duelProblems(pack([round({ questions: [] })]))).toContain('Дуэль: нет треков')
    const hidden = round({ questions: [track({ id: 'a', question_text: '', hidden: true })] })
    expect(duelProblems(pack([hidden])).some(t => /трек 1/.test(t))).toBe(false)
  })
  it('мало треков на круги и дубль темы — предупреждения; одна и та же тема в РАЗНЫХ раундах (дуэль) не ошибка', () => {
    const many = round({ settings: { ...DUEL_ROUND_DEFAULTS, circles: 4 } })
    expect(duelProblems(pack([many])).some(t => /нужно минимум 4/.test(t))).toBe(true)
    const dup = round({ questions: [track({ id: 'a', question_text: 'Тема', correct: 'А' }), track({ id: 'b', question_text: 'тема', correct: 'Б' })] })
    expect(duelProblems(pack([dup])).some(t => /повторяется \(треки 1, 2\)/.test(t))).toBe(true)
    const r1 = round({ id: 'r1' }), r2 = round({ id: 'r2', position: 1 })
    expect(validatePack(pack([r1, r2])).some(x => /Дубль вопроса/.test(x.text))).toBe(false)
  })
  it('бумага — предупреждение; автопроверка включена — столкновение вариантов видно, выключена — нет', () => {
    expect(duelProblems(pack([round()], { play_mode: 'paper' })).some(t => /бумага/.test(t))).toBe(true)
    expect(duelProblems(pack([round()])).some(t => /бумага/.test(t))).toBe(false)
    const clash = [track({ id: 'a', question_text: 'Т1', correct: 'Мурка' }), track({ id: 'b', question_text: 'Т2', correct: 'Мурка' })]
    expect(duelProblems(pack([round({ questions: clash })])).some(t => /засчитался бы/.test(t))).toBe(true)
    expect(duelProblems(pack([round({ questions: clash, settings: { ...DUEL_ROUND_DEFAULTS, autoJudge: false } })])).some(t => /засчитался бы/.test(t))).toBe(false)
  })
})

describe('предпросмотр: подставное состояние для боевого экрана', () => {
  it('стадии — по макету, семь штук, ключи те же, что строит previewDuelState', () => {
    const st = previewStages('melody_duel')
    expect(st.map(x => x.key)).toEqual(['topic', 'bidding', 'listen', 'answering', 'listen2', 'answering2', 'result'])
    expect(st).toHaveLength(DUEL_PREVIEW_STAGES.length)
  })
  it('журнал торга макета (10 → 7 → 4) приводится к верхней границе: строго убывающие целые ≥ 1', () => {
    expect(previewBidSeconds(10)).toEqual([10, 7, 4])
    expect(previewBidSeconds(2)).toEqual([2, 1])
    for (let m = 1; m <= 30; m++) {
      const b = previewBidSeconds(m)
      expect(b.length).toBeGreaterThan(0)
      expect(b.every(v => Number.isInteger(v) && v >= 1 && v <= m)).toBe(true)
      expect(b.every((v, i) => i === 0 || v < b[i - 1])).toBe(true)
    }
  })
  it('каждая стадия: состояние принадлежит фиктивной игре (game "") и номеру раунда; экран читает его через duelOf; фаза экрана — ожидаемая', () => {
    const r = round(), p = pack([r])
    const want: Record<string, string> = { topic: 'topic', bidding: 'bidding', listen: 'play', answering: 'answer', listen2: 'play', answering2: 'answer', result: 'result' }
    for (const { key } of DUEL_PREVIEW_STAGES) {
      const gs = previewGameState(p, r, 3, 1, key)
      expect(gs.game_id).toBe('')
      const d = duelOf(gs.melody, { round: 3, game: '' })
      expect(d, key).not.toBeNull()
      expect(d!.track).toBe(1)
      expect(duelView(d!, duelSettingsOf(r.settings)).phase).toBe(want[key])
    }
  })
  it('торг идёт (чей-то ход «?»), разбор — вторая команда взяла 1 очко, первая «не угадала»; вторая попытка помечена', () => {
    const t = previewTeams().map(x => x.id)
    const bid = previewDuelState({}, 0, 0, 'bidding', t, 0)
    expect(duelView(bid).teams.some(x => x.thinking)).toBe(true)
    const res = duelView(previewDuelState({}, 0, 0, 'result', t, 0))
    expect(res.winner).toBe(t[1]); expect(res.winPts).toBe(1)
    expect(res.teams.map(x => x.res)).toEqual(['bad', 'ok'])
    expect(duelView(previewDuelState({}, 0, 0, 'listen2', t, 0)).second).toBe(true)
    expect(duelView(previewDuelState({}, 0, 0, 'listen', t, 0)).second).toBe(false)
  })
  it('дедлайн ответа — в будущем и в пределах времени на ответ; на маленькой верхней границе торг на экране «Торг» ещё не окончен', () => {
    const t = previewTeams().map(x => x.id), now = 1_000_000
    const d = previewDuelState({ answerSec: 40 }, 0, 0, 'answering', t, now)
    const left = new Date(d.deadline!).getTime() - now
    expect(left).toBeGreaterThan(0); expect(left).toBeLessThanOrEqual(40_000)
    const small = previewDuelState({ maxBidSec: 2 }, 0, 0, 'bidding', t, now)
    expect(duelView(small, { maxBidSec: 2, secondListenSec: 10 }).teams.some(x => x.thinking)).toBe(true)
  })
})

describe('остальные места механики', () => {
  it('поля вопроса: один звуковой слот, озвучки нет, тип ответа задан; «наоборот» выключено (звук играет сама игра)', () => {
    const f = questionFields('melody_duel')
    expect(f).toMatchObject({ fixedMode: true, questionMedia: true, voice: false, mediaMax: 1, mediaAccept: 'audio/*' })
    expect(reverseAllowed('melody_duel', ['a.mp3'])).toBe(false)
  })
  it('правила из настроек: торг, время на ответ, вторая попытка, очки 2/1; автопроверка и круги — только когда включены', () => {
    const lines = (s: object) => generateRoundRules({ mechanic: 'melody_duel', timer_seconds: 30, settings: s }).map(l => l.text).join('\n')
    const t = lines({ ...DUEL_ROUND_DEFAULTS, answerSec: 35, maxBidSec: 12, secondListenSec: 7 })
    expect(t).toMatch(/от 12 до 1/); expect(t).toMatch(/на ответ — 35 сек/); expect(t).toMatch(/слушает 7 сек/)
    expect(t).toMatch(/Первая верно — 2 балла, вторая — 1/)
    expect(t).toMatch(/Ответ вводите на телефоне/)          // автопроверка
    expect(t).not.toMatch(/Кругов —/)
    expect(t).not.toMatch(/Время — 30 сек/)                   // общий таймер раунда у дуэли не используется
    expect(lines({ ...DUEL_ROUND_DEFAULTS, autoJudge: false, circles: 3, bidMode: 'phones' })).toMatch(/Кругов — 3/)
    expect(lines({ ...DUEL_ROUND_DEFAULTS, bidMode: 'phones' })).toMatch(/с телефонов/)
  })
  it('подпись раунда и оценка времени: треки считаются, скрытые — нет; пустой раунд — 0 минут', () => {
    expect(metaLine(round())).toBe('2 ТРЕКА · ТОРГ СЕКУНДАМИ · 2 / 1 БАЛЛА')
    expect(metaLine(round({ questions: [track({ id: 'a' }), track({ id: 'b', hidden: true })] }))).toBe('1 ТРЕК · ТОРГ СЕКУНДАМИ · 2 / 1 БАЛЛА')
    expect(estimateRoundMinutes(round({ questions: [] }))).toBe(0)
    const m10 = estimateRoundMinutes(round({ questions: Array.from({ length: 10 }, () => track()) }))
    expect(m10).toBeGreaterThan(estimateRoundMinutes(round({ questions: Array.from({ length: 4 }, () => track()) })))
    expect(estimateRoundMinutes(round({ questions: Array.from({ length: 4 }, () => track()), settings: { ...DUEL_ROUND_DEFAULTS, answerSec: 120 } })))
      .toBeGreaterThan(estimateRoundMinutes(round({ questions: Array.from({ length: 4 }, () => track()) })))
  })
  it('плитка раунда: считает треки, не пишет «таймер», показывает отличия от обычного (автопроверка, круги, торг с телефонов, время ответа)', () => {
    const r = round({ settings: { ...DUEL_ROUND_DEFAULTS, circles: 2, bidMode: 'phones', answerSec: 30 } })
    expect(roundCounts(r)).toMatchObject({ n: 2, unit: ['трек', 'трека', 'треков'] })
    const info = roundTileInfo(pack([r]), r, 'Дуэль мелодий')
    const chips = info.chips.map(c => c.text)
    expect(chips).toEqual(expect.arrayContaining(['автопроверка', '2 круга', 'торг с телефонов', 'ответ 30 с']))
    expect(chips.some(c => /таймер/.test(c))).toBe(false)
    expect(roundTileInfo(pack([round({ timer_seconds: 99 })]), round({ timer_seconds: 99 }), 'Дуэль').chips.some(c => /таймер/.test(c.text))).toBe(false)
  })
  it('презентация: слайды тема → ответ, без общего таймера и без «времени на ответы», раунд не выпадает из плана', () => {
    const plan = buildSlidePlan(pack([round()]))
    const kinds = plan.slides.map(s => s.kind)
    expect(kinds).toContain('question'); expect(kinds).toContain('answer')
    expect(kinds).not.toContain('answer_time')
    const q1 = plan.slides.find(s => s.kind === 'question')!
    expect(q1.body).toBe('Тема 1'); expect(q1.timerSeconds).toBeFalsy()
    expect(plan.slides.find(s => s.kind === 'round_intro')?.timerSeconds).toBeUndefined()
    const order = plan.slides.filter(s => s.kind === 'question' || s.kind === 'answer').map(s => s.kind)
    expect(order).toEqual(['question', 'answer', 'question', 'answer'])
    expect(plan.mediaPaths).toContain('p/a.mp3')
  })
})

describe('репетиция (?dev=1): сид и сверка сходятся с боевым подсчётом', () => {
  it('50 прогонов: для каждого трека — строка(и) исхода, ожидание по правилам словами совпадает с computeTotals', async () => {
    const teams = ['Тест-1', 'Тест-2', 'Тест-3'].map((name, i) => ({ id: `t${i}`, name, color: '#fff', game_id: 'g' }))
    const r = round({ position: 0, questions: Array.from({ length: 5 }, (_, i) => track({ id: `q${i}`, question_text: `Тема ${i}` })) })
    const p = pack([r])
    for (let run = 0; run < 50; run++) {
      store.teams = teams; store.answers = []
      const res = await seedRoundAnswers(p, 0, 'g')
      expect(res.rows).toBeGreaterThanOrEqual(5)                         // минимум по строке на трек
      expect(store.answers.every(a => /^q-duel-0-\d$/.test(a.question_ref))).toBe(true)
      const rows = await checkRoundScoring(p, 0, 'g')
      expect(rows).toHaveLength(3)
      for (const row of rows) expect(row.diff, `${row.team}: ожидали ${row.expected}, вышло ${row.actual}`).toBe(0)
    }
  })
})

describe('предпросмотр не пишет и не играет (защита в экране проектора)', () => {
  const here = dirname(fileURLToPath(import.meta.url))
  const src = readFileSync(join(here, '..', '..', 'pages', 'rounds', 'DuelRound.tsx'), 'utf8')
  const effects = src.split('useEffect(').slice(1)
  const DANGER = ['playShared(', 'passDuel(', 'foldPhoneBids(', 'watchTracks(', 'preloadAudioAll(', 'duelSnippetDoneAt(']
  it('каждый эффект, который играет звук или пишет в мешок, начинается с проверки `preview`', () => {
    const risky = effects.filter(e => DANGER.some(d => e.includes(d)))
    expect(risky.length).toBeGreaterThanOrEqual(4)
    for (const e of risky) {
      const firstDanger = Math.min(...DANGER.map(d => e.indexOf(d)).filter(i => i >= 0))
      const guard = e.search(/if \(preview \|\|/)
      expect(guard, e.slice(0, 80)).toBeGreaterThanOrEqual(0)
      expect(guard).toBeLessThan(firstDanger)
    }
  })
  it('состояние создаётся/чинится/судится только вне предпросмотра; команды и ответы — фиктивные, без опроса базы', () => {
    expect(src).toContain('enabled: !preview })')                 // useEnsureDuelSeed
    expect(src).toContain('enabled: !preview && !paper')          // автопроверка
    expect(src).toContain('readOnly: !!preview')                  // починка в хуке автопроверки
    expect(src).toContain('useTeams(preview ? null')
    expect(src).toContain('useAnswers(preview ? null')
    const hook = readFileSync(join(here, '..', '..', 'hooks', 'useDuelAutoJudge.ts'), 'utf8')
    expect(hook).toContain('readOnly || !needHeal')
  })
})

describe('duelCorrectAnswer (10.132)', () => {
  it('display — весь ответ, «AC/DC — Highway to Hell» не обрезается; accept сохраняется', async () => {
    const { duelCorrectAnswer } = await import('../duelEditor')
    const a = duelCorrectAnswer({ mode: 'free_text', correct: 'x', display: 'x', accept: ['Эй-си/ди-си'] } as never, ' AC/DC — Highway to Hell ') as { correct: string; display: string; accept?: string[] }
    expect(a.display).toBe('AC/DC — Highway to Hell'); expect(a.accept).toEqual(['Эй-си/ди-си'])
    expect((duelCorrectAnswer({ mode: 'none', display: '' } as never, 'Нирвана') as { mode: string }).mode).toBe('free_text')
  })
})
