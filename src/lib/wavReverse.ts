// ═══ «Наоборот»: чистая математика разворота звука (10.88) ═══
// Без браузерных API и без сети — всё, что можно проверить тестом: лимиты, разворот каналов, упаковка в WAV.
// Декодирование (`decodeAudioData`) и загрузка — в lib/reverseAudio.ts.

/** Файл тяжелее — не разворачиваем (на слабом проекторе разжатый звук легко съест сотни МБ памяти). */
export const REVERSE_MAX_BYTES = 12 * 1024 * 1024
/** Дольше этого — не разворачиваем. */
export const REVERSE_MAX_SEC = 180

export type ReverseFail = 'too_big' | 'too_long' | 'unsupported' | 'decode' | 'network'

/** Подпись причины для ведущего (пульт). */
export function reverseFailText(r: ReverseFail | string | undefined): string {
  switch (r) {
    case 'too_big': return `файл тяжелее ${REVERSE_MAX_BYTES / 1024 / 1024} МБ`
    case 'too_long': return `трек длиннее ${REVERSE_MAX_SEC} секунд`
    case 'unsupported': return 'браузер проектора не умеет декодировать звук'
    case 'network': return 'файл не скачался'
    default: return 'не удалось развернуть файл'
  }
}

/** Лимиты до дорогой работы: размер файла (если уже известен) и длительность (если уже известна). */
export function checkReverseLimits(o: { bytes?: number; durationSec?: number }): ReverseFail | null {
  if (o.bytes !== undefined && o.bytes > REVERSE_MAX_BYTES) return 'too_big'
  if (o.durationSec !== undefined && o.durationSec > REVERSE_MAX_SEC) return 'too_long'
  return null
}

/** Развернуть каждый канал задом наперёд — новые массивы, исходные не трогаем. */
export function reverseChannels(channels: Float32Array[]): Float32Array[] {
  return channels.map(ch => {
    const out = new Float32Array(ch.length)
    for (let i = 0, n = ch.length; i < n; i++) out[i] = ch[n - 1 - i]
    return out
  })
}

/** Упаковать каналы в WAV (PCM 16 бит, little-endian, каналы вперемешку по кадрам). */
export function encodeWav16(channels: Float32Array[], sampleRate: number): ArrayBuffer {
  const nCh = channels.length
  const frames = nCh ? channels[0].length : 0
  const dataBytes = frames * nCh * 2
  const buf = new ArrayBuffer(44 + dataBytes)
  const v = new DataView(buf)
  const str = (off: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i)) }
  str(0, 'RIFF'); v.setUint32(4, 36 + dataBytes, true); str(8, 'WAVE')
  str(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true)        // PCM
  v.setUint16(22, nCh, true); v.setUint32(24, sampleRate, true)
  v.setUint32(28, sampleRate * nCh * 2, true); v.setUint16(32, nCh * 2, true); v.setUint16(34, 16, true)
  str(36, 'data'); v.setUint32(40, dataBytes, true)
  let off = 44
  for (let i = 0; i < frames; i++) {
    for (let c = 0; c < nCh; c++) {
      const x = Math.max(-1, Math.min(1, channels[c][i]))
      v.setInt16(off, x < 0 ? Math.round(x * 0x8000) : Math.round(x * 0x7fff), true)
      off += 2
    }
  }
  return buf
}
