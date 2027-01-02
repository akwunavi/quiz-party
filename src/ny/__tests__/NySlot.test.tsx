// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../components/__tests__/mount'
import { NY_SLOT_BG, NY_SLOT_FX, NySlot } from '../NySlot'

it('команды и QR остаются на своих слоях при замене сцены с теми же id', async () => {
  const { el, render } = mount()
  function lobby(theme: string) {
    return <>
      <div key={theme + '-bg'} id={NY_SLOT_BG} />
      <NySlot where={NY_SLOT_BG}><b>Команды</b></NySlot>
      <NySlot where={NY_SLOT_FX}><i>QR</i></NySlot>
      <div key={theme + '-fx'} id={NY_SLOT_FX} />
    </>
  }
  await render(lobby('ny_book'))
  const bg = el.querySelector('#' + NY_SLOT_BG)!
  const fx = el.querySelector('#' + NY_SLOT_FX)!
  expect(bg.textContent).toBe('Команды')
  expect(fx.textContent).toBe('QR')
  await render(lobby('ny_home'))
  expect(bg.isConnected).toBe(false)
  expect(fx.isConnected).toBe(false)
  expect(bg.textContent).toBe('')
  expect(fx.textContent).toBe('')
  expect(el.querySelector('#' + NY_SLOT_BG)?.textContent).toBe('Команды')
  expect(el.querySelector('#' + NY_SLOT_FX)?.textContent).toBe('QR')
})

it('подхватывает позднее появление, удаление и повторное создание слота без рендера родителя', async () => {
  const { el, render } = mount()
  await render(<><section /><NySlot where={NY_SLOT_FX}><b>QR</b></NySlot></>)
  const scene = el.querySelector('section')!
  const slot = document.createElement('div')
  slot.id = NY_SLOT_FX
  expect(el.textContent).toBe('')
  await act(async () => { scene.append(slot) })
  expect(slot.textContent).toBe('QR')
  await act(async () => { slot.remove() })
  expect(slot.textContent).toBe('')
  const next = document.createElement('div')
  await act(async () => { scene.append(next) })
  expect(next.textContent).toBe('')
  await act(async () => { next.id = NY_SLOT_FX })
  expect(next.textContent).toBe('QR')
  const replacement = document.createElement('div')
  replacement.id = NY_SLOT_FX
  await act(async () => { next.replaceWith(replacement) })
  expect(next.textContent).toBe('')
  expect(replacement.textContent).toBe('QR')
})

it('обновляет содержимое без пересоздания, меняет цель и прекращает наблюдение при выходе', async () => {
  const { el, render } = mount()
  const disconnect = vi.spyOn(MutationObserver.prototype, 'disconnect')
  function view(where: typeof NY_SLOT_BG | typeof NY_SLOT_FX, name: string) {
    return <>
      <div id={NY_SLOT_BG} />
      <div id={NY_SLOT_FX} />
      <NySlot where={where}><b>{name}</b></NySlot>
    </>
  }
  await render(view(NY_SLOT_BG, 'Альфа'))
  const team = el.querySelector('b')
  await render(view(NY_SLOT_BG, 'Бета'))
  expect(el.querySelector('b')).toBe(team)
  expect(team?.textContent).toBe('Бета')
  await render(view(NY_SLOT_FX, 'Гамма'))
  expect(el.querySelector('#' + NY_SLOT_BG)?.textContent).toBe('')
  expect(el.querySelector('#' + NY_SLOT_FX)?.textContent).toBe('Гамма')
  disconnect.mockClear()
  await render(null)
  expect(disconnect).toHaveBeenCalled()
})
