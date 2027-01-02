// ═══ «Дуэль мелодий» в редакторе: настройки раунда и список треков (10.130, HANDOFF §3hd, этап 6) ═══
// Один трек = один вопрос раунда (`pack_questions`): тема — `question_text`, звук — `media.question[0]`, верный ответ — `answer.correct`,
// «принимаем также» — `answer.accept`. Строка трека — те же правила, что у «Угадай мелодии» (§3gz): значок файла 40 px + ✕ вместо имени, ответ —
// главное поле строки. Правка текста уходит на сервер по уходу из поля (Enter/потеря фокуса), файл — сразу, как у остальных механик.
// Границы настроек и проверки — `lib/duelEditor.ts` (чистая логика); здесь только разметка и запись.
import { useEffect, useRef, useState } from 'react'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { Question } from '../../types/quiz'
import { createQuestion, deleteQuestion, updateRound } from '../../lib/editorApi'
import { DUEL_LIMITS, duelCorrectAnswer, duelSettingsView, duelTrackProblems, duelTracksNote, fitDuelSetting, type DuelNumKey } from '../../lib/duelEditor'
import { duelBankCount, takeDuelFromBank } from '../../lib/duelPool'
import { moveQuestions } from '../../lib/moveRounds'
import { useTrackEdits } from './useTrackEdits'
import { EdIcon, Field, Group, IconBtn, InfoPop, Seg } from './EdUi'
import { MediaSlot } from './QuestionForm'
import { MelodyVariants } from './MelodyVariants'
import { NumField } from './NumField'
import { Hint, useHint } from '../../components/Hint'

/** Поле, которое пишет на сервер при уходе из него (Enter — тоже уход). Пока в фокусе — не перезаписывается значением из базы. */
export function CommitInput({ value, onSave, disabled, label, placeholder, className, testId }: {
  value: string; onSave: (v: string) => void; disabled?: boolean; label: string; placeholder?: string; className?: string; testId?: string
}) {
  const [v, setV] = useState(value)
  const focused = useRef(false)
  useEffect(() => { if (!focused.current) setV(value) }, [value])
  return <input value={v} disabled={disabled} aria-label={label} placeholder={placeholder} className={className} data-testid={testId}
    onFocus={() => { focused.current = true }}
    onChange={e => setV(e.target.value)}
    onBlur={() => { focused.current = false; if (v !== value) onSave(v); else setV(value) }}
    onKeyDown={e => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur() }} />
}

/** Числовая настройка с границами: вышло за границу — записывается ближайшее допустимое и подсказка ОБЪЯСНЯЕТ почему (не молчаливый зажим). */
function DuelNum({ k, value, label, help, helpTitle, suffix, locked, onSet, testId }: {
  k: DuelNumKey; value: number; label: string; help?: string; helpTitle?: string; suffix: string; locked: boolean
  onSet: (patch: Record<string, number>) => void; testId: string
}) {
  const hint = useHint(8000)
  const [nk, setNk] = useState(0)       // перемонтирование поля: введено «5», записано 20 — а значение в базе не изменилось, поле само бы не обновилось
  const box = useRef<HTMLDivElement>(null)
  return (
    <Field label={label} help={help} helpTitle={helpTitle}>
      <div ref={box} data-testid={testId}>
        <NumField key={nk} value={value} disabled={locked} suffix={suffix}
          onCommit={v => {
            const fit = fitDuelSetting(k, v)
            if (fit.note) { hint.show(fit.note, box.current?.querySelector('input')); setNk(n => n + 1) }
            if (fit.value !== value) onSet({ [k]: fit.value })
          }} />
      </div>
      <Hint text={hint.text} />
      <span className="ed-hintline">{DUEL_LIMITS[k].min}–{DUEL_LIMITS[k].max} {suffix}</span>
    </Field>
  )
}

export function DuelEditor({ pack, round, locked, onChanged, setOpen, onPreview }: {
  pack: LoadedPack; round: LoadedRound; locked: boolean; onChanged: () => void
  /** «Настройки» тулбара открыты */
  setOpen: boolean
  onPreview: (indexInRound: number) => void
}) {
  const cfg = duelSettingsView(round.settings)
  const roundRef = useRef(round); roundRef.current = round
  const setCfg = (patch: Record<string, unknown>) =>
    void updateRound(roundRef.current.id, { settings: { ...roundRef.current.settings, ...patch } as never }).then(onChanged)

  const tracks = round.questions.filter(q => !q.hidden)
  const [openVars, setOpenVars] = useState<Set<string>>(() => new Set())
  const [uploading, setUploading] = useState(0)
  const onBusy = (b: boolean) => setUploading(n => Math.max(0, n + (b ? 1 : -1)))
  const busy = useRef(false)
  const dragRef = useRef<number | null>(null)
  const [dropAt, setDropAt] = useState<number | null>(null)
  const canMove = !locked && uploading === 0

  const addTrack = async () => {
    if (busy.current) return
    busy.current = true
    try { await createQuestion(roundRef.current.id, 'free_text'); setError(''); onChanged() }
    catch { setError('Не удалось подтвердить создание трека. Проверьте список.'); onChanged() }
    finally { busy.current = false }
  }

  const { patchQ, error, setError } = useTrackEdits(round.pack_id, onChanged)
  const setCorrect = (q: Question, v: string) => patchQ(q, base => ({ answer: duelCorrectAnswer(base.answer, v) }))
  const setAccept = (q: Question, next: string[]) => patchQ(q, base => {
    const a = base.answer.mode === 'free_text' ? base.answer : { mode: 'free_text' as const, correct: '', display: '' }
    const { accept: _drop, ...rest } = a; void _drop
    return { answer: (next.length ? { ...rest, accept: next } : rest) as Question['answer'] }
  })
  const move = async (from: number, to: number) => {
    if (!canMove || busy.current || from === to || from < 0 || to < 0 || from >= tracks.length || to >= tracks.length) return
    busy.current = true
    try {
      setError('')
      await moveQuestions(round.id, tracks, from, to)
    } catch {
      setError('Не удалось подтвердить порядок треков. Проверьте список.')
    } finally { busy.current = false; onChanged() }
  }
  const remove = async (q: Question, i: number) => {
    if (!confirm(`Удалить трек ${i + 1} безвозвратно?`)) return
    try { await deleteQuestion(q.id, round.id); setError(''); onChanged() }
    catch { setError('Не удалось подтвердить удаление трека.') }
  }

  const bad = tracks.filter(q => duelTrackProblems(q).length > 0).length
  const note = duelTracksNote(tracks.length, cfg.circles)

  return (
    <>
      <section className="ed-card ed-melset" hidden={!setOpen}>
        <div className="ed-ch"><h4>Дуэль мелодий: торг и ответ</h4>
          <InfoPop title="Как играется дуэль"><p>Играют парами (три команды — втроём по кругу). Объявляется тема мелодии, команды торгуются: сколько секунд отрывка им нужно.
            Каждая следующая ставка строго меньше, «Пас» — выход из торга. Играет назвавшая меньше секунд: одна попытка, ответ вводят на телефоне.</p>
            <p>Не угадала — вторая слушает отрывок с той же точки (секунды — «вторая слушает») и тоже отвечает один раз. Очки: первая верно — 2, вторая — 1,
            неверный ничего не отнимает; ставка очки не меняет. Неугаданные треки возвращаются в банк «ДУЭЛЬ МЕЛОДИЙ».</p></InfoPop></div>
        <div className="ed-setgrid ed-setgrid-round">
          <Group title="Торг">
            <Field label="Как торгуются" wide help="«Вслух» — команды называют секунды, ведущий вводит их на пульте (по умолчанию). «С телефонов» — ставку делает сама команда по очереди; в игре это можно переключить на стадии темы." helpTitle="Режим торга">
              <Seg label="Как торгуются" value={cfg.bidMode} disabled={locked}
                options={[{ v: 'voice', label: 'Вслух' }, { v: 'phones', label: 'С телефонов' }]}
                onChange={v => setCfg({ bidMode: v })} />
            </Field>
            <DuelNum k="maxBidSec" label="Торг до, сек" help="Ставки — целые секунды от 1 до этого числа; каждая следующая строго меньше." helpTitle="Верхняя граница торга"
              suffix="сек" value={cfg.maxBidSec} locked={locked} onSet={setCfg} testId="ed-duel-maxbid" />
            <DuelNum k="secondListenSec" label="Вторая слушает, сек" help="Сколько секунд слушает вторая команда, если первая не угадала (с той же точки трека)." helpTitle="Отрывок второй команде"
              suffix="сек" value={cfg.secondListenSec} locked={locked} onSet={setCfg} testId="ed-duel-second" />
          </Group>
          <Group title="Ответ и круги">
            <DuelNum k="answerSec" label="Время на ответ, сек" help="Минимум 20 секунд: ответ набирают на телефоне. Меньшее число сохранить нельзя — поле объяснит, почему." helpTitle="Время на ответ"
              suffix="сек" value={cfg.answerSec} locked={locked} onSet={setCfg} testId="ed-duel-answersec" />
            <DuelNum k="circles" label="Кругов" help="Круг — каждая пара (тройка) играет один трек. Второй круг и дальше собираются по очкам раунда. Нужно столько треков, сколько матчей в кругах." helpTitle="Число кругов"
              suffix="кр." value={cfg.circles} locked={locked} onSet={setCfg} testId="ed-duel-circles" />
          </Group>
          <Group title="Автопроверка ответов">
            <Field plain wide help={<>Ответы приходят с телефонов, проверяет сама игра: регистр, «ё», порядок слов, опечатки в длинных словах и латиница/кириллица не мешают.
              Точное совпадение засчитывается сразу, сомнительное ведущий решает одной кнопкой. «Принимаем также» — у каждого трека кнопкой с плюсом. На бумаге не работает.
              В новых раундах дуэли галочка включена по умолчанию (рекомендация); у уже созданных — как было.</>} helpTitle="Автопроверка"
              label={<label className="ed-chk"><input type="checkbox" checked={cfg.autoJudge} disabled={locked} data-testid="ed-duel-autojudge"
                onChange={e => setCfg({ autoJudge: e.target.checked })} /><span>Автопроверка ответов с телефонов</span></label>} />
            {cfg.autoJudge && (
              <Field label="Засчитывать часть ответа" wide help="Если ответ трека — «Исполнитель — Песня»: «целиком» — нужны обе части, одна часть уходит ведущему как сомнительная; «любую часть» — достаточно исполнителя или названия." helpTitle="Часть ответа">
                <select value={cfg.judgeParts} disabled={locked} aria-label="Засчитывать часть ответа" data-testid="ed-duel-judgeparts"
                  onChange={e => setCfg({ judgeParts: e.target.value })}>
                  <option value="all">Только целиком</option>
                  <option value="any">Любую часть</option>
                </select></Field>)}
          </Group>
        </div>
      </section>

      <section className="ed-card ed-themes-card">
        {error && <div role="alert">{error}</div>}
        <div className="ed-ch"><h4>Треки</h4>
          <span className="ed-cnt" title="Треков в раунде">{tracks.length}</span>
          <InfoPop title="Трек дуэли">Тема объявляется залу до торга (название темы, не ответ). Загружай трек ПОЛНЫМ: отрывок берётся со случайной «звучащей» секунды.
            Верный ответ можно дополнить вариантами — кнопка с плюсом.</InfoPop>
          <span className="ed-sp" />
          {!locked && <button type="button" className="ed-btn" data-add-track onClick={() => void addTrack()}>
            <EdIcon name="plus" /><span>Трек</span></button>}
        </div>
        {(note || bad > 0) && <div className="ed-hintline ed-duel-note" role="status">
          {bad > 0 && <span>Не хватает данных у треков: {bad} (тема, файл или ответ). </span>}{note && <span>{note}.</span>}</div>}
        <div className="ed-themes">
          <div className="ed-tcard">
            <div className="ed-tracks">
              {tracks.length === 0 && <div className="ed-hintline">Пока нет треков — нажмите «Трек» и заполните тему, файл и ответ.</div>}
              {tracks.map((q, i) => {
                const a = q.answer.mode === 'free_text' ? q.answer : null
                const vkey = q.id
                const accept = a?.accept ?? []
                return (
                  <div key={q.id} data-question-id={q.id} tabIndex={-1} className="ed-trwrap" data-testid={`ed-duel-row-${i}`}>
                    <div className={`ed-trow ed-trow-m ed-trow-duel${dropAt === i ? ' drop' : ''}`}
                      onDragOver={e => { if (dragRef.current !== null && canMove) { e.preventDefault(); setDropAt(i) } }}
                      onDrop={e => { e.preventDefault(); const f = dragRef.current; dragRef.current = null; setDropAt(null); if (f !== null) void move(f, i) }}>
                      <span className="ed-drag ed-grip hide-m" draggable={canMove} title="Перетащить трек" aria-label="Перетащить трек"
                        onDragStart={e => { dragRef.current = i; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)) }}
                        onDragEnd={() => { dragRef.current = null; setDropAt(null) }}>⠿</span>
                      <span className="ed-no">{i + 1}</span>
                      <MediaSlot label="" packId={pack.id} accept="audio/*" max={1} onBusy={onBusy} compact iconOnly
                        paths={q.media.question?.[0] ? [q.media.question[0]] : []}
                        onChange={paths => patchQ(q, base => ({ media: { ...base.media, question: paths } }))} />
                      <CommitInput className="ed-duel-topic" value={q.question_text} disabled={locked} placeholder="тема мелодии" label={`Тема, трек ${i + 1}`}
                        testId={`ed-duel-topic-${i}`} onSave={v => patchQ(q, { question_text: v })} />
                      <CommitInput className="ed-ans" value={a?.correct ?? ''} disabled={locked} placeholder="правильный ответ" label={`Правильный ответ, трек ${i + 1}`}
                        testId={`ed-duel-answer-${i}`} onSave={v => setCorrect(q, v)} />
                      <span className="mel-track-ops ed-rowacts">
                        <button type="button" className={`ico ed-ib ed-vbtn${openVars.has(vkey) ? ' on' : ''}${accept.length ? ' has-n' : ''}`}
                          aria-label={`Варианты ответа: ${accept.length}`} aria-expanded={openVars.has(vkey)} data-tip={`Варианты ответа (${accept.length})`}
                          data-testid={`ed-duel-vbtn-${i}`}
                          onClick={() => setOpenVars(o => { const n = new Set(o); if (n.has(vkey)) n.delete(vkey); else n.add(vkey); return n })}>
                          <EdIcon name="variants" size={18} />{accept.length > 0 && <i className="ed-ib-n">{accept.length}</i>}</button>
                        <IconBtn icon="eye" label="Предпросмотр" className="hide-m" onClick={() => onPreview(round.questions.indexOf(q))} />
                        <IconBtn icon="up" label="Трек выше" disabled={!canMove || i === 0} onClick={() => void move(i, i - 1)} />
                        <IconBtn icon="down" label="Трек ниже" disabled={!canMove || i === tracks.length - 1} onClick={() => void move(i, i + 1)} />
                        <IconBtn icon="trash" danger label="Удалить трек" disabled={locked} onClick={() => void remove(q, i)} />
                      </span>
                    </div>
                    {openVars.has(vkey) && (
                      <MelodyVariants trackNo={i + 1} correct={a?.correct ?? ''} accept={accept} parts={cfg.judgeParts} locked={locked}
                        onAccept={next => setAccept(q, next)} />)}
                  </div>
                )
              })}
            </div>
            {!locked && <div className="ed-addt"><button type="button" className="ed-addb" onClick={() => void addTrack()}><EdIcon name="plus" /><span>трек</span></button>
              <span className="ed-drophint hide-m">порядок — перетаскиванием или стрелками</span></div>}
          </div>
        </div>
        {pack.status !== 'bank' && <DuelPoolCard roundId={round.id} locked={locked} onChanged={onChanged} />}
      </section>
    </>
  )
}

/** Банк дуэли: неугаданные треки возвращает сам проектор/пульт в конце раунда, здесь их можно забрать одной кнопкой (переезд, без дублей). */
function DuelPoolCard({ roundId, locked, onChanged }: { roundId: string; locked: boolean; onChanged: () => void }) {
  const [inBank, setInBank] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const hint = useHint()
  useEffect(() => {
    let alive = true
    void duelBankCount().then(n => { if (alive) setInBank(n) }).catch(() => { if (alive) setInBank(null) })
    return () => { alive = false }
  }, [roundId])
  const take = async () => {
    if (locked) return hint.show('Пакет закрыт для правок — треки не перенести')
    if (busy) return
    setBusy(true); setMsg('')
    try {
      const n = await takeDuelFromBank(roundId)
      setMsg(n ? `Забрано из банка: ${n}` : 'В банке дуэли нет новых треков')
      setInBank(await duelBankCount().catch(() => null))
      onChanged()
    } catch (e) { setMsg(`Не получилось: ${e instanceof Error ? e.message : String(e)}`) }
    finally { setBusy(false) }
  }
  return (
    <div className="ed-blitz-pool">
      <div className="ed-blitz-pool-head">Банк дуэли{inBank != null && <b> · ждут {inBank}</b>}</div>
      <div className="ed-hint">Неугаданные треки дуэли переезжают из квиза в квиз: в конце раунда они сами возвращаются в банк, а сюда их можно забрать одной кнопкой.
        Повторно одно и то же не задвоится.</div>
      <div className="ed-addrow">
        <button onClick={() => void take()} disabled={busy}>📥 Забрать все из банка дуэли</button>
        <Hint text={hint.text} />
      </div>
      {msg && <div className="ed-blitz-pool-msg">{msg}</div>}
    </div>
  )
}
