// ═══ «Наоборот»: звук вопроса задом наперёд на проекторе (10.88) ═══
// fetch → decodeAudioData → разворот каналов → WAV blob → обычный <audio>. Математика — lib/wavReverse.ts.
//
// ВАЖНО: при любой неудаче (большой файл, нет декодера, сеть) — `{ ok: false }`, и вызывающий играет ТИШИНУ.
// Оригинал «вместо» НЕ подставляется никогда: задом наперёд — это загадка, прямая запись выдала бы ответ
// и сломала вопрос. Пометку для ведущего пишет вызывающий (melody.reverse).
import {
  checkReverseLimits, encodeWav16, reverseChannels, type ReverseFail,
} from './wavReverse'

export type ReversedResult = { ok: true; url: string } | { ok: false; reason: ReverseFail }

const FETCH_TIMEOUT_MS = 25_000
const CACHE_MAX = 3
const cache = new Map<string, Promise<ReversedResult>>()

type OfflineCtor = new (channels: number, length: number, sampleRate: number) => OfflineAudioContext

function offlineCtor(): OfflineCtor | null {
  const w = globalThis as unknown as { OfflineAudioContext?: OfflineCtor; webkitOfflineAudioContext?: OfflineCtor }
  return w.OfflineAudioContext ?? w.webkitOfflineAudioContext ?? null
}

async function build(src: string): Promise<ReversedResult> {
  const Ctx = offlineCtor()
  if (!Ctx) return { ok: false, reason: 'unsupported' }
  let bytes: ArrayBuffer
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS)
  try {
    const res = await fetch(src, { signal: ctrl.signal })
    if (!res.ok) return { ok: false, reason: 'network' }
    const len = Number(res.headers.get('content-length'))
    // размер известен из заголовка — отказываем, не качая тело
    if (len && checkReverseLimits({ bytes: len })) { try { await res.body?.cancel() } catch { /* ok */ } return { ok: false, reason: 'too_big' } }
    bytes = await res.arrayBuffer()
  } catch {
    return { ok: false, reason: 'network' }
  } finally { clearTimeout(timer) }
  const big = checkReverseLimits({ bytes: bytes.byteLength })
  if (big) return { ok: false, reason: big }
  try {
    // 2 канала / 44100: декодер сам приведёт звук к частоте контекста; «1 кадр» — сам контекст нам не нужен
    const buf = await new Ctx(2, 1, 44100).decodeAudioData(bytes)
    const long = checkReverseLimits({ durationSec: buf.duration })
    if (long) return { ok: false, reason: long }
    const chans: Float32Array[] = []
    for (let c = 0; c < buf.numberOfChannels; c++) chans.push(buf.getChannelData(c))
    const wav = encodeWav16(reverseChannels(chans), buf.sampleRate)
    return { ok: true, url: URL.createObjectURL(new Blob([wav], { type: 'audio/wav' })) }
  } catch {
    return { ok: false, reason: 'decode' }
  }
}

/** Развёрнутая копия звука. `key` — путь файла в пакете (ключ кеша), `src` — откуда брать байты (blob из памяти
 *  озвучек или адрес хранилища). Результат кешируется (последние 3 файла): повторный вопрос/перезапуск эффекта не
 *  декодирует заново. Неудача в кеше НЕ задерживается — следующий вопрос попробует снова. */
export function prepareReversed(key: string, src: string): Promise<ReversedResult> {
  const hit = cache.get(key)
  if (hit) return hit
  const p = build(src)
  cache.set(key, p)
  void p.then(r => { if (!r.ok) cache.delete(key) })
  while (cache.size > CACHE_MAX) {
    const oldest = cache.keys().next().value as string
    const old = cache.get(oldest)
    cache.delete(oldest)
    void old?.then(r => { if (r.ok) URL.revokeObjectURL(r.url) })
  }
  return p
}

/** Только для тестов. */
export function _resetReverseCache() { cache.clear() }
