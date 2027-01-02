import { useRef, useState } from 'react'
import { saveQuestionDraft } from '../../lib/questionSave'
import type { Question } from '../../types/quiz'

// В дуэли и лабиринте текст, аудио и ответ правятся по отдельности.
// Последовательные правки одного трека опираются на свой подтверждённый
// снимок, даже когда родитель ещё не успел получить новый пакет.
export function useTrackEdits(packId: string, onChanged: () => void) {
  const [error, setError] = useState('')
  const queues = useRef(new Map<string, { source: Question; last: Promise<Question> }>())

  function patchQ(source: Question, patch: Partial<Question> | ((base: Question) => Partial<Question>)) {
    const { id } = source
    const previous = queues.current.get(id)
    const start = previous?.source === source ? previous.last : Promise.resolve(source)
    const last = start.then(async base => {
      const next = { ...base, ...(typeof patch === 'function' ? patch(base) : patch) }
      const result = await saveQuestionDraft(packId, base, next)
      if (result !== 'saved' && result !== 'unchanged') throw new Error(result)
      return next
    })
    queues.current.set(id, { source, last })
    void last.then(() => {
      if (queues.current.get(id)?.last !== last) return
      setError('')
      onChanged()
    }, () => {
      if (queues.current.get(id)?.last !== last) return
      queues.current.delete(id)
      setError('Не удалось подтвердить правку трека. Проверьте связь и изменения другого редактора.')
    })
  }
  return { patchQ, error, setError }
}
