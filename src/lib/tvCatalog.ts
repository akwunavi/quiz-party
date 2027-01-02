import type { TvEdition } from '../../scripts/tv-pilot/pack/portable.mjs'
import { supabase } from './supabase'
import { isLocalMode } from './transport/mode'

export interface TvVersion {
  id: string
  title: string
  revision: number
  bytes: number
}

export type TvResult = {
  schema: 1 | 2
  id: string
  pack: string
  revision: number
  title: string
  ended: number
  count: number
  counted?: boolean[]
  teams: { name: string; points: number[]; score: number; answers?: number[]; grades?: number[] }[]
}

export interface TvDevice {
  id: string
  linked: number
  expires: number
}

const noCatalog = 'Каталог ТВ недоступен. Можно скачать .qptv и передать его с телефона.'
const changed = 'Редакция в каталоге изменилась. Обновите список и проверьте номер.'
const invalid = 'Не удалось проверить ответ каталога. Обновите список перед повтором.'

export function tvOrigin() {
  if (isLocalMode()) throw new Error(noCatalog)
  let base: URL
  try { base = new URL(import.meta.env.VITE_SUPABASE_URL) }
  catch { throw new Error(noCatalog) }
  if (base.username || base.password || base.pathname !== '/' || base.search || base.hash ||
      !(base.protocol === 'https:' ||
        (base.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(base.hostname)))) {
    throw new Error(noCatalog)
  }
  return base.origin
}

function check(condition: unknown, message = invalid): asserts condition {
  if (!condition) throw new Error(message)
}

export function validRevision(value: number) {
  return Number.isSafeInteger(value) && value >= 1 && value <= 1_000_000
}

export function validCode(value: string) {
  return /^[A-HJ-NP-Z2-9]{8}$/.test(value)
}

function versions(data: any): TvVersion[] {
  check(Array.isArray(data?.items) && data.items.every((v: TvVersion) =>
    typeof v?.id === 'string' && typeof v.title === 'string' && validRevision(v.revision)
    && Number.isSafeInteger(v.bytes) && v.bytes >= 0))
  return data.items
}

export function latestVersion(items: TvVersion[], id: string) {
  return items.reduce((n, item) => item.id === id ? Math.max(n, item.revision) : n, 0)
}

type Progress = (sent: number, total: number) => void
type ConfirmUpload = (files: number, bytes: number) => boolean

// Only fixed API paths may carry credentials. No URLs or headers from a manifest.
export function tvCatalog(ownerId: string, signal: AbortSignal) {
  async function request(path: string, json?: object, upload?: { ticket: string; blob: Blob }) {
    const base = tvOrigin()
    const { data: { session }, error } = await supabase.auth.getSession()
    check(!error && session && session.user.id === ownerId && session.access_token, 'Войдите как владелец.')
    const headers: Record<string, string> = { Authorization: 'Bearer ' + session.access_token }
    if (upload) {
      headers['X-Plan'] = upload.ticket
      headers['Content-Type'] = 'application/octet-stream'
    } else if (json) headers['Content-Type'] = 'application/json'
    const pending = new AbortController()
    const abort = () => pending.abort()
    if (signal.aborted) abort()
    signal.addEventListener('abort', abort, { once: true })
    const timer = setTimeout(abort, upload ? 15 * 60_000 : 25_000)
    try {
      const response = await fetch(base + '/tv/v1/' + path, {
        method: upload ? 'PUT' : json ? 'POST' : 'GET',
        headers, signal: pending.signal, credentials: 'omit', cache: 'no-store', redirect: 'error',
        referrerPolicy: 'no-referrer', body: upload?.blob ?? (json && JSON.stringify(json)),
      }).catch(() => { throw new Error(noCatalog) })
      if (!response.ok) {
        const messages: Record<number, string> = {
          401: 'Войдите повторно как владелец.',
          403: 'Нет доступа к каталогу ТВ.',
          404: noCatalog,
          409: path === 'activate' ? 'Код устарел или уже использован. Проверьте код на пульте ведущего.' : changed,
          410: 'Срок действия истёк. Запросите новый код или повторите публикацию.',
          413: 'Превышен допустимый размер файла или квиза.',
          429: 'Слишком много попыток. Попробуйте позже.',
          507: 'В каталоге кончилось свободное место.',
        }
        throw new Error(messages[response.status] || (path === 'activate'
          ? 'Проверьте код на пульте ведущего.' : 'Каталог ТВ отклонил запрос (' + response.status + ').'))
      }
      const result = await response.json().catch(() => null)
      check(result && typeof result === 'object' && !result.error)
      return result
    } finally {
      clearTimeout(timer)
      signal.removeEventListener('abort', abort)
    }
  }

  async function latest(id: string) {
    return latestVersion(versions(await request('catalog')), id)
  }

  async function history(id: string) {
    const items = versions(await request('versions?id=' + encodeURIComponent(id)))
    check(items.every(v => v.id === id))
    return items.sort((a, b) => b.revision - a.revision)
  }

  async function devices(): Promise<TvDevice[]> {
    const data = await request('devices')
    check(Array.isArray(data.items) && data.items.every((d: TvDevice) =>
      typeof d?.id === 'string' && d.id && Number.isSafeInteger(d.linked) && Number.isSafeInteger(d.expires)))
    return data.items
  }

  async function archive(offset: number): Promise<{ items: TvResult[]; more: boolean }> {
    check(Number.isSafeInteger(offset) && offset >= 0)
    const result = await request('results?offset=' + offset)
    const numeric = (values: number[]) => Array.isArray(values) && values.every(Number.isFinite)
    check(typeof result.more === 'boolean' && Array.isArray(result.items) && result.items.every((r: TvResult) =>
      (r?.schema === 1 || r?.schema === 2) && typeof r.id === 'string' && typeof r.pack === 'string' &&
      validRevision(r.revision) && typeof r.title === 'string' && Number.isSafeInteger(r.ended) &&
      Number.isSafeInteger(r.count) && r.count >= 0 &&
      (r.counted === undefined || (Array.isArray(r.counted) && r.counted.every(c => typeof c === 'boolean'))) &&
      Array.isArray(r.teams) && r.teams.every(t => typeof t?.name === 'string' && numeric(t.points) &&
        Number.isFinite(t.score) && (t.answers === undefined || numeric(t.answers)) &&
        (t.grades === undefined || numeric(t.grades)))))
    return result
  }

  async function activate(code: string) {
    check(validCode(code), 'Введите 8 символов с пульта ведущего.')
    check((await request('activate', { code })).ok === true)
  }

  async function revoke(id: string) {
    check(id && (await request('revoke', { id })).ok === true)
  }

  async function rollback(id: string, revision: number, current: number) {
    check(validRevision(revision) && revision < current && await latest(id) === current, changed)
    const result = await request('rollback', { id, revision, current })
    check(result.id === id && validRevision(result.revision) && result.revision > current)
    return result.revision as number
  }

  async function publish(edition: TvEdition, current: number, confirm: ConfirmUpload,
                         progress: Progress, recheck: () => Promise<void>) {
    const { manifest, blobs } = edition
    const { id, revision } = manifest
    check(validRevision(revision) && revision > current && await latest(id) === current, changed)
    const { ticket, missing, download } = await request('plan', { manifest, current })
    check(typeof ticket === 'string' && /^[a-f0-9]{64}$/.test(ticket) &&
      Array.isArray(missing) && missing.length === new Set(missing).size)
    const files = missing.map((hash: string) => {
      const blob = blobs.get(hash)
      check(typeof hash === 'string' && /^[a-f0-9]{64}$/.test(hash) && blob &&
        manifest.files.some(f => f.hash === hash && f.bytes === blob.size))
      return { hash, blob }
    })
    let bytes = 0
    for (const { blob } of files) bytes += blob.size
    check(bytes === download)
    if (!confirm(files.length, bytes)) return false
    progress(0, files.length)
    for (const [i, { hash, blob }] of files.entries()) {
      check((await request('files/' + hash, undefined, { ticket, blob })).ok === true)
      progress(i + 1, files.length)
    }
    // A concurrent edit during a long upload must not become the new edition.
    await recheck()
    const result = await request('commit', { ticket })
    check(result.id === id && result.revision === revision)
    return true
  }

  return { latest, history, activate, revoke, devices, publish, rollback, archive }
}
