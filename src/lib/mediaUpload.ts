// ═══ Загрузка медиа в Supabase Storage (bucket quiz-media) ═══
import { supabase } from './supabase'
import { statPages } from './statPages'
import { compressImage } from './imageCompress'

/** Возвращает путь внутри бакета (его храним в question.media). */
export const MAX_AUDIO_MB = 5
export const MAX_VIDEO_MB = 20
export const MAX_IMAGE_MB = 3

export async function uploadMedia(packId: string, file: File): Promise<string> {
  const isAudio = /^audio\//.test(file.type)
  const isVideo = /^video\//.test(file.type)
  const isAV = isAudio || isVideo
  const limitMb = isAudio ? MAX_AUDIO_MB : isVideo ? MAX_VIDEO_MB : MAX_IMAGE_MB
  if (file.size > limitMb * 1024 * 1024) {
    throw new Error(`Файл ${(file.size / 1048576).toFixed(1)} МБ — больше лимита ${limitMb} МБ. `
      + (isAV ? 'Сожми аудио (128 kbps) или обрежь фрагмент.' : 'Уменьши изображение.'))
  }
  const prepared = await compressImage(file)
  const safe = prepared.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  const path = `pack-${packId}/${Date.now()}-${safe}`
  const { error } = await supabase.storage.from('quiz-media')
    .upload(path, prepared, { upsert: false })
  if (error) throw error
  return path
}

export async function mediaExists(path: string): Promise<boolean> {
  if (/^https?:\/\//.test(path)) return true      // внешние ссылки не проверяем
  const dir = path.split('/').slice(0, -1).join('/')
  const name = path.split('/').pop()!
  const { data, error } = await supabase.storage.from('quiz-media')
    .list(dir, { search: name })
  if (error) return false
  return (data ?? []).some(f => f.name === name)
}


// null означает отсутствие метаданных о размере, а не пустой файл.
async function folderSizes(dir: string) {
  const files = new Map<string, number | null>()
  let offset = 0
  for (;;) {
    const { data, error } = await supabase.storage.from('quiz-media')
      .list(dir, { offset, limit: 500, sortBy: { column: 'name', order: 'asc' } })
    if (error || !data) throw new Error('Не удалось проверить файлы в хранилище.')
    const before = files.size
    for (const f of data) {
      const bytes = f.metadata?.size
      files.set(dir + '/' + f.name, typeof bytes === 'number' && Number.isFinite(bytes) && bytes >= 0 ? bytes : null)
    }
    if (data.length < 500) return files
    if (files.size === before) throw new Error('Не удалось получить следующую страницу хранилища.')
    offset += data.length
  }
}

function sizeMb(sizes: Iterable<number | null>) {
  let total = 0
  for (const bytes of sizes) {
    if (bytes === null) return null
    total += bytes
  }
  return Math.round(total / 1048576 * 10) / 10
}

/** Физический объём папки, включая файлы других пакетов и мусор. */
export async function packMediaSize(packId: string) {
  return sizeMb((await folderSizes(`pack-${packId}`)).values())
}

// ═══ УБОРКА ОСИРОТЕВШИХ ФАЙЛОВ ═══
// Удаление вопроса стирает строку в базе, но ФАЙЛ в хранилище остаётся:
// Supabase не знает, что на него больше никто не ссылается. За несколько
// пакетов так набегают десятки мегабайт мусора, а место в хранилище конечно.

/** Все пути к медиа, на которые ссылается пакет (вопросы, раунды, сам пакет). */
/** Все пути к медиа, на которые ссылается пакет.
 *
 *  ВАЖНО: обходим структуру ЦЕЛИКОМ, а не по списку известных полей.
 *  Прежняя версия перечисляла поля вручную (bg_music, media.question…) и
 *  не знала про треки «Своей игры», которые лежат в
 *  settings.themes[].tiles[].audio — из-за чего уборка считала их мусором
 *  и удаляла. Рекурсивный обход не сломается при добавлении новых полей. */
import { collectUsedPaths, type PackLike } from './usedPaths'

export type Orphan = { path: string; size: number }

// После копирования или переноса ссылка остаётся в исходной папке.
// Только владелец видит и приватные пакеты. Не загружаем тексты и ответы.
// Повторно проверяем ссылки перед удалением, в том числе у скрытых вопросов.
async function referencedFiles() {
  const { data: owner, error } = await supabase.rpc('is_owner')
  if (error || owner !== true) throw new Error('Для проверки всех папок нужен доступ владельца.')
  try {
    const [packs, rounds, questions] = await Promise.all([
      statPages<{ settings: unknown }>((a, b) => supabase.from('packs')
        .select('settings', { count: 'exact' }).order('id').range(a, b)),
      statPages<{ settings: unknown; rules_audio: string | null }>((a, b) => supabase.from('pack_rounds')
        .select('settings,rules_audio', { count: 'exact' }).order('id').range(a, b)),
      statPages<{ media: unknown }>((a, b) => supabase.from('pack_questions')
        .select('media', { count: 'exact' }).order('id').range(a, b)),
    ])
    return collectUsedPaths({ id: '', settings: packs.map(p => p.settings),
      rounds: [...rounds.map(r => ({ ...r, questions: [] })), { questions }] })
  } catch {
    throw new Error('Не удалось проверить все ссылки. Очистка отменена.')
  }
}

/** Найти файлы пакета, на которые никто не ссылается. Ничего не удаляет. */
export async function findOrphans(pack: PackLike) {
  const { data, error } = await supabase.storage.from('quiz-media')
    .list(`pack-${pack.id}`, { limit: 1000 })
  if (error) throw error
  const used = collectUsedPaths(pack)
  const orphans: Orphan[] = []
  for (const f of data ?? []) {
    const full = `pack-${pack.id}/${f.name}`
    if (!used.has(full)) {
      orphans.push({ path: full, size: (f.metadata?.size as number) ?? 0 })
    }
  }
  if (!orphans.length) return orphans
  const referenced = await referencedFiles()
  return orphans.filter(file => !referenced.has(file.path))
}

/** Удалить найденные файлы. Действие необратимо. */
export async function deleteOrphans(orphans: Orphan[]) {
  if (orphans.length === 0) return
  const referenced = await referencedFiles()
  if (orphans.some(o => referenced.has(o.path))) {
    throw new Error('Файлы уже используются. Проверьте список заново.')
  }
  const { error } = await supabase.storage.from('quiz-media')
    .remove(orphans.map(o => o.path))
  if (error) throw error
}

// Копия пакета и вопросы из банка используют файлы в исходных папках.
// collectUsedPaths уже добавляет и декодированный путь для Storage URL.
// В список публичных ссылок не переносим сами URL, подписи и параметры.
function storagePaths(pack: PackLike) {
  return [...collectUsedPaths(pack)].filter(path =>
    /^pack-[\w-]+\//.test(path) && !/[?#%\\\r\n\t]/.test(path) &&
    path.split('/').every(part => !!part.trim() && part !== '.' && part !== '..'))
}

/** Только ссылки из текущего пакета. Содержимое исходных папок не экспортируем. */
export async function mediaLinks(pack: PackLike) {
  const bucket = supabase.storage.from('quiz-media')
  return storagePaths(pack).map(path => ({ path, url: bucket.getPublicUrl(path).data.publicUrl }))
}

/** Фактически используемые медиа в Storage, один раз на каждый путь. */
export async function inspectMedia(pack: PackLike) {
  const used = new Set(storagePaths(pack))
  const folders = new Set([...used].map(p => p.slice(0, p.lastIndexOf('/'))))
  const present = new Map<string, number | null>()
  for (const dir of folders) {
    for (const [path, size] of await folderSizes(dir)) {
      if (used.has(path)) present.set(path, size)
    }
  }
  return { missing: [...used].filter(p => !present.has(p)), usedMb: sizeMb(present.values()) }
}

export async function findMissing(pack: PackLike) {
  return (await inspectMedia(pack)).missing
}
