import type { TvEdition } from '../../scripts/tv-pilot/pack/portable.mjs'
import { loadPack, type LoadedPack } from './packLoader'
import { tvOrigin, validRevision } from './tvCatalog'
import { validatePack } from './validate'
import { versionedUrl } from './bulldog/config'

export type { TvEdition }

export function requiresClassic(pack: LoadedPack) {
  return !['classic', 'theatre', 'ny_book', 'enchanted_forest'].includes(pack.theme)
}

export function suggestedRevision(ownerId: string, packId: string, published: number) {
  let saved = 0
  try { saved = Number(localStorage.getItem('qp-tv-revision:' + ownerId + ':' + packId)) }
  catch { /* Каталог проверяется отдельно при публикации. */ }
  return Math.max(published, validRevision(saved) ? saved : 0) + 1
}

export function rememberRevision(ownerId: string, id: string, revision: number) {
  try {
    if (revision >= suggestedRevision(ownerId, id, 0)) {
      localStorage.setItem('qp-tv-revision:' + ownerId + ':' + id, String(revision))
    }
  } catch { /* Приватный режим браузера. */ }
}

export function downloadEdition(ownerId: string, edition: TvEdition) {
  const { id, revision } = edition.manifest
  const link = document.createElement('a')
  link.download = id + '-' + revision + '.qptv'
  link.href = URL.createObjectURL(edition.file)
  document.body.append(link)
  try {
    link.click()
    rememberRevision(ownerId, id, revision)
  } finally {
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(link.href), 60_000)
  }
}

function ensureActive(signal: AbortSignal) {
  if (signal.aborted) throw new Error('Подготовка отменена.')
}

export async function assertCurrentPack(pack: LoadedPack, signal: AbortSignal) {
  ensureActive(signal)
  // includeHidden deliberately disables fallback to an incomplete game cache.
  const snapshot = await loadPack(pack.id, true, true)
  ensureActive(signal)
  if (JSON.stringify(snapshot) !== JSON.stringify(pack)) {
    throw new Error('Пакет изменился. Откройте его заново и подготовьте новую редакцию.')
  }
}

export async function prepareTvEdition(pack: LoadedPack, revision: number, asClassic: boolean,
                                       signal: AbortSignal, progress: (count: number) => void, slim = false) {
  if (requiresClassic(pack) && !asClassic) throw new Error('Подтвердите смену оформления для ТВ.')
  await assertCurrentPack(pack, signal)
  const [{ createPortable }, { default: assets }] = await Promise.all([
    import('../../scripts/tv-pilot/pack/portable.mjs'),
    import('../../scripts/tv-pilot/pack/decor.json'),
  ])
  const base = tvOrigin()
  const art = new URL(import.meta.env.BASE_URL, window.location.origin)
  const media = base + '/storage/v1/object/public/quiz-media/'
  async function read(root: string, name: string) {
    // The converter has already rejected traversal and absolute external URLs.
    // Fetch public objects without a session, cookies or automatic redirects.
    ensureActive(signal)
    const url = root + name.split('/').map(encodeURIComponent).join('/')
    const response = await fetch(name.startsWith('bulldog/') && root === art.href ? versionedUrl(url) : url, {
      signal, cache: 'no-store', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
    }).catch(() => null)
    if (!response?.ok || response.status !== 200 || /^(text\/|application\/(?:json|xml))/i.test(response.headers.get('Content-Type') || '')) {
      throw new Error('Не удалось получить файл «' + name + '». Проверьте медиа и подключение.')
    }
    const size = Number(response.headers.get('Content-Length'))
    if (size > 128 * 1048576) throw new Error('Файл «' + name + '» превышает 128 МиБ.')
    return response.blob()
  }
  const optimize = slim ? (await import('../../scripts/tv-pilot/pack/slim.mjs')).compactPhoto : undefined
  let count = 0
  const result = await createPortable(assets).compile(asClassic ? { ...pack, theme: 'classic' } : pack, {
    revision, optimize, media: name => read(media, name), decor: name => read(art.href, name),
    progress: () => { ensureActive(signal); progress(++count) },
  })
  const problems = validatePack(pack)
  for (const p of problems.slice(0, 3)) {
    result.warnings.push((p.roundIdx >= 0 ? 'Раунд ' + (p.roundIdx + 1) + '. ' : '') + p.text)
  }
  if (problems.length > 3) result.warnings.push('Другие замечания доступны в проверке пакета.')
  await assertCurrentPack(pack, signal)
  return result
}
