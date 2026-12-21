import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// В локальном пакете может не быть облачных ключей. Импорт транспорта
// сам по себе не должен создавать клиент и запускать восстановление сессии.
function lazyClient<T extends object>(factory: () => T) {
  let client: T | undefined
  return new Proxy({} as T, {
    get(_, key) {
      client ??= factory()
      const value = Reflect.get(client, key)
      return typeof value === 'function' ? value.bind(client) : value
    },
  })
}

export const supabase = lazyClient(() => createClient(url, key))

// Отдельный клиент ТОЛЬКО для регистрации новых редакторов из UI владельца:
// signUp через основной клиент подменил бы текущую сессию на нового юзера.
export const signupClient = lazyClient(() => createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
}))
