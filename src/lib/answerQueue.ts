// ═══ Очередь ответов с retry (перенос из старого проекта, TS) ═══
// Ответ сохраняется в localStorage до подтверждения сервером.
// Индикатор связи строится на pending-счётчике + флаге последней ошибки.
import { clockSynced, serverIso } from './serverClock'
import { playerClockPaused, playerNow } from './playerClock'
import { matchesReceipt } from './transport/answerReceipt'
import type { sprintClock } from './sprintClock'
import { room } from './transport'

export interface PendingAnswer {
  team_id: string
  game_id: string
  question_ref: string
  round_number: number
  answer_text: string
  stake?: number | null
  expiresAt?: number
  sprint?: ReturnType<typeof sprintClock>
  pauseMs?: number
  verifyOnly?: boolean
  /** Только для локальной сверки с ведомостью команды, в запрос не попадает. */
  receiptKind?: 'reveal'
}

/** Собрать запись ответа: ключ `stake` добавляется ТОЛЬКО когда ставка известна.
 *  `stake: null` в upsert затирал ставку, выставленную с другого телефона
 *  команды (10.85) — без ключа колонка не обновляется ни в Supabase, ни на
 *  локальном сервере. */
export function withStake(base: Omit<PendingAnswer, 'stake'>, stake: number | null | undefined): PendingAnswer {
  return stake != null ? { ...base, stake } : { ...base }
}

const LS = 'qp-answer-queue'
let flushing = false
let failed = false
const listeners = new Set<(state: QueueState) => void>()

export interface QueueState { pending: number; lastError: boolean; volatile?: boolean }

// При отказе записи снимок вкладки новее хранилища. Даже пустой снимок
// важен, иначе уже подтверждённая запись воскреснет при следующем опросе.
let memory: PendingAnswer[] | undefined
const retries = new Set<string>()
const unconfirmed = new Set<string>()
const expired = new Set<string>()
// Только ответы, подтверждённые записью или повторным чтением в этой вкладке.
// Часы телефона и сервера могут расходиться. Порядок чтений и подтверждений
// внутри одной вкладки сравниваем по монотонному счётчику, без времени.
let delivered = 0
const receipts = new Map<string, { row: PendingAnswer; revision: number }>()
export const receiptRevision = () => delivered
export function receivedSince(team: string, ref: string, revision: number) {
  return (receipts.get(JSON.stringify([team, ref]))?.revision ?? 0) > revision
}
export function lastReceipt(team: string, ref: string) {
  return receipts.get(JSON.stringify([team, ref]))?.row
}
const key = (a: PendingAnswer) => JSON.stringify([a.team_id, a.question_ref])

export function volatileQueue() { return !!memory?.length }

export function deliveryState(team: string, ref: string) {
  if (hasPending(team, ref)) return 'pending'
  if (unconfirmed.has(JSON.stringify([team, ref]))) return 'unconfirmed'
  return expired.has(JSON.stringify([team, ref])) ? 'expired' : 'idle'
}

export function receiptState(team: string, ref: string) {
  const state = deliveryState(team, ref)
  return state === 'pending' && retries.has(JSON.stringify([team, ref])) ? 'retry' : state
}

export function forgetQueue() {
  receipts.clear()
  retries.clear()
  unconfirmed.clear()
  expired.clear()
  write([])
  notify(false)
}

function stored(store: Storage): PendingAnswer[] | undefined {
  const raw = store.getItem(LS)
  if (raw === null) return undefined
  const rows = JSON.parse(raw)
  return Array.isArray(rows) ? rows : undefined
}

function read(): PendingAnswer[] {
  if (memory) return [...memory]
  try {
    const backup = stored(sessionStorage)
    if (backup) {
      memory = backup
      return [...backup]
    }
  } catch { /* вкладка без sessionStorage */ }
  try { return stored(localStorage) ?? [] } catch { return [] }
}

function write(q: PendingAnswer[]) {
  const raw = JSON.stringify(q)
  try {
    if (q.length) localStorage.setItem(LS, raw)
    else localStorage.removeItem(LS)
    if (localStorage.getItem(LS) !== (q.length ? raw : null)) throw new Error('queue unavailable')
    memory = undefined
    try { sessionStorage.removeItem(LS) } catch { /* резерв недоступен */ }
  } catch {
    memory = q
    // Не оставляем на диске старый вариант уже исправленного ответа.
    try {
      sessionStorage.setItem(LS, raw)
      if (sessionStorage.getItem(LS) === raw) localStorage.removeItem(LS)
    } catch { /* предупреждение в ConnectionDot, отправка из памяти */ }
  }
}

// Ответ переживает перезагрузку. Для пересчёта срока храним суммарное время пауз
// на момент отправки и сверяем его с текущей игрой и раундом.
let snapshot: { game: string; round: number; pauseMs: number; at: number; paused: boolean; sprint?: PendingAnswer['sprint'] } | undefined
let waitingForSession = false
let offline = false
let sessionEpoch = 0
let checkedAt = 0
let flushAfterSync = false
let verifyOnSession = false

// Снимок, запрошенный до сна телефона, может вернуться уже после пробуждения.
// Только опрос, начатый в новом поколении, разрешает отправлять ответы со сроком.
export const queueSessionEpoch = () => sessionEpoch
function waitForSession() {
  sessionEpoch++
  waitingForSession = true
}

// При длительной заморозке ОС может сначала отдать ответ старого запроса.
// Перепроверяем его один раз, не отбрасывая все ответы с медленной сети.
function refreshPausedSession() {
  waitForSession()
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('qp-session-refresh'))
}

export function queueSessionCurrent(epoch: number, requestedAt: number, paused: boolean) {
  if (epoch !== sessionEpoch) return false
  if (paused && !waitingForSession && Date.now() - requestedAt > 3000) {
    refreshPausedSession()
    return false
  }
  return true
}

export function syncQueueClock(game?: string, round = 0, pauseMs?: number, sprint?: PendingAnswer['sprint']) {
  const prior = snapshot
  checkedAt = Date.now()
  snapshot = game && pauseMs != null ? { game, round, pauseMs, at: playerNow(), paused: playerClockPaused(), sprint } : undefined
  const changed = verifyOnSession || waitingForSession || prior?.paused !== snapshot?.paused || prior?.game !== game || prior?.pauseMs !== pauseMs ||
    prior?.sprint?.started !== sprint?.started || prior?.round !== round
  waitingForSession = false
  verifyOnSession = false
  if (snapshot && changed && read().length) {
    if (flushing) flushAfterSync = true
    else void flush()
  }
}
function pauseBase(game: string, round: number) {
  return snapshot?.game === game && snapshot.round === round ? snapshot.pauseMs : undefined
}

/** Ответ мог попасть в очередь, пока трек ещё звучал. Сравниваем
 * сроки на одной шкале, чтобы не прибавить уже прошедшую паузу дважды. */
export function bindAnswerEnd(game: string, team: string, ref: string, end: number) {
  const rows = read()
  const row = rows.find(a => a.game_id === game && a.team_id === team && a.question_ref === ref)
  if (!row || !end) return
  const pauseMs = pauseBase(game, row.round_number)
  const shift = row.pauseMs != null && pauseMs != null ? Math.max(0, pauseMs - row.pauseMs) : 0
  if (row.expiresAt != null && (row.expiresAt < 0 || row.expiresAt + shift <= end)) return
  row.expiresAt = end
  // -1 закрывает ход безусловно, даже если локальные часы ещё не сверены.
  row.pauseMs = end < 0 ? undefined : pauseMs
  write(rows)
  notify()
}

/** Во время чтения спринта таймера ещё нет, но ответы уже возможны. */
export function bindSprintDeadline(game: string, team: string, round: number, deadline: number) {
  const rows = read()
  let changed = false
  for (const row of rows) {
    if (row.game_id !== game || row.team_id !== team || row.round_number !== round || row.expiresAt != null) continue
    row.expiresAt = deadline
    row.pauseMs = pauseBase(game, round)
    if (row.pauseMs != null) row.sprint = snapshot?.sprint
    changed = true
  }
  if (changed) { write(rows); notify() }
}

function notify(lastError = failed) {
  const pending = read().length
  failed = pending > 0 && lastError
  const s: QueueState = { pending, lastError: failed, ...(volatileQueue() && { volatile: true }) }
  listeners.forEach(fn => fn(s))
}

export function subscribeQueue(fn: (s: QueueState) => void): () => void {
  listeners.add(fn)
  fn({ pending: read().length, lastError: failed, ...(volatileQueue() && { volatile: true }) })
  return () => { listeners.delete(fn) }
}

export async function enqueueAnswer(a: PendingAnswer) {
  const all = read()
  const q = all.filter(x => x.question_ref !== a.question_ref || x.team_id !== a.team_id)
  // Новая запись без ключа stake («ставку не трогаем», 10.85) не должна
  // потерять ещё не отправленную ставку, которую она заменяет в очереди.
  if (!('stake' in a)) {
    const prev = all.find(x => x.question_ref === a.question_ref && x.team_id === a.team_id)
    if (prev && 'stake' in prev) a = { ...a, stake: prev.stake }
  }
  receipts.delete(key(a))
  retries.delete(key(a))
  unconfirmed.delete(key(a))
  expired.delete(key(a))
  if (a.expiresAt != null) a = { ...a, pauseMs: pauseBase(a.game_id, a.round_number) }
  q.push(a)
  write(q)
  notify()
  void flush()
}

/** Есть неотправленная запись по вопросу (локальное значение ещё не подтверждено сервером). */
export function pendingAnswer(team_id: string, question_ref: string) {
  return read().find(x => x.team_id === team_id && x.question_ref === question_ref)
}

export function hasPending(team_id: string, question_ref: string): boolean {
  return !!pendingAnswer(team_id, question_ref)
}

/** Убрать из очереди неотправленный ответ на вопрос (например ставку гонки, выбор по которой уже закрыт): иначе после перезагрузки
 *  телефона он снова полетел бы на сервер. Сервер такую запись всё равно не примет (миграция 0017), это — чтобы не слать зря. */
export function dropPending(team_id: string, question_ref: string) {
  const q = read(); const rest = q.filter(x => !(x.team_id === team_id && x.question_ref === question_ref))
  retries.delete(JSON.stringify([team_id, question_ref]))
  if (rest.length !== q.length) { write(rest); notify() }
}

export async function flush() {
  if (flushing) return
  flushing = true
  try {
    // Ошибка одной записи не должна перекрывать отправку остальных.
    // Повтор для этой пары — только в следующем проходе, без горячего цикла.
    const rejected = new Set<string>()
    while (true) {
      const a = read().find(row => !rejected.has(key(row)))
      if (!a) return
      const same = (x: PendingAnswer) =>
        x.team_id === a.team_id && x.question_ref === a.question_ref
        && x.game_id === a.game_id && x.round_number === a.round_number && x.receiptKind === a.receiptKind
        && x.answer_text === a.answer_text && (x.stake ?? null) === (a.stake ?? null)
      const { expiresAt, verifyOnly, pauseMs, sprint, receiptKind, ...row } = a
      // ОС может приостановить вкладку и без offline или pageshow. На паузе
      // игровые часы стоят, поэтому давность опроса смотрим по обычным часам.
      if (pauseMs != null && snapshot?.paused && !waitingForSession && Date.now() - checkedAt > 3000) {
        refreshPausedSession()
      }
      if (waitingForSession && (sprint || pauseMs != null)) {
        rejected.add(key(a))
        if (offline && !retries.has(key(a))) { retries.add(key(a)); notify(true) }
        continue
      }
      if (pauseMs != null && !snapshot) { rejected.add(key(a)); continue }
      const total = pauseBase(row.game_id, row.round_number)
      // Старт в сессии уже включает и паузу, и все правки ±5. Второй
      // раз прибавлять pause_ms к такому сроку нельзя.
      const current = total != null ? snapshot?.sprint : undefined
      const replaced = !!sprint && current?.origin !== sprint.origin
      const shift = sprint && current && !replaced ? current.started - sprint.started
        : pauseMs != null && total != null ? Math.max(0, total - pauseMs) : 0
      const shifted = expiresAt == null ? null : expiresAt + shift
      // При возврате сети можем оказаться раньше опроса сессии. Дожидаемся
      // свежего времени, чтобы не потерять ответ, который ещё принимается.
      if (!replaced && pauseMs != null && total != null && shifted != null && playerNow() >= shifted &&
          snapshot && !snapshot.paused && (!clockSynced() || snapshot.at < shifted) && !verifyOnly) {
        // При сетевом сбое без события online ревизия сессии часто не меняется.
        // Как только придёт свежая сессия, сверим ответ без ожидания тика очереди.
        if (snapshot.at < shifted) verifyOnSession = true
        rejected.add(key(a))
        continue
      }
      const request = { ...row, updated_at: serverIso() }
      let closed = replaced || shifted != null && (playerNow() >= shifted || (pauseMs != null && total == null))
      let confirmed = false
      let receipt = a
      let checking = !!verifyOnly
      try {
        if (!closed && !checking) {
          try {
            confirmed = await room.submitAnswer(request)
          } catch (error) {
            if (!(error instanceof Error && error.name === 'SprintClosed')) throw error
            closed = true
          }
        }
        // При потере первого подтверждения сервер уже мог сохранить ответ.
        // После закрытия повторяем только чтение, никогда не продлеваем приём.
        if (!confirmed) {
          checking = true
          const { rows: saved } = await room.playerSheet(row.game_id, row.round_number, row.team_id, false)
          const match = saved.find(answer => matchesReceipt(request, answer, receiptKind))
          if (match) {
            confirmed = true
            if (receiptKind === 'reveal') receipt = { ...a, stake: match.stake }
          }
        }
      } catch (error) {
        if (typeof error === 'object' && error && 'code' in error && error.code === 'QT403') {
          // Ключ отозван. Не переносим старую очередь на новый телефон.
          if (read().some(same)) {
            unconfirmed.add(key(a))
            dropPending(a.team_id, a.question_ref)
          }
          continue
        }
        // Даже после перезагрузки не повторять запись при сбое сверки.
        const fresh = read()
        const current = fresh.find(same)
        if (!current) continue
        if (checking && !current.verifyOnly) {
          current.verifyOnly = true
          write(fresh)
        }
        retries.add(key(a))
        rejected.add(key(a))
        notify(true)
        continue
      }
      // Раньше здесь было `q = q.slice(1); write(q)` — снимало первый элемент
      // из СНИМКА `q`, прочитанного ДО отправки. Пока запрос летел по сети,
      // enqueueAnswer() мог дописать в localStorage что-то новое (игрок
      // поменял ставку 2→4 прямо во время отправки) — слепой `.slice(1)`
      // затирал эту новую запись обратно устаревшим снимком. Теперь после
      // успешной отправки ПЕРЕЧИТЫВАЕМ localStorage и снимаем только ту
      // запись, что совпадает и по ключу (team_id+question_ref), и по
      // содержимому (answer_text/stake) — если её успели переписать заново,
      // она останется в очереди и уйдёт следующим проходом.
      const fresh = read()
      const idx = fresh.findIndex(same)
      retries.delete(key(a))
      if (idx !== -1) {
        if (confirmed) receipts.set(key(a), { row: receipt, revision: ++delivered })
        else (closed ? expired : unconfirmed).add(key(a))
        fresh.splice(idx, 1)
      }
      write(fresh)
      notify(fresh.some(row => rejected.has(key(row))))
    }
  } finally {
    flushing = false
    if (flushAfterSync) { flushAfterSync = false; void flush() }
  }
}

// периодический добив очереди
if (typeof window !== 'undefined') {
  setInterval(() => { void flush() }, 3000)
  // После восстановления сети не расходуем на ожидание тика весь запас фазы.
  window.addEventListener('qp-clock-sync', () => { void flush() })
  // После обрыва сверяем сроки приёма. Ответы без срока не ждут.
  window.addEventListener('offline', () => { offline = true; waitForSession() })
  window.addEventListener('pagehide', waitForSession)
  window.addEventListener('pageshow', waitForSession)
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', waitForSession)
  window.addEventListener('online', () => { offline = false; waitForSession(); void flush() })
}
