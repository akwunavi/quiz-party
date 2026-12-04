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
export function playListenCue(leadMs: number = MELODY_LISTEN_LEAD_MS): () => void {
  const c = audioCtx()
  if (!c) return () => {}
  if (c.state === 'suspended') void c.resume().catch(() => {})
  const t0 = c.currentTime + 0.05
  const nodes: { osc: OscillatorNode[]; g: GainNode }[] = []
  for (const n of listenCueSchedule(leadMs)) {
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
  return () => {
    for (const { osc, g } of nodes) {
      try { g.gain.cancelScheduledValues(0); g.gain.value = 0 } catch { /* уже закрыт */ }
      for (const o of osc) { try { o.stop() } catch { /* уже остановлен */ } }
    }
  }
}
