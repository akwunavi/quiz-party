// ═══ Предпросмотр вопроса в редакторе: фиктивное состояние игры ═══
//
// Один общий пропс `preview?: PreviewCtx` в компонентах раундов — не два
// отдельных (preview + mockTeams), чтобы нельзя было включить предпросмотр
// и забыть подать команды. `undefined` = боевой режим, ничего не меняется.
//
// `previewGameState()` ВСЕГДА возвращает `game_id: ''` — вторая линия
// обороны (первая — гарды `if (preview) return` в каждом эффекте раунда):
// `useTeams('')`/`useAnswers('')` не делают сетевых запросов даже если
// где-то забыт гард (см. hooks/useTeams.ts, hooks/useAnswers.ts — ранний
// `return` в useEffect на falsy gameId).
//
// КРИТИЧНО: `getRoomId()` в редакторе — та же комната браузера, что у
// проектора/админки (localStorage общий на весь origin). Без гардов в
// каждом эффекте компонента раунда открытие предпросмотра могло бы
// записать стадию механики в ЖИВУЮ сессию текущей игры или запустить
// таймер — см. HANDOFF.md.
import { teamColor } from './teamColors'
import { raceRef } from './bulldog/bets'
import type { LoadedPack, LoadedRound } from './packLoader'
import type { Answer, GameState, MechanicKey, MelodySettings, MelodyState, Team } from '../types/quiz'
import { melodyKeys } from './melody'
import { clampStarCount, normStarMult } from './melodyStars'
import { resolveTopLimits } from './melodyAuction'
import { serverNow, serverIso } from './serverClock'
import { DUEL_PREVIEW_STAGES, previewDuelState } from './previewDuel'
import { MAZE_PREVIEW_STAGES, previewMazeState } from './previewMaze'

export interface PreviewCtx {
  teams: Team[]
  answers: Answer[]
  /** редактор компоновки «3 попыток»: показать ВСЕ картинки сразу (в игре по фазам они заменяют друг друга), чтобы двигать каждую рамку */
  showAllPics?: boolean
}

/** Ровно 4 фиктивные команды — без переключателя количества (Р2, решено
 *  ведущим): предпросмотр показывает раскладку экрана, а не тестирует,
 *  как она ведёт себя при другом числе команд. */
export function previewTeams(n = 4): Team[] {
  return Array.from({ length: n }, (_, i) => ({
    id: `pv-${i + 1}`,
    name: `КОМАНДА ${i + 1}`,
    color: teamColor(i),
    icon: null,
    game_id: '',
    last_seen_at: serverIso(),
  }))
}

/** Стадии предпросмотра по механике: подписи для переключателя `.pv-stages`
 *  (шаг 8 плана) + служебный ключ, который передаётся в `previewGameState`.
 *  Непустой список для КАЖДОЙ механики — забытая здесь новая механика
 *  ловится тестом `previewState.test.ts`. */
export function previewStages(mech: MechanicKey, settings?: unknown): { key: string; label: string }[] {
  switch (mech) {
    case 'four_pics':
      return [
        { key: 'phase1', label: 'Фаза 1' },
        { key: 'phase2', label: 'Фаза 2' },
        { key: 'phase3', label: 'Фаза 3' },
        { key: 'review', label: 'Разбор' },
      ]
    case 'jeopardy':
      return [
        { key: 'board', label: 'Доска' },
        { key: 'tile', label: 'Плитка' },
        { key: 'answer', label: 'С ответом' },
      ]
    case 'melody': {
      // 10.113: «Проверка ответа» — только когда в раунде включена автопроверка (иначе такой стадии в игре нет)
      const judge = (settings as MelodySettings | undefined)?.autoJudge ? [{ key: 'answering-check', label: 'Проверка ответа' }] : []
      return [
        { key: 'board', label: 'Доска' },
        { key: 'listen', label: 'Слушаем' },
        { key: 'bidding', label: 'Ставки' },
        { key: 'bids', label: 'Показ ставок' },
        { key: 'snippet', label: 'Отрывок' },
        { key: 'answering', label: 'Ответ' },
        ...judge,
        { key: 'reveal', label: 'Разбор' },
        { key: 'reveal-miss', label: 'Никто не угадал' },
      ]
    }
    case 'melody_duel':
      return DUEL_PREVIEW_STAGES.map(x => ({ key: x.key, label: x.label }))
    case 'wager': return [{key:'topics',label:'Темы'}, {key:'question',label:'Вопрос'}, {key:'answer',label:'Ответ'}]
    case 'spy': return [{key:'ready',label:'Исполнитель'},{key:'play',label:'Трек'},{key:'talk',label:'Обсуждение'},{key:'review',label:'Разбор'}]
    case 'maze':
      return MAZE_PREVIEW_STAGES.map(x => ({ key: x.key, label: x.label }))
    case 'anagram':
      return [
        { key: 'question', label: 'Вопрос' },
        { key: 'hints', label: 'Подсказки' },
        { key: 'answer', label: 'Ответ' },
      ]
    case 'race':
      return [
        { key: 'betting', label: 'Ставки' },
        { key: 'running', label: 'Забег' },
        { key: 'done', label: 'Финиш' },
      ]
    // Остальные механики (standard/test_stop/rebus/stakes_unique/
    // stakes_free/thematic_x2/crossword) показывают экран вопроса ровно в
    // одной стадии, без ответа — минимальный предпросмотр раскладки (Р2).
    default:
      return [{ key: 'question', label: 'Вопрос' }]
  }
}

/** Фиктивные ответы команд — только там, где экран их показывает: разбор
 *  «3 попыток», ставки мелодии, счётчик ставок скачек. Текст правдоподобный,
 *  но однозначно ненастоящий — не должен выглядеть как реальный ответ игрока. */
export function previewAnswers(round: LoadedRound, qIndex: number, stage: string, teams: Team[], roundIdx: number): Answer[] {
  // После удаления раунда позиции в БД могут быть 0, 3, 5.
  // В игре ответы, ставки и лимиты всегда используют индексы 0, 1, 2.
  const now = serverIso()
  const mk = (ref: string, text: string, i: number): Answer => ({
    id: `pv-a-${i}`, team_id: teams[i % teams.length]?.id ?? `pv-${i + 1}`,
    game_id: '', question_ref: ref, round_number: roundIdx,
    answer_text: text, stake: null, is_correct: null, updated_at: now, created_at: now,
  })
  if (round.mechanic === 'four_pics' && stage === 'review') {
    const q = round.questions[qIndex]
    return teams.map((_, i) => mk(`q-${q?.id ?? 'pv'}`, 'ПРЕДПРОСМОТР ОТВЕТА', i))
  }
  if (round.mechanic === 'race') {
    return teams.map((_, i) => mk(raceRef(roundIdx), String((i % 5) + 1), i))
  }
  // «Угадай мелодию», показ ставок (10.91): строки ставок команд — без них экран нарисовал бы «— сек»
  if (round.mechanic === 'melody' && stage === 'bids') {
    return teams.slice(0, 4).map((_, i) => mk('q-mel-0-0-bid', String([4, 2, 8, 8][i]), i))
  }
  // «Угадай мелодию», «Проверка ответа» (10.113): ответ первой команды уже пришёл, вердикт — «сомнительно»
  if (round.mechanic === 'melody' && stage === 'answering-check') {
    return [mk('q-mel-0-0', 'ПРЕДПРОСМОТР ОТВЕТА', 0)]
  }
  // «Скрэмбл», разбор: две команды с верной фразой (разное время — чтобы
  // было видно победителя гонки и «ЗА 00:07.482»), одна с неверной.
  if (round.mechanic === 'anagram' && stage === 'answer') {
    const q = round.questions[qIndex]
    const phrase = q?.answer.mode === 'anagram' ? q.answer.phrase : ''
    const at = (msAgo: number) => new Date(serverNow() - msAgo).toISOString()
    const ref = `q-${q?.id ?? 'pv'}`
    const start = anagramPreviewElapsed(round)
    return [
      { ...mk(ref, phrase, 0), accepted_at: at(start - 7482), updated_at: at(start - 7482) },
      { ...mk(ref, phrase, 1), accepted_at: at(start - 9100), updated_at: at(start - 9100) },
      { ...mk(ref, 'ПРЕДПРОСМОТР', 2), accepted_at: at(start - 5000), updated_at: at(start - 5000) },
    ]
  }
  return []
}

/** Синтетический `GameState` для предпросмотра одной механики/стадии.
 *  Контракт «мешка механик» (melody) — по таблице из плана объединения
 *  предпросмотра (HANDOFF.md): каждая ветка задаёт РОВНО то поле, которое
 *  читает соответствующий Board-компонент, остальное не трогает. */
/** «Скрэмбл», стадия «Ответ»: сколько мс назад «стартовал» таймер. Общая
 *  константа для previewGameState и previewAnswers, чтобы «ЗА 00:07.482»
 *  в разборе считалось от того же старта. */
const PREVIEW_ANAGRAM_ELAPSED_MS = 60_000
/** Стадия «Ответ» — таймер уже истёк (не меньше минуты назад и не меньше
 *  длины таймера + 1 с). */
function anagramPreviewElapsed(round: LoadedRound): number {
  return Math.max(PREVIEW_ANAGRAM_ELAPSED_MS, round.timer_seconds * 1000 + 1000)
}

/** «Скрэмбл» — ЕДИНСТВЕННОЕ исключение из «таймер не запущен»: подсказки
 *  вычисляются от старта таймера, без него стадию «Подсказки» не показать.
 *  Ничего не пишется — это синтетическое значение в памяти предпросмотра;
 *  гонг таймера в предпросмотре выключен (QuestionPreview: chime={false}). */
function previewTimerStart(round: LoadedRound, stage?: string): string | null {
  if (round.mechanic !== 'anagram') return null
  const interval = (round.settings as { hintIntervalSec?: number }).hintIntervalSec ?? 10
  if (stage === 'hints') return new Date(serverNow() - (2 * Math.max(1, interval) + 0.5) * 1000).toISOString()
  if (stage === 'answer') return new Date(serverNow() - anagramPreviewElapsed(round)).toISOString()
  return null
}

export function previewGameState(
  pack: LoadedPack, round: LoadedRound, roundIdx: number, qIndex: number, stage?: string,
): GameState {
  const q = round.questions[qIndex]
  // «Дуэль мелодий»: состояние в `melody.duel` (экран читает его через duelOf с game_id '' и номером раунда — см. previewDuelState)
  // «Лабиринт»: то же — `melody.maze` (экран читает его через mazeOf с game_id '' и номером раунда — см. previewMazeState)
  const melody0: MelodyState = round.mechanic === 'melody_duel'
    ? { duel: previewDuelState(round.settings, roundIdx, qIndex, stage ?? 'topic', previewTeams().map(t => t.id), serverNow()) }
    : round.mechanic === 'maze'
      ? { maze: previewMazeState(round.settings, roundIdx, qIndex, stage ?? 'preview', previewTeams().map(t => t.id), serverNow(),
        round.questions.filter(x => !x.hidden).length) }
      : withPreviewStars(previewMelody(round, roundIdx, q?.id, stage), round, roundIdx)
  // вердикт предпросмотра принадлежит ЭТОМУ (фиктивному) раунду/игре — иначе экран с областью (10.118) его не признал бы своим
  const melody = melody0.judge ? { ...melody0, judge: { ...melody0.judge, round: roundIdx, game: '' } } : melody0
  return {
    id: 1,
    game_id: '',
    pack_id: pack.id,
    phase: 'question',
    round_number: roundIdx,
    question_index: qIndex,
    timer_started_at: previewTimerStart(round, stage),
    reveal: stage === 'answer',
    completed_rounds: [],
    updated_at: serverIso(),
    melody,
  }
}

/** «Звёздные плитки» в предпросмотре (10.88): рулетки нет, поэтому звёздные — первые N плиток (детерминированно; в
 *  стадиях предпросмотра открыт трек «0-0», значит он звёздный и ×N видно на экране). Ничего не пишется. */
function withPreviewStars(m: MelodyState, round: LoadedRound, roundIdx: number): MelodyState {
  if (round.mechanic !== 'melody') return m
  const st = round.settings as MelodySettings
  const all = melodyKeys(st.themes ?? [])
  const keys = all.slice(0, clampStarCount(st.starCount, all.length))
  // 10.91: звезда в предпросмотре «выпала» у первых N плиток, но видна только со стадии `bids` (starVisible) — как в игре
  return keys.length ? { ...m, stars: { round: roundIdx, game: '', mult: normStarMult(st.starMult), count: keys.length, keys, drawn: keys } } : m
}

/** Правила ставок включены в настройках раунда (топ-лимит или гашение) — 10.91. */
function auctionRules(round: LoadedRound): { topN: number; n2: number; n4: number; voidTies: boolean } {
  const st = round.settings as MelodySettings
  const total = melodyKeys(st.themes ?? []).length
  const { n2, n4 } = resolveTopLimits(st, total, previewTeams().length)
  return { topN: Math.max(n2, n4), n2, n4, voidTies: !!st.voidTies }
}

function previewMelody(round: LoadedRound, roundIdx: number, qid: string | undefined, stage?: string): MelodyState {
  if (round.mechanic === 'four_pics') {
    const s = round.settings as { p1Sec?: number }
    const phase = stage === 'phase2' ? 2 : stage === 'phase3' ? 3 : stage === 'review' ? 'review' : 1
    return { rv: { qid, phase, startedAt: undefined, phaseSec: s.p1Sec ?? 30 } }
  }
  if (round.mechanic === 'jeopardy') {
    if (stage === 'tile') return { jp: { tile: 0, answer: false } }
    if (stage === 'answer') return { jp: { tile: 0, answer: true } }
    return { jp: { tile: null } }
  }
  if (round.mechanic === 'race') {
    // Race V3: часы идут от startedAt. «Бежит» — середина гонки (20 с после старта), «финиш» — давно после неё (пьедестал)
    if (stage === 'running') return { race: { stage: 'running', seed: 12345, startedAt: new Date(serverNow() - 20_000).toISOString(), D: 42 } }
    if (stage === 'done')
      return { race: { stage: 'done', seed: 12345, startedAt: new Date(serverNow() - 400_000).toISOString(), D: 42 } }
    return { race: { stage: 'betting' } }
  }
  if (round.mechanic === 'melody' && stage && stage !== 'board') {
    const teams = previewTeams()
    const { topN, n2, n4, voidTies } = auctionRules(round)
    // «Показ ставок»: фиктивный лот — урезанная топ-ставка (2→6) и две совпавшие (если гашение включено); правила выкл — как раньше
    const bidsLot = stage === 'bids' && (topN > 0 || voidTies) ? {
      order: teams.map(t => t.id),
      top: topN > 0 ? { round: roundIdx, game: '', n: topN, n2, n4, spent: {} } : undefined,
      lot: { key: '0-0', openAt: new Date(serverNow() - 20_000).toISOString(),
        eff: { [teams[0].id]: 4, [teams[1].id]: 6, [teams[2].id]: 8, [teams[3].id]: 8 },
        raw: { [teams[0].id]: 4, [teams[1].id]: topN > 0 ? (n2 > 0 ? 2 : 4) : 6, [teams[2].id]: 8, [teams[3].id]: 8 },
        capped: topN > 0 ? [teams[1].id] : [], void: voidTies ? [teams[2].id, teams[3].id] : [] },
    } : {}
    return {
      key: '0-0', stage: (stage === 'reveal-miss' ? 'reveal' : stage === 'answering-check' ? 'answering' : stage) as MelodyState['stage'],
      order: [teams[0].id, teams[1].id], turn: 0, snippetSec: 5, startSec: 0, played: [],
      deadline: new Date(serverNow() + 10_000).toISOString(),
      ...bidsLot,
      ...(stage === 'reveal' ? { wonPts: 2, wonTeam: teams[0].id } : {}),
      // 9.76: разбор без победителя — тот же экран, «Никто не угадал»
      ...(stage === 'reveal-miss' ? { wonPts: 0, deadline: undefined } : {}),
      // 10.113: вердикт автопроверки «сомнительно» (в предпросмотре ничего не пишется; экран его рисует с этапа Б3)
      ...(stage === 'answering-check' ? { judge: { key: '0-0', turn: 0, team: teams[0].id, text: 'ПРЕДПРОСМОТР ОТВЕТА',
        verdict: 'maybe' as const, reason: 'near' as const, at: new Date(serverNow()).toISOString() } } : {}),
    }
  }
  return {}
}

/** Проектор получает пакет без скрытых черновиков. При явном открытии
 * скрытого вопроса показываем и его — остальные на счётчик не влияют.
 * У дуэли, лабиринта и шпиона собственная нумерация треков и блоков. */
export function previewSelection(round: LoadedRound, index: number) {
  const selected = round.questions[index]
  if (!selected || ['melody_duel', 'maze', 'spy'].includes(round.mechanic) ||
      !round.questions.some(q => q.hidden)) return { round, qIndex: index }
  const questions = round.questions.filter(q => !q.hidden || q === selected)
  return { round: { ...round, questions }, qIndex: questions.indexOf(selected) }
}
