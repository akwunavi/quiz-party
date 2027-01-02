// ═══ «Лабиринт» в редакторе: настройки раунда и список треков (10.139, HANDOFF §3he, этап 6) ═══
// Один трек = один вопрос раунда (`pack_questions`): звук — `media.question[0]`, верный ответ — `answer.correct`, «принимаем также» —
// `answer.accept`. ТЕМЫ нет: залу ничего объявлять не надо, трек выпадает жребием. Строка трека — те же правила, что у «Угадай мелодии»
// и дуэли (§3gz): значок файла 40 px + ✕ вместо имени, ответ — главное поле строки. Правка текста уходит на сервер по уходу из поля,
// файл — сразу. Границы настроек и проверки — `lib/mazeEditor.ts` (чистая логика); здесь только разметка и запись.
import { useEffect, useRef, useState } from 'react'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import type { Question } from '../../types/quiz'
import { createQuestion, deleteQuestion, updateRound } from '../../lib/editorApi'
import {
  MAZE_EDIT_LIMITS, MAZE_TEAMS_HINT, fitMazeSetting, mazeCorrectAnswer, mazeEditorDefs, mazeSettingsPatch, mazeSettingsView,
  mazeTrackProblems, mazeTracksNeed, mazeTracksNote, type MazeNumKey,
} from '../../lib/mazeEditor'
import { mazeBankCount, takeMazeFromBank } from '../../lib/mazePool'
import { moveQuestions } from '../../lib/moveRounds'
import { useTrackEdits } from './useTrackEdits'
import { EdIcon, Field, Group, IconBtn, InfoPop, Seg } from './EdUi'
import { MediaSlot } from './QuestionForm'
import { MelodyVariants } from './MelodyVariants'
import { CommitInput } from './DuelEditor'
import { NumField } from './NumField'
import { Hint, useHint } from '../../components/Hint'

/** Числовая настройка с границами: вышло за границу — записывается ближайшее допустимое и подсказка ОБЪЯСНЯЕТ почему (не молчаливый зажим). */
function MazeNum({ k, cfg, label, help, helpTitle, suffix, locked, onSet, testId }: {
  k: MazeNumKey; cfg: ReturnType<typeof mazeSettingsView>; label: string; help?: string; helpTitle?: string; suffix: string; locked: boolean
  onSet: (patch: Record<string, unknown>) => void; testId: string
}) {
  const def = mazeEditorDefs(cfg).find(d => d.key === k)!
  const lim = MAZE_EDIT_LIMITS[k]
  const hint = useHint(8000)
  const [nk, setNk] = useState(0)       // перемонтирование поля: введено «5», записано 10 — а значение в базе не изменилось, поле само бы не обновилось
  const box = useRef<HTMLDivElement>(null)
  return (
    <Field label={label} help={help} helpTitle={helpTitle}>
      <div ref={box} data-testid={testId}>
        <NumField key={nk} value={def.value} disabled={locked} suffix={suffix} step={lim.step}
          onCommit={v => {
            const fit = fitMazeSetting(k, v, cfg)
            if (fit.note) { hint.show(fit.note, box.current?.querySelector('input')); setNk(n => n + 1) }
            if (fit.value !== def.value) onSet(mazeSettingsPatch(k, fit.value, cfg))
          }} />
      </div>
      <Hint text={hint.text} />
      <span className="ed-hintline">{String(lim.min).replace('.', ',')}–{String(lim.max).replace('.', ',')} {suffix}</span>
    </Field>
  )
}

export function MazeEditor({ pack, round, locked, onChanged, setOpen, onPreview }: {
  pack: LoadedPack; round: LoadedRound; locked: boolean; onChanged: () => void
  /** «Настройки» тулбара открыты */
  setOpen: boolean
  onPreview: (indexInRound: number) => void
}) {
  const cfg = mazeSettingsView(round.settings)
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
  const setCorrect = (q: Question, v: string) => patchQ(q, base => ({ answer: mazeCorrectAnswer(base.answer, v) }))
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

  const bad = tracks.filter(q => mazeTrackProblems(q).length > 0).length
  const note = mazeTracksNote(tracks.length, cfg.pathLen)
  const need = mazeTracksNeed(MAZE_TEAMS_HINT, cfg.pathLen)

  return (
    <>
      <section className="ed-card ed-melset" hidden={!setOpen}>
        <div className="ed-ch"><h4>Лабиринт: путь, ход и очки</h4>
          <InfoPop title="Как играется лабиринт"><p>У каждой команды свой лабиринт, скрытый туманом; сложность у всех одинаковая. На каждой развилке — две-три дороги с цифрами.
            Команда выбирает цифру (вслух ведущему или с телефона), потом пауза и мелодия: отрывок звучит несколько секунд, ответ набирают на телефоне.</p>
            <p>Верно — дорога открывается: вперёд — шаг вперёд, тупик — ход сгорает (за верный ответ очки всё равно идут). Неверно — дорога не открывается, мелодия может выпасть снова.
            Ходят по кругу; кто вышел первым — остальные доигрывают круг. Неугаданные треки возвращаются в банк «ЛАБИРИНТ».</p></InfoPop></div>
        <div className="ed-setgrid ed-setgrid-round">
          <Group title="Путь">
            <MazeNum k="pathLen" cfg={cfg} label="Мелодий на пути" suffix="шт." locked={locked} onSet={setCfg} testId="ed-maze-pathlen" helpTitle="Длина пути"
              help="Сколько развилок (и мелодий) нужно пройти до выхода. Меняется и на пульте посреди игры. На экране зала это число не показывается." />
            <MazeNum k="previewSec" cfg={cfg} label="Показ карты, сек" suffix="сек" locked={locked} onSet={setCfg} testId="ed-maze-preview" helpTitle="Показ карты"
              help="Перед первым ходом каждой команды её лабиринт целиком показывается на весь экран. 0 — без показа." />
          </Group>
          <Group title="Ход">
            <Field label="Выбор дороги" wide help="«Вслух» — команда называет цифру, ведущий нажимает её на пульте (по умолчанию). «С телефона» — цифру выбирает сама команда; в игре это можно переключить." helpTitle="Выбор дороги">
              <Seg label="Выбор дороги" value={cfg.chooseMode} disabled={locked}
                options={[{ v: 'voice', label: 'Вслух' }, { v: 'phones', label: 'С телефона' }]}
                onChange={v => setCfg({ chooseMode: v })} />
            </Field>
            <MazeNum k="pauseSec" cfg={cfg} label="Пауза перед треком, сек" suffix="сек" locked={locked} onSet={setCfg} testId="ed-maze-pause" helpTitle="Пауза"
              help="Сколько секунд проходит между выбором дороги и началом мелодии." />
            <MazeNum k="listenMin" cfg={cfg} label="Отрывок от, сек" suffix="сек" locked={locked} onSet={setCfg} testId="ed-maze-listenmin" helpTitle="Длина отрывка"
              help="Отрывок звучит случайное число секунд от «от» до «до» (со «звучащей» точки трека); поле ответа открыто уже во время отрывка." />
            <MazeNum k="listenMax" cfg={cfg} label="Отрывок до, сек" suffix="сек" locked={locked} onSet={setCfg} testId="ed-maze-listenmax" helpTitle="Длина отрывка"
              help="Верхняя граница длины отрывка. Не меньше нижней." />
            <MazeNum k="answerSec" cfg={cfg} label="Время на ответ, сек" suffix="сек" locked={locked} onSet={setCfg} testId="ed-maze-answersec" helpTitle="Время на ответ"
              help="Секунды на ответ ПОСЛЕ конца отрывка. От 10 до 60: ответ набирают на телефоне, меньше не успеть." />
          </Group>
          <Group title="Очки">
            <MazeNum k="perCorrect" cfg={cfg} label="За верный ответ" suffix="оч." locked={locked} onSet={setCfg} testId="ed-maze-percorrect" helpTitle="За верный ответ"
              help="Очки за каждый верный ответ на пути (тупики тоже считаются). Шаг 0,5." />
            <MazeNum k="place1" cfg={cfg} label="За 1 место" suffix="оч." locked={locked} onSet={setCfg} testId="ed-maze-place1" helpTitle="Очки за места"
              help="Вышедшие считаются по числу ходов (меньше — выше), при равенстве раньше по очереди; не вышедшие — по пройденным развилкам." />
            <MazeNum k="place2" cfg={cfg} label="За 2 место" suffix="оч." locked={locked} onSet={setCfg} testId="ed-maze-place2" helpTitle="Очки за места" />
            <MazeNum k="place3" cfg={cfg} label="За 3 место" suffix="оч." locked={locked} onSet={setCfg} testId="ed-maze-place3" helpTitle="Очки за места" />
          </Group>
          <Group title="Автопроверка ответов">
            <Field plain wide help={<>Ответы приходят с телефонов, проверяет сама игра: регистр, «ё», порядок слов, опечатки в длинных словах и латиница/кириллица не мешают.
              Точное совпадение засчитывается сразу, сомнительное ведущий решает одной кнопкой. «Принимаем также» — у каждого трека кнопкой с плюсом. На бумаге не работает.
              В новых раундах лабиринта галочка включена по умолчанию (рекомендация); у уже созданных — как было.</>} helpTitle="Автопроверка"
              label={<label className="ed-chk"><input type="checkbox" checked={cfg.autoJudge} disabled={locked} data-testid="ed-maze-autojudge"
                onChange={e => setCfg({ autoJudge: e.target.checked })} /><span>Автопроверка ответов с телефонов</span></label>} />
            {cfg.autoJudge && (
              <Field label="Засчитывать часть ответа" wide help="Если ответ трека — «Исполнитель — Песня»: «целиком» — нужны обе части, одна часть уходит ведущему как сомнительная; «любую часть» — достаточно исполнителя или названия." helpTitle="Часть ответа">
                <select value={cfg.judgeParts} disabled={locked} aria-label="Засчитывать часть ответа" data-testid="ed-maze-judgeparts"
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
          <InfoPop title="Трек лабиринта">Темы у трека нет: мелодия выпадает жребием из всех треков раунда. Загружай трек ПОЛНЫМ: отрывок берётся со случайной «звучащей» секунды.
            Верный ответ можно дополнить вариантами — кнопка с плюсом. Нужно примерно {MAZE_TEAMS_HINT} команды × {cfg.pathLen} мелодий × 1,75 = {need.avg} треков, лучше {need.rec}: неверно названные возвращаются в игру.</InfoPop>
          <span className="ed-sp" />
          {!locked && <button type="button" className="ed-btn" data-add-track onClick={() => void addTrack()}>
            <EdIcon name="plus" /><span>Трек</span></button>}
        </div>
        {(note || bad > 0) && <div className="ed-hintline ed-duel-note" role="status" data-testid="ed-maze-note">
          {bad > 0 && <span>Не хватает данных у треков: {bad} (файл или ответ). </span>}{note && <span>{note}.</span>}</div>}
        <div className="ed-themes">
          <div className="ed-tcard">
            <div className="ed-tracks">
              {tracks.length === 0 && <div className="ed-hintline">Пока нет треков — нажмите «Трек», загрузите файл и впишите верный ответ.</div>}
              {tracks.map((q, i) => {
                const a = q.answer.mode === 'free_text' ? q.answer : null
                const vkey = q.id
                const accept = a?.accept ?? []
                return (
                  <div key={q.id} data-question-id={q.id} tabIndex={-1} className="ed-trwrap" data-testid={`ed-maze-row-${i}`}>
                    <div className={`ed-trow ed-trow-m ed-trow-maze${dropAt === i ? ' drop' : ''}`}
                      onDragOver={e => { if (dragRef.current !== null && canMove) { e.preventDefault(); setDropAt(i) } }}
                      onDrop={e => { e.preventDefault(); const f = dragRef.current; dragRef.current = null; setDropAt(null); if (f !== null) void move(f, i) }}>
                      <span className="ed-drag ed-grip hide-m" draggable={canMove} title="Перетащить трек" aria-label="Перетащить трек"
                        onDragStart={e => { dragRef.current = i; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)) }}
                        onDragEnd={() => { dragRef.current = null; setDropAt(null) }}>⠿</span>
                      <span className="ed-no">{i + 1}</span>
                      <MediaSlot label="" packId={pack.id} accept="audio/*" max={1} onBusy={onBusy} compact iconOnly
                        paths={q.media.question?.[0] ? [q.media.question[0]] : []}
                        onChange={paths => patchQ(q, base => ({ media: { ...base.media, question: paths } }))} />
                      <CommitInput className="ed-ans" value={a?.correct ?? ''} disabled={locked} placeholder="правильный ответ" label={`Правильный ответ, трек ${i + 1}`}
                        testId={`ed-maze-answer-${i}`} onSave={v => setCorrect(q, v)} />
                      <span className="mel-track-ops ed-rowacts">
                        <button type="button" className={`ico ed-ib ed-vbtn${openVars.has(vkey) ? ' on' : ''}${accept.length ? ' has-n' : ''}`}
                          aria-label={`Варианты ответа: ${accept.length}`} aria-expanded={openVars.has(vkey)} data-tip={`Варианты ответа (${accept.length})`}
                          data-testid={`ed-maze-vbtn-${i}`}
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
        {pack.status !== 'bank' && <MazePoolCard roundId={round.id} locked={locked} onChanged={onChanged} />}
      </section>
    </>
  )
}

/** Банк лабиринта: неугаданные треки возвращает сам проектор/пульт в конце раунда, здесь их можно забрать одной кнопкой (переезд, без дублей). */
function MazePoolCard({ roundId, locked, onChanged }: { roundId: string; locked: boolean; onChanged: () => void }) {
  const [inBank, setInBank] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const hint = useHint()
  useEffect(() => {
    let alive = true
    void mazeBankCount().then(n => { if (alive) setInBank(n) }).catch(() => { if (alive) setInBank(null) })
    return () => { alive = false }
  }, [roundId])
  const take = async () => {
    if (locked) return hint.show('Пакет закрыт для правок — треки не перенести')
    if (busy) return
    setBusy(true); setMsg('')
    try {
      const n = await takeMazeFromBank(roundId)
      setMsg(n ? `Забрано из банка: ${n}` : 'В банке лабиринта нет новых треков')
      setInBank(await mazeBankCount().catch(() => null))
      onChanged()
    } catch (e) { setMsg(`Не получилось: ${e instanceof Error ? e.message : String(e)}`) }
    finally { setBusy(false) }
  }
  return (
    <div className="ed-blitz-pool">
      <div className="ed-blitz-pool-head">Банк лабиринта{inBank != null && <b> · ждут {inBank}</b>}</div>
      <div className="ed-hint">Неугаданные треки лабиринта переезжают из квиза в квиз: в конце раунда они сами возвращаются в банк, а сюда их можно забрать одной кнопкой.
        Повторно одно и то же не задвоится.</div>
      <div className="ed-addrow">
        <button onClick={() => void take()} disabled={busy}>📥 Забрать все из банка лабиринта</button>
        <Hint text={hint.text} />
      </div>
      {msg && <div className="ed-blitz-pool-msg">{msg}</div>}
    </div>
  )
}
