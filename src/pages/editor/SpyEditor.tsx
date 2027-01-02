import { useEffect, useRef, useState } from 'react'
import { saveQuestionDraft } from '../../lib/questionSave'
import { deleteQuestion, updateRound, swapQuestions } from '../../lib/editorApi'
import { mediaUrl } from '../../lib/media'
import { spyConfig, slots, spyIssues, tracks, spyKey, type Track } from '../../lib/spy'
import type { LoadedRound } from '../../lib/roundMeta'
import type { Question } from '../../types/quiz'
import { MediaSlot } from './QuestionForm'

type Props = { round: LoadedRound; locked: boolean; onChanged: () => void; onPreview: (i: number) => void }
export function SpyEditor(props: Props) {
  const { round, locked, onChanged } = props
  const cfg = spyConfig(round.settings)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  return (
    <div className="spy-editor">
      <form
        key={JSON.stringify(cfg)}
        onSubmit={async (e) => {
          e.preventDefault()
          const form = new FormData(e.currentTarget)
          setSaving(true)
          setError('')
          try {
            await updateRound(round.id, {
              settings: {
                ...round.settings,
                discussionSec: Number(form.get('time')),
                spyPoints: Number(form.get('pts')),
              },
            })
            onChanged()
          } catch {
            setError('Не удалось сохранить настройки')
          } finally {
            setSaving(false)
          }
        }}
      >
        <fieldset disabled={locked || saving}>
          <legend>Шпион · команды отвечают с телефонов</legend>
          <label>
            Обсуждение, сек{' '}
            <input name="time" type="number" required min="1" max="600" defaultValue={cfg.seconds} />
          </label>
          <label>
            Баллы за верный ответ{' '}
            <input name="pts" type="number" required min="1" max="100" defaultValue={cfg.points} />
          </label>
          <button>Сохранить настройки</button>
        </fieldset>
      </form>
      {error && <p role="alert">{error}</p>}
      <p>
        Один исполнитель — десять фрагментов подряд. Введите имена через запятую. Если в дуэте голос не слышен,
        укажите «Нет» вручную. Сохраните блок перед просмотром.
      </p>
      {round.questions.map((q, i) => (
        <Block key={q.id} {...props} q={q} i={i} />
      ))}
    </div>
  )
}
function Block({ q, i, round, locked, onChanged, onPreview }: Props & { q: Question; i: number }) {
  const baseline = useRef(q)
  const [name, setName] = useState(q.question_text)
  const [photo, setPhoto] = useState(q.media.question ?? [])
  const [songs, setSongs] = useState(() => tracks(q))
  const [files, setFiles] = useState(() => slots.map((j) => q.media.answer?.[j] ?? ''))
  const [dirty, setDirty] = useState(false),
    [saving, setSaving] = useState(false),
    [uploads, setUploads] = useState(0)
  const [message, setMessage] = useState('')
  const audio = useRef<HTMLAudioElement>(null)
  const busy = saving || uploads > 0
  useEffect(() => {
    if (!dirty && !busy) return
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty, busy])
  const edit = () => {
    setDirty(true)
    setMessage('')
  }
  const onBusy = (b: boolean) => setUploads((n) => n + (b ? 1 : -1))
  function patch(j: number, p: Partial<Track>) {
    edit()
    setSongs((s) => s.map((t, k) => (j === k ? { ...t, ...p } : t)))
  }
  async function run(fn: () => Promise<unknown>) {
    setSaving(true)
    setMessage('')
    try {
      await fn()
      setDirty(false)
      setMessage('Сохранено')
      onChanged()
    } catch {
      setMessage('Ошибка записи. Повторите сохранение.')
    } finally {
      setSaving(false)
    }
  }
  const draft = {
    ...q,
    question_text: name.trim(),
    media: { ...q.media, question: photo, answer: files },
    answer_note: JSON.stringify(songs),
  }
  const issue = spyIssues(draft)
  const save = () =>
    run(async () => {
      const next: Question = {
        ...baseline.current,
        question_text: draft.question_text,
        media: { ...baseline.current.media, question: photo, answer: files },
        answer_note: draft.answer_note,
        answer: {
          mode: 'free_text',
          correct: songs.map((t) => spyKey(name, t)).join(' · '),
          display: songs.map((t) => t.artist + ' — ' + t.title),
        },
        status: issue ? 'draft' : 'ready',
      }
      const result = await saveQuestionDraft(round.pack_id, baseline.current, next)
      if (result !== 'saved' && result !== 'unchanged') throw new Error(result)
      baseline.current = next
    })
  return (
    <details data-question-id={q.id} tabIndex={-1} open={i === 0 || !q.question_text}>
      <summary>
        {i + 1}. {name || 'Новый исполнитель'} · {dirty ? 'Не сохранено' : issue ? 'Черновик' : 'Готово'}
      </summary>
      <fieldset disabled={locked || saving} onDragOver={locked ? (e) => e.preventDefault() : undefined}>
        <label>
          Исполнитель{' '}
          <input
            value={name}
            maxLength={70}
            onChange={(e) => {
              edit()
              setName(e.target.value)
            }}
          />
        </label>
        <MediaSlot
          packId={round.pack_id}
          label="Фото на проекторе"
          accept="image/*"
          max={1}
          paths={photo}
          onBusy={onBusy}
          onChange={(v) => {
            edit()
            setPhoto(v)
          }}
        />
        <audio ref={audio} controls preload="none" />
        {songs.map((t, j) => (
          <div className="spy-track" key={j}>
            <b>{j + 1}</b>
            <MediaSlot
              packId={round.pack_id}
              label=""
              accept="audio/*"
              max={1}
              compact
              iconOnly
              paths={files[j] ? [files[j]] : []}
              onBusy={onBusy}
              onChange={(v) => {
                edit()
                setFiles((f) => f.map((x, k) => (k === j ? (v[0] ?? '') : x)))
              }}
            />
            <button
              type="button"
              disabled={!files[j]}
              aria-label={'Слушать трек ' + (j + 1)}
              onClick={() => {
                const a = audio.current!
                a.src = mediaUrl(files[j])
                void a.play().catch(() => setMessage('Аудио не открылось'))
              }}
            >
              ▶
            </button>
            <input
              placeholder="Исполнитель"
              aria-label={'Исполнитель ' + (j + 1)}
              value={t.artist}
              maxLength={90}
              onChange={(e) => patch(j, { artist: e.target.value })}
            />
            <input
              placeholder="Название песни"
              aria-label={'Песня ' + (j + 1)}
              value={t.title}
              maxLength={90}
              onChange={(e) => patch(j, { title: e.target.value })}
            />
            <select
              aria-label={'Голос исполнителя ' + (j + 1)}
              value={t.manual == null ? 'auto' : String(t.manual)}
              onChange={(e) =>
                patch(j, { manual: e.target.value === 'auto' ? undefined : e.target.value === 'true' })
              }
            >
              <option value="auto">Авто · {spyKey(name, { ...t, manual: undefined })}</option>
              <option value="true">Да</option>
              <option value="false">Нет</option>
            </select>
            <button
              type="button"
              disabled={!j || busy}
              aria-label={'Выше ' + (j + 1)}
              onClick={() => {
                const move = <T,>(a: T[]) => {
                  const b = [...a]
                  ;[b[j], b[j - 1]] = [b[j - 1], b[j]]
                  return b
                }
                edit()
                setSongs(move)
                setFiles(move)
              }}
            >
              ↑
            </button>
          </div>
        ))}
        {issue && <p>{issue}</p>}
        <div>
          <button disabled={busy || !dirty} onClick={save}>
            Сохранить блок
          </button>
          <button disabled={busy || dirty} onClick={() => onPreview(i)}>
            Просмотр
          </button>
          {i > 0 && (
            <button disabled={busy || dirty} onClick={() => run(() => swapQuestions(q, round.questions[i - 1], round.id))}>
              Блок выше
            </button>
          )}
          <button
            disabled={busy}
            onClick={() => {
              if (confirm('Удалить блок из десяти треков?')) void run(() => deleteQuestion(q.id, round.id))
            }}
          >
            Удалить блок
          </button>
          <span role="status">{uploads ? 'Загружаем файлы…' : message}</span>
        </div>
      </fieldset>
    </details>
  )
}
