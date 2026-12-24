// @vitest-environment jsdom
import { expect, it, vi } from 'vitest'
import type { ComponentProps } from 'react'
import { mount } from '../../../components/__tests__/mount'
import { QuestionAudio } from '../QuestionAudio'

const io = vi.hoisted(() => ({ start:vi.fn(), play:vi.fn() }))
vi.mock('../../../lib/audioSource', () => ({
  stopAllAudio: vi.fn(),
  createAudio: () => {
    const a = new Audio()
    a.play = async () => { io.play(a.src, a.currentTime) }
    a.load = a.pause = vi.fn()
    return a
  },
}))
vi.mock('../../../lib/voicePreload', () => ({ voiceSrc: String }))
vi.mock('../../../lib/gameActions', () => ({ startTimer: io.start }))
vi.mock('../../../lib/serverClock', () => ({ serverNow: () => 15000 }))
vi.mock('../../../lib/melodyActions', () => ({ updateMelody:vi.fn() }))
vi.mock('../../../lib/reversePlay', () => ({ playReversedQuestionAudio:vi.fn() }))
vi.mock('../../../lib/media', () => ({ mediaUrl:String }))

it.each([true,false])('возобновляет собственный трек без озвучки и нового отсчёта (бумага %s)', async manual => {
  io.play.mockClear()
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
  io.play.mockClear()
  const props = { q:{ id:'q', media:{ voice:'intro.mp3', question } },
    round:{settings:{},timer_seconds:seconds}, timerRunning:true, manual:true, revealed,
    questionIndex:0, startedAt:new Date(10000).toISOString() } as unknown as ComponentProps<typeof QuestionAudio>
  await mount().render(<QuestionAudio {...props} />)
  expect(io.play).not.toHaveBeenCalled()
  expect(io.start).not.toHaveBeenCalled()
})
