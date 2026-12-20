import { expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { LobbyTeams, lobbyRange } from './LobbyTeams'
import type { Team } from '../../types/quiz'

vi.mock('../../hooks/useTeams', () => ({ isAlive: () => true }))

it('в одном цикле каждая команда встречается ровно один раз, нет пустой последней страницы', () => {
  for (let total = 1; total <= 150; total++) {
    const { pages } = lobbyRange(total, 0)
    let offset = 0
    for (let i = 0; i < pages; i++) {
      const { start, end } = lobbyRange(total, i)
      expect(start).toBe(offset)
      expect(end - start).toBeGreaterThan(0)
      expect(end - start).toBeLessThanOrEqual(12)
      offset = end
    }
    expect(offset).toBe(total)
    expect(lobbyRange(total, pages).start).toBe(0)
  }
})

it('в большом лобби сразу видна последняя подключённая команда', () => {
  const teams = Array.from({ length: 13 }, (_, i) => ({ id: String(i), name: 'Команда-' + i } as Team))
  const html = renderToStaticMarkup(<LobbyTeams teams={teams} paper={false} />)
  expect(html).toContain('8–13')
  expect(html).toContain('Команда-12')
  expect(html).not.toContain('Команда-0')
})

it('ожидание телефонов скрыто в бумажном режиме', () => {
  expect(renderToStaticMarkup(<LobbyTeams teams={[]} paper />)).not.toContain('ждём')
  expect(renderToStaticMarkup(<LobbyTeams teams={[]} paper={false} />)).toContain('ждём')
})
