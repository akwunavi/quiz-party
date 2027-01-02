import { useEffect } from 'react'
import type { GameState } from '../../types/quiz'
import type { LoadedPack } from '../../lib/roundMeta'
import { prefetchArena } from '../../lib/bulldog/arena/prefetch'
import { mediaUrl, primeMedia, releaseMedia } from '../../lib/media'
import { collectUsedPaths } from '../../lib/usedPaths'
import { voiceSrc } from '../../lib/voicePreload'
import { prepareReversed } from '../../lib/reverseAudio'
import { useVoicePreload } from '../../hooks/useVoicePreload'

export function useProjectorMedia(pack: LoadedPack | null, gameState: GameState | null) {
  const roundNumber = gameState?.round_number ?? 0
  usePreloadNext(pack?.rounds?.[roundNumber], gameState?.question_index ?? 0)
  useVoicePreload(pack, gameState)
  // У соседних забегов могут быть разные арены. Готовим обе, пока идут правила.
  useEffect(() => {
    if (pack) prefetchArena(import.meta.env.BASE_URL, pack.rounds.slice(roundNumber, roundNumber + 2), undefined, pack.theme)
  }, [pack, roundNumber])
  useRoundMediaPriming(pack, roundNumber)
}

/** Предзагрузка медиа СЛЕДУЮЩЕГО вопроса.
 *
 *  Раньше картинка начинала грузиться в момент показа: на слабом вайфае зал
 *  видел чёрный кадр посреди игры. Здесь мы, пока идёт текущий вопрос, тихо
 *  тянем медиа следующего — браузер кладёт их в кеш, и показ становится
 *  мгновенным.
 *
 *  Грузим ровно на один вопрос вперёд: тянуть весь пак разом значит забить
 *  канал ровно тогда, когда он нужен для текущего вопроса. Аудио и видео
 *  берём с `preload="auto"`, но не проигрываем. Ошибки игнорируются —
 *  предзагрузка не должна ронять игру. */
function usePreloadNext(round: LoadedPack['rounds'][number] | undefined, index: number) {
  useEffect(() => {
    if (!round) return
    const questions = round.questions.filter(q => !q.hidden)
    const next = questions[index + 1]
    if (!next) return
    const paths = [
      ...(next.media.question ?? []),
      ...(next.media.answer ?? []),
      ...(next.media.voice ? [next.media.voice] : []),
    ]
    // «Наоборот» (10.88): развёрнутую копию звука следующего вопроса готовим заранее — к его показу она уже в памяти
    const rev = next.media.reverse ? (next.media.question ?? []).find(m => /\.(mp3|wav|m4a|ogg)$/i.test(m)) : undefined
    if (rev) void prepareReversed(rev, voiceSrc(rev))
    const nodes: HTMLElement[] = []
    for (const p of paths) {
      // звук качает общий загрузчик озвучек целиком (useVoicePreload, 10.75) — второй
      // запрос на тот же файл не нужен (нашлось стендом: 11 запросов на 10 файлов)
      if (/\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i.test(p)) continue
      const url = mediaUrl(p)
      if (/\.(mp3|wav|m4a|aac|ogg|opus|flac|mp4|webm)$/i.test(p)) {
        const el = document.createElement(/\.(mp4|webm)$/i.test(p) ? 'video' : 'audio')
        el.preload = 'auto'; el.src = url
        nodes.push(el)
      } else {
        const img = new Image()
        img.src = url
        nodes.push(img)
      }
    }
    return () => { for (const n of nodes) { try { (n as HTMLMediaElement).src = '' } catch { /* ok */ } } }
  }, [round, index])
}

/** Прогрев blob-URL офлайн-кеша для ТЕКУЩЕГО и СЛЕДУЮЩЕГО раунда (шаг 5
 *  плана офлайн-устойчивости, Part A).
 *
 *  НЕ держим blob-URL на весь пакет одновременно — сотни МБ в памяти
 *  проектора на весь вечер. Прогреваем на границе раунда, отпускаем при
 *  выходе из него. `collectUsedPaths` уже умеет обходить произвольную
 *  структуру settings/questions — переиспользуем её на «пакете» из одного
 *  раунда, вместо второй копии той же логики.
 *
 *  ЛОВУШКА (см. media.ts): `URL.revokeObjectURL` во время игры трека рвёт
 *  звук. Отпускаем только в cleanup эффекта — то есть строго при смене
 *  раунда, не раньше. Если ничего не скачано (`primeMedia` не находит блоб
 *  в IndexedDB), `mediaUrl` просто продолжает отдавать сетевой адрес — как
 *  было всегда, без этого шага. */
function useRoundMediaPriming(pack: LoadedPack | null, roundNumber: number) {
  useEffect(() => {
    if (!pack) return
    const rounds = [pack.rounds[roundNumber], pack.rounds[roundNumber + 1]]
      .filter((r): r is LoadedPack['rounds'][number] => !!r)
    if (rounds.length === 0) return
    const paths = [...collectUsedPaths({ id: pack.id, rounds })]
    void primeMedia(paths)
    return () => releaseMedia(paths)
  }, [pack, roundNumber])
}
