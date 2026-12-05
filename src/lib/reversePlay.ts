// ═══ «Наоборот»: запуск развёрнутого звука вопроса (10.88) ═══
// Тонкий слой между подготовкой (lib/reverseAudio.ts) и элементом <audio>. Вынесен из HostScreen ради тестов гонок:
// вопрос могли перелистнуть, пока файл декодируется, — тогда звук не должен заиграть над следующим вопросом.
//
// Правила (HANDOFF §3bw, CLAUDE.md §5):
//   • неудача = ТИШИНА, оригинал не подставляется никогда;
//   • play() асинхронный — отмена после его старта глушит элемент (pause до старта не делает ничего);
//   • AbortError из play() — «прервали», а не отказ: ничего не пишем и никуда не уходим.
import { createAudio } from './audioSource'
import { prepareReversed, type ReversedResult } from './reverseAudio'

/** Ждать подготовку не дольше — иначе считаем неудачей (звук вопроса «не успел»). */
export const REVERSE_WAIT_MS = 15_000

export type ReverseOutcome = { state: 'ok' } | { state: 'failed'; reason: string }

export async function playReversedQuestionAudio(o: {
  /** путь файла в пакете — ключ кеша */
  path: string
  /** откуда брать байты (blob озвучек из памяти или хранилище) */
  src: string
  isCancelled: () => boolean
  /** элемент создан — вызывающий кладёт его в ref, чтобы остановить при смене вопроса */
  onAudio: (a: HTMLAudioElement) => void
  /** итог для пометки ведущему (вызывается только если вопрос ещё актуален) */
  report: (r: ReverseOutcome) => void
  prepare?: (key: string, src: string) => Promise<ReversedResult>
  waitMs?: number
}): Promise<void> {
  const prepare = o.prepare ?? prepareReversed
  let timer: ReturnType<typeof setTimeout> | undefined
  const late = new Promise<ReversedResult>(res => {
    timer = setTimeout(() => res({ ok: false, reason: 'network' }), o.waitMs ?? REVERSE_WAIT_MS)
  })
  let r: ReversedResult
  try { r = await Promise.race([prepare(o.path, o.src), late]) } finally { clearTimeout(timer) }
  if (o.isCancelled()) return
  if (!r.ok) { o.report({ state: 'failed', reason: r.reason }); return }
  const a = createAudio()
  a.src = r.url
  o.onAudio(a)
  o.report({ state: 'ok' })
  a.play().then(() => {
    if (o.isCancelled()) { try { a.pause(); a.src = '' } catch { /* уже мёртв */ } }
  }).catch(() => { /* автозапуск запрещён / прервали — тишина, не оригинал */ })
}
