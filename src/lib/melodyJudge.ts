// ═══ Автопроверка ответов «Угадай мелодию» (10.113, этап Б1 плана удалённой игры) ═══
// Чистая логика: без сети, без часов, без DOM. Подключения к игре здесь НЕТ (этап Б3).
//
// Принцип: «верно» (`ok`) — только по строгим правилам, потому что ложное «верно» необратимо для зала.
// Всё пограничное уходит в «сомнительно» (`maybe`) — решает ведущий. Остальное — «мимо» (`miss`).
// Таблица звуков — ЭВРИСТИКА: «Pink ↔ Пинк», «Queen ↔ Квин» она ловит, «Michael ↔ Майкл» — нет
// (для этого есть `accept` у трека и подсказки редактора).
import type { JudgeReason, JudgeVerdict } from '../types/quiz'

export type { JudgeReason, JudgeVerdict }
export interface JudgeResult { verdict: JudgeVerdict; reason: JudgeReason }
export interface JudgeTrackLike { correct: string; accept?: string[] }
export interface JudgeOpts {
  /** 'any' — засчитывается любая часть «Исполнитель — Песня»; 'all' (по умолчанию) — нужно всё, часть уходит в «сомнительно» */
  parts?: 'any' | 'all'
}
export interface JudgeVariant { text: string; part: boolean }

// ── нормализация ────────────────────────────────────────────────

/** Хвост «feat. Кто-то» — до тире/двоеточия (за ним может идти название песни: «Rihanna feat. Drake — Work»). */
const FEAT_RE = /(?:^|\s)(?:feat|ft|featuring)(?:\.|\s|$)(?:(?!\s-\s)[^—–:])*/u

/** Нижний регистр, без диакритики (ё→е; «й» СОХРАНЯЕТСЯ — внутри одного алфавита «Майкл» и «Маикл» не одно и то же, 10.118),
 *  без `(…)`, `[…]` и хвоста `feat.`;
 *  апостроф удаляется без пробела (Guns N' Roses → guns n roses), остальные знаки — пробел; пробелы схлопнуты. */
export function foldText(s: unknown): string {
  const base = String(s ?? '').normalize('NFKD').toLowerCase()
    .replace(/\p{M}/gu, (m, off: number, str: string) => (m === '\u0306' && str[off - 1] === 'и' ? m : ''))
    .normalize('NFC')
  const clean = (t: string) => t
    .replace(/['’ʼ‘`´]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  const stripped = clean(base
    .replace(/\([^)]*\)|\[[^\]]*\]/g, ' ')
    .replace(FEAT_RE, ' '))
  // «(Девочка)» целиком в скобках — лучше сохранить слова, чем остаться с пустотой
  return stripped || clean(base)
}

const STOP = new Set(['the', 'a', 'an', 'le', 'la', 'les', 'l', 'der', 'die', 'das', 'el', 'los', 'las', 'il',
  'и', 'and', 'n', 'зе', 'зэ'])

/** Токены после `foldText` без артиклей и связок. Если ничего не осталось («The The») — исходные токены. */
export function tokens(s: unknown): string[] {
  const all = foldText(s).split(' ').filter(Boolean)
  const kept = all.filter(t => !STOP.has(t))
  return kept.length ? kept : all
}

const CYR: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm',
  н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sch',
  ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
}
const isNum = (s: string) => /^\d+$/.test(s)

/** Общий «ключ звучания» слова для кириллицы и латиницы: всё сводится к латинскому скелету (Pink/Пинк → pink,
 *  Queen/Квин → kvin). Числа не трогаются. Ж/ш/ч/щ получают отдельные знаки (ʒ ʃ č), чтобы свёртки латиницы их не портили. */
export function soundKey(token: string): string {
  const low = String(token ?? '').toLowerCase()
  if (isNum(low)) return low
  let t = ''
  for (const ch of low) t += CYR[ch] ?? ch
  t = t
    .replace(/ph/g, 'f')
    .replace(/shch|sch|sh/g, 'ʃ')
    .replace(/zh/g, 'ʒ')
    .replace(/tch|ch/g, 'č')
    .replace(/th/g, 't')
    .replace(/ck/g, 'k')
    .replace(/qu/g, 'kv')
    .replace(/q/g, 'k')
    .replace(/c(?=[eiy])/g, 's')
    .replace(/c/g, 'k')
    .replace(/x/g, 'ks')
    .replace(/w/g, 'v')
    .replace(/z/g, 's')
    .replace(/j/g, 'dʒ')
    .replace(/ee|ea/g, 'i')
    .replace(/oo|ou/g, 'u')
    .replace(/y/g, 'i')
    .replace(/(?<=[aeiou])h|h$/g, '')
    .replace(/([^\d])\1+/gu, '$1')
  return t
}

/** Расстояние Дамерау — Левенштейна (с перестановкой соседних букв). `levenshtein` из answerCheck.ts не трогаем. */
export function damerau(a: string, b: string): number {
  if (a === b) return 0
  const m = a.length, n = b.length
  if (!m) return n
  if (!n) return m
  const d: number[][] = Array.from({ length: m + 1 }, (_, i) => [i, ...new Array<number>(n).fill(0)])
  for (let j = 1; j <= n; j++) d[0][j] = j
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
    }
  }
  return d[m][n]
}

/** Сколько опечаток прощается слову ключа длиной `len`: ≤4 — ни одной, 5–7 — 1, 8–12 — 2, больше — 3. */
export function typoTolerance(len: number): number {
  return len <= 4 ? 0 : len <= 7 ? 1 : len <= 12 ? 2 : 3
}

// ── варианты ответа ─────────────────────────────────────────────

/** Разделители «Исполнитель — Песня»: тире (длинное/среднее — с пробелами или без), дефис с пробелами, двоеточие. */
function splitParts(raw: string): string[] {
  return raw.split(/\s*[—–]\s*|\s+-\s+|\s*:\s*/u).map(x => x.trim()).filter(Boolean)
}

/** `correct` + `accept[]`; при `parts: 'any'` — ещё части `correct` через тире (с пометкой `part`). */
export function variantsOf(track: JudgeTrackLike, parts: 'any' | 'all' = 'all'): JudgeVariant[] {
  const out: JudgeVariant[] = []
  const seen = new Set<string>()
  const add = (text: unknown, part: boolean) => {
    const t = String(text ?? '').trim()
    if (!t) return
    const k = foldText(t)
    if (!k || seen.has(k)) return
    seen.add(k); out.push({ text: t, part })
  }
  const correct = String(track.correct ?? '').trim()
  add(correct, false)
  if (Array.isArray(track.accept)) for (const a of track.accept) add(a, false)
  if (parts === 'any') { const ps = splitParts(correct); if (ps.length > 1) for (const p of ps) add(p, true) }
  return out
}

// ── вердикт ─────────────────────────────────────────────────────

interface Prep { keys: string[]; plain: string[]; rawLen: number[]; script: 'cyr' | 'lat' | 'mix' | 'none'; ordered: string; sorted: string; flat: string; len: number; plainSorted: string; plainFlat: string }
/** «Мягкая» свёртка слова для сравнения ВНУТРИ одного алфавита: сдвоенные буквы, э=е, латинская y=i (Металика, Любэ, Floyd).
 *  Намеренно НЕ склеивает з/с, ы/и, й/и — «розы» и «росы», «сима» и «Зима» разные слова (10.118). */
const mild = (t: string) => t.replace(/(\p{L})\1+/gu, '$1').replace(/э/g, 'е').replace(/[a-z]+/g, w => w.replace(/y/g, 'i'))

const prep = (s: string): Prep => {
  const toks = tokens(s)
  const keys: string[] = [], plain: string[] = [], rawLen: number[] = []
  for (const t of toks) { const k = soundKey(t); if (k) { keys.push(k); plain.push(mild(t)); rawLen.push(t.length) } }
  const sortedKeys = [...keys].sort()
  const text = toks.join('')
  const cyr = /\p{Script=Cyrillic}/u.test(text), lat = /\p{Script=Latin}/u.test(text)
  return { keys, plain, rawLen, script: cyr && lat ? 'mix' : cyr ? 'cyr' : lat ? 'lat' : 'none',
    ordered: keys.join(' '), sorted: sortedKeys.join(' '), flat: keys.join(''), len: keys.join('').length,
    plainSorted: [...plain].sort().join(' '), plainFlat: plain.join('') }
}

const counts = (xs: string[]) => { const m = new Map<string, number>(); for (const x of xs) m.set(x, (m.get(x) ?? 0) + 1); return m }
const sameMulti = (a: string[], b: string[]) => a.length === b.length && [...a].sort().join('\u0000') === [...b].sort().join('\u0000')
/** Все токены `small` есть в `big` (с учётом кратности), точно. */
function subsetExact(small: string[], big: string[]): boolean {
  const c = counts(big)
  for (const t of small) { const n = c.get(t) ?? 0; if (!n) return false; c.set(t, n - 1) }
  return true
}
/** То же, но длинные (≥5) слова могут отличаться на допустимую опечатку; числа и короткие — только точно. */
function subsetFuzzy(small: string[], big: string[]): boolean {
  const pool = [...big]
  for (const t of small) {
    let at = pool.indexOf(t)
    if (at < 0 && t.length >= 5 && !isNum(t)) at = pool.findIndex(u => u.length >= 5 && !isNum(u) && damerau(t, u) <= typoTolerance(Math.max(t.length, u.length)))
    if (at < 0) return false
    pool.splice(at, 1)
  }
  return true
}

/** Допуск опечатки для «верно» — по ДЛИНЕ САМОГО СЛОВА варианта (как набрано, не ключ звучания), а не всей строки (иначе
 *  соседняя песня «Молния → Малина» проходит по общему запасу). Слова до 7 букв прощают только перестановку соседних букв
 *  (Крошка/Кошка, Валерия/Валерий — разные слова), 8–12 — 2 опечатки, дальше 3; короткие (≤4) и числа — только точно.
 *  Ответ и вариант в РАЗНЫХ алфавитах (Beatles/Битлс) — транслит неточен, там обычный допуск по длине слова.
 *  Всё, что проходит лишь по общему допуску строки, — maybe. */
function wordTypoOk(x: string, y: string, rawLen: number, cross: boolean): boolean {
  if (x === y) return true
  if (isNum(x) || isNum(y) || y.length <= 4 || x.length <= 4) return false
  const d = damerau(x, y)
  if (cross) return d <= typoTolerance(Math.max(rawLen, y.length))
  if (rawLen <= 7) return d === 1 && x.length === y.length && [...x].sort().join('') === [...y].sort().join('')
  return d <= typoTolerance(rawLen)
}
/** Алфавит одного слова: кириллица / латиница / прочее (числа). */
const wordScript = (w: string): 'cyr' | 'lat' | 'other' => /\p{Script=Cyrillic}/u.test(w) ? 'cyr' : /\p{Script=Latin}/u.test(w) ? 'lat' : 'other'

/** Слова ответа попарно (любой порядок) совпадают со словами варианта в пределах `wordTypoOk`. Это паросочетание в двудольном
 *  графе: алгоритм Куна, O(n³) — без перебора перестановок (раньше «na na na … hey» из 15 слов вешал проектор на минуты, 10.118).
 *  Внутри ОДНОГО алфавита совпадение «звучания» без совпадения написания (з/с, ы/и: «розы» ≠ «росы») парой НЕ считается. */
function pairedWords(a: Prep, v: Prep): boolean {
  const n = a.keys.length
  if (n !== v.keys.length) return false
  const cross = (a.script === 'cyr' && v.script === 'lat') || (a.script === 'lat' && v.script === 'cyr')
  const edge: boolean[][] = a.keys.map((x, i) => v.keys.map((y, j) => {
    if (!wordTypoOk(x, y, v.rawLen[j], cross)) return false
    return x !== y || a.plain[i] === v.plain[j] || wordScript(a.plain[i]) !== wordScript(v.plain[j])
  }))
  const owner = new Array<number>(n).fill(-1)
  const tryFor = (i: number, seen: boolean[]): boolean => {
    for (let j = 0; j < n; j++) {
      if (!edge[i][j] || seen[j]) continue
      seen[j] = true
      if (owner[j] < 0 || tryFor(owner[j], seen)) { owner[j] = i; return true }
    }
    return false
  }
  for (let i = 0; i < n; i++) if (!tryFor(i, new Array<boolean>(n).fill(false))) return false
  return true
}

/** Согласные «скелет» ключа: разные алфавиты транслитерируются неточно (Michael → mičael, Майкл → maikl), но скелет близок. */
const skeleton = (flat: string) => flat.replace(/[aeiouy]/g, '')

const MISS: JudgeResult = { verdict: 'miss', reason: 'near' }
const ENUM_RE = /[,;/]|\s(?:или|or)\s/iu

function judgeOne(a: Prep, v: Prep, rawAnswer: string): JudgeResult {
  if (!v.keys.length || !a.keys.length) return MISS
  // «точно» — по звучанию ТОЛЬКО между разными алфавитами; внутри одного — по написанию (без склейки з/с, ы/и: «розы» ≠ «росы»)
  const sameScript = a.script === v.script
  const soundSame = a.sorted === v.sorted || a.flat === v.flat
  const plainSame = a.plainSorted === v.plainSorted || a.plainFlat === v.plainFlat
  if (soundSame && (!sameScript || plainSame)) return { verdict: 'ok', reason: 'exact' }

  const numsOk = sameMulti(a.keys.filter(isNum), v.keys.filter(isNum))
  const d = Math.min(damerau(a.ordered, v.ordered), damerau(a.sorted, v.sorted), damerau(a.flat, v.flat))
  const tol = typoTolerance(v.len)
  const shortOf = (p: Prep) => p.keys.filter(k => k.length <= 4 && !isNum(k))
  const shortOk = sameMulti(shortOf(a), shortOf(v))

  // ok: КАЖДОЕ слово совпало с парным в пределах допуска ЭТОГО слова; короткие слова и числа — точно
  if (numsOk && shortOk && pairedWords(a, v)) return { verdict: 'ok', reason: 'typo' }

  // maybe — выбираем самую «говорящую» причину
  if (a.keys.length < v.keys.length && a.keys.some(k => k.length >= 4) && subsetFuzzy(a.keys, v.keys)) return { verdict: 'maybe', reason: 'part' }
  if (numsOk && v.len >= 5 && d <= Math.min(tol + 2, Math.floor(v.len / 2))) {
    return { verdict: 'maybe', reason: d <= tol && !shortOk ? 'short' : 'near' }
  }
  if (numsOk && d <= 1) return { verdict: 'maybe', reason: 'short' }
  if (a.keys.length > v.keys.length && subsetExact(v.keys, a.keys)) {
    const extra = a.keys.length - v.keys.length
    return { verdict: 'maybe', reason: extra > 3 || ENUM_RE.test(rawAnswer) ? 'many' : 'near' }
  }
  // ответ и вариант в РАЗНЫХ алфавитах, а транслит неточен (Майкл ↔ Michael): похожий «скелет» согласных — сомнительно, решает ведущий
  if ((a.script === 'cyr' && v.script === 'lat') || (a.script === 'lat' && v.script === 'cyr')) {
    const sa = skeleton(a.flat), sv = skeleton(v.flat)
    if (sa.length >= 2 && sv.length >= 2 && numsOk
      && Math.min(damerau(sa, sv), damerau(skeleton(a.sorted.replace(/ /g, '')), skeleton(v.sorted.replace(/ /g, '')))) <= Math.max(1, Math.floor(sv.length / 3))) {
      return { verdict: 'maybe', reason: 'near' }
    }
  }
  return MISS
}

const VRANK: Record<JudgeVerdict, number> = { ok: 2, maybe: 1, miss: 0 }
const RRANK: JudgeReason[] = ['exact', 'typo', 'part', 'near', 'short', 'many']

/** Вердикт по ответу команды. `null` — ответ пуст после нормализации (судить нечего).
 *  Нет ни одного варианта у трека (ответ не задан) — «сомнительно»: автомат не знает, чем сравнивать, решает ведущий. */
export function judgeMelody(answer: unknown, track: JudgeTrackLike, opts: JudgeOpts = {}): JudgeResult | null {
  const raw = String(answer ?? '')
  if (!foldText(raw)) return null
  const a = prep(raw)
  if (!a.keys.length) return null
  const variants = variantsOf(track, opts.parts ?? 'all')
  if (!variants.length) return { verdict: 'maybe', reason: 'near' }
  let best: JudgeResult = MISS
  for (const v of variants) {
    let r = judgeOne(a, prep(v.text), raw)
    if (v.part && r.verdict === 'ok') r = { verdict: 'ok', reason: 'part' }
    if (VRANK[r.verdict] > VRANK[best.verdict]
      || (VRANK[r.verdict] === VRANK[best.verdict] && r.verdict !== 'miss' && RRANK.indexOf(r.reason) < RRANK.indexOf(best.reason))) best = r
  }
  return best
}

/** Короткое объяснение вердикта словами. НЕ цитирует правильный ответ — безопасно для пульта с флагом «скрыть ответы». */
export function judgeReasonText(r: JudgeResult): string {
  if (r.verdict === 'ok') return r.reason === 'typo' ? 'совпало, с опечаткой' : r.reason === 'part' ? 'засчитана часть ответа' : 'совпало'
  if (r.verdict === 'miss') return 'не похоже на ответ'
  switch (r.reason) {
    case 'part': return 'названа только часть ответа'
    case 'short': return 'отличается в коротком слове'
    case 'many': return 'несколько вариантов или лишние слова'
    default: return 'похоже, но не точно'
  }
}

/** Ответ пришёл позже окна (по серверному `accepted_at`) — не судится. Нет `accepted_at` (миграция 0015 не прогнана)
 *  или дедлайна — `false`: команду не наказываем. */
export function judgeAnswerLate(acceptedAt: string | null | undefined, deadline: string | null | undefined, graceMs = 2000): boolean {
  if (!acceptedAt || !deadline) return false
  const a = Date.parse(acceptedAt), d = Date.parse(deadline)
  if (!Number.isFinite(a) || !Number.isFinite(d)) return false
  return a > d + graceMs
}

// ── подсказки редактора ─────────────────────────────────────────

export interface VariantSuggestion { text: string; why: 'фамилия' | 'без артикля' | 'часть' | 'транслит' | 'без скобок' }

const LAT2CYR_DI: [string, string][] = [['sch', 'ш'], ['sh', 'ш'], ['ch', 'ч'], ['zh', 'ж'], ['th', 'т'], ['ph', 'ф'], ['ck', 'к'],
  ['qu', 'кв'], ['ee', 'и'], ['oo', 'у'], ['ea', 'и'], ['ts', 'ц'], ['yu', 'ю'], ['ya', 'я']]
const LAT2CYR: Record<string, string> = { a: 'а', b: 'б', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'х', i: 'и', j: 'дж', k: 'к', l: 'л',
  m: 'м', n: 'н', o: 'о', p: 'п', q: 'к', r: 'р', s: 'с', t: 'т', u: 'у', v: 'в', w: 'в', x: 'кс', z: 'з' }
const CYR2LAT: Record<string, string> = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k',
  л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch',
  ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' }

function latToCyrWord(w: string): string {
  const s = w.toLowerCase()
  let out = ''
  for (let i = 0; i < s.length;) {
    const di = LAT2CYR_DI.find(([k]) => s.startsWith(k, i))
    if (di) { out += di[1]; i += di[0].length; continue }
    const ch = s[i]
    if (ch === 'c') out += /[eiy]/.test(s[i + 1] ?? '') ? 'с' : 'к'
    else if (ch === 'y') out += i > 0 && /[aeiou]/.test(s[i - 1]) ? 'й' : 'и'
    else out += LAT2CYR[ch] ?? ch
    i++
  }
  return out
}
const cyrToLatWord = (w: string) => [...w.toLowerCase()].map(ch => CYR2LAT[ch] ?? ch).join('')

/** Прямая (не фонетическая) транслитерация каждого слова: латиница ↔ кириллица; регистр слова сохраняется. */
function translit(text: string): string {
  return text.replace(/[\p{L}]+/gu, w => {
    const hasCyr = /[а-яё]/i.test(w), hasLat = /[a-z]/i.test(w)
    if (hasCyr === hasLat) return w
    const out = hasCyr ? cyrToLatWord(w) : latToCyrWord(w)
    const upper = w.length > 1 && w === w.toUpperCase() && w !== w.toLowerCase()
    if (upper) return out.toUpperCase()
    return w[0] !== w[0].toLowerCase() ? out.charAt(0).toUpperCase() + out.slice(1) : out
  })
}

/** Что стоит добавить в «принимаем также» к ответу трека. Всё, что и так даёт `ok`, отбрасывается (лишний шум) —
 *  кроме транслита: он остаётся как явная страховка, если «таблица звуков» когда-нибудь изменится. */
export function suggestVariants(correct: string): VariantSuggestion[] {
  const raw = String(correct ?? '').replace(/\s+/g, ' ').trim()
  if (!raw) return []
  const out: VariantSuggestion[] = []
  const seen = new Set<string>([foldText(raw)])
  const add = (text: string, why: VariantSuggestion['why']) => {
    const t = text.replace(/\s+/g, ' ').trim()
    const k = foldText(t)
    if (!t || !k || seen.has(k)) return
    if (why !== 'транслит' && judgeMelody(t, { correct: raw })?.verdict === 'ok') return
    seen.add(k); out.push({ text: t, why })
  }
  const parts = splitParts(raw)
  if (parts.length > 1) for (const p of parts) add(p, 'часть')
  for (const p of parts.length ? parts : [raw]) {
    const words = p.split(/\s+/)
    if (words.length >= 2 && words.length <= 3) {
      const last = words[words.length - 1]
      if (last.length && last[0] !== last[0].toLowerCase() && (last.match(/\p{L}/gu) ?? []).length >= 4) add(last, 'фамилия')
    }
    const noArt = p.replace(/^(?:the|a|an|le|la|les|der|die|das|el|los|las|il)\s+/i, '')
    if (noArt !== p) add(noArt, 'без артикля')
  }
  const noBr = raw.replace(/\([^)]*\)|\[[^\]]*\]/g, ' ').replace(FEAT_RE, ' ')
  if (noBr.replace(/\s+/g, ' ').trim() !== raw) add(noBr, 'без скобок')
  for (const p of parts.length > 1 ? [raw, ...parts] : [raw]) {
    const t = translit(p)
    if (t !== p) add(t, 'транслит')
  }
  return out
}

// ── проверка пакета ─────────────────────────────────────────────

export interface VariantCollision {
  /** где лежит вариант: тема/трек (индексы с 0) */
  from: { ti: number; i: number }
  /** на каком треке он тоже даёт «верно» */
  to: { ti: number; i: number }
  text: string
}

/** Вариант (`correct`/`accept`) одного трека, который даёт «верно» на ДРУГОМ треке раунда: команда, назвавшая его,
 *  получила бы балл не за тот трек. Для `validate.ts`. */
export function variantCollisions(themes: { tracks: JudgeTrackLike[] }[]): VariantCollision[] {
  const flat = themes.flatMap((t, ti) => (t.tracks ?? []).map((tr, i) => ({ ti, i, tr })))
  const out: VariantCollision[] = []
  for (const x of flat) {
    for (const v of variantsOf(x.tr, 'all')) {
      for (const y of flat) {
        if (y === x) continue
        if (judgeMelody(v.text, y.tr, { parts: 'all' })?.verdict === 'ok') out.push({ from: { ti: x.ti, i: x.i }, to: { ti: y.ti, i: y.i }, text: v.text })
      }
    }
  }
  return out
}
