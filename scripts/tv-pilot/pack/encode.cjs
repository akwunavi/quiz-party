// This factory runs both in Node 22 and inside the single-file offline editor.
// Only vocabulary that the first standard/choice round can faithfully represent
// is accepted. No browser APIs other than Blob, TextEncoder and Web Crypto.
function tvFormat() {
  const keys = 'АБВГ'
  const MiB = 1024 * 1024
  const types = {
    jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp',
    mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4',
    mp4: 'video/mp4', webm: 'video/webm',
  }

  function check(condition, message) {
    if (!condition) throw new Error(message)
  }

  function text(value, limit, field) {
    check(typeof value === 'string' && value.trim() && value.trim().length <= limit &&
      !/[\p{Cc}\p{Cf}\p{Cs}]/u.test(value), field + ' должно содержать от 1 до ' + limit + ' символов без переносов строк.')
    return value.trim()
  }

  function number(value, min, max, field) {
    check(Number.isInteger(value) && value >= min && value <= max, field + ' должно быть целым числом от ' + min + ' до ' + max + '.')
    return value
  }

  function mimeFor(name) {
    const ext = name.split('.').pop().toLowerCase()
    check(Object.hasOwn(types, ext), 'Неподдерживаемый тип медиафайла.')
    return types[ext]
  }

  async function digest(file) {
    check(globalThis.crypto?.subtle, 'Браузер не разрешил проверку файла. Откройте редактор в современном браузере.')
    const bytes = await crypto.subtle.digest('SHA-256', await file.arrayBuffer())
    return Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, '0')).join('')
  }

  function checkFile(mime, bytes) {
    check(Object.values(types).includes(mime), 'Медиафайл имеет неподдерживаемый формат.')
    const max = mime.startsWith('image/') ? 6 : 128
    check(Number.isSafeInteger(bytes) && bytes > 0 && bytes <= max * MiB,
      'Выберите непустой файл до ' + max + ' МиБ.')
  }

  function header(id, revision, title, seconds) {
    check(typeof id === 'string' && /^[a-z0-9][a-z0-9_-]{0,47}$/.test(id) && id !== 'demo',
      'Для ID используйте до 48 строчных латинских букв, цифры, дефис и подчёркивание. Начните с буквы или цифры. ID demo зарезервирован.')
    return {
      format: 1, id, revision: number(revision, 1, 1000000, 'Поле «Редакция»'),
      title: text(title, 50, 'Название'), seconds: number(seconds, 10, 180, 'Время на вопрос'),
      questions: [], files: [],
    }
  }

  function question(input, n) {
    check(Array.isArray(input.options) && input.options.length === 4, 'Нужны четыре варианта для вопроса ' + n + '.')
    const options = input.options.map((v, i) => text(v, 52, 'Поле ' + keys[i] + ' в вопросе ' + n))
    return { text: text(input.text, 180, 'Поле вопроса ' + n), options,
      correct: number(input.correct, 0, 3, 'Поле ответа ' + n) }
  }

  // readMedia(key) -> {blob, mime}. Keep Blob references instead of copying
  // a complete second set of media into a byte array.
  async function encode(input, readMedia) {
    const manifest = header(input.id, input.revision, input.title, input.seconds)
    number(input.questions.length, 1, 30, 'Количество вопросов')
    const blobs = new Map(), hashes = new Map()
    let total = 0
    for (const [i, source] of input.questions.entries()) {
      const row = question(source, i + 1)
      if (source.media != null) {
        if (!hashes.has(source.media)) {
          const { blob, mime } = await readMedia(source.media)
          checkFile(mime, blob.size)
          const hash = await digest(blob)
          const prior = manifest.files.find(file => file.hash === hash)
          if (prior) {
            check(prior.mime === mime, 'Один файл указан в разных форматах.')
          } else {
            total += blob.size
            check(total <= 1024 * MiB, 'Общий объём медиа превышает 1 ГиБ.')
            manifest.files.push({ hash, bytes: blob.size, mime })
            blobs.set(hash, blob)
          }
          hashes.set(source.media, hash)
        }
        row.media = hashes.get(source.media)
      }
      manifest.questions.push(row)
    }
    const meta = new TextEncoder().encode(JSON.stringify(manifest))
    check(meta.length <= 65536, 'Описание квиза превышает 64 КиБ.')
    const prefix = new Uint8Array(4)
    new DataView(prefix.buffer).setUint32(0, meta.length, true)
    return { manifest, blobs, file: new Blob([prefix, meta, ...blobs.values()], {type: 'application/octet-stream'}) }
  }

  // Read only a bounded manifest and one media file at a time. Do not silently
  // repackage a corrupt question or overwrite the user's current form on error.
  async function decode(file) {
    check(file.size >= 6, 'Не удалось прочитать пакет.')
    const length = new DataView(await file.slice(0, 4).arrayBuffer()).getUint32(0, true)
    check(length > 0 && length <= 65536 && 4 + length <= file.size, 'Повреждено описание пакета.')
    let offset = 4 + length
    const input = JSON.parse(await file.slice(4, offset).text())
    check(input?.format === 1 && Array.isArray(input.files) && input.files.length <= 30 &&
      Array.isArray(input.questions), 'Ожидается пакет Quiz Party TV первого формата.')
    const result = header(input.id, input.revision, input.title, input.seconds)
    number(input.questions.length, 1, 30, 'Количество вопросов')
    const media = new Map(), used = new Set()
    for (const {hash, bytes, mime} of input.files) {
      checkFile(mime, bytes)
      check(typeof hash === 'string' && /^[0-9a-f]{64}$/.test(hash) && !media.has(hash) &&
        offset + bytes <= file.size && offset + bytes - 4 - length <= 1024 * MiB, 'Повреждён список файлов.')
      const blob = file.slice(offset, offset + bytes, mime)
      check(await digest(blob) === hash, 'Медиафайл повреждён.')
      media.set(hash, {blob, mime})
      offset += bytes
    }
    for (const [i, row] of input.questions.entries()) {
      const q = question(row, i + 1)
      if (row.media !== undefined) {
        check(media.has(row.media), 'Нет медиа для вопроса ' + (i + 1) + '.')
        used.add(row.media)
        q.media = media.get(row.media)
      }
      result.questions.push(q)
    }
    check(used.size === media.size && offset === file.size, 'Лишние данные в пакете.')
    return result
  }

  return { encode, decode, mimeFor, keys, check }
}
module.exports = tvFormat
