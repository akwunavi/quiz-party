// @vitest-environment jsdom
import type { ComponentProps } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { RecapSlides } from '../RoundClosing'

vi.mock('../../../lib/gameActions', () => ({}))
vi.mock('../../../lib/hostNavigation', () => ({}))
vi.mock('../../../lib/navGuard', () => ({}))
vi.mock('../../../lib/audioSource', () => ({}))
vi.mock('../../../lib/audioStall', () => ({}))
vi.mock('../../../lib/voicePreload', () => ({}))
vi.mock('../../../hooks/useTeams', () => ({}))
vi.mock('../../../hooks/useAnswers', () => ({}))
vi.mock('../../../components/Timer', () => ({}))
vi.mock('../../../forest/stage5/game5', () => ({}))
vi.mock('../../../forest/rounds/views', () => ({}))
vi.mock('../../../ny/book/BookTeamCard', () => ({}))
vi.mock('../../../theatre/Common', () => ({}))
vi.mock('../../../theatre/Stage', () => ({}))
vi.mock('../../../theatre/Question', () => ({}))
vi.mock('../../../theatre/puzzles', () => ({}))
vi.mock('../../rounds/ForestCrossword', () => ({}))
vi.mock('../Title', () => ({}))

it.each(['classic', 'potter', 'new_year', 'ny_book'])('%s · повтор не раскрывает обложку в режиме «только звук»', async theme => {
  const { el, render } = mount()
  const cover = 'https://example.test/cover.webp'
  const draw = (hidden: boolean) => {
    const props = {
      gameState: { phase: 'recap', game_id: 'g', pack_id: 'p', round_number: 0, question_index: 0 },
      pack: { theme },
      round: { settings: {}, questions: [{ id: 'one', question_text: 'Что звучит?',
        media: { hidden, question: ['https://example.test/clip.mp4', cover] } }] },
    } as unknown as ComponentProps<typeof RecapSlides>
    return render(<RecapSlides {...props} />)
  }
  await draw(false)
  expect(el.querySelector('.recap-screen.has-media img')?.getAttribute('src')).toBe(cover)
  await draw(true)
  expect(el.textContent).toContain('Что звучит?')
  expect(el.querySelector('.has-media, .q-media-grid, img, video')).toBeNull()
  await draw(false)
  expect(el.querySelectorAll('.q-media-grid img')).toHaveLength(1)
})
