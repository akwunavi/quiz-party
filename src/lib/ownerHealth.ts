import { supabase } from './supabase'

type State = 'ok' | 'disabled' | 'failed' | 'unknown'
export type Report = {
  schema: 1
  at: number
  disk: number | null
  migration: string | null
  dump: number | null
  media: number | null
  check: number | null
  replica: number | null
  backup: State
  remote: State
}

export type Health =
  | { kind: 'forbidden' | 'unavailable' }
  | { kind: 'owner'; storage: boolean; report: Report | null; checked: number }

const states = ['ok', 'disabled', 'failed', 'unknown']

/** The server checks freshness against its own clock. Never trust a cached owner role. */
export function parseReport(value: unknown): Report | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const r = value as Report
  if (r.schema !== 1 || !Number.isSafeInteger(r.at) || r.at < 1_600_000_000 || r.at > 99_999_999_999
    || !(r.disk === null || (Number.isInteger(r.disk) && r.disk >= 0 && r.disk <= 100))
    || !(r.migration === null || (typeof r.migration === 'string' && /^\d{4}$/.test(r.migration)))
    || !states.includes(r.backup) || !states.includes(r.remote)) return null
  for (const stamp of [r.dump, r.media, r.check, r.replica]) {
    if (stamp !== null && (!Number.isSafeInteger(stamp) || stamp < 1 || stamp > r.at)) return null
  }
  return { schema: 1, at: r.at, migration: r.migration, disk: r.disk, backup: r.backup,
    remote: r.remote, dump: r.dump, media: r.media, check: r.check, replica: r.replica }
}

// Авария видна и при свёрнутых деталях. Не принимаем за аварию ещё не подключённый сервис.
export function warnings(r: Report): string[] {
  const issues: string[] = []
  const old = (ts: number | null) => ts !== null && r.at - ts > 27 * 3600
  const due = r.media !== null && r.at - r.media > 4 * 3600
  if (r.dump === null) issues.push('Не найдена копия БД')
  else if (old(r.dump)) issues.push('Копия БД устарела')
  if (r.backup === 'failed') issues.push('Ошибка резервного копирования')
  else if (r.backup !== 'disabled' && (old(r.media) || old(r.check))) issues.push('Нет свежей проверенной копии')
  else if (due && r.backup !== 'disabled' && (r.backup !== 'ok' || !r.check || r.check < (r.media ?? 0))) {
    issues.push('Проверка копии не подтверждена')
  }
  if (r.remote === 'failed') issues.push('Ошибка внешней копии')
  else if (r.remote !== 'disabled' && old(r.replica)) issues.push('Внешняя копия устарела')
  else if (due && r.remote !== 'disabled' && (r.remote !== 'ok' || !r.replica || r.replica < (r.media ?? 0))) {
    issues.push('Внешняя копия не подтверждена')
  }
  if (r.disk !== null && r.disk <= 10) issues.push('Мало места на диске')
  return issues
}

export async function inspectHealth(ownerId: string, signal: AbortSignal): Promise<Health> {
  const unavailable = { kind: 'unavailable' } as const
  try {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session || session.user.id !== ownerId || !session.access_token) return { kind: 'forbidden' }
    if (signal.aborted) return unavailable
    const base = (import.meta.env.VITE_SUPABASE_URL ?? '').replace(/\/+$/, '')
    if (!base || !import.meta.env.VITE_SUPABASE_ANON_KEY) return unavailable
    const headers = {
      apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
      Authorization: 'Bearer ' + session.access_token,
    }
    const options = { cache: 'no-store', credentials: 'omit', redirect: 'error', signal } as const
    function post(path: string, data: object) {
      return fetch(base + path, { ...options, method: 'POST', headers: { ...headers,
        'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    }

    // One RPC both checks live database access and confirms the current role.
    const role = await post('/rest/v1/rpc/is_owner', {})
    if (role.status === 401 || role.status === 403) return { kind: 'forbidden' }
    if (!role.ok) return unavailable
    if (await role.json() !== true) return { kind: 'forbidden' }

    const [storage, server] = await Promise.all([
      post('/storage/v1/object/list/quiz-media', { prefix: '', limit: 1, offset: 0 })
        .then(async response => response.ok && Array.isArray(await response.json())).catch(() => false),
      fetch(base + '/quiz-health/v1', { ...options, headers }).catch(() => null),
    ])
    if (server?.status === 401 || server?.status === 403) return { kind: 'forbidden' }
    const report = server?.ok ? parseReport(await server.json().catch(() => null)) : null
    return { kind: 'owner', storage, report, checked: Date.now() }
  } catch {
    return unavailable
  }
}
