// ═══ «СКРЭМБЛ» (механика `anagram`): чистая логика без сети и React ═══
//
// Буквы фразы-ответа перемешаны на плитках; команды собирают фразу обратно.
// Здесь — всё, что должно считаться ОДИНАКОВО на проекторе, пульте,
// телефоне, в подсчёте и в редакторе: шаблон клеток, перемешивание,
// подсказки по времени, доска игрока, проверка ответа и победитель гонки.
// Разбор решений — HANDOFF §3ca.
//
// Не путать с lib/scramble.ts — там декоративный «взлом» заголовка; свой
// ГПСЧ здесь продублирован намеренно (4 строки), чтобы механика не зависела
// от декоративного модуля.
import type { Answer } from '../types/quiz'
import { normalize } from './answerCheck'

// ── ГПСЧ и сид ─────────────────────────────────────────

/** mulberry32 — тот же генератор, что в lib/scramble.ts (копия). */
export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** FNV-1a → uint32. Сид из строки (id вопроса, фраза). */
export function hashStr(s: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

function shuffleInPlace<T>(arr: T[], rand: () => number): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t
  }
  return arr
}

// ── Шаблон фразы ───────────────────────────────────────

export type AnagramCell = { kind: 'letter'; idx: number } | { kind: 'fixed'; ch: string }
export interface AnagramTemplate {
  /** буквы фразы по порядку, верхний регистр; Ё остаётся Ё */
  letters: string[]
  /** слова (граница — пробелы), в каждом — клетки-буквы и знаки на месте */
  words: AnagramCell[][]
}

const LETTER = /^[A-Za-zА-Яа-яЁё]$/

/** Буква = латиница/кириллица (включая Ё). Цифры, дефис, апостроф, знаки
 *  — `fixed`: показываются на своём месте и не перемешиваются. */
export function anagramTemplate(phrase: string): AnagramTemplate {
  const letters: string[] = []
  const words: AnagramCell[][] = []
  for (const w of String(phrase ?? '').split(/\s+/).filter(Boolean)) {
    const cells: AnagramCell[] = []
    for (const ch of w) {
      if (LETTER.test(ch)) {
        cells.push({ kind: 'letter', idx: letters.length })
        letters.push(ch.toUpperCase())
      } else {
        cells.push({ kind: 'fixed', ch })
      }
    }
    words.push(cells)
  }
  return { letters, words }
}

// ── Перемешивание ──────────────────────────────────────

/** Буквы на плитках слева направо. */
export function anagramTiles(letters: string[], order: number[]): string[] {
  return order.map(i => letters[i] ?? '')
}

function isPermutation(order: unknown, n: number): order is number[] {
  if (!Array.isArray(order) || order.length !== n) return false
  const seen = new Set<number>()
  for (const x of order) {
    if (!Number.isInteger(x) || x < 0 || x >= n || seen.has(x)) return false
    seen.add(x)
  }
  return true
}

/** Перемешивание годится для игры: это перестановка нужной длины, строка
 *  плиток отличается от исходной и первая буква фразы не стоит первой.
 *  Сравнение — ПО СИМВОЛАМ, не по индексам: у «ААБ» обмен двух А не
 *  меняет ничего. */
export function anagramOrderValid(order: number[], letters: string[]): boolean {
  const n = letters.length
  if (n < 2 || !isPermutation(order, n)) return false
  const tiles = anagramTiles(letters, order)
  if (tiles.join('') === letters.join('')) return false
  return tiles[0] !== letters[0]
}

/** Фишер–Йетс на mulberry32, до 200 попыток, пока не валидно. Если
 *  валидное недостижимо (одна буква, все одинаковые) — последняя попытка;
 *  решает редактор/валидатор. */
export function anagramShuffle(letters: string[], seed: number): number[] {
  const n = letters.length
  const rand = rng(seed)
  let order = Array.from({ length: n }, (_, i) => i)
  for (let attempt = 0; attempt < 200; attempt++) {
    order = shuffleInPlace(Array.from({ length: n }, (_, i) => i), rand)
    if (anagramOrderValid(order, letters)) return order
  }
  return order
}

// ── Подсказки ──────────────────────────────────────────

/** Порядок, в котором открываются буквы-подсказки: перестановка индексов
 *  1..n-1. Первая буква фразы (0) не подсказывается никогда. */
export function anagramHintOrder(letters: string[], seed: number): number[] {
  const idx = Array.from({ length: Math.max(0, letters.length - 1) }, (_, i) => i + 1)
  return shuffleInPlace(idx, rng(seed ^ 0x9e3779b9))
}

/** Как минимум две буквы остаются закрытыми. */
export function anagramMaxHints(n: number): number {
  return Math.max(0, n - 2)
}

/** Сколько подсказок открыто к моменту `nowMs`. Считается одинаково на
 *  всех экранах от общего старта таймера. Подсказка открывается СТРОГО ДО
 *  конца таймера: при 30 с / 10 с — максимум 2, а не 3 (третья пришлась бы
 *  ровно на момент автопоказа ответа и полетела бы одновременно с ним —
 *  ревью 9.74, HANDOFF §3ca). После конца таймера число замирает. */
export function anagramHintsOpen(p: {
  nowMs: number
  startedAtIso: string | null | undefined
  intervalSec: number
  timerSec: number
  maxHints: number
}): number {
  if (!p.startedAtIso || !(p.intervalSec > 0)) return 0
  const start = Date.parse(p.startedAtIso)
  if (!Number.isFinite(start)) return 0
  const elapsed = Math.max(0, p.nowMs - start)
  const beforeEnd = Math.max(0, Math.ceil(Math.max(0, p.timerSec) / p.intervalSec) - 1)
  return Math.max(0, Math.min(p.maxHints, beforeEnd, Math.floor(elapsed / (p.intervalSec * 1000))))
}

/** Плитка, которая на проекторе «уходит» в клетку-подсказку `letterIdx`. */
export function anagramHintTile(order: number[], letterIdx: number): number {
  return order.indexOf(letterIdx)
}

// ── Доска игрока ───────────────────────────────────────

/** cells[i] — номер плитки в клетке буквы i или null. */
export interface AnagramBoardState { cells: (number | null)[] }

export function emptyBoard(n: number): AnagramBoardState {
  return { cells: Array.from({ length: n }, () => null) }
}

type Hinted = ReadonlySet<number> | readonly number[]
const hasHint = (h: Hinted, i: number) =>
  Array.isArray(h) ? (h as readonly number[]).includes(i) : (h as ReadonlySet<number>).has(i)

/** Тап по плитке: в первую пустую НЕ-подсказочную клетку. Плитку, уже
 *  стоящую на доске, второй раз не ставим. */
export function placeTile(board: AnagramBoardState, p: number, template: AnagramTemplate,
  hinted: Hinted): AnagramBoardState {
  if (board.cells.includes(p)) return board
  const n = template.letters.length
  for (let i = 0; i < n; i++) {
    if (board.cells[i] == null && !hasHint(hinted, i)) {
      const cells = board.cells.slice()
      cells[i] = p
      return { cells }
    }
  }
  return board
}

/** Тап по заполненной клетке: плитка возвращается в пул, остальные клетки
 *  не сдвигаются. Клетку-подсказку не трогаем. */
export function clearCell(board: AnagramBoardState, letterIdx: number, hinted: Hinted): AnagramBoardState {
  if (hasHint(hinted, letterIdx) || board.cells[letterIdx] == null) return board
  const cells = board.cells.slice()
  cells[letterIdx] = null
  return { cells }
}

/** «Стереть»: все клетки, кроме подсказок. */
export function clearBoard(board: AnagramBoardState, hinted: Hinted): AnagramBoardState {
  return { cells: board.cells.map((c, i) => (hasHint(hinted, i) ? c : null)) }
}

/** Вставить открытые подсказки в доску игрока. Для каждой hint-буквы i:
 *  если в клетке уже плитка с нужным символом — оставить; иначе чужая
 *  плитка уходит в пул, а в клетку ставится свободная плитка с этим
 *  символом (последняя свободная в куче — см. комментарий внутри), а если свободной
 *  нет — забирается из другой клетки (та освобождается). Идемпотентна. */
export function applyHints(board: AnagramBoardState, letters: string[], order: number[],
  hintedIdxs: readonly number[]): AnagramBoardState {
  const n = letters.length
  const cells = Array.from({ length: n }, (_, i) => board.cells[i] ?? null)
  const hintSet = new Set(hintedIdxs)
  const ch = (p: number) => letters[order[p]]
  let changed = cells.length !== board.cells.length
  for (const i of hintedIdxs) {
    if (i < 0 || i >= n) continue
    const want = letters[i]
    const cur = cells[i]
    if (cur != null && ch(cur) === want) continue
    if (cur != null) cells[i] = null
    const onBoard = new Set(cells.filter((c): c is number => c != null))
    let pick = -1
    // 10.83: среди свободных плиток с нужной буквой берём ПОСЛЕДНЮЮ в куче, а не
    // «родную» из начала: игрок набирает слева направо, и у него из-под пальца
    // уезжала плитка, которую он как раз собирался нажать (жалоба с живой игры).
    // «Родная» плитка нужна только проектору (anagramHintTile), телефон от неё
    // не зависит.
    for (let p = order.length - 1; p >= 0; p--) {
      if (!onBoard.has(p) && ch(p) === want) { pick = p; break }
    }
    if (pick < 0) {
      // Свободной нет — забрать из клетки, где эта плитка не нужна:
      // обычная клетка или подсказка, ждущая ДРУГОЙ символ.
      for (let j = 0; j < n; j++) {
        const t = cells[j]
        if (j === i || t == null || ch(t) !== want) continue
        if (hintSet.has(j) && letters[j] === want) continue
        pick = t; cells[j] = null; break
      }
    }
    if (pick >= 0) cells[i] = pick
    changed = true
  }
  return changed ? { cells } : board
}

/** Текст ответа с доски: слова через пробел, знаки на своих местах,
 *  пустая клетка — пусто. */
export function boardText(board: AnagramBoardState, template: AnagramTemplate,
  letters: string[], order: number[]): string {
  return template.words.map(w => w.map(c => {
    if (c.kind === 'fixed') return c.ch
    const p = board.cells[c.idx]
    return p == null ? '' : (letters[order[p]] ?? '')
  }).join('')).join(' ')
}

export function boardComplete(board: AnagramBoardState, template: AnagramTemplate): boolean {
  return template.letters.every((_, i) => board.cells[i] != null)
}

// ── Проверка ответа ────────────────────────────────────

/** Точная проверка после normalize (ё=е, регистр, знаки и дефисы не
 *  важны, цифры важны). Опечатки НЕ прощаются — это анаграмма. */
export function isAnagramCorrect(input: string, phrase: string): boolean | null {
  const a = normalize(input)
  if (!a) return null
  return a === normalize(phrase)
}

/** Сколько БУКВ в тексте (для учёта правок: ответ «готов», когда собраны
 *  все буквы; цифры и знаки фразы не в счёт — они стоят на месте сами). */
export function anagramLetterCount(text: string): number {
  let n = 0
  for (const ch of String(text ?? '')) if (LETTER.test(ch)) n++
  return n
}

// ── Гонка ──────────────────────────────────────────────

type RaceRow = Pick<Answer, 'team_id' | 'answer_text' | 'is_correct' | 'updated_at' | 'accepted_at'>

/** Серверный момент последней смены текста; без миграции 0015 — часы
 *  телефона (updated_at). */
export function anagramAcceptedAt(a: Pick<Answer, 'accepted_at' | 'updated_at'>): string {
  return a.accepted_at ?? a.updated_at
}

/** ISO → микросекунды (Postgres отдаёт 6 знаков дробной части, Date.parse
 *  видит только 3 — без этого две отправки в одну миллисекунду сравнивались
 *  бы как равные). NaN, если не разбирается. */
export function isoMicros(iso: string | null | undefined): number {
  if (!iso) return NaN
  const ms = Date.parse(iso)
  if (!Number.isFinite(ms)) return NaN
  const m = /\.(\d+)/.exec(iso)
  const extra = m && m[1].length > 3 ? Number((m[1].slice(3) + '000').slice(0, 3)) : 0
  return ms * 1000 + extra
}

function cmpTs(a: string | null | undefined, b: string | null | undefined): number {
  const x = isoMicros(a), y = isoMicros(b)
  const fx = Number.isFinite(x), fy = Number.isFinite(y)
  if (fx && fy) return x - y
  if (fx) return -1
  if (fy) return 1
  return 0
}

/** Победитель гонки по вопросу: среди строк с верным ответом (ручная оценка
 *  ведущего перебивает автопроверку) — самая ранняя по anagramAcceptedAt,
 *  при равенстве — по updated_at, затем по team_id. Детерминирована. */
export function anagramWinner(rows: readonly RaceRow[], phrase: string): string | null {
  const ok = rows.filter(r => (r.is_correct ?? isAnagramCorrect(r.answer_text, phrase)) === true)
  if (!ok.length) return null
  const sorted = ok.slice().sort(compareAcceptance)
  return sorted[0].team_id
}

/** `мм:сс.ммм` (00:07.482); отрицательное/NaN — «—». */
export function formatRaceTime(ms: number): string {
  if (!Number.isFinite(ms) || ms < 0) return '—'
  const total = Math.floor(ms)
  const mm = Math.floor(total / 60000)
  const ss = Math.floor((total % 60000) / 1000)
  const mmm = total % 1000
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}.${String(mmm).padStart(3, '0')}`
}

/** Сколько прошло от старта вопроса до принятия ответа сервером. */
export function anagramElapsedMs(a: Pick<Answer, 'accepted_at' | 'updated_at'>,
  startIso: string | null | undefined): number {
  if (!startIso) return NaN
  return (isoMicros(anagramAcceptedAt(a)) - isoMicros(startIso)) / 1000
}

/** Старт вопроса для времени гонки: серверный `question_shown.shown_at`
 *  (0015), без него — `timer_started_at` часов ведущего (`approx: true`,
 *  в UI помечается «≈»). Одна формула для проектора и пульта. */
export function anagramStartIso(shown: ReadonlyMap<string, string>, qid: string,
  timerStartedAt: string | null | undefined): { iso: string | null; approx: boolean } {
  const s = shown.get('q-' + qid)
  if (s) return { iso: s, approx: false }
  return { iso: timerStartedAt ?? null, approx: !!timerStartedAt }
}

/** Всё для вопроса одним вызовом — чтобы экраны не собирали это по-разному. */
export function anagramQuestion(phrase: string, order: number[]) {
  const template = anagramTemplate(phrase)
  const letters = template.letters
  const ord = isPermutation(order, letters.length) ? order : letters.map((_, i) => i)
  return { template, letters, order: ord, tiles: anagramTiles(letters, ord) }
}

// ── Перелёты плиток на проекторе (план, без DOM) ───────

/** Что делать с перелётами при смене целей: `want` — плитка → клетка, куда
 *  она ДОЛЖНА сесть; `flying` — плитка → клетка текущего полёта. Полёт к
 *  той же клетке НЕ перезапускается (повторный замер посреди полёта уводил
 *  плитку мимо — ревью 9.74); полёт, цель которого исчезла или сменилась
 *  (↻ повтор, смена стадии предпросмотра), отменяется. */
export function anagramFlightPlan(want: ReadonlyMap<number, number>, landed: ReadonlySet<number>,
  flying: ReadonlyMap<number, number>): { cancel: number[]; start: number[] } {
  const cancel: number[] = []
  for (const [p, cell] of flying) if (want.get(p) !== cell) cancel.push(p)
  const start: number[] = []
  for (const [p, cell] of want) {
    if (landed.has(p)) continue
    if (flying.get(p) === cell) continue
    start.push(p)
  }
  return { cancel, start }
}

// ── Навигация ведущего (одно решение для проектора и пульта) ──

/** Сколько секунд после старта таймера «Дальше» ещё не показывает ответ:
 *  защита от двойного тапа (первый тап открыл вопрос, второй тут же
 *  показал бы ответ). */
export const ANAGRAM_REVEAL_GUARD_MS = 3000

export type AnagramStep =
  | { kind: 'reveal' }
  | { kind: 'next'; index: number; shown: boolean }
  | { kind: 'afterRound' }
  | { kind: 'wait'; text: string }

/** «Дальше →» на вопросе «Скрэмбла»: сначала показ ответа, потом следующий
 *  вопрос, на последнем — маршрут после раунда. Общая для HostScreen и
 *  AdminPage — раньше проектор уходил дальше без показа (ревью 9.74). */
export function anagramAdvance(p: {
  reveal: boolean; timerStartedAt: string | null; index: number; count: number; nowMs: number
  /** Все команды уже ответили — защита от случайного двойного тапа не нужна:
   *  ведущий закрывает приём осознанно (GAME-03, 10.26). */
  allAnswered?: boolean
  /** Уже запускался ли вопрос с этим индексом в этой игре (есть запись в
   *  question_shown). Такой вопрос открывается ПОКАЗАННЫМ (gotoQuestionShown),
   *  а не заново вживую — ревью 9.75: «Назад», затем «Дальше» перезапускал
   *  уже сыгранный вопрос. Не передан — считается «не запускался». */
  wasRun?: (index: number) => boolean
}): AnagramStep {
  if (!p.reveal) {
    const start = p.timerStartedAt ? Date.parse(p.timerStartedAt) : NaN
    if (!Number.isFinite(start)) return { kind: 'wait', text: 'Время по вопросу ещё не пошло — ответ показывать рано' }
    // Защита от двойного тапа меряется ЧАСАМИ ЭТОГО устройства против времени,
    // записанного другим (проектором). Часы телефона отстают → «прошло»
    // получается отрицательным или малым и блокировало показ ответа на
    // минуты (GAME-03, 10.26). Отрицательное = расхождение часов, не «только
    // что открыт»: не блокируем. Все ответили — не блокируем вовсе.
    const elapsed = p.nowMs - start
    if (!p.allAnswered && elapsed >= 0 && elapsed < ANAGRAM_REVEAL_GUARD_MS)
      return { kind: 'wait', text: 'Вопрос только что открыт — нажми ещё раз через пару секунд, чтобы показать ответ' }
    return { kind: 'reveal' }
  }
  if (p.index + 1 >= p.count) return { kind: 'afterRound' }
  return { kind: 'next', index: p.index + 1, shown: !!p.wasRun?.(p.index + 1) }
}

/** С заставки раунда — на первый вопрос: показанным, если он уже
 *  запускался (вернулись «← К титулу»), иначе обычным стартом. */
export function anagramFirst(wasRun?: (index: number) => boolean): { index: 0; shown: boolean } {
  return { index: 0, shown: !!wasRun?.(0) }
}

/** Признак «вопрос уже запускался» по карте question_shown. */
export function anagramWasRun(shown: ReadonlyMap<string, string>, questions: readonly { id: string }[]) {
  return (i: number) => { const q = questions[i]; return !!q && shown.has('q-' + q.id) }
}

/** «← Назад» с вопроса «Скрэмбла»: к ПОКАЗАННОМУ предыдущему вопросу (не
 *  перезапуская его вживую — gotoQuestionShown), с первого — на заставку. */
export function anagramBack(index: number): { kind: 'shown'; index: number } | { kind: 'intro' } {
  return index > 0 ? { kind: 'shown', index: index - 1 } : { kind: 'intro' }
}

// ── Черновик доски на телефоне ─────────────────────────

export interface AnagramLocal { key: string; cells: (number | null)[]; edits: number; sent: string | null }

export function anagramLocalKey(gameId: string, qid: string): string {
  // префикс qp-answers- подчищает forgetPlayerData при смене игры
  return `qp-answers-anagram-${gameId}-${qid}`
}

/** Прочитать черновик под ключом; битый/чужой длины — пустой. */
export function readAnagramLocal(get: (k: string) => string | null, key: string, n: number): AnagramLocal {
  try {
    const v = JSON.parse(get(key) ?? '') as Partial<AnagramLocal>
    if (Array.isArray(v.cells) && v.cells.length === n)
      return { key, cells: v.cells, edits: Number(v.edits) || 0, sent: v.sent ?? null }
  } catch { /* пусто */ }
  return { key, cells: Array.from({ length: n }, () => null), edits: 0, sent: null }
}

/** Записать черновик, ТОЛЬКО если он загружен под этим же ключом. Иначе
 *  на переходе вопрос N→N+1 доска (и потраченные правки) вопроса N
 *  записывалась под ключ N+1 — ревью 9.74, блокер. */
export function persistAnagramLocal(set: (k: string, v: string) => void, key: string, st: AnagramLocal,
  n: number): boolean {
  // тот же ключ, но другая длина (фразу поправили в редакторе посреди
  // игры) — не писать старую доску поверх (ревью 9.75)
  if (st.key !== key || st.cells.length !== n) return false
  set(key, JSON.stringify(st))
  return true
}

/** Вердикт на телефоне после показа ответа — из строки в базе, как в
 *  totals (`is_correct ?? точная проверка`), а не из локального «отправлено»:
 *  ведущий мог поставить ✗, ответ мог не доехать. */
export function anagramPlayerVerdict(p: {
  sent: string | null; loaded: boolean
  row: Pick<Answer, 'answer_text' | 'is_correct'> | undefined; phrase: string
}): 'ok' | 'wrong' | 'lost' | 'checking' | null {
  if (p.row && p.row.answer_text) {
    return (p.row.is_correct ?? isAnagramCorrect(p.row.answer_text, p.phrase)) === true ? 'ok' : 'wrong'
  }
  if (!p.sent) return null
  return p.loaded ? 'lost' : 'checking'
}

// ── Панель команд на проекторе (GAME-02, 10.30) ─────────

export interface AnagramTeamRow {
  teamId: string
  /** ответ отправлен */
  sent: boolean
  /** текст ответа — показывать ТОЛЬКО после показа ответа (до этого чужие ответы скрыты) */
  text: string
  /** мс от старта вопроса до принятия ответа сервером (accepted_at − shown_at); NaN — нет */
  ms: number
  /** верно/неверно/нет вердикта (ручная оценка → иначе точная проверка) */
  verdict: boolean | null
}

/** Строки панели: порядок — как у списка команд (стабильный, не прыгает по мере прихода ответов), одна строка
 *  на команду, при нескольких записях берётся поздняя по серверному времени. Время — от серверного старта вопроса. */
export function anagramTeamRows(teams: readonly { id: string }[], rows: readonly Answer[],
  startIso: string | null | undefined, phrase: string): AnagramTeamRow[] {
  return teams.map(t => {
    const mine = rows.filter(a => a.team_id === t.id && (a.answer_text ?? '').trim() !== '')
      .sort((x, y) => isoMicros(anagramAcceptedAt(y)) - isoMicros(anagramAcceptedAt(x)))
    const a = mine[0]
    if (!a) return { teamId: t.id, sent: false, text: '', ms: NaN, verdict: null }
    return {
      teamId: t.id, sent: true, text: a.answer_text ?? '', ms: anagramElapsedMs(a, startIso),
      verdict: a.is_correct ?? isAnagramCorrect(a.answer_text ?? '', phrase),
    }
  })
}

/** Все команды онлайн-игры уже отправили ответ на этот вопрос — одна формула для пульта и проектора (ревью 10.39). */
export function anagramAllAnswered(teams: readonly { id: string }[], answers: readonly Answer[],
  qid: string, paper: boolean): boolean {
  if (paper || teams.length === 0) return false
  const ids = new Set(answers.filter(a => a.question_ref === `q-${qid}` && (a.answer_text ?? '').trim() !== '').map(a => a.team_id))
  return teams.every(t => ids.has(t.id))
}

// ── «Книга»: размер плиток и ячеек по числу букв и зоне левой страницы ──
const BOOK_ASPECT = 1.24     // высота плитки = 1.24 × ширина
const BOOK_GAP = 10, BOOK_ROW_GAP = 18, BOOK_WORD_GAP = 30, BOOK_BOARD_GAP = 46

export interface AnagramWordSpec { cells: number; units: number }
/** Слова шаблона → число клеток и «ширина в клетках» (знак препинания — полклетки). */
export function anagramWordSpecs(words: { kind: string }[][]): AnagramWordSpec[] {
  return words.map(w => ({ cells: w.length, units: w.reduce((a, c) => a + (c.kind === 'fixed' ? 0.5 : 1), 0) }))
}

/** Сколько рядов займут слова ответа при ширине ячейки cw: слова не рвутся, переносятся ЦЕЛИКОМ. null — какое-то слово шире зоны. */
export function anagramCellRows(words: AnagramWordSpec[], cw: number, zoneW: number): number | null {
  let rows = 1, cur = 0
  for (const w of words) {
    const ww = w.units * cw + Math.max(0, w.cells - 1) * BOOK_GAP
    if (ww > zoneW + 0.01) return null
    if (cur > 0 && cur + BOOK_WORD_GAP + ww > zoneW) { rows++; cur = ww } else cur = cur > 0 ? cur + BOOK_WORD_GAP + ww : ww
  }
  return rows
}

/** Ширина плитки (tw) и ячейки ответа (cw) в единицах сцены: наибольшая, при которой ряды плиток + ряды слов + зазор помещаются в зону zoneW × zoneH
 *  (левая страница «Книги»: ≈676 × 540). Слова переносятся между словами, не посреди слова; при очень длинной фразе размер падает до пола (плитка 28, ячейка 22). */
export function anagramBookPlan(letterCount: number, words: AnagramWordSpec[], zoneW = 676, zoneH = 540): { tw: number; cw: number; tileRows: number; cellRows: number; fits: boolean } {
  const n = Math.max(1, letterCount)
  const TW_MAX = 104, CW_MAX = 96, TW_MIN = 28, CW_MIN = 22
  let best = { tw: TW_MIN, cw: CW_MIN, tileRows: 1, cellRows: 1, fits: false }
  for (let s = 1; s > 0.2; s *= 0.97) {
    const tw = Math.max(TW_MIN, Math.floor(TW_MAX * s)), cw = Math.max(CW_MIN, Math.floor(CW_MAX * s))
    const perRow = Math.max(1, Math.floor((zoneW + BOOK_GAP) / (tw + BOOK_GAP)))
    const tileRows = Math.ceil(n / perRow)
    const cellRows = anagramCellRows(words, cw, zoneW)
    best = { tw, cw, tileRows, cellRows: cellRows ?? 1, fits: false }
    if (cellRows === null) continue
    const h = tileRows * BOOK_ASPECT * tw + (tileRows - 1) * BOOK_GAP + BOOK_BOARD_GAP + cellRows * BOOK_ASPECT * cw + (cellRows - 1) * BOOK_ROW_GAP
    if (h <= zoneH) return { ...best, fits: true }
    if (tw === TW_MIN && cw === CW_MIN) break
  }
  return best
}

// ── «Книга»: перепутанные буквы ПРЯМО В КЛЕТКАХ слов (без кучи плиток) ──
//
// Только то, что рисует экран. Игровая логика НЕ задета: `order` вопроса, проверка
// (`isAnagramCorrect`), подсказки (`anagramHintOrder`/`anagramHintsOpen` — какие
// буквы и когда), победитель гонки и подсчёт очков остаются теми же. Эта
// раскладка нигде не пишется и не сравнивается с ответом; детерминирована
// (сид — id вопроса), значит любой экран нарисует то же самое.

/** Клетка слова в «Книге»: знак на своём месте, буква — перепутанная или (подсказка/показ ответа) правильная. */
export type AnagramScrambledCell =
  | { kind: 'fixed'; ch: string }
  | { kind: 'letter'; idx: number; ch: string; set: boolean }

/** Слова фразы с перепутанными ВНУТРИ слова буквами. `hinted` — индексы букв, открытых подсказками (в порядке открытия): на своём месте стоит правильная буква (`set`), остальные клетки слова держат перепутанные оставшиеся буквы. `reveal` — все буквы на местах.
 *  Гарантии: набор букв слова не меняется; без подсказок слово из 2+ разных букв не бывает в правильном порядке; новая подсказка меняет местами только две клетки слова (экран не «перемешивается заново»). */
export function anagramWordScramble(template: AnagramTemplate, hinted: readonly number[], seed: number,
  reveal = false): AnagramScrambledCell[][] {
  const hintSet = new Set(hinted)
  return template.words.map((cells, wi) => {
    const lets = cells.filter((c): c is { kind: 'letter'; idx: number } => c.kind === 'letter')
    const want = lets.map(c => template.letters[c.idx])
    const m = want.length
    // базовое перемешивание слова: из 60 попыток — не равное слову, с наименьшим числом букв «на своём месте»
    const rand = rng((seed + Math.imul(wi + 1, 0x9e3779b1)) >>> 0)
    let disp = want.slice()
    if (new Set(want).size > 1) {
      let bestFixed = Infinity
      for (let t = 0; t < 60; t++) {
        const cand = shuffleInPlace(want.slice(), rand)
        const fixed = cand.reduce((a, ch, k) => a + (ch === want[k] ? 1 : 0), 0)
        if (fixed === m) continue
        if (fixed < bestFixed) { bestFixed = fixed; disp = cand }
        if (fixed === 0) break
      }
    }
    // подсказки по порядку открытия: буква встаёт на место обменом с клеткой, где она лежала
    const done = new Set<number>()
    for (const h of hinted) {
      const k = lets.findIndex(c => c.idx === h)
      if (k < 0) continue
      done.add(k)
      if (disp[k] === want[k]) continue
      let j = -1
      for (let x = 0; x < m; x++) {
        if (x === k || done.has(x) || disp[x] !== want[k]) continue
        if (j < 0) j = x
        if (disp[k] !== want[x]) { j = x; break }   // лучше обмен, после которого клетка x НЕ окажется на месте
      }
      if (j >= 0) { const t = disp[k]; disp[k] = disp[j]; disp[j] = t }
    }
    // остаток случайно сложился в правильное слово — разводим первую пару разных букв
    const rest = want.map((_, k) => k).filter(k => !done.has(k))
    if (rest.length > 1 && rest.every(k => disp[k] === want[k])) {
      outer: for (const a of rest) for (const b of rest) {
        if (a < b && want[a] !== want[b]) { const t = disp[a]; disp[a] = disp[b]; disp[b] = t; break outer }
      }
    }
    let li = 0
    return cells.map((c): AnagramScrambledCell => {
      if (c.kind === 'fixed') return { kind: 'fixed', ch: c.ch }
      const k = li++
      const set = reveal || hintSet.has(c.idx)
      return { kind: 'letter', idx: c.idx, ch: set ? want[k] : disp[k], set }
    })
  })
}

/** То же, но буквы в клетках — ОБЩАЯ куча фразы, а не слово само по себе: на каждом месте стоит буква с плитки `order` (то же перемешивание, что в редакторе, на телефоне и в проверке), слова при этом не различаются. Так экран не обещает «буквы слова — в слове». Подсказка встаёт на своё место обменом с клеткой, где нужная буква лежала (по всей фразе); без подсказок это ровно `anagramTiles(letters, order)`. `reveal` — все на местах. */
export function anagramPoolScramble(template: AnagramTemplate, order: readonly number[], hinted: readonly number[],
  reveal = false): AnagramScrambledCell[][] {
  const want = template.letters
  const n = want.length
  const valid = isPermutation(order as number[], n)
  const disp = valid ? order.map(i => want[i]) : want.slice()
  const done = new Set<number>()
  for (const h of hinted) {
    if (h < 0 || h >= n) continue
    done.add(h)
    if (disp[h] === want[h]) continue
    let j = -1
    for (let x = 0; x < n; x++) {
      if (x === h || done.has(x) || disp[x] !== want[h]) continue
      if (j < 0) j = x
      if (disp[h] !== want[x]) { j = x; break }
    }
    if (j >= 0) { const t = disp[h]; disp[h] = disp[j]; disp[j] = t }
  }
  const hintSet = new Set(hinted)
  return template.words.map(cells => cells.map((c): AnagramScrambledCell => {
    if (c.kind === 'fixed') return { kind: 'fixed', ch: c.ch }
    const set = reveal || hintSet.has(c.idx)
    return { kind: 'letter', idx: c.idx, ch: set ? want[c.idx] : disp[c.idx], set }
  }))
}

const BK_C_GAP = 8, BK_C_WORD_GAP = 44, BK_C_ROW_GAP = 24

/** Ряды слов при ширине клетки cw: слова переносятся целиком; null — слово шире зоны. */
function bookCellRows(words: AnagramWordSpec[], cw: number, zoneW: number): number | null {
  let rows = 1, cur = 0
  for (const w of words) {
    const ww = w.units * cw + Math.max(0, w.cells - 1) * BK_C_GAP
    if (ww > zoneW + 0.01) return null
    if (cur > 0 && cur + BK_C_WORD_GAP + ww > zoneW) { rows++; cur = ww } else cur = cur > 0 ? cur + BK_C_WORD_GAP + ww : ww
  }
  return rows
}

/** Размер клетки (ширина cw, в единицах сцены) для доски «Книги» без кучи плиток: наибольший, при котором слова вместе влезают в зону. Пол — 22 (как у `anagramBookPlan`), потолок — 104: слово из 3–4 букв не раздувается во весь лист. */
export function anagramBookCellPlan(words: AnagramWordSpec[], zoneW = 676, zoneH = 420): { cw: number; rows: number; fits: boolean } {
  const CW_MAX = 104, CW_MIN = 22
  for (let cw = CW_MAX; cw >= CW_MIN; cw--) {
    const rows = bookCellRows(words, cw, zoneW)
    if (rows === null) continue
    if (rows * BOOK_ASPECT * cw + (rows - 1) * BK_C_ROW_GAP <= zoneH) return { cw, rows, fits: true }
  }
  return { cw: CW_MIN, rows: bookCellRows(words, CW_MIN, zoneW) ?? 1, fits: false }
}

type Acceptance = Pick<RaceRow, 'team_id' | 'updated_at' | 'accepted_at'>
export function compareAcceptance(a: Acceptance, b: Acceptance) {
  return cmpTs(anagramAcceptedAt(a), anagramAcceptedAt(b))
    || cmpTs(a.updated_at, b.updated_at)
    || (a.team_id < b.team_id ? -1 : a.team_id > b.team_id ? 1 : 0)
}
