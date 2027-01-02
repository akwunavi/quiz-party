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
import { courseSeconds } from './bulldog/config'
import { revealPhaseSec } from './reveal'
import type { LoadedPack, LoadedRound } from './packLoader'
import type { Answer, GameState, MechanicKey, MelodySettings, MelodyState, RaceSettings, RevealSettings, Team } from '../types/quiz'
import { melodyDeadline, melodyKeys, melodyReveal, melodyStageMaxSec } from './melody'
import { melodyPointsFor } from './scoring'
import { clampStarCount, normStarMult, starPoints } from './melodyStars'
import { melodyAuction, resolveTopLimits } from './melodyAuction'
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
  if (stage === 'review-answer') {
    const q = round.questions[qIndex]
    return teams.map((_, i) => mk(`q-${q?.id ?? 'pv'}`, ['ответ команды', 'почти', 'не знаем'][i % 3], i))
  }
  if (round.mechanic === 'four_pics' && stage === 'review') {
    const q = round.questions[qIndex]
    return teams.map((_, i) => mk(`q-${q?.id ?? 'pv'}`, 'ПРЕДПРОСМОТР ОТВЕТА', i))
  }
  if (round.mechanic === 'race') {
    return teams.map((_, i) => mk(raceRef(roundIdx), String((i % 5) + 1), i))
  }
  if (round.mechanic === 'melody' && (stage === 'bids' || stage === 'answering-check')) {
    const { key, bids } = previewAuction(round)
    return stage === 'bids'
      ? bids.slice(0, teams.length).map((bid, i) => mk(`q-mel-${key}-bid`, bid.answer_text, i))
      : [mk(`q-mel-${key}`, 'ПРЕДПРОСМОТР ОТВЕТА', 0)]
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
 *  стадиях предпросмотра открыт первый доступный трек, значит он звёздный и ×N видно на экране). Ничего не пишется. */
function withPreviewStars(m: MelodyState, round: LoadedRound, roundIdx: number): MelodyState {
  if (round.mechanic !== 'melody') return m
  const st = round.settings as MelodySettings
  const all = melodyKeys(st.themes ?? [])
  const keys = all.slice(0, clampStarCount(st.starCount, all.length))
  // 10.91: звезда в предпросмотре «выпала» у первых N плиток, но видна только со стадии `bids` (starVisible) — как в игре
  if (!keys.length) return m
  const mult = normStarMult(st.starMult)
  return {
    ...m, stars: { round: roundIdx, game: '', mult, count: keys.length, keys, drawn: keys },
    ...(m.wonPts && m.key && keys.includes(m.key) ? { wonPts: starPoints(m.wonPts, mult) } : {}),
  }
}

/** Один пример для всех экранов мелодии. Вторая команда исчерпала лимит,
 * если он есть. Две последние ставки совпадают. Очередь определяет игра. */
function previewAuction(round: LoadedRound) {
  const settings = round.settings as MelodySettings
  const keys = melodyKeys(settings.themes ?? [])
  const key = keys[0] ?? '0-0'
  const teamIds = previewTeams().map(t => t.id)
  const { n2, n4 } = resolveTopLimits(settings, keys.length, teamIds.length)
  const n = Math.max(n2, n4)
  const raw = [n && !n4 ? 2 : 4, n2 ? 2 : n4 ? 4 : 6, 8, 8]
  const now = serverNow()
  const bids = teamIds.map((team_id, i) => ({
    team_id, answer_text: String(raw[i]), updated_at: new Date(now - 1000 + i).toISOString(),
  }))
  const { order, lot } = melodyAuction({
    key, teamIds, bids, openAt: new Date(now - 20_000).toISOString(),
    n, n2, n4, spentBefore: { [teamIds[1]]: n }, voidTies: !!settings.voidTies,
  })
  return { key, bids, order, lot, n, n2, n4 }
}

function previewMelody(round: LoadedRound, roundIdx: number, qid: string | undefined, stage?: string): MelodyState {
  if (round.mechanic === 'four_pics') {
    const phase = stage === 'phase2' ? 2 : stage === 'phase3' ? 3 : stage === 'review' ? 'review' : 1
    const phaseSec = phase === 'review' ? undefined : revealPhaseSec(round.settings as RevealSettings, phase, false)
    return { rv: { qid, phase, phaseSec } }
  }
  if (round.mechanic === 'jeopardy') {
    if (stage === 'tile') return { jp: { tile: 0, answer: false } }
    if (stage === 'answer') return { jp: { tile: 0, answer: true } }
    return { jp: { tile: null } }
  }
  if (round.mechanic === 'race') {
    if (stage === 'running' || stage === 'done') {
      const D = courseSeconds(round.settings as RaceSettings)
      const elapsed = stage === 'running' ? 20_000 : 400_000
      return { race: { stage, seed: 12345, startedAt: new Date(serverNow() - elapsed).toISOString(), D } }
    }
    return { race: { stage: 'betting' } }
  }
  if (round.mechanic === 'melody' && stage && stage !== 'board') {
    const settings = round.settings as MelodySettings
    const { key, order, lot, n, n2, n4 } = previewAuction(round)
    const view = (stage === 'answering-check' ? 'answering' : stage) as MelodyState['stage']
    const snippetSec = lot.eff[order[0]]
    const seconds = view === 'snippet' ? snippetSec : melodyStageMaxSec({ stage: view }, settings)
    const m: MelodyState = {
      key, stage: view, order, turn: 0, snippetSec, startSec: 0, played: [],
      deadline: seconds == null ? undefined : melodyDeadline(seconds),
      top: n ? { round: roundIdx, game: '', n, n2, n4, spent: {} } : undefined,
      // После торгов редактор не опрашивает ответы. Оставляем ставку в лоте,
      // чтобы все темы знали, сколько секунд играет команда.
      lot: view === 'snippet' || view === 'answering' || (view === 'bids' && (n || settings.voidTies)) ? lot : undefined,
    }
    if (stage === 'reveal') return melodyReveal(m, melodyPointsFor(snippetSec), order[0])
    if (stage === 'reveal-miss') return melodyReveal(m, 0)
    if (stage === 'answering-check') {
      m.judge = { key, turn: 0, team: order[0], text: 'ПРЕДПРОСМОТР ОТВЕТА', verdict: 'maybe', reason: 'near', at: serverIso() }
    }
    return m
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
