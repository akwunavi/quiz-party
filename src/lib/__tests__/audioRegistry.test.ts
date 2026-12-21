import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createAudio, disposeAudio, isBlobInUse, playAudio, setProjectorMediaMuted, stopAllAudio, syncProjectorMedia } from '../audioSource'

// Плееры, созданные через new Audio(), НЕ находятся в документе.
// Раньше «заглушить всё» искало только по документу и их не трогало —
// поэтому трек продолжал играть на следующем слайде.
class FakeAudio {
  paused = false
  currentTime = 12
  muted = false
  src = 'track.mp3'
  pause() { this.paused = true }
  removeAttribute(name: string) { if (name === 'src') this.src = '' }
  load() { this.currentTime = 0 }
  play() { this.paused = false; return Promise.resolve() }
}

beforeEach(() => {
  vi.stubGlobal('Audio', FakeAudio)
  vi.stubGlobal('document', { querySelectorAll: () => [] })
})

afterEach(() => {
  setProjectorMediaMuted(false)
  stopAllAudio()
  vi.unstubAllGlobals()
})

describe('реестр плееров', () => {
  it('останавливает плеер, созданный кодом (его нет в документе)', () => {
    const a = createAudio() as unknown as FakeAudio
    a.paused = false
    stopAllAudio()
    expect(a.paused).toBe(true)
  })

  it('сбрасывает позицию, чтобы трек не продолжился с середины', () => {
    const a = createAudio() as unknown as FakeAudio
    stopAllAudio()
    expect(a.currentTime).toBe(0)
  })

  it('глушит ВСЕ плееры разом: озвучка, трек вопроса, фон', () => {
    const players = [createAudio(), createAudio(), createAudio()] as unknown as FakeAudio[]
    stopAllAudio()
    expect(players.every(p => p.paused)).toBe(true)
  })

  it('после остановки реестр пуст — старые плееры не оживают', () => {
    const a = createAudio() as unknown as FakeAudio
    stopAllAudio()
    a.paused = false          // как будто кто-то запустил заново
    stopAllAudio()            // повторная остановка не должна падать
    expect(a.paused).toBe(false)   // им управляет уже новый владелец
  })
})

describe('приглушение медиа проектора', () => {
  it('глушит текущий трек и видео без остановки и перемотки', () => {
    const audio = createAudio() as unknown as FakeAudio
    const video = new FakeAudio()
    vi.stubGlobal('document', { querySelectorAll: () => [video] })

    setProjectorMediaMuted(true)
    for (const media of [audio, video]) {
      expect(media.muted).toBe(true)
      expect(media.paused).toBe(false)
      expect(media.currentTime).toBe(12)
      expect(media.src).toBe('track.mp3')
    }
    setProjectorMediaMuted(false)
    expect(audio.muted).toBe(false)
    expect(video.muted).toBe(false)
  })

  it('наследует приглушение на новых и вновь запущенных медиа', async () => {
    setProjectorMediaMuted(true)
    expect(createAudio().muted).toBe(true)
    const later = new FakeAudio()
    vi.stubGlobal('document', { querySelectorAll: () => [later] })
    syncProjectorMedia()
    expect(later.muted).toBe(true)
    const external = new FakeAudio()
    await playAudio(external as unknown as HTMLAudioElement, 'blob:example')
    expect(external.muted).toBe(true)
    expect(external.paused).toBe(false)
    setProjectorMediaMuted(false)
    expect(external.muted).toBe(false)
    expect(later.muted).toBe(false)
  })

  it('снятие команды сохраняет собственную тишину медиа', () => {
    const video = new FakeAudio()
    video.muted = true
    vi.stubGlobal('document', { querySelectorAll: () => [video] })
    setProjectorMediaMuted(true)
    setProjectorMediaMuted(false)
    expect(video.muted).toBe(true)
  })
})

it('уход с экрана освобождает его трек без остановки соседнего плеера', () => {
  const music = createAudio()
  const other = createAudio()
  music.src = 'blob:finale'
  expect(isBlobInUse(music.src)).toBe(true)
  disposeAudio(music)
  expect(music.paused).toBe(true)
  expect(music.src).toBe('')
  expect(isBlobInUse('blob:finale')).toBe(false)
  expect(other.paused).toBe(false)
  setProjectorMediaMuted(true)
  expect(music.muted).toBe(false)
  expect(other.muted).toBe(true)
})
