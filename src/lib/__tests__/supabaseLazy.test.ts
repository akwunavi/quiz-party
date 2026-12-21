import { expect, it, vi } from 'vitest'

const create = vi.hoisted(() => vi.fn(() => ({
  auth: {}, from() { return this.auth },
})))
vi.mock('@supabase/supabase-js', () => ({ createClient: create }))

it('импорт без ключей не создаёт облачных сессий, основной клиент и регистрация независимы', async () => {
  const { supabase, signupClient } = await import('../supabase')
  expect(create).not.toHaveBeenCalled()
  expect(supabase.from('teams')).toBe(supabase.auth)
  expect(create).toHaveBeenCalledTimes(1)
  expect(signupClient.auth).not.toBe(supabase.auth)
  expect(create).toHaveBeenCalledTimes(2)
  expect(create).toHaveBeenLastCalledWith(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
})
