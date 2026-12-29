// @vitest-environment jsdom
import { act, type ComponentProps } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../components/__tests__/mount'
import { MelodyScene } from './MelodyScene'

type Stage = ComponentProps<typeof MelodyScene>['stage']
const effects: Array<{ frames: Keyframe[]; cancel: () => void; onfinish: (() => void) | null }> = []

beforeEach(() => {
  effects.length = 0
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} })
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
  const fonts = Object.getOwnPropertyDescriptor(document, 'fonts')
  const animation = Object.getOwnPropertyDescriptor(Element.prototype, 'animate')
  Object.defineProperty(document, 'fonts', { configurable: true, value: new EventTarget() })
  Object.defineProperty(Element.prototype, 'animate', { configurable: true, value(frames: Keyframe[]) {
    const effect = { frames, cancel: vi.fn(), onfinish: null }
    effects.push(effect)
    return effect
  } })
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(100)
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(100)
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    // At 50% editor scale the 40px separation on screen is 80px in the scene.
    return new DOMRect(this.closest('.boards-bay') ? 50 : 10, 0, 50, 50)
  })
  return () => {
    if (fonts) Object.defineProperty(document, 'fonts', fonts)
    else Reflect.deleteProperty(document, 'fonts')
    if (animation) Object.defineProperty(Element.prototype, 'animate', animation)
    else Reflect.deleteProperty(Element.prototype, 'animate')
  }
})

function frame(stage: Stage, trackKey?: string) {
  const tile = stage === 'done' ? 'boards-spent' : 'boards-landed'
  const board = <section className="boards-bay">
    <div className="boards-theme"><strong>Дуэты</strong></div>
    <div className={'boards-tile ' + tile}><span>{stage === 'done' ? '—' : '1'}</span></div>
  </section>
  return <MelodyScene stage={stage} trackKey={trackKey} number={1} multiplier={1} topic="Дуэты" board={board}>
    <div key={trackKey} className="current">{stage}</div>
  </MelodyScene>
}

it('flies once at editor scale, then returns to the played tile even without a key', async () => {
  const { el, render } = mount()
  await render(frame('spinning', '0-0'))
  await render(frame('listen', '0-0'))
  expect(effects[0].frames[0].transform).toContain('translate(80px,0px)')
  expect(el.querySelector('.melody-grid')?.getAttribute('aria-hidden')).toBe('true')
  await render(frame('listen', '0-0'))
  expect(effects).toHaveLength(3)
  expect(el.querySelectorAll('.melody-track')).toHaveLength(1)
  await act(() => effects[2].onfinish!())
  expect(el.querySelector('.melody-grid')).toBeNull()
  await render(frame('reveal', '0-0'))
  expect(el.querySelectorAll('.melody-track')).toHaveLength(1)
  await render(frame('done'))
  expect(effects).toHaveLength(6)
  await act(() => effects[5].onfinish!())
  expect(el.querySelector('.melody-track')).toBeNull()
  expect(el.querySelector<HTMLElement>('.boards-spent span')?.style.visibility).toBe('')
})

it('cancels the lift if the next stage arrives early', async () => {
  const { el, render } = mount()
  await render(frame('idle'))
  await render(frame('listen', '0-0'))
  await render(frame('bidding', '0-0'))
  expect(effects).toHaveLength(3)
  effects.forEach(effect => {
    expect(effect.cancel).toHaveBeenCalledOnce()
    expect(effect.onfinish).toBeNull()
  })
  expect(el.querySelector('.current')?.textContent).toBe('bidding')
  expect(el.querySelector('.melody-grid')).toBeNull()
})

it('never replays a pick on direct entry, a missing tile or reduced motion', async () => {
  const { el, render } = mount()
  await render(frame('listen', '0-0'))
  await render(frame('idle'))
  await render(frame('listen', '4-3'))
  await render(frame('idle'))
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
  await render(frame('listen', '0-0'))
  expect(el.querySelector('.melody-grid')).toBeNull()
  expect(el.querySelector('.current')?.textContent).toBe('listen')
  await render(frame('done'))
  expect(el.querySelector('.melody-track')).toBeNull()
  expect(effects).toHaveLength(0)
})
