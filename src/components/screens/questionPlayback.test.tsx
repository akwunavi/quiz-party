// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { AudioGate } from '../AudioGate'
import { mount } from '../__tests__/mount'
import { PreviewPlayback } from '../previewPlayback'
import { AnswerAudio, QuestionVideo } from './QuestionPlayback'

const audio = vi.hoisted(() => ({
  createAudio: vi.fn(() => document.createElement('audio')),
  disposeAudio: vi.fn(), probe: vi.fn(),
}))
vi.mock('../../lib/audioSource', () => audio)
vi.mock('../../lib/voicePreload', () => ({ voiceSrcFromUrl: String }))
vi.mock('../../lib/audioStall', () => ({ watchStalls: () => () => {} }))

beforeEach(() => {
  vi.clearAllMocks()
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined)
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  vi.stubGlobal('AudioContext', class {
    constructor() { audio.probe() }
    state = 'closed'
    close() {}
  })
})

function video(hidden: boolean, waitFor = false, go = false) {
  return <QuestionVideo src="clip.mp4" hidden={hidden} seconds={30} revealed={false}
    startedAt={null} waitFor={waitFor} go={go} />
}

it.each([true, false])('без таймера в редакторе нет автозапуска, скрытое видео %s', async hidden => {
  const { render, el } = mount()
  await render(<PreviewPlayback.Provider value={true}>
    <AudioGate />{video(hidden)}<AnswerAudio src="answer.mp3" />
  </PreviewPlayback.Provider>)
  act(() => {
    window.dispatchEvent(new Event('pointerdown'))
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
  })
  expect(audio.probe).not.toHaveBeenCalled()
  expect(audio.createAudio).not.toHaveBeenCalled()
  expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled()
  expect(el.querySelector('video')?.controls).toBe(!hidden)
})

it('проектор запускает файл с начала, даже когда таймер ещё не выставлен', async () => {
  const { render } = mount()
  await render(<>{video(false)}<AnswerAudio src="answer.mp3" /></>)
  expect(audio.createAudio).toHaveBeenCalledTimes(1)
  expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2)
  await render(null)
  expect(audio.disposeAudio).toHaveBeenCalledTimes(1)
})

it('проектор дожидается озвучки, а редактор молчит и после сигнала запуска', async () => {
  const { render } = mount()
  const scene = (preview: boolean, go: boolean) =>
    <PreviewPlayback.Provider value={preview}>{video(true, true, go)}</PreviewPlayback.Provider>
  await render(scene(true, true))
  await render(scene(false, false))
  expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled()
  await render(scene(false, true))
  expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1)
  await render(scene(true, true))
  expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(1)
})
