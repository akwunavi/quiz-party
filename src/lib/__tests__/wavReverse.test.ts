import { describe, it, expect } from 'vitest'
import {
  REVERSE_MAX_BYTES, REVERSE_MAX_SEC, checkReverseLimits, reverseChannels, encodeWav16, reverseFailText,
} from '../wavReverse'

describe('«наоборот»: лимиты', () => {
  it('ровно на границе — можно, на байт/секунду больше — нельзя', () => {
    expect(checkReverseLimits({ bytes: REVERSE_MAX_BYTES })).toBeNull()
    expect(checkReverseLimits({ bytes: REVERSE_MAX_BYTES + 1 })).toBe('too_big')
    expect(checkReverseLimits({ durationSec: REVERSE_MAX_SEC })).toBeNull()
    expect(checkReverseLimits({ durationSec: REVERSE_MAX_SEC + 0.01 })).toBe('too_long')
    expect(checkReverseLimits({})).toBeNull()
  })
  it('лимиты из решения ведущего: 12 МБ и 180 секунд', () => {
    expect(REVERSE_MAX_BYTES).toBe(12 * 1024 * 1024)
    expect(REVERSE_MAX_SEC).toBe(180)
  })
  it('причины понятны ведущему', () => {
    expect(reverseFailText('too_big')).toMatch(/12 МБ/)
    expect(reverseFailText('too_long')).toMatch(/180/)
    expect(reverseFailText('decode')).toMatch(/не удалось/)
    expect(reverseFailText(undefined)).toMatch(/не удалось/)
  })
})

describe('«наоборот»: разворот каналов', () => {
  it('каждый канал — задом наперёд, исходные не меняются', () => {
    const l = Float32Array.from([0.1, 0.2, 0.3, 0.4]), r = Float32Array.from([-1, -0.5, 0.5, 1])
    const [rl, rr] = reverseChannels([l, r])
    expect(Array.from(rl)).toEqual([Math.fround(0.4), Math.fround(0.3), Math.fround(0.2), Math.fround(0.1)])
    expect(Array.from(rr)).toEqual([1, 0.5, -0.5, -1])
    expect(Array.from(l)).toEqual(Array.from(Float32Array.from([0.1, 0.2, 0.3, 0.4])))
  })
  it('двойной разворот — исходный сигнал', () => {
    const x = Float32Array.from({ length: 1001 }, (_, i) => Math.sin(i / 7))
    expect(Array.from(reverseChannels(reverseChannels([x]))[0])).toEqual(Array.from(x))
  })
  it('пустой и одноэлементный не падают', () => {
    expect(reverseChannels([new Float32Array(0)])[0]).toHaveLength(0)
    expect(Array.from(reverseChannels([Float32Array.from([0.5])])[0])).toEqual([0.5])
    expect(reverseChannels([])).toEqual([])
  })
})

describe('«наоборот»: WAV', () => {
  const wav = encodeWav16([Float32Array.from([0, 1, -1, 0.5]), Float32Array.from([0, -1, 1, -0.5])], 44100)
  const v = new DataView(wav)
  const tag = (o: number) => String.fromCharCode(v.getUint8(o), v.getUint8(o + 1), v.getUint8(o + 2), v.getUint8(o + 3))
  it('заголовок RIFF/WAVE/fmt/data и размеры', () => {
    expect(tag(0)).toBe('RIFF'); expect(tag(8)).toBe('WAVE'); expect(tag(12)).toBe('fmt '); expect(tag(36)).toBe('data')
    expect(wav.byteLength).toBe(44 + 4 * 2 * 2)
    expect(v.getUint32(4, true)).toBe(wav.byteLength - 8)
    expect(v.getUint32(40, true)).toBe(16)
    expect(v.getUint16(20, true)).toBe(1)          // PCM
    expect(v.getUint16(22, true)).toBe(2)          // каналы
    expect(v.getUint32(24, true)).toBe(44100)
    expect(v.getUint32(28, true)).toBe(44100 * 4)  // байт/сек
    expect(v.getUint16(32, true)).toBe(4)          // блок
    expect(v.getUint16(34, true)).toBe(16)
  })
  it('отсчёты вперемешку по кадрам, крайние значения без переполнения', () => {
    const s = (i: number) => v.getInt16(44 + i * 2, true)
    expect([s(0), s(1)]).toEqual([0, 0])
    expect([s(2), s(3)]).toEqual([32767, -32768])
    expect([s(4), s(5)]).toEqual([-32768, 32767])
    expect(s(6)).toBe(16384)
  })
  it('выход за [-1, 1] зажимается', () => {
    const w = new DataView(encodeWav16([Float32Array.from([5, -5])], 8000))
    expect(w.getInt16(44, true)).toBe(32767)
    expect(w.getInt16(46, true)).toBe(-32768)
  })
})
