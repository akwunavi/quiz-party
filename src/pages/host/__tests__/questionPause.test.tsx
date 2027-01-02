// @vitest-environment jsdom
import { beforeEach, expect, it, vi } from 'vitest'
import { useEffect, type ComponentProps } from 'react'
import { mount } from '../../../components/__tests__/mount'
import { QuestionAudio } from '../QuestionAudio'

const io = vi.hoisted(() => ({ start:vi.fn().mockResolvedValue(undefined), play:vi.fn(), stop:vi.fn(), audio:[] as HTMLAudioElement[], now:15000 }))
vi.mock('../../../lib/audioSource', () => ({
  stopAllAudio: io.stop,
  createAudio: () => {
    const a = new Audio()
    io.audio.push(a)
    a.play = async () => { io.play(a.src, a.currentTime) }
    a.load = a.pause = vi.fn()
    return a
  },
}))
vi.mock('../../../lib/voicePreload', () => ({ voiceSrc: String }))
vi.mock('../../../lib/gameActions', () => ({ startTimer: io.start }))
vi.mock('../../../lib/serverClock', () => ({ serverNow: () => io.now }))
vi.mock('../../../lib/melodyActions', () => ({ updateMelody:vi.fn() }))
vi.mock('../../../lib/reversePlay', () => ({ playReversedQuestionAudio:vi.fn() }))
vi.mock('../../../lib/media', () => ({ mediaUrl:String }))

beforeEach(() => {
  vi.clearAllMocks()
  io.audio.length = 0
  io.now = 15000
})

it.each([true,false])('возобновляет собственный трек без озвучки и нового отсчёта (бумага %s)', async manual => {
  const props = { q:{ id:'q', media:{ voice:'voice.mp3',question:['own.mp3'] } },
    round:{settings:{},timer_seconds:30}, timerRunning:true, manual,
    questionIndex:0, startedAt:new Date(10000).toISOString() } as unknown as ComponentProps<typeof QuestionAudio>
  const screen = mount()
  await screen.render(<QuestionAudio {...props} />)
  await screen.render(<QuestionAudio {...props} startedAt={new Date(9000).toISOString()} />)
  expect(io.play).toHaveBeenCalledTimes(1)
  expect(io.play).toHaveBeenCalledWith(expect.stringContaining('own.mp3'),5)
  expect(io.start).not.toHaveBeenCalled()
})

it.each([
  { name:'после окончания', seconds:5, revealed:false, question:['clip.mp3'] },
  { name:'при раскрытом ответе', seconds:30, revealed:true, question:['clip.mp3'] },
  { name:'без собственного трека в бумажном режиме', seconds:30, revealed:false, question:[] },
])('не повторяет озвучку при восстановлении $name', async ({seconds, revealed, question}) => {
  const props = { q:{ id:'q', media:{ voice:'intro.mp3', question } },
    round:{settings:{},timer_seconds:seconds}, timerRunning:true, manual:true, revealed,
    questionIndex:0, startedAt:new Date(10000).toISOString() } as unknown as ComponentProps<typeof QuestionAudio>
  await mount().render(<QuestionAudio {...props} />)
  expect(io.play).not.toHaveBeenCalled()
  expect(io.start).not.toHaveBeenCalled()
})

it('при остановке освобождает звук и по возврату использует уже сдвинутое начало', async () => {
  const props = { q:{ id:'q', media:{ question:['clip.mp3'] } },
    round:{settings:{},timer_seconds:30}, timerRunning:true,
    questionIndex:0, startedAt:new Date(9000).toISOString() } as unknown as ComponentProps<typeof QuestionAudio>
  const screen = mount()
  await screen.render(<QuestionAudio {...props} />)
  const clip = io.audio[0]
  expect(clip.currentTime).toBe(6)
  await screen.render(null)
  expect(clip.pause).toHaveBeenCalled()
  expect(clip.hasAttribute('src')).toBe(false)
  io.now += 3000 // Из них две секунды провели на паузе.
  await screen.render(<QuestionAudio {...props} startedAt={new Date(11000).toISOString()} />)
  expect(io.play).toHaveBeenCalledTimes(2)
  expect(io.audio[1].currentTime).toBe(7)
  expect(io.start).not.toHaveBeenCalled()
})

it('не запускает вопрос и страховку таймера при входе на показанный ответ без отсчёта', async () => {
  vi.useFakeTimers()
  const props = { q:{ id:'q', media:{ question:['clip.mp3'] } },
    round:{settings:{},timer_seconds:30}, timerRunning:false,
    questionIndex:0, startedAt:null, revealed:true } as unknown as ComponentProps<typeof QuestionAudio>
  await mount().render(<QuestionAudio {...props} />)
  vi.advanceTimersByTime(2500)
  expect(io.play).not.toHaveBeenCalled()
  expect(io.start).not.toHaveBeenCalled()
})

it('восстанавливает позицию в коротком цикле фона ровно один раз', async () => {
  const props = { q:{ id:'q', media:{} },
    round:{settings:{bg_music:'loop.mp3'},timer_seconds:30}, timerRunning:true,
    questionIndex:0, startedAt:new Date(7000).toISOString() } as unknown as ComponentProps<typeof QuestionAudio>
  const screen = mount()
  await screen.render(<QuestionAudio {...props} />)
  const bg = io.audio[0]
  Object.defineProperty(bg, 'duration', {value:3})
  bg.dispatchEvent(new Event('loadedmetadata'))
  expect(bg.currentTime).toBe(2)
  bg.currentTime = 1
  await screen.render(<QuestionAudio {...props} startedAt={new Date(5000).toISOString()} />)
  bg.dispatchEvent(new Event('loadedmetadata'))
  expect(bg.currentTime).toBe(1)
  expect(io.play).toHaveBeenCalledTimes(1)
})

it('успевает остановить старые плееры до запуска видео перед effectsSlot в «Театре»', async () => {
  function Movie() {
    useEffect(() => { io.play('movie.webm') }, [])
    return null
  }
  const props = { q:{ id:'q', media:{ question:['movie.webm'] } },
    round:{settings:{},timer_seconds:30}, timerRunning:true,
    questionIndex:0, startedAt:new Date(10000).toISOString() } as unknown as ComponentProps<typeof QuestionAudio>
  await mount().render(<><Movie /><QuestionAudio {...props} /></>)
  expect(io.stop).toHaveBeenCalledTimes(1)
  expect(io.play).toHaveBeenCalledTimes(1)
  expect(io.stop.mock.invocationCallOrder[0]).toBeLessThan(io.play.mock.invocationCallOrder[0])
})

it('при озвучке доска запускает только собственный отсчёт, затем прекращает повторы', async () => {
  vi.useFakeTimers()
  const onCountdown = vi.fn().mockResolvedValue(undefined)
  const props = { q: { id: 'q', media: { voice: 'voice.mp3', question: ['movie.mp4'] } },
    round: { settings: {}, timer_seconds: 30 }, timerRunning: false, onCountdown,
    questionIndex: 0 } as unknown as ComponentProps<typeof QuestionAudio>
  const screen = mount()
  await screen.render(<QuestionAudio {...props} />)
  expect(onCountdown).not.toHaveBeenCalled()
  const voice = io.audio[0]
  Object.defineProperty(voice, 'paused', { value: false })
  vi.advanceTimersByTime(6000)
  expect(onCountdown).not.toHaveBeenCalled()
  voice.dispatchEvent(new Event('ended'))
  voice.dispatchEvent(new Event('ended'))
  expect(onCountdown).toHaveBeenCalledTimes(1)
  await screen.render(<QuestionAudio {...props} timerRunning />)
  vi.advanceTimersByTime(5000)
  expect(io.start).not.toHaveBeenCalled()
  expect(onCountdown).toHaveBeenCalledTimes(1)
})
