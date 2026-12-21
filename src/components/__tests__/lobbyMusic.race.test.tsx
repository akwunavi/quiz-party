// @vitest-environment jsdom
import { expect, it, vi } from 'vitest'
import { mount } from './mount'
import { LobbyMusic } from '../LobbyMusic'
import type { LoadedPack } from '../../lib/packLoader'

vi.mock('../../lib/media', () => ({ mediaUrl: (src: string) => src }))
vi.mock('../../lib/audioSource', () => ({ createAudio: () => new Audio() }))

function setup() {
  const view = mount()
  let resolve!: () => void, reject!: () => void
  const playing = new Promise<void>((yes, no) => { resolve = yes; reject = no })
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockReturnValue(playing)
  const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  const track = (src: string) => view.render(<LobbyMusic pack={{ settings: { lobby_music: src } } as LoadedPack} />)
  return { view, track, resolve, reject, play, pause }
}
it('смена трека и уход до завершения play снимают оба источника', async () => {
  const { track, view, play, pause, resolve } = setup()
  await track('one')
  await track('two')
  await view.render(null)
  resolve()
  await Promise.resolve()
  expect(play).toHaveBeenCalledTimes(2)
  expect(new Set(pause.mock.instances)).toEqual(new Set(play.mock.instances))
  for (const audio of play.mock.instances as unknown as HTMLAudioElement[]) expect(audio.getAttribute('src')).toBe('')
})
it('поздний отказ play не возвращает слушатели ввода', async () => {
  const { track, view, reject } = setup()
  await track('one')
  await view.render(null)
  const listen = vi.spyOn(window, 'addEventListener')
  reject()
  await Promise.resolve()
  await Promise.resolve()
  expect(listen.mock.calls.filter(([name]) => ['keydown', 'pointerdown'].includes(name))).toEqual([])
})
