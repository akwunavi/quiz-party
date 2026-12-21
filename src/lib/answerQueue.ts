// ═══ Очередь ответов с retry (перенос из старого проекта, TS) ═══
// Ответ сохраняется в localStorage до подтверждения сервером.
// Индикатор связи строится на pending-счётчике + флаге последней ошибки.
import { serverIso } from './serverClock'
import { room } from './transport'

export interface PendingAnswer {
  team_id: string
  game_id: string
  question_ref: string
  round_number: number
  answer_text: string
  stake?: number | null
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

export interface QueueState { pending: number; lastError: boolean }

function read(): PendingAnswer[] {
  try { return JSON.parse(localStorage.getItem(LS) ?? '[]') } catch { return [] }
}
function write(q: PendingAnswer[]) {
  localStorage.setItem(LS, JSON.stringify(q))
}
function notify(lastError = failed) {
  const pending = read().length
  failed = pending > 0 && lastError
  const s: QueueState = { pending, lastError: failed }
  listeners.forEach(fn => fn(s))
}

export function subscribeQueue(fn: (s: QueueState) => void): () => void {
  listeners.add(fn)
  fn({ pending: read().length, lastError: failed })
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
  if (rest.length !== q.length) { write(rest); notify() }
}

export async function flush() {
  if (flushing) return
  flushing = true
  try {
    // Ошибка одной записи не должна перекрывать отправку остальных.
    // Повтор для этой пары — только в следующем проходе, без горячего цикла.
    const rejected = new Set<string>()
    const key = (a: PendingAnswer) => JSON.stringify([a.team_id, a.question_ref])
    while (true) {
      const a = read().find(row => !rejected.has(key(row)))
      if (!a) return
      try {
        await room.upsertAnswers([{ ...a, updated_at: serverIso() }])
      } catch {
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
      const same = (x: PendingAnswer) =>
        x.team_id === a.team_id && x.question_ref === a.question_ref
        && x.answer_text === a.answer_text && (x.stake ?? null) === (a.stake ?? null)
      const idx = fresh.findIndex(same)
      if (idx !== -1) fresh.splice(idx, 1)
      write(fresh)
      notify(fresh.some(row => rejected.has(key(row))))
    }
  } finally {
    flushing = false
  }
}

// периодический добив очереди
if (typeof window !== 'undefined') {
  setInterval(() => { void flush() }, 3000)
}
