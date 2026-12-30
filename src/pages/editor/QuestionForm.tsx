import { isPackPicture } from '../../lib/packMediaKind'
import { saveQuestionDraft } from '../../lib/questionSave'
import { layoutStatus, tileCount, mergeServiceKeepLayout } from '../../lib/layoutRects'
import { useEffect, useRef, useState } from 'react'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import { EdIcon } from './EdUi'
import { uploadMedia } from '../../lib/mediaUpload'
import { rebusExpected } from '../../lib/answerCheck'
import { mediaUrl, normalizeMediaLink } from '../../lib/media'
import { questionFields, reverseAllowed, resizeMatch, MATCH_MIN_PAIRS, MATCH_MAX_PAIRS } from '../../lib/questionFields'
import { revealGroups } from '../../lib/reveal'
import { anagramTemplate, anagramShuffle, anagramOrderValid, anagramTiles, hashStr } from '../../lib/anagram'
import { useHint, Hint } from '../../components/Hint'
import type { AnswerSpec, ChoiceOption, MechanicKey, Question } from '../../types/quiz'
import { AiQuestionReview } from './AiReview'
import { moveItem, nearestIndex, type Rect } from './mediaOrder'

// ═══ Форма вопроса: контент · ответ · превью ═══
// Изменения попадают в базу только после «Сохранить».

const MODE_NAMES: Record<AnswerSpec['mode'], string> = {
  free_text: 'Текстовый вопрос',
  choice: 'Вопрос с вариантами',
  order: 'Порядок',
  match: 'Сопоставление',
  crossword_word: 'Кроссворд',
  none: 'Ручная проверка',
  anagram: 'Скрэмбл',
}

const MODE_HINTS: Record<AnswerSpec['mode'], string> = {
  free_text: 'Игрок пишет ответ словом. Можно указать несколько принимаемых вариантов через « / » — проверка автоматическая, с допуском на опечатки.',
  choice: 'Игрок жмёт букву А–Г. Варианты могут быть текстом или картинками (тогда тексты оставь пустыми — буква = картинка по порядку).',
  order: 'Игрок расставляет варианты в правильной последовательности тапами.',
  match: 'Игрок соединяет номера (картинки/треки на экране) с буквами вариантов.',
  crossword_word: 'Слово вписывается в общую сетку кроссворда. Текст вопроса = определение.',
  none: 'Автопроверки нет: ответ показывается на экране, а верность каждой команды ты отмечаешь вручную в админке. Для вопросов, где ответ нельзя сверить машинально.',
  anagram: 'Фраза-ответ, буквы перемешиваются; проверка точная (без допуска на опечатки).',
}

export function QuestionForm({ pack, round, qIdx, onBack, onChanged, onPreview, detached, onProtect }: {
  pack: LoadedPack; round: LoadedRound; qIdx: number
  onBack: () => void; onChanged: () => void; onPreview?: () => void
  detached?: Question; onProtect?: (protect: boolean) => void
}) {
  const original = detached ?? round.questions[qIdx]
  const [q, setQ] = useState<Question>(original)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [errors, setErrors] = useState<string[]>([])

  // При перезагрузке пакета базой остаётся снимок открытия формы. Иначе
  // свежая чужая правка стала бы основанием для перезаписи старым буфером.
  const baseline = useRef(original)
  const uncertain = useRef<Question | null>(null)
  const writing = useRef(false)
  const alive = useRef(false)
  const version = useRef(0)
  const [dirty, setDirty] = useState(false)
  const [uploads, setUploads] = useState(0)
  const onBusy = (busy: boolean) => {
    if (busy) version.current++
    setUploads(n => Math.max(0, n + (busy ? 1 : -1)))
  }
  useEffect(() => {
    alive.current = true
    return () => { alive.current = false }
  }, [])
  useEffect(() => {
    setQ(prev => ({ ...prev, service: mergeServiceKeepLayout(prev.service, original.service) as Question['service'] }))
  }, [original])
  const protect = dirty || saving || uploads > 0
  useEffect(() => {
    onProtect?.(protect)
    if (!protect) return
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = true }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [onProtect, protect])

  const save = (patch: Partial<Question>) => {
    version.current++
    setDirty(true)
    setErrors([])
    // Загрузки вопроса, ответа и голоса могут завершиться в любом порядке.
    setQ(prev => patch.media
      ? { ...prev, ...patch, media: { ...prev.media, ...patch.media } }
      : { ...prev, ...patch })
  }

  const persistAll = async () => {
    if (writing.current || uploads || detached) return
    const started = version.current
    const errs = questionErrors(q)
    const draft: Question = { ...q, status: errs.length ? 'draft' : 'ready' }
    writing.current = true
    setSaving(true)
    setSaveError('')
    try {
      let result = await saveQuestionDraft(pack.id, baseline.current, draft)
      if (!alive.current) return
      // Ответ на предыдущую запись потерялся, а автор дописал ещё текст.
      // Второй допустимый снимок — ровно тот, который он сам отправлял.
      if (result === 'conflict' && uncertain.current) {
        result = await saveQuestionDraft(pack.id, uncertain.current, draft)
        if (!alive.current) return
      }
      if (result === 'unavailable') {
        setSaveError('Сервер ещё не поддерживает безопасное сохранение. Правки остались в форме. Повторите после обновления сервера.')
        return
      }
      if (result === 'conflict') {
        setSaveError('Вопрос изменён или перенесён. Правки остались в форме. Скопируйте их перед повторным открытием вопроса.')
        return
      }
      baseline.current = draft
      uncertain.current = null
      if (started === version.current) {
        setDirty(false)
        setErrors(errs)
        if (!errs.length) { onBack(); return }
      }
      onChanged()
    } catch {
      if (!alive.current) return
      uncertain.current = draft
      setSaveError('Сохранение не подтверждено. Проверьте соединение и убедитесь, что вопрос по-прежнему в этом разделе.')
    } finally {
      writing.current = false
      if (alive.current) setSaving(false)
    }
  }

  const setAnswer = (answer: AnswerSpec) => save({ answer })
  const media = q.media

  // ── Какие поля показывать для этой механики ──
  // Правило: если поле в механике не работает, его не должно быть на экране.
  // Иначе редактор заполняет его и удивляется, что на игре ничего не изменилось.
  const mech = round.mechanic
  const { fixedMode, questionMedia, voice: showVoice,
          mediaLabel, mediaMax, mediaAccept } = questionFields(mech, q.answer.mode)

  return (
    <div>
      <div className="qm-head">
        <div>
          <div className="ed-h">Вопрос {qIdx + 1}</div>
          <div className="ed-sub">{round.title_lines.join(' ')}</div>
        </div>
        {onPreview && <button className="ico" disabled={saving} aria-label="Предпросмотр на весь экран"
          onClick={onPreview}>👁‍🗨</button>}
      </div>
      {detached && <div className="qm-alert" role="alert">Вопрос больше не в этом разделе. Скопируйте правки перед закрытием.</div>}
      {saveError && <div className="qm-alert" role="alert">{saveError}</div>}
      {!saveError && errors.length > 0 && (
        <div className="qm-alert">Не заполнено: {errors.join('; ')} — сохранено как черновик.</div>
      )}

      <div className="qm-body">
        {/* ── Контент ── */}
        <div>
          {/* Что показывать — зависит от механики. Поля, которые в ней
              не работают, скрыты: они путают и создают иллюзию настройки. */}
          {mech === 'wager' && <div className="ed-field"><label>Название темы на табличке</label>
            <input maxLength={42} value={q.service?.topic ?? ''} onChange={e=>save({service:{...q.service,topic:e.target.value}})}/></div>}
          <div className="ed-field"><label>{mech === 'anagram' ? 'Подсказка к фразе (необязательно)' : 'Текст вопроса'}</label>
          <textarea value={q.question_text} rows={5} style={{ width: '100%', padding: 8 }}
            onChange={e => save({ question_text: e.target.value })} /></div>

          {questionMedia && (
            <MediaSlot onBusy={onBusy} label={mediaLabel} packId={pack.id}
              paths={media.question ?? []} max={mediaMax} accept={mediaAccept}
              onChange={paths => save({ media: { question: paths } })} />
          )}
          {(media.question ?? []).some(m => /\.(mp4|webm|mp3|wav)$/i.test(m)) && (
            <label className="ed-check" style={{ display: 'block', margin: '4px 0' }}>
              <input type="checkbox" checked={!!media.hidden}
                onChange={e => save({ media: { hidden: e.target.checked } })} />
              {' '}не показывать видео/обложку на экране — только звук
            </label>
          )}
          {reverseAllowed(mech, media.question) && (
            <label className="ed-check" style={{ display: 'block', margin: '4px 0' }}>
              <input type="checkbox" checked={!!media.reverse}
                onChange={e => save({ media: { reverse: e.target.checked } })} />
              {' '}играть звук вопроса задом наперёд («наоборот»). Файл тяжелее 12 МБ или длиннее 3 минут не
              развернётся — тогда звука не будет, ведущий увидит пометку на пульте
            </label>
          )}
          {(media.question ?? []).some(m => !/\.(mp4|webm|mp3|wav)$/i.test(m)) && (
            <MediaScale value={media.scale}
              onChange={scale => save({ media: { scale } })} />
          )}
          {layoutStatus(q.service, 'question', (media.question ?? []).filter(isPackPicture), pack.theme, tileCount(q, (media.question ?? []).filter(isPackPicture).length)) === 'stale' && (
            <div className="ed-note" role="status">Ручная раскладка этого вопроса сброшена в авто: картинки или их порядок изменились. Настроить заново — в предпросмотре, кнопка «Компоновка».</div>
          )}
          {showVoice && <MediaSlot onBusy={onBusy} label="Озвучка вопроса (mp3)" packId={pack.id}
            paths={media.voice ? [media.voice] : []} max={1} accept="audio/*"
            onChange={paths => save({ media: { voice: paths[0] ?? null } })} />}
          <MediaSlot onBusy={onBusy} label="Медиа ответа" packId={pack.id}
            paths={media.answer ?? []} max={4}
            onChange={paths => save({ media: { answer: paths } })} />

          <div className="ed-field"><label>Пояснение к ответу</label>
          <input value={q.answer_note ?? ''} style={{ width: '100%', padding: 6 }}
            onChange={e => save({ answer_note: e.target.value || null })} />
            <div className="ed-hint">Короткий комментарий: почему такой ответ. Показывается на экране под ответом</div></div>

          {round.mechanic === 'rebus' && <RebusService q={q} onSave={save} />}
          {round.mechanic === 'four_pics' && <RevealOpenLetters q={q} onSave={save} />}
          {round.mechanic === 'thematic_x2' && (
            <label className="ed-check" style={{ display: 'block', marginTop: 8 }}>
              <input type="checkbox" checked={q.is_final_question}
                onChange={e => save({ is_final_question: e.target.checked })} />
              {' '}это финальный вопрос-тема (×2)
            </label>
          )}
        </div>

        {/* ── Ответ ── */}
        <div>
          {/* у кроссворда и мелодии тип ответа задан механикой — выбор убран */}
          <div className="ed-field" style={{ marginBottom: 18, display: fixedMode ? 'none' : undefined }}>
            <label>Тип вопроса</label>
            <select value={q.answer.mode}
              onChange={e => setAnswer(defaultAnswer(e.target.value as AnswerSpec['mode']))}>
              {/* «Скрэмбл» живёт только в своём раунде (там тип фиксирован) —
                  в обычном вопросе проектор его не нарисует */}
              {(Object.keys(MODE_NAMES) as AnswerSpec['mode'][]).filter(m => m !== 'anagram').map(m =>
                <option key={m} value={m}>{MODE_NAMES[m]}</option>)}
            </select>
            <div className="ed-hint">{MODE_HINTS[q.answer.mode]}</div>
          </div>
          <AnswerEditor spec={q.answer} onChange={setAnswer} mechanic={mech}
            imgs={(media.question ?? []).filter(isPackPicture)} />


        </div>
      </div>
      <AiQuestionReview q={q} timerSeconds={round.timer_seconds} />
      <div className="qm-foot">
        <button disabled={saving} onClick={onBack}>Закрыть без сохранения</button>
        <button className="save" disabled={saving || uploads > 0 || !!detached} onClick={() => void persistAll()}>Сохранить</button>
      </div>

    </div>
  )
}

function defaultAnswer(mode: AnswerSpec['mode']): AnswerSpec {
  const abcd: ChoiceOption[] = ['А', 'Б', 'В', 'Г'].map(k => ({ key: k, text: '' }))
  switch (mode) {
    case 'free_text': return { mode, correct: '', display: '' }
    case 'choice': return { mode, choices: abcd, correct_choice: '', display: '' }
    case 'order': return { mode, choices: abcd, correct_order: '', display: [] }
    case 'match': return { mode, left: ['1', '2', '3', '4'], right: ['А', 'Б', 'В', 'Г'], correct_pairs: [], display: '' }
    case 'crossword_word': return { mode, word: '' }
    case 'none': return { mode, display: '' }
    case 'anagram': return { mode, phrase: '', order: [] }
  }
}

// ── Редакторы по типам ──
function AnswerEditor({ spec, onChange, imgs, mechanic }: {
  spec: AnswerSpec; onChange: (a: AnswerSpec) => void; imgs: string[]
  /** «3 попытки» хранит пробелы между словами в ответе (нужны для разбивки
   *  на группы букв, см. lib/reveal.ts:revealGroups) — у кроссворда их,
   *  наоборот, убирают на onBlur. */
  mechanic?: MechanicKey
}) {
  switch (spec.mode) {
    case 'free_text': return (
      <div>
        <label className="ed-q-lbl">Правильный ответ <span className="ed-q-lbl-s">варианты через « / », на экране первый</span></label>
        <input value={spec.correct} style={{ width: '100%', padding: 6 }}
          onChange={e => onChange({ ...spec, correct: e.target.value, display: e.target.value.split('/')[0].trim() })} />
      </div>
    )
    case 'choice': return (
      <div>
        <div style={{ opacity: .6, fontSize: 13, marginBottom: 4 }}>
          Если варианты — картинки: тексты оставь пустыми, буква = картинка по порядку (А — первая…).
        </div>
        {spec.choices.map((c, i) => {
          const thumb = imgs.length === spec.choices.length ? imgs[i] : null
          const isCorrect = spec.correct_choice === c.key
          return (
            <div key={i} style={{ display: 'flex', gap: 6, marginBottom: 4, alignItems: 'center' }}>
              <b style={{ width: 18 }}>{c.key}</b>
              {thumb && <img src={mediaUrl(thumb)} alt="" style={{ height: 28, borderRadius: 4 }} />}
              <input value={c.text} placeholder={thumb ? '(картинка)' : 'текст варианта'}
                style={{ flex: 1, padding: 4 }}
                onChange={e => onChange({
                  ...spec,
                  choices: spec.choices.map((x, xi) => xi === i ? { ...x, text: e.target.value } : x),
                })} />
              <button onClick={() => onChange({ ...spec, correct_choice: c.key, display: `${c.key}${c.text ? ' — ' + c.text : ''}` })}
                style={{
                  padding: '4px 10px', borderRadius: 6,
                  background: isCorrect ? '#16a34a' : '#f3f4f6',
                  color: isCorrect ? '#fff' : '#111', fontWeight: isCorrect ? 700 : 400,
                }}>{isCorrect ? '✓ верный' : 'верный?'}</button>
              <button onClick={() => onChange({
                ...spec, choices: spec.choices.filter((_, xi) => xi !== i),
              })}>✕</button>
            </div>
          )
        })}
        <button onClick={() => {
          const key = String.fromCharCode('А'.charCodeAt(0) + spec.choices.length)
          onChange({ ...spec, choices: [...spec.choices, { key, text: '' }] })
        }}>+ вариант</button>
      </div>
    )
    case 'order': return (
      <div>
        {spec.choices.map((c, i) => (
          <div key={i} style={{ display: 'flex', gap: 6, marginBottom: 4 }}>
            <b>{c.key}</b>
            <input value={c.text} style={{ flex: 1, padding: 4 }}
              onChange={e => onChange({
                ...spec,
                choices: spec.choices.map((x, xi) => xi === i ? { ...x, text: e.target.value } : x),
              })} />
          </div>
        ))}
        <label>Правильный порядок — тапай по буквам:</label>
        <div>
          {spec.choices.map(c => (
            <button key={c.key} disabled={spec.correct_order.includes(c.key)}
              onClick={() => onChange({ ...spec, correct_order: spec.correct_order + c.key })}
              style={{ margin: 2, padding: '6px 12px' }}>{c.key}</button>
          ))}
          <button onClick={() => onChange({ ...spec, correct_order: '' })}>сброс</button>
        </div>
        <div>Порядок: <b>{spec.correct_order || '—'}</b></div>
      </div>
    )
    case 'match': return (
      <MatchEditor spec={spec} onChange={onChange} imgs={imgs} />
    )
    case 'crossword_word': {
      // «3 попытки»: пробелы между словами ответа НУЖНЫ (разбивка на группы
      // букв, см. lib/reveal.ts:revealGroups) — убираем только дефисы и
      // задваивание пробелов, не сам пробел.
      const isReveal = mechanic === 'four_pics'
      return (
        <div>
          <label>Слово (ответ в сетке)</label>
          <input value={spec.word} style={{ width: '100%', padding: 6 }}
            onChange={e => onChange({ ...spec, word: e.target.value })}
            onBlur={e => onChange({ ...spec,
              word: isReveal
                ? e.target.value.trim().replace(/-/g, '').replace(/\s+/g, ' ')
                : e.target.value.trim().replace(/[\s-]+/g, '') })} />
          <div className="ed-hint">{isReveal
            ? 'Определение — это текст вопроса слева. Несколько слов — через пробел, он сохранится (нужен для разбивки на группы букв).'
            : 'Определение — это текст вопроса слева. Пробелы и дефисы убираются автоматически: «Куала-Лумпур» → «КУАЛАЛУМПУР».'}</div>
        </div>
      )
    }
    case 'none': return (
      <div>
        <label>Как показать ответ на проекторе</label>
        <input value={spec.display} style={{ width: '100%', padding: 6 }}
          onChange={e => onChange({ ...spec, display: e.target.value })} />
      </div>
    )
    case 'anagram': return <AnagramAnswerEditor spec={spec} onChange={onChange} />
  }
}

// ── «Скрэмбл»: фраза-ответ + перемешивание ──
// Перемешивание хранится в самом вопросе (order), а не генерируется на игре:
// ведущий видит заранее, что увидит зал, и может поправить руками — тап по
// двум плиткам меняет их местами.
function AnagramAnswerEditor({ spec, onChange }: {
  spec: Extract<AnswerSpec, { mode: 'anagram' }>; onChange: (a: AnswerSpec) => void
}) {
  const [sel, setSel] = useState<number | null>(null)
  const template = anagramTemplate(spec.phrase)
  const letters = template.letters
  const orderOk = spec.order.length === letters.length
  const tiles = orderOk ? anagramTiles(letters, spec.order) : []
  const valid = anagramOrderValid(spec.order, letters)

  const setPhrase = (phrase: string) => {
    const next = anagramTemplate(phrase).letters
    // набор букв поменялся — перемешиваем заново (сид от фразы: одна и та же
    // фраза даёт одно и то же перемешивание, пока его не тронули руками)
    const order = next.join('') === letters.join('') && orderOk
      ? spec.order : anagramShuffle(next, hashStr(phrase))
    setSel(null)
    onChange({ ...spec, phrase, order })
  }
  const reshuffle = () => {
    setSel(null)
    onChange({ ...spec, order: anagramShuffle(letters, (Date.now() ^ hashStr(spec.phrase)) >>> 0) })
  }
  const tapTile = (p: number) => {
    if (sel === null) { setSel(p); return }
    if (sel === p) { setSel(null); return }
    const order = spec.order.slice()
    ;[order[sel], order[p]] = [order[p], order[sel]]
    setSel(null)
    onChange({ ...spec, order })
  }
  const reason = letters.length < 3 ? 'Нужно минимум 3 буквы.'
    : !orderOk ? 'Перемешивание устарело — нажми «Перемешать заново».'
    : valid ? null
    : tiles.join('') === letters.join('') ? 'Плитки стоят в исходном порядке — перемешай.'
    : 'Первая буква фразы стоит первой — перемешай.'

  return (
    <div className="ed-an">
      <label>Фраза-ответ</label>
      <input value={spec.phrase} style={{ width: '100%', padding: 6 }}
        onChange={e => setPhrase(e.target.value)}
        onBlur={e => setPhrase(e.target.value.trim().replace(/\s+/g, ' '))} />
      <div className="ed-hint">
        Буквы перемешиваются на плитках. Цифры, дефисы и знаки стоят на своих
        местах и не перемешиваются. Ё на экране остаётся Ё, в проверке Ё = Е.
        Проверка точная: опечатка = неверный ответ.
      </div>
      {letters.length > 0 && <>
        <div className="ed-an-row">
          <span className="ed-an-cap">Плитки ({letters.length})</span>
          <button type="button" className="ghost" onClick={reshuffle}>Перемешать заново</button>
        </div>
        <div className="ed-an-tiles">
          {tiles.map((ch, p) => (
            <button type="button" key={p}
              className={`ed-an-tile${sel === p ? ' sel' : ''}`}
              onClick={() => tapTile(p)}>{ch}</button>
          ))}
        </div>
        <div className="ed-hint">Тапни две плитки, чтобы поменять их местами.</div>
        {reason && <div className="ed-an-bad">{reason}</div>}
        <div className="ed-an-cap">Клетки на экране</div>
        <div className="ed-an-words">
          {template.words.map((w, wi) => (
            <span className="ed-an-word" key={wi}>
              {w.map((c, ci) => c.kind === 'fixed'
                ? <span className="ed-an-cell fixed" key={ci}>{c.ch}</span>
                : <span className="ed-an-cell" key={ci} />)}
            </span>
          ))}
        </div>
      </>}
    </div>
  )
}

function MatchEditor({ spec, onChange, imgs }: {
  spec: Extract<AnswerSpec, { mode: 'match' }>; onChange: (a: AnswerSpec) => void; imgs: string[]
}) {
  const [selLeft, setSelLeft] = useState<string | null>(null)
  const pairOf = (l: string) => spec.correct_pairs.find(p => p.startsWith(l))?.slice(l.length)
  const n = spec.left.length
  const hint = useHint()
  const resize = (next: number) => {
    if (next < MATCH_MIN_PAIRS) return hint.show(`Меньше ${MATCH_MIN_PAIRS} пар — это уже не сопоставление`)
    if (next > MATCH_MAX_PAIRS) return hint.show(`Больше ${MATCH_MAX_PAIRS} пар не влезет на экран`)
    setSelLeft(null)
    onChange(resizeMatch(spec, next))
  }
  return (
    <div>
      <div className="ed-match-count">
        <span>Пар:</span>
        <button type="button" onClick={() => resize(n - 1)} aria-label="меньше пар">−</button>
        <b>{n}</b>
        <button type="button" onClick={() => resize(n + 1)} aria-label="больше пар">+</button>
        <span className="ed-hint">от {MATCH_MIN_PAIRS} до {MATCH_MAX_PAIRS}; картинок — столько же, по одной на пару</span>
        <Hint text={hint.text} />
      </div>
      <div style={{ opacity: .6, fontSize: 13 }}>
        Связи: тапни слева (1), потом справа (Б) — пара «1Б» соберётся сама.
        Левые = номера медиа/треков, правые = буквы вариантов из текста вопроса.
      </div>
      <div style={{ marginTop: 8 }}>
        <div style={{ opacity: .7, fontSize: 13, marginBottom: 4 }}>
          Подписи вариантов (показываются на экране вопроса, по одному на строку):
        </div>
        {spec.right.map((r, i) => (
          <div key={r} style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 4 }}>
            <b style={{ width: 20 }}>{r}</b>
            <input style={{ flex: 1, padding: 4 }}
              value={(spec.right_labels ?? [])[i] ?? ''}
              placeholder="текст варианта"
              onChange={e => {
                const labels = [...(spec.right_labels ?? spec.right.map(() => ''))]
                labels[i] = e.target.value
                onChange({ ...spec, right_labels: labels })
              }} />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 24, marginTop: 6 }}>
        <div>{spec.left.map((l, i) => (
          <button key={l} onClick={() => setSelLeft(l)} style={{
            display: 'flex', alignItems: 'center', gap: 6, margin: 3, padding: 8, minWidth: 56,
            background: selLeft === l ? '#eab308' : pairOf(l) ? '#dcfce7' : undefined,
          }}>
            {imgs[i] && <img src={mediaUrl(imgs[i])} alt="" style={{ height: 24, borderRadius: 3 }} />}
            {l}{pairOf(l) ? `–${pairOf(l)}` : ''}
          </button>
        ))}</div>
        <div>{spec.right.map(r => (
          <button key={r} disabled={!selLeft} onClick={() => {
            if (!selLeft) return
            const cleaned = spec.correct_pairs.filter(p => !p.startsWith(selLeft) && !p.endsWith(r))
            onChange({ ...spec, correct_pairs: [...cleaned, `${selLeft}${r}`] })
            setSelLeft(null)
          }} style={{ display: 'block', margin: 3, padding: 8, minWidth: 56 }}>{r}</button>
        ))}</div>
      </div>
      <button onClick={() => onChange({ ...spec, correct_pairs: [] })}>сброс пар</button>
      <div>Пары: <b>{spec.correct_pairs.join(', ') || '—'}</b></div>
    </div>
  )
}

function RebusService({ q, onSave }: { q: Question; onSave: (p: Partial<Question>) => void }) {
  const w1 = q.service.word1 ?? '', w2 = q.service.word2 ?? ''
  const correct = q.answer.mode === 'free_text' ? q.answer.correct.split('/')[0].trim() : ''
  const expected = w1 && w2 ? rebusExpected(w1, w2) : ''
  const ok = expected && correct &&
    expected === correct.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]/g, '')
  return (
    <div style={{ marginTop: 8, padding: 8, border: '1px dashed #3a4a6b', borderRadius: 6 }}>
      <b>Ребус (служебное):</b>
      <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
        <input placeholder="слово картинки 1" value={w1} style={{ padding: 4 }}
          onChange={e => onSave({ service: { ...q.service, word1: e.target.value } })} />
        <input placeholder="слово картинки 2" value={w2} style={{ padding: 4 }}
          onChange={e => onSave({ service: { ...q.service, word2: e.target.value } })} />
      </div>
      {expected && (
        <div style={{ color: ok ? '#16a34a' : '#f43f5e', marginTop: 4 }}>
          {w1} + {w2} → <b>{expected.toUpperCase()}</b>{' '}
          {correct ? (ok ? '✅ сходится с ответом' : `⚠ не сходится: в ответе «${correct}»`) : '(заполни ответ)'}
        </div>
      )}
    </div>
  )
}

/** «3 попытки»: какие буквы открыты сразу, с фазы 1 (обычно 1–2 буквы —
 *  подсказка, чтобы зал не гадал совсем вслепую). Тап по букве — toggle её
 *  плоского индекса в service.openLetters. Пустое слово — не серый
 *  недоступный блок, а живая подсказка (useHint), что заполнить сначала. */
function RevealOpenLetters({ q, onSave }: { q: Question; onSave: (p: Partial<Question>) => void }) {
  const word = q.answer.mode === 'crossword_word' ? q.answer.word : ''
  const groups = revealGroups(word)
  const open = q.service.openLetters ?? []
  const hint = useHint()
  const btnRef = useRef<HTMLButtonElement>(null)

  if (groups.length === 0) return (
    <div style={{ marginTop: 8 }}>
      <button type="button" className="ghost" ref={btnRef}
        onClick={() => hint.show('Сначала впиши слово ответа справа', btnRef.current)}>
        Открытые буквы в фазе 1
      </button>
      <Hint text={hint.text} />
    </div>
  )

  let flat = -1
  const toggle = (idx: number) => {
    const next = open.includes(idx) ? open.filter(x => x !== idx) : [...open, idx]
    onSave({ service: { ...q.service, openLetters: next } })
  }
  return (
    <div style={{ marginTop: 8, padding: 8, border: '1px dashed #3a4a6b', borderRadius: 6 }}>
      <b>Открытые буквы в фазе 1</b>
      <div style={{ opacity: .6, fontSize: 13, marginBottom: 6 }}>
        Тапни буквы, которые видны залу сразу (обычно 1–2 — небольшая подсказка).
      </div>
      <div className="rv-word" style={{ fontSize: 22, gap: '.8em' }}>
        {groups.map((g, gi) => (
          <span className="rv-group" key={gi}>
            {g.map((ch, k) => {
              flat++
              const idx = flat
              const isOpen = open.includes(idx)
              return (
                <button type="button" key={k} className={`rv-cell${isOpen ? ' open' : ''}`}
                  style={{ cursor: 'pointer' }} onClick={() => toggle(idx)}>{ch}</button>
              )
            })}
          </span>
        ))}
      </div>
    </div>
  )
}

// ── Слот медиа ──
export function MediaSlot({ label, packId, paths, max, accept, onChange, onBusy, compact, iconOnly }: {
  /** compact — компактный слот-чип (настройки пакета, 10.109): без подписи и отступов */
  compact?: boolean
  /** iconOnly — строка трека/плитки (10.121): загруженный файл — только значок «ноты» 40 px + ✕, имя файла в тултипе и aria-label */
  iconOnly?: boolean
  label: string; packId: string; paths: string[]; max: number
  accept?: string; onChange: (paths: string[]) => void
  /** идёт загрузка файла (true) / закончилась (false): редактор на это время запрещает перенос строк (10.103) */
  onBusy?: (busy: boolean) => void
}) {
  // Телефонный «проводник» игнорирует accept и даёт выбрать что угодно.
  // Поэтому проверяем расширение сами: молча принять видео вместо аудио —
  // значит получить тишину на игре и разбираться уже при гостях.
  const KIND: Record<string, { ext: RegExp; what: string }> = {
    'audio/*': { ext: /\.(mp3|wav|m4a|aac|ogg|opus|flac)$/i, what: 'аудио' },
    'image/*': { ext: /\.(png|jpe?g|webp|gif|avif)$/i, what: 'картинка' },
  }
  const [badFile, setBadFile] = useState<string | null>(null)
  // свежий список для ссылки, добавленной после сетевой проверки: за время
  // проверки в слот мог догрузиться файл — замыкание на старый `paths`
  // затёрло бы его (ревью 9.81)
  const pathsRef = useRef(paths)
  pathsRef.current = paths
  const [busy, setBusy] = useState(false)
  const [checkingLink, setCheckingLink] = useState(false)
  const working = busy || checkingLink
  const [err, setErr] = useState('')
  // сообщаем редактору о загрузке; закрытие слота посреди загрузки тоже считается её концом
  const busyRef = useRef(false)
  const onBusyRef = useRef(onBusy)
  onBusyRef.current = onBusy
  useEffect(() => {
    if (working !== busyRef.current) { busyRef.current = working; onBusyRef.current?.(working) }
  }, [working])
  useEffect(() => () => { if (busyRef.current) { busyRef.current = false; onBusyRef.current?.(false) } }, [])
  // Перетаскивание за «ручку» (порядок = порядок показа): тянем указателем (мышь и палец), ближайшая плитка — место вставки.
  // Ручка с touch-action: none, остальная плитка прокручивает страницу как обычно.
  const rowRef = useRef<HTMLDivElement | null>(null)
  const [drag, setDrag] = useState<{ from: number; over: number; dx: number; dy: number } | null>(null)
  const dragRef = useRef<{ from: number; over: number; x0: number; y0: number; rects: Rect[] } | null>(null)
  // места плиток замеряем ОДИН раз в начале тяги: тянущаяся плитка едет за пальцем (transform) и иначе сама была бы «ближайшей»
  const dragOver = (e: { clientX: number; clientY: number }) => {
    const d = dragRef.current
    const i = d ? nearestIndex(d.rects, e.clientX, e.clientY) : -1
    return i < 0 ? d?.from ?? 0 : i
  }
  const canSort = !iconOnly && paths.length > 1
  return (
    <div className={`media-slot${compact ? ' media-slot-compact' : ''}${iconOnly ? ' media-slot-ico' : ''}`} style={compact ? undefined : { margin: '8px 0' }}>
      {!compact && <label className="ed-q-lbl">{label}</label>}
      <div className="media-slot-row ed-media-row" ref={rowRef}>
        {paths.length < max && (
          <div className="ed-media-add">
            <label className={`ed-ibtn${busy ? ' is-busy' : ''}`} title="Загрузить файл с устройства" data-tip={busy && iconOnly ? 'Загружаю…' : 'Загрузить файл с устройства'}>
              <EdIcon name="upload" />
              <span className="ed-sr">Загрузить файл</span>
              <input type="file" accept={accept} disabled={working} multiple={max > 1} className="ed-file-in"
                onChange={async e => {
                  const picked = Array.from(e.target.files ?? []).slice(0, max - paths.length)
                  if (picked.length === 0) return
                  // отсеиваем файлы не того типа: аудио-слот не должен принять видео
                  const rule = KIND[accept ?? '']
                  const files = rule ? picked.filter(f => rule.ext.test(f.name)) : picked
                  const rejected = picked.filter(f => !files.includes(f))
                  setBadFile(rejected.length
                    ? `Не подходит: ${rejected.map(f => f.name).join(', ')} — нужен ${rule.what}`
                    : null)
                  if (files.length === 0) { e.target.value = ''; return }
                  setBusy(true); setErr('')
                  const uploaded: string[] = []
                  try {
                    for (const f of files) uploaded.push(await uploadMedia(packId, f))
                  } catch (ex) {
                    setErr(ex instanceof Error ? ex.message : 'ошибка загрузки')
                  } finally {
                    // Уже загруженные файлы не пропадают при обрыве на следующем.
                    if (uploaded.length) onChange([...pathsRef.current, ...uploaded].slice(0, max))
                    setBusy(false)
                    e.target.value = ''
                  }
                }} />
            </label>
            <MediaLink uploading={busy} onChecking={setCheckingLink} onAdd={u => {
              if (pathsRef.current.length < max) onChange([...pathsRef.current, u])
            }} />
            {busy && <span className={`ed-media-busy${iconOnly ? ' ed-sr' : ''}`} role="status">загружаю…</span>}
          </div>
        )}
        {paths.map((p, i) => {
          const fname = (() => { const n = p.split('/').pop() ?? p; try { return decodeURIComponent(n) } catch { return n } })()
          const removeIt = () => {
            onChange(paths.filter((_, j) => j !== i))
            // Файл остаётся в хранилище: Supabase не отслеживает ссылки.
            // Предупреждаем сразу, иначе место утекает незаметно.
            setBadFile('Файл убран из вопроса, но остался в хранилище. '
              + 'Освободить место: «Проверить мусор» в шапке пакета.')
          }
          // строка трека: без имени файла — значок + ✕, имя в тултипе (10.121)
          if (iconOnly) return (
            <span key={i} className="media-chip media-chip-ico">
              <span className="ed-media-thumb ed-media-ico" role="img" tabIndex={0} data-tip={fname} aria-label={`Файл: ${fname}`}><EdIcon name="note" /></span>
              <button type="button" className="media-del ed-ibtn" title="Убрать файл" data-tip="Убрать файл" aria-label={`Убрать файл ${fname}`} onClick={removeIt}><EdIcon name="close" /></button>
            </span>
          )
          const dragging = drag?.from === i
          return (
          <span key={i} className={`media-chip${dragging ? ' is-dragging' : ''}${drag && !dragging && drag.over === i ? ' is-drop' : ''}`}
            style={dragging ? { transform: `translate(${drag.dx}px, ${drag.dy}px)` } : undefined}>
            {canSort && (
              <button type="button" className="media-grip" title="Перетащить, чтобы поменять порядок" data-tip="Перетащить (или стрелки ↑ ↓)"
                aria-label={`Файл ${i + 1} из ${paths.length}: перетащить, чтобы поменять порядок`}
                onPointerDown={e => {
                  if (e.button !== 0 && e.pointerType === 'mouse') return
                  e.preventDefault()
                  try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* без захвата тоже работает в пределах кнопки */ }
                  const chips = Array.from(rowRef.current?.querySelectorAll<HTMLElement>('.media-chip') ?? [])
                  dragRef.current = { from: i, over: i, x0: e.clientX, y0: e.clientY, rects: chips.map(c => c.getBoundingClientRect()) }
                  setDrag({ from: i, over: i, dx: 0, dy: 0 })
                }}
                onPointerMove={e => {
                  const d = dragRef.current
                  if (!d) return
                  d.over = dragOver(e)
                  setDrag({ from: d.from, over: d.over, dx: e.clientX - d.x0, dy: e.clientY - d.y0 })
                }}
                onPointerUp={e => {
                  const d = dragRef.current
                  if (!d) return
                  const to = dragOver(e)
                  dragRef.current = null; setDrag(null)
                  if (to !== d.from) onChange(moveItem(pathsRef.current, d.from, to))
                }}
                onPointerCancel={() => { dragRef.current = null; setDrag(null) }}
                onKeyDown={e => {
                  const step = e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : 0
                  if (!step) return
                  e.preventDefault()
                  const to = i + step
                  if (to >= 0 && to < paths.length) onChange(moveItem(paths, i, to))
                }}><EdIcon name="grip" /></button>
            )}
            <span className="ed-media-thumb">{/\.(mp3|wav)$/i.test(p) ? <EdIcon name="note" /> : /\.(mp4|webm)$/i.test(p) ? <EdIcon name="play" />
              : <img src={mediaUrl(p)} alt="" />}</span>
            <span className="media-name" title={p.split('/').pop()}>{p.split('/').pop()}</span>
            <button className="media-del ed-ibtn" title="Убрать из вопроса" aria-label="Убрать из вопроса" onClick={removeIt}><EdIcon name="close" /></button>
          </span>
          )
        })}
      </div>
      {err && <div style={{ color: '#f43f5e', fontSize: 12 }}>{err}</div>}
      {badFile && <div className="media-bad">{badFile}</div>}
    </div>
  )
}

/** Вставка ГОТОВОЙ ссылки вместо загрузки файла.
 *
 *  Нужна для медиа, которое лежит не в Supabase, а в самом репозитории:
 *  файлы из папки public/ раздаются GitHub Pages по обычному адресу и
 *  места в хранилище не занимают. Раньше вписать такой адрес было некуда —
 *  в слоте была только кнопка выбора файла с компьютера.
 *
 *  mediaUrl пропускает абсолютные ссылки без изменений, поэтому дальше по
 *  коду ничего менять не пришлось. */
function MediaLink({ onAdd, onChecking, uploading }: { uploading: boolean; onAdd: (url: string) => void; onChecking: (value: boolean) => void }) {
  const [open, setOpen] = useState(false)
  const [val, setVal] = useState('')
  const [checking, setChecking] = useState(false)
  const hint = useHint()
  const inputRef = useRef<HTMLInputElement | null>(null)
  // закрыли поле (✕) или ушли с вопроса, пока шла проверка — не добавляем
  const request = useRef(0)
  useEffect(() => () => { request.current++; onChecking(false) }, [onChecking])
  // 9.81: путь писать не надо — хватает имени файла из папки public/
  // (main.mp3), полный адрес достраивается сам (lib/media.ts)
  const url = normalizeMediaLink(val)
  if (!open) {
    return (
      <button type="button" disabled={uploading} className="ghost media-link-toggle ed-ibtn" title="Файл с сайта: имя из public/ или ссылка" data-tip="Файл с сайта: имя из public/ или ссылка"
        aria-label="Файл с сайта (имя или ссылка)" onClick={() => setOpen(true)}><EdIcon name="link" /></button>
    )
  }
  const add = async () => {
    if (!url) return hint.show('Впиши имя файла, например main.mp3', inputRef.current)
    if (checking || uploading) return
    const id = request.current + 1
    request.current = id
    setChecking(true)
    onChecking(true)
    try {
      // проверяем, что файл правда есть: опечатка в имени иначе всплыла бы
      // только на игре тишиной. Нет связи/не дали проверить — добавляем.
      const r = await fetch(url, { method: 'HEAD', cache: 'no-store' }).catch(() => null)
      if (request.current !== id) return
      if (r && r.status === 404) {
        const name = url.slice(url.lastIndexOf('/') + 1)
        let shown = name
        try { shown = decodeURIComponent(name) } catch { /* битый % — покажем как есть */ }
        return hint.show(`Файла ${shown} на сайте нет — проверь имя (и что файл уже задеплоен). `
          + 'Файл с компьютера — кнопкой выбора файла выше', inputRef.current)
      }
    } finally {
      if (request.current === id) { setChecking(false); onChecking(false) }
    }
    if (request.current !== id) return
    onAdd(url); setVal(''); setOpen(false)
  }
  return (
    <div className="media-link ed-media-link">
      <div className="ed-media-link-row">
        <input ref={inputRef} disabled={checking || uploading} value={val} placeholder="main.mp3"
          style={{ flex: '1 1 auto', minWidth: 0, fontSize: 12 }}
          onKeyDown={e => { if (e.key === 'Enter') void add() }}
          onChange={e => setVal(e.target.value)} />
        <button className="ed-ibtn ed-ibtn-txt" disabled={checking || uploading} onClick={() => void add()}>{checking ? 'проверяю…' : 'Добавить'}</button>
        <button className="ghost ed-ibtn" aria-label="Закрыть" onClick={() => { request.current++; setChecking(false); onChecking(false); setVal(''); setOpen(false) }}><EdIcon name="close" /></button>
      </div>
      {url && <div className="ed-hint" style={{ wordBreak: 'break-all' }}>будет: {url}</div>}
      <Hint text={hint.text} />
    </div>
  )
}





/** Быстрая проверка перед сохранением: что не заполнено. */
function questionErrors(q: Question): string[] {
  const errs: string[] = []
  const a = q.answer
  const hasMedia = (q.media.question ?? []).length > 0
  // у «Скрэмбла» вопрос — сама фраза на плитках, подсказка-текст необязательна
  if (!q.question_text.trim() && !hasMedia && a.mode !== 'anagram') errs.push('текст вопроса (или медиа)')
  switch (a.mode) {
    case 'free_text': if (!a.correct.trim()) errs.push('правильный ответ'); break
    case 'choice':
      if (a.choices.length < 2) errs.push('минимум 2 варианта')
      if (!a.correct_choice) errs.push('верный вариант')
      break
    case 'order': if (a.correct_order.length !== a.choices.length) errs.push('полный правильный порядок'); break
    case 'match': {
      if (a.correct_pairs.length !== a.left.length) errs.push('все пары сопоставления')
      const mImgs = (q.media.question ?? []).filter(isPackPicture)
      if (mImgs.length > 0 && mImgs.length !== a.left.length)
        errs.push(`число пар под картинки (картинок ${mImgs.length}, пар ${a.left.length})`)
      break
    }
    case 'crossword_word': if (!a.word.trim()) errs.push('слово кроссворда'); break
    case 'none': if (!a.display.trim()) errs.push('текст правильного ответа'); break
    case 'anagram': {
      const letters = anagramTemplate(a.phrase).letters
      if (letters.length < 3) errs.push('фраза-ответ (минимум 3 буквы)')
      else if (!anagramOrderValid(a.order, letters)) errs.push('перемешивание (нажми «Перемешать заново»)')
      break
    }
  }
  return errs
}

/** Размер картинки НА ЭКРАНЕ. Осознанно НЕ трогает файл: пережатие
 *  необратимо и портит качество, а тут задача — как крупно картинка
 *  выводится проектором. Значение живёт в media.scale (проценты) и в любой
 *  момент возвращается к 100. Диапазон ограничен 50…130: за этими краями
 *  картинка либо нечитаема, либо начинает наезжать на текст и кнопки. */
function MediaScale({ value, onChange }: {
  value: number | undefined; onChange: (v: number | undefined) => void
}) {
  const on = value != null && value !== 100
  return (
    <div className="ed-field">
      <label className="ed-check" style={{ display: 'block', margin: '4px 0' }}>
        <input type="checkbox" checked={on}
          onChange={e => onChange(e.target.checked ? 80 : undefined)} />
        {' '}задать размер картинки на экране
      </label>
      {on && (
        <div className="ed-scale">
          <input type="range" min={50} max={100} step={5} value={value ?? 100}
            onChange={e => onChange(Number(e.target.value))} />
          <b>{value}%</b>
          <button type="button" className="ghost" onClick={() => onChange(undefined)}>сброс</button>
        </div>
      )}
      <div className="ed-hint">
        Меняется только вывод на проекторе. Файл остаётся как есть — качество не теряется.
      </div>
    </div>
  )
}
