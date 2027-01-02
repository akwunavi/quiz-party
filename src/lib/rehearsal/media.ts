import type { LoadedPack } from '../roundMeta'
import type { JeopardySettings, MelodySettings } from '../../types/quiz'
import { mediaUrl } from '../media'
import { isQuestionAudio, isQuestionVideo } from '../packMediaKind'
import type { Note, Progress } from './game'

type Kind = 'image' | 'video' | 'audio'
type Entry = { path: string; kind: Kind; uses: Note[] }
type Result = Pick<Note, 'text' | 'uncertain'> | null

// Перечисляем именно слоты для воспроизведения. Название «Диск.mp3» в
// тексте вопроса или декодированная копия URL из уборки — не второй файл.
export function mediaList(pack: LoadedPack) {
  const all = new Map<string, Entry>()
  function add(path: string | null | undefined, text: string, roundIdx = -1, questionIdx?: number, as?: Kind) {
    if (!path) return
    const base = path.split(/[?#]/)[0]
    const kind = as ?? (isQuestionVideo(base) ? 'video' : isQuestionAudio(base) ? 'audio' : 'image')
    const key = kind + ':' + path
    const entry = all.get(key) ?? { path, kind, uses: [] as Note[] }
    entry.uses.push({ roundIdx, questionIdx, text })
    all.set(key, entry)
  }
  const settings = pack.settings ?? {}
  add(settings.bg_music, 'Фон вопросов', -1, undefined, 'audio')
  add(settings.lobby_music, 'Музыка ожидания', -1, undefined, 'audio')
  add(settings.title_music, 'Музыка заставки', -1, undefined, 'audio')
  add(settings.finale_music, 'Музыка финала', -1, undefined, 'audio')
  settings.info_slides?.forEach((s, i) => s.images?.forEach((p, j) => add(p, 'Слайд ' + (i + 1) + ', изображение ' + (j + 1), -1, undefined, 'image')))
  pack.rounds.forEach((r, ri) => {
    const s = r.settings as { bg_music?: string; race_music?: string }
    add(r.rules_audio, 'Озвучка правил', ri, undefined, 'audio')
    add(s.bg_music, 'Фон раунда', ri, undefined, 'audio')
    add(s.race_music, 'Музыка забега', ri, undefined, 'audio')
    if (r.mechanic === 'melody') (r.settings as MelodySettings).themes?.forEach((t, i) =>
      t.tracks.forEach((tr, j) => add(tr.audio, 'Тема ' + (i + 1) + ', трек ' + (j + 1), ri, undefined, 'audio')))
    if (r.mechanic === 'jeopardy') (r.settings as JeopardySettings).themes?.forEach((t, i) =>
      t.tiles.forEach((tr, j) => add(tr.audio, 'Тема ' + (i + 1) + ', плитка ' + (j + 1), ri, undefined, 'audio')))
    r.questions.filter(q => !q.hidden).forEach(({ media }, qi) => {
      add(media.voice, 'Озвучка вопроса', ri, qi, 'audio')
      media.question?.forEach((path, i) => add(path, 'Файл вопроса ' + (i + 1), ri, qi))
      media.answer?.forEach((path, i) => add(path, 'Файл ответа ' + (i + 1), ri, qi))
    })
  })
  return [...all.values()]
}

export function probeFile({ path, kind }: Entry, signal: AbortSignal): Promise<Result> {
  const url = mediaUrl(path)
  return new Promise(resolve => {
    // Без play(), без сохранения целых видео в памяти. Проверяем декодирование
    // картинки или начало дорожки, а не только успешный HEAD.
    const element = kind === 'image' ? new Image() : document.createElement(kind)
    const diagnostic = new AbortController()
    const timeout = setTimeout(() => finish({ uncertain: true, text: 'нет ответа за 12 секунд' }), 12000)
    const cancel = () => finish({ uncertain: true, text: 'проверка остановлена' })
    function finish(result: Result) {
      if (diagnostic.signal.aborted) return
      diagnostic.abort()
      clearTimeout(timeout)
      signal.removeEventListener('abort', cancel)
      element.onerror = element.onload = null
      element.removeAttribute('src')
      if (element instanceof HTMLMediaElement) {
        element.onloadeddata = null
        element.load()
      }
      resolve(result)
    }
    if (signal.aborted) return cancel()
    signal.addEventListener('abort', cancel, { once: true })
    element.onerror = () => {
      // navigator.onLine не видит локальную сеть зала. Только после ошибки
      // декодера уточняем, доступен ли сам файл, не скачивая его повторно.
      void fetch(url, { method: 'HEAD', credentials: 'omit', signal: diagnostic.signal, referrerPolicy: 'no-referrer' })
        .then(response => {
          if (response.ok) finish({ text: 'файл доступен, но не открывается на этом устройстве' })
          else if (response.status === 404 || response.status === 410)
            finish({ text: 'файл не найден, проверьте ссылку' })
          else finish({ uncertain: true, text: 'не удалось загрузить, код ' + response.status })
        }).catch(() => finish({ uncertain: true, text: 'не удалось загрузить, проверьте соединение и доступ' }))
    }
    if (element instanceof HTMLImageElement) {
      element.onload = () => finish(element.naturalWidth && element.naturalHeight ? null : { text: 'изображение пустое' })
    } else {
      element.preload = 'auto'
      element.muted = true
      element.onloadeddata = () => finish(element.duration <= 0 ||
        (element instanceof HTMLVideoElement && !element.videoWidth)
        ? { text: 'нет данных для воспроизведения' } : null)
    }
    element.src = url
  })
}

export async function inspectMedia(entries: Entry[], signal: AbortSignal, progress: (p: Progress) => void, probe = probeFile) {
  let index = 0, done = 0
  const notes: Note[][] = []
  async function worker() {
    while (!signal.aborted && index < entries.length) {
      const i = index++, item = entries[i]
      const result = await probe(item, signal)
      if (signal.aborted) return
      if (result) notes[i] = item.uses.map(use => ({ ...use, ...result, text: use.text + ' — ' + result.text }))
      progress({ phase: 'Медиа', done: ++done, total: entries.length })
    }
  }
  progress({ phase: 'Медиа', done, total: entries.length })
  await Promise.all([worker(), worker(), worker()])
  return notes.flat()
}
