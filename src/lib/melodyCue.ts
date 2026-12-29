// ═══ «Мелодия»: звуковой сигнал перед секундой трека (10.83) ═══
// С живой игры: после остановки барабана секунда трека шла почти сразу, зал
// не успевал замолчать и пропускал её. Теперь перед секундой — «старт» в три
// счёта БЕЗ слов: три низких тика с интервалом в секунду и высокий «го» ровно
// на старте трека (как стартовые сигналы гонки). Звук синтезируется на месте
// (WebAudio) — файлов не нужно; нет звука/контекста — тишина, игра идёт.

/** Сколько мс от начала стадии `listen` до старта секунды трека. */
export const MELODY_LISTEN_LEAD_MS = 3000
/** Потолок стадии `listen` (дедлайн + защита от сдвига часов): пауза + секунда + запас. */
export const MELODY_LISTEN_SEC = 8

export interface CueNote { at: number; freq: number; len: number; gain: number; bell?: boolean }

/** Расписание сигнала (мс от начала паузы). Чистая функция — тестируется. */
export function listenCueSchedule(leadMs: number = MELODY_LISTEN_LEAD_MS): CueNote[] {
  const step = leadMs / 3
  return [
    { at: 0, freq: 523, len: 0.09, gain: 0.32 },
    { at: step, freq: 587, len: 0.09, gain: 0.34 },
    { at: step * 2, freq: 659, len: 0.09, gain: 0.36 },
    { at: leadMs, freq: 1319, len: 0.9, gain: 0.42, bell: true },
  ]
}

/** Запас на опрос+сеть: стадия записана в БД давно, чем lead + это значение, — вкладку перезагрузили/открыли посреди стадии. */
export const MELODY_RELOAD_SLACK_MS = 2500

/**
 * Сколько ждать до секунды трека (ревью 10.84). Отсчёт идёт от момента, когда ЭТОТ проектор впервые увидел стадию, а не от записи в БД:
 * проектор узнаёт о стадии со следующего опроса (≈2 с + сеть), и отсчёт от БД сжимал «тик-тик-тик» в 1–2 с. Часы БД — только если стадия
 * уже явно старая (перезагрузка вкладки посреди стадии). `firstSeenAt` — запомненный ранее момент (перезапуск эффекта не растягивает паузу).
 */
export function listenLeadLeft(o: { now: number; firstSeenAt: number | null; dbStageStart: number | null; leadMs?: number }): { leadLeft: number; seenAt: number } {
  const lead = o.leadMs ?? MELODY_LISTEN_LEAD_MS
  let seenAt = o.firstSeenAt
  if (seenAt == null) {
    const dbElapsed = o.dbStageStart == null ? 0 : o.now - o.dbStageStart
    seenAt = dbElapsed > lead + MELODY_RELOAD_SLACK_MS ? (o.dbStageStart as number) : o.now
  }
  return { leadLeft: Math.max(0, Math.min(lead, lead - (o.now - seenAt))), seenAt }
}

/** Ревью 10.88: идентификатор ЗАХОДА на стадию `listen`: ключ плитки + дедлайн стадии. Только по ключу плитки после «СБРОСИТЬ ПЛИТКИ»
 *  и повторного выпадения той же плитки проектор считал стадию «уже виденной» и пропускал «тик-тик-тик». Дедлайн новой стадии другой. */
export function cueStageId(key: string | undefined, deadline: string | number | null | undefined): string {
  return `${key ?? ''}|${deadline ?? ''}`
}
/** Момент первого показа ЭТОГО захода или null, если запомнен другой заход. */
export function cueFirstSeenAt(seen: { id: string; at: number } | null, id: string): number | null {
  return seen && seen.id === id ? seen.at : null
}

/** Ноты, которые ещё не прошли, если до планирования уже прошло `elapsedMs` (контекст был suspended): сдвиг сохраняет «го» на своём месте по часам. */
export function cueRemaining(notes: CueNote[], elapsedMs: number): CueNote[] {
  return notes.filter(n => n.at >= elapsedMs - 1).map(n => ({ ...n, at: Math.max(0, n.at - elapsedMs) }))
}

let ctx: AudioContext | null = null

function audioCtx(): AudioContext | null {
  try {
    if (ctx) return ctx
    const Ctx = window.AudioContext
      ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctx) return null
    ctx = new Ctx()
    return ctx
  } catch { return null }
}

/** Запустить сигнал. Возвращает отмену (гасит ещё не сыгранные ноты). */
export function playListenCue(leadMs: number = MELODY_LISTEN_LEAD_MS, elapsedMs = 0): () => void {
  const c = audioCtx()
  if (!c) return () => {}
  const wall0 = performance.now()
  let cancelled = false
  const nodes: { osc: OscillatorNode[]; g: GainNode }[] = []
  // ноты планируются по часам контекста, а они стоят, пока он suspended (политика автозапуска): планируем ПОСЛЕ resume() и сдвигаем
  // расписание на реально прошедшее время — «го» остаётся на своём месте по настенным часам, а не уезжает на время ожидания
  const schedule = () => {
    if (cancelled) return
    const elapsed = elapsedMs + performance.now() - wall0
    const t0 = c.currentTime + 0.05
    for (const n of cueRemaining(listenCueSchedule(leadMs), elapsed)) {
      try {
        const g = c.createGain()
        const start = t0 + n.at / 1000
        g.gain.setValueAtTime(0.0001, start)
        g.gain.exponentialRampToValueAtTime(n.gain, start + 0.006)
        g.gain.exponentialRampToValueAtTime(0.0001, start + n.len)
        g.connect(c.destination)
        const partials = n.bell ? [1, 2.01, 3.02] : [1]
        const osc = partials.map((k, i) => {
          const o = c.createOscillator()
          const pg = c.createGain()
          pg.gain.value = i === 0 ? 1 : 0.35 / i
          o.type = 'sine'
          o.frequency.value = n.freq * k
          o.connect(pg).connect(g)
          o.start(start)
          o.stop(start + n.len + 0.05)
          return o
        })
        nodes.push({ osc, g })
      } catch { /* звук не критичен */ }
    }
  }
  if (c.state === 'suspended') void c.resume().then(schedule, schedule)
  else schedule()
  return () => {
    cancelled = true
    for (const { osc, g } of nodes) {
      try { g.gain.cancelScheduledValues(0); g.gain.value = 0 } catch { /* уже закрыт */ }
      for (const o of osc) { try { o.stop() } catch { /* уже остановлен */ } }
    }
  }
}
