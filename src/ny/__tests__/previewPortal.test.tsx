// @vitest-environment jsdom
import { expect, it } from 'vitest'
import { mount } from '../../components/__tests__/mount'
import { PreviewPortalRoot } from '../../components/previewPlayback'
import { ScrollModal } from '../book/ScrollModal'
import { useBookUnit } from '../book/useBookUnit'

it('модалки скрытой проверки не показывают ответ в окне редактора', async () => {
  const { el, render } = mount()
  const frame = document.createElement('iframe')
  document.body.append(frame)
  const doc = frame.contentDocument!
  const target = doc.createElement('div')
  doc.body.append(target)
  try {
    await render(<PreviewPortalRoot.Provider value={target}>
      <ScrollModal theme="classic" kind="jp">Плитка</ScrollModal>
      <ScrollModal theme="ny_book" kind="mel">Исполнитель</ScrollModal>
      <ScrollModal theme="classic" kind="mz" container={el}>Дорога</ScrollModal>
    </PreviewPortalRoot.Provider>)
    expect(target.querySelector('.jp-modal')?.textContent).toBe('Плитка')
    expect(target.querySelector('.mel-modal')?.textContent).toBe('Исполнитель')
    expect(target.querySelector('.mz-modal')?.textContent).toBe('Дорога')
    expect(document.querySelector('.jp-overlay,.mel-overlay,.mz-overlay')).toBeNull()
  } finally {
    await render(null)
    frame.remove()
  }
  expect(target.childElementCount).toBe(0)
})

it('обычный проектор и явный контейнер работают без провайдера', async () => {
  const { el, render } = mount()
  await render(<>
    <ScrollModal theme="classic" kind="jp">Плитка</ScrollModal>
    <ScrollModal theme="classic" kind="mz" container={el}>Дорога</ScrollModal>
  </>)
  expect(document.querySelector('.jp-overlay')?.parentElement).toBe(document.body)
  expect(el.querySelector('.mz-modal')?.textContent).toBe('Дорога')
})

function Scale() {
  const read = useBookUnit()
  return <span>{read()}</span>
}

it('кегль книги зависит от размеров окна сцены при обоих проходах', async () => {
  const { el, render } = mount()
  const frame = document.createElement('iframe')
  document.body.append(frame)
  try {
    const root = frame.contentDocument!.body
    for (const [width, height] of [[1280, 720], [1920, 1080]]) {
      Object.defineProperties(frame.contentWindow!, {
        innerWidth: { configurable: true, value: width },
        innerHeight: { configurable: true, value: height },
      })
      await render(<PreviewPortalRoot.Provider value={root}><Scale /></PreviewPortalRoot.Provider>)
      expect(Number(el.textContent)).toBeCloseTo(width / 1920)
    }
  } finally {
    await render(null)
    frame.remove()
  }
})
