import { expect, it } from 'vitest'
import { snippetPosition } from '../snippetPosition'

const clip = { attempt: 0, status: 'playing' as const, until: 44000, startSec: 8, listenSec: 5 }

it('воспроизводит только остаток и сохраняет исходную точку для следующего игрока', () => {
  expect(snippetPosition(clip, 42750, 0, 5)).toEqual({
    origin: 8, startAt: 11.75, remaining: 1.25, keepTail: 1.25, resumed: true,
  })
})

it('после двух пауз не суммирует смещение и оставляет прежнее ограничение длины файла', () => {
  const next = snippetPosition({ ...clip, until: 64000 }, 63000, 0, 5, 7)
  expect(next).toMatchObject({ origin: 8, startAt: 12, remaining: 1, keepTail: 3 })
})

it('после истечения не запускает отрывок заново', () => {
  expect(snippetPosition(clip, 45000, 0, 5).remaining).toBe(0)
})

it('новый запуск и явный повтор проигрывают полный отрывок', () => {
  const full = { origin: 2, startAt: 2, remaining: 5, keepTail: 5, resumed: false }
  expect(snippetPosition(undefined, 42000, 2, 5)).toEqual(full)
  expect(snippetPosition({ ...clip, status: 'pending' }, 42000, 2, 5)).toEqual(full)
})
