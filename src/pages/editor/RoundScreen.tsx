import { wagerSeconds } from '../../lib/wager'
import {SpyEditor} from './SpyEditor'
import { canEditPack, whyReadOnly } from '../../lib/packRights'
import { useCallback, useEffect, useRef, useState, type MutableRefObject } from 'react'
import type { LoadedPack, LoadedRound } from '../../lib/packLoader'
import { metaLine } from '../../lib/packLoader'
import { MELODY_VOID_RULE, MELODY_TOP_RULE_AUTO, melodyTopRuleText, rulesMentionTop, rulesMentionVoid } from '../../lib/melodyAuction'
import { generateRoundRules, mergeRules, moveRule } from '../../lib/roundRules'
import { updateRound, createQuestion, hideQuestion, deleteQuestion, defaultModeFor, deleteRound } from '../../lib/editorApi'
import { EdIcon, EdToolbar, Chip, IconBtn, Field, Group, InfoPop } from './EdUi'
import { supabase } from '../../lib/supabase'
import { generateCrossword, type CrosswordInput } from '../../lib/crossword'
import { QuestionForm } from './QuestionForm'
import { QuestionPreview } from './QuestionPreview'
import { MECH_SHORT } from './editorLabels'
import { RowMenu } from './RowMenu'
import type { EditorUser } from '../../lib/auth'
import { MediaSlot } from './QuestionForm'
import type { CrosswordGrid, JeopardyTheme, RaceSettings } from '../../types/quiz'
import { swapQuestions } from '../../lib/editorApi'
import { NumField } from './NumField'
import { moveTrack, nudgeTrack, moveTrackToTheme, swapTiles, nudgeTile, type Pos } from '../../lib/trackMove'
import { BankPicker } from './BankPicker'
import { returnUnplayedBlitz, takeBlitzFromBank, blitzBankCount, blitzPlayedCount } from '../../lib/blitzPool'
import { AiRoundReview } from './AiReview'
import { MelodyVariants } from './MelodyVariants'
import { DuelEditor } from './DuelEditor'
import { MazeEditor } from './MazeEditor'
import { duelSettingsView } from '../../lib/duelEditor'
import { mazeSettingsView } from '../../lib/mazeEditor'
import { estimateRoundMinutes } from '../../lib/duration'
import { useHint, Hint } from '../../components/Hint'
import { stakesSetProblem, stakeValuesOf, visibleQuestions, STAKES_PENALTY_RULE } from '../../lib/stakesPenalty'
import { dogNames, raceArenaId, DEFAULT_COURSE_SEC, COURSE_SEC_MIN, COURSE_SEC_MAX } from '../../lib/bulldog/config'

// ═══ Экран раунда: настройки механики + вопросы ═══

export function answerSnippet(q: { answer: { mode: string } }): string {
  const a = q.answer as Record<string, unknown>
  switch (a.mode) {
    case 'free_text': return String(a.correct ?? '').split('/')[0].trim()
    case 'choice': return String(a.correct_choice ?? '')
    case 'order': return String(a.correct_order ?? '')
    case 'match': return Array.isArray(a.correct_pairs) ? (a.correct_pairs as string[]).join(' ') : ''
    case 'crossword_word': return String(a.word ?? '')
    case 'anagram': return String(a.phrase ?? '').toUpperCase()
    default: return ''
  }
}

export function RoundScreen({ pack, roundIdx, initialQuestionId, user, loadError = false, detachedRound, onDraft, onBack, onChanged }: {
  initialQuestionId?: string
  loadError?: boolean; detachedRound?: boolean; onDraft?: (roundId: string | null) => void
  pack: LoadedPack; roundIdx: number; user: EditorUser
  onBack: () => void; onChanged: () => void
}) {
  const saved = pack.rounds[roundIdx]
  const initialIndex = initialQuestionId ? saved.questions.findIndex(q => q.id === initialQuestionId && !q.hidden) : -1
  const inlineTrack = ['melody_duel', 'maze', 'spy'].includes(saved.mechanic)
  const direct = initialIndex >= 0 && !inlineTrack && !['jeopardy', 'melody', 'race'].includes(saved.mechanic)
  const initialEdit = !loadError && canEditPack(user, pack)
  // Треки редактируются в самом списке. Раскрываем нужную строку при входе.
  useEffect(() => {
    if (!initialQuestionId || !inlineTrack) return
    const row = Array.from(document.querySelectorAll<HTMLElement>('.ed-round-page [data-question-id]'))
      .find(x => x.dataset.questionId === initialQuestionId)
    if (!row) return
    if (row instanceof HTMLDetailsElement) row.open = true
    row.focus({ preventScroll: true })
    row.scrollIntoView?.({ block: 'center' })
  }, [initialQuestionId, inlineTrack])
  const [raceDraft, setRaceDraft] = useState<RaceSettings | null>(null)
  const round = saved.mechanic === 'race' && raceDraft ? { ...saved, settings: raceDraft } : saved
  // После обновления пакета другой редактор мог изменить порядок вопросов.
  // Буфер формы всегда принадлежит исходному id, даже если его больше нет.
  const [opened, setOpened] = useState<{ row: LoadedRound['questions'][number]; index: number } | null>(() =>
    direct && initialEdit ? { row: saved.questions[initialIndex], index: initialIndex } : null)
  const [createdId, setCreatedId] = useState<string | null>(null)
  const intent = useRef(0)
  const [protectedDraft, setProtectedDraft] = useState(false)
  const protect = useCallback((value: boolean) => {
    setProtectedDraft(value)
    onDraft?.(value ? saved.id : null)
  }, [onDraft, saved.id])
  const openQIdx = opened ? round.questions.findIndex(q => q.id === opened.row.id) : -1
  // У досок без вопросов индекс относится к самой доске. В остальных
  // случаях перестановка не должна подменять вопрос под компоновкой.
  const [preview, setPreview] = useState<{ id?: string; index: number } | null>(() =>
    direct && !initialEdit ? { id: initialQuestionId, index: initialIndex } : null)
  const previewIdx = preview?.id ? round.questions.findIndex(q => q.id === preview.id) : preview?.index ?? null
  const setPreviewIdx = (index: number | null) => {
    intent.current++
    setCreatedId(null)
    setPreview(index === null ? null : { id: round.questions[index]?.id, index })
  }
  useEffect(() => {
    if (previewIdx === -1) setPreview(null)
  }, [previewIdx])
  const [bankDialog, setBankDialog] = useState<{ roundId: string; sendId: string | null } | null>(null)
  const [view, setView] = useState<'questions' | 'rules'>('questions')   // вкладки тулбара: «Вопросы» / «Правила» (10.109)
  const [setOpen, setSetOpen] = useState(false)   // настройки раунда: по умолчанию свёрнуты (10.105); блок остаётся в DOM — несохранённые правила не теряются
  const [rowError, setRowError] = useState('')
  const rowBusy = useRef(false)
  const changeRow = async (write: () => Promise<void>) => {
    if (rowBusy.current) return
    rowBusy.current = true
    setRowError('')
    try { await write() }
    catch { setRowError('Изменение не подтверждено. Проверьте список вопросов и права доступа.') }
    finally { rowBusy.current = false; onChanged() }
  }
  const addThemeRef = useRef<(() => void) | null>(null)   // редактор тем регистрирует сюда «добавить тему» (10.111, вместо querySelector)
  const isBank = pack.status === 'bank'
  const backdropDown = useRef(false)
  // то же правило, что в списке пакетов и в политиках базы: статус «идёт
  // игра» больше не отбирает у редактора его собственный пакет
  const locked = loadError || !canEditPack(user, pack)
  useEffect(() => {
    if (!createdId || locked || opened || preview || bankDialog) return
    const index = round.questions.findIndex(q => q.id === createdId)
    if (index < 0) return
    setOpened({ row: round.questions[index], index })
    setCreatedId(null)
  }, [createdId, round.questions, locked, opened, preview, bankDialog])
  const openQuestion = (i: number) => {
    if (opened || preview) return
    intent.current++
    setCreatedId(null)
    if (locked) setPreviewIdx(i)
    else if (round.questions[i]) setOpened({ row: round.questions[i], index: i })
  }
  const readOnlyWhy = whyReadOnly(user, pack)


  const isJeopardy = round.mechanic === 'jeopardy'
  const isBlitz = round.mechanic === 'blitz'
  // «3 попытки»: свой таймер по фазам (RevealEditor ниже), общий «Таймер на
  // вопрос»/показ ответов/правки/фоновая музыка вопросов ему не нужны —
  // тот же приём, что уже исключает эти поля у блица.
  const isFourPics = round.mechanic === 'four_pics'
  // «Скрэмбл»: ответ показывается ВСЕГДА сразу после вопроса (HANDOFF §3ca) —
  // «Показ ответов» и «Перед ответами» (повтор слайдами работает только при
  // показе в конце раунда) ему не нужны; таймер/правки/музыка — нужны.
  const isAnagram = round.mechanic === 'anagram'
  // в этих механиках контент задаётся не вопросами, а темами/треками
  const noQuestions = isJeopardy || round.mechanic === 'melody' || round.mechanic === 'race'
  // «Дуэль мелодий»: треки — вопросы раунда, но правятся строками прямо в раунде (DuelEditor), а не списком с модальной формой;
  // общий таймер/показ ответов/фон вопросов ей не нужны (свои настройки — в DuelEditor)
  const isDuel = round.mechanic === 'melody_duel'
  // «Лабиринт» (10.139): то же, что у дуэли, — треки строками прямо в раунде (MazeEditor), общие блоки времени/ответов/звука не нужны
  const isMaze = round.mechanic === 'maze'
  const isSpy = round.mechanic === 'spy'
  const ownTracks = isDuel || isMaze || isSpy

  // У забега один JSON для арены, кличек и музыки. Не теряем правки, сделанные
  // до ответа на предыдущую запись, и сразу показываем выбранную арену в просмотре.
  const latestRace = useRef(saved.settings as RaceSettings)
  const confirmedRace = useRef(latestRace.current)
  const writingRace = useRef(false)
  const [raceError, setRaceError] = useState(false)
  useEffect(() => {
    if (saved.mechanic === 'race' && !writingRace.current) {
      confirmedRace.current = saved.settings as RaceSettings
      latestRace.current = confirmedRace.current
      setRaceDraft(null)
    }
  }, [saved.settings, saved.mechanic])
  const setRace = async (changes: RaceSettings) => {
    if (locked || saved.mechanic !== 'race') return
    latestRace.current = { ...latestRace.current, ...changes }
    setRaceDraft(latestRace.current)
    if (writingRace.current) return
    writingRace.current = true
    setRaceError(false)
    let settings: RaceSettings
    do {
      settings = latestRace.current
      try {
        await updateRound(saved.id, { settings })
        // Пакет перечитается только после всей очереди. До этого подтверждённая
        // запись может быть новее saved.settings из начала запроса.
        confirmedRace.current = settings
      } catch {
        if (settings !== latestRace.current) continue
        setRaceError(true)
        latestRace.current = confirmedRace.current
        setRaceDraft(confirmedRace.current)
        break
      }
    } while (settings !== latestRace.current)
    writingRace.current = false
    onChanged()
  }
  const patch = async (p: Parameters<typeof updateRound>[1]) => {
    if (saved.mechanic === 'race' && p.settings) return setRace(p.settings as RaceSettings)
    await updateRound(round.id, p); onChanged()
  }

  const addQuestion = () => {
    if (locked || rowBusy.current || opened || preview) return
    setCreatedId(null)
    const requested = ++intent.current
    return changeRow(async () => {
      const created = await createQuestion(round.id, defaultModeFor(round.mechanic))
      // Открытие другого вопроса важнее запоздавшего ответа на создание.
      if (!ownTracks && intent.current === requested) setCreatedId(created.id)
    })
  }
  const previewRound = () => setPreviewIdx(Math.max(0, round.questions.findIndex(q => !q.hidden)))
  const canPreview = noQuestions || round.questions.length > 0
  // штраф за ставки: предупреждение видно сразу при открытии раунда, а не в свёрнутых настройках (10.108)
  const stakesWarn = round.mechanic === 'stakes_unique'
    && (round.settings as { penalizeMissingStakes?: boolean }).penalizeMissingStakes
    ? stakesSetProblem(stakeValuesOf(round), visibleQuestions(round).length) : null
  const [delErr, setDelErr] = useState('')
  const recapField = (
    <Field plain wide help="После последнего вопроса зал ещё раз увидит все вопросы: по 5 секунд на слайд, а если у вопроса есть озвучка — пока она не доиграет. Затем обычное время на ответы. Работает только когда ответы собираются в конце раунда."
                  label={<label className="ed-chk"><input type="checkbox" disabled={locked}
                    checked={!!(round.settings as { recap_before_answers?: boolean }).recap_before_answers}
                    onChange={e => void patch({ settings: { ...round.settings, recap_before_answers: e.target.checked } as never })} />
                    <span>Повторить вопросы слайдами</span></label>} />
  )
  // те же условия, что у поля «Таймер на вопрос» ниже
  const summary = [
    stakesWarn ? '⚠ штраф за ставки не начислится' : null,
    round.off_scoreboard ? 'разогрев' : null,
    isDuel ? `ответ ${duelSettingsView(round.settings).answerSec} с · кругов ${duelSettingsView(round.settings).circles}` : null,
    isMaze ? `путь ${mazeSettingsView(round.settings).pathLen} · ответ ${mazeSettingsView(round.settings).answerSec} с` : null,
    round.mechanic === 'wager' ? `ответ ${wagerSeconds(round.settings)} с` : null,
    round.timer_seconds && !noQuestions && !isBlitz && !isFourPics && !ownTracks && round.mechanic!=='wager' ? `таймер ${round.timer_seconds} с` : null,
    round.rules.some(r => r.trim()) ? `правил: ${round.rules.filter(r => r.trim()).length}` : null,
  ].filter(Boolean).join(' · ')

  return (
    <div className="ed-round-page">
      {opened && (
        <div className="qm-backdrop"
          onMouseDown={e => { backdropDown.current = e.target === e.currentTarget }}
          onClick={e => {
            // закрываем только если и нажатие, и отпускание были на фоне
            // (иначе выделение текста, закончившееся на фоне, закрывало модалку)
            if (e.target === e.currentTarget && backdropDown.current && !protectedDraft) setOpened(null)
            backdropDown.current = false
          }}>
          <div className="qm-window">
            <QuestionForm key={opened.row.id} pack={pack} round={round} qIdx={openQIdx < 0 ? opened.index : openQIdx}
              detached={detachedRound || openQIdx < 0 ? opened.row : undefined} onProtect={protect}
              onBack={() => { setOpened(null); protect(false); onChanged() }} onChanged={onChanged}
              onPreview={detachedRound || openQIdx < 0 ? undefined : () => setPreviewIdx(openQIdx)} />
          </div>
        </div>
      )}
      {previewIdx !== null && (noQuestions || round.questions[previewIdx]) && (
        <QuestionPreview key={round.questions[previewIdx]?.id} pack={pack} round={round} qIndex={previewIdx}
          canEdit={!locked} whyReadOnly={readOnlyWhy} onSaved={onChanged}
          onClose={() => setPreviewIdx(null)} />
      )}
      <header className="ed-hd ed-hd-round">
        <button className="ico ed-ib ed-hd-back" aria-label="К пакету" data-tip="К пакету" onClick={() => { if (!opened && !preview) onBack() }}><EdIcon name="back" size={18} /></button>
        <Chip tone="accent">{MECH_SHORT[round.mechanic]}</Chip>
        <div className="ed-hd-t">
          <div className="ed-h">{isBank ? 'Рубрика' : 'Раунд'} {roundIdx + 1} · {round.title_lines.join(' ') || 'без названия'}</div>
        </div>
        {canPreview && <button className="ico ed-ib ed-hd-eye" aria-label="Просмотр" data-tip="Просмотр" onClick={previewRound}><EdIcon name="eye" /></button>}
      </header>
      <EdToolbar label="Действия раунда" compactMobile items={[
        { key: 'add', icon: 'plus', label: isSpy ? 'Добавить исполнителя' : ownTracks ? 'Добавить трек' : 'Добавить вопрос', short: isSpy ? 'Блок' : ownTracks ? 'Трек' : 'Вопрос', hidden: noQuestions || locked, onClick: () => void addQuestion() },
        { key: 'addtheme', icon: 'plus', label: 'Добавить тему', short: 'Тема', hidden: !(isJeopardy || round.mechanic === 'melody') || locked,
          onClick: () => { setView('questions'); addThemeRef.current?.() } },
        { key: 'questions', icon: 'list', label: isSpy ? 'Исполнители' : 'Вопросы', active: view === 'questions', onClick: () => setView('questions') },
        { key: 'rules', icon: 'scroll', label: 'Правила', active: view === 'rules', onClick: () => setView('rules') },
        { key: 'set', icon: 'sliders', label: 'Настройки', active: setOpen, onClick: () => setSetOpen(o => !o) },
        { key: 'prev', icon: 'eye', label: 'Просмотр', hidden: !canPreview, onClick: previewRound },
      ]} />
      <div className="ed-main">
      {rowError && <p className="ed-note" role="alert">{rowError}</p>}
      {loadError && <div className="ed-card ed-retry" role="alert">Не удалось обновить вопросы. На экране прежние данные.
        <button type="button" className="ed-btn" onClick={onChanged}>Обновить список</button></div>}
      {readOnlyWhy && <div className="ed-note ed-note-lock"><EdIcon name="lock" /><span>{readOnlyWhy}</span></div>}
      {stakesWarn && <div className="ed-note ed-warn-plate" role="alert">
        <EdIcon name="warn" />
        <span>{stakesWarn}: штраф за непоставленные ставки не начислится. Нужно столько значений в наборе, сколько вопросов,
          без повторов (поле «Штраф за ставки» в настройках раунда).</span></div>}

      <section className="ed-card ed-setcard"><h4>
        <button type="button" className="ed-set-sum" aria-expanded={setOpen} onClick={() => setSetOpen(o => !o)}>
          <EdIcon name="sliders" size={18} /><span className="ed-set-t">Настройки раунда</span><span className="ed-set-s">{summary || 'по умолчанию'}</span><EdIcon name={setOpen ? 'up' : 'down'} size={18} />
        </button></h4>
      <div hidden={!setOpen}><div className="ed-setgrid ed-setgrid-round">
        <Group title="Основное">
          {round.mechanic === 'melody' &&
            <div className="ed-hintline wide">
              Контент задаётся темами и треками ниже — блок вопросов и общий таймер не используются, тайминги стадий настраиваются отдельно.
            </div>}
          <Field label="Заголовок на проекторе" wide help="Несколько строк — через « / ».">
            <TextCommit value={round.title_lines.join(' / ')} disabled={locked} label="Заголовок на проекторе"
              onSave={v => void patch({ title_lines: v.split('/').map(s => s.trim()).filter(Boolean) })} />
          </Field>
          <Field label="Короткая подсказка" wide help="Строка под заголовком раунда на проекторе. Сотри всё — вернётся автотекст.">
            <TextCommit value={round.meta_line_override ?? metaLine(round)} disabled={locked} label="Короткая подсказка (на проекторе)"
              onSave={v => void patch({ meta_line_override: v.trim() === metaLine(round) ? null : (v.trim() || null) })} />
          </Field>
          <Field plain wide label={<label className="ed-chk"><input type="checkbox" checked={round.off_scoreboard} disabled={locked}
              onChange={e => void patch({ off_scoreboard: e.target.checked })} /><span>Разогрев: баллы не идут в общий зачёт</span></label>} />
        </Group>

        {round.mechanic === 'wager' && <Group title="Время и ответы">
          <Field label="На ответ" help="После озвучки. Без озвучки отсчёт начинается сразу.">
            <NumField value={wagerSeconds(round.settings)} min={5} max={600} suffix="сек" disabled={locked}
              onCommit={v => void patch({ settings: { ...round.settings, wagerAnswerSec: v || 60 } as never })} />
          </Field>
          <p>10 тем, по одному вопросу со свободным ответом. На ставки 60 секунд. Для игры нужны телефоны.</p>
        </Group>}
        {!noQuestions && !isBlitz && !isFourPics && !ownTracks && round.mechanic!=='wager' &&
          <Group title="Время и ответы">
            <Field label="Таймер" help="Секунды, можно ввести с клавиатуры (5–600).">
              <NumField value={round.timer_seconds} min={5} max={600} disabled={locked}
                onCommit={v => void patch({ timer_seconds: v || 30 })} />
            </Field>
            <Field label="Автолистание" help="Через сколько секунд после таймера листать само. 0 — листает ведущий вручную.">
              <NumField min={0} max={60} width={70} disabled={locked} suffix="сек"
                value={(round.settings as { autoAdvanceSec?: number }).autoAdvanceSec ?? 0}
                onCommit={v => void patch({ settings: { ...round.settings, autoAdvanceSec: v || undefined } as never })} />
            </Field>
            {!isAnagram && <Field label="Показ ответов" wide help="Переопределяет настройку пакета для этого раунда.">
              <select value={round.answers_reveal} disabled={locked} aria-label="Показ ответов"
                onChange={e => void patch({ answers_reveal: e.target.value as LoadedRound['answers_reveal'] })}>
                <option value="after_question">сразу после вопроса</option>
                <option value="after_round">в конце раунда</option>
                <option value="never">не показывать</option>
              </select>
            </Field>}
            <Field label="Правок ответа" wide help="Сколько раз команда может переписать ответ. Стереть ответ можно всегда.">
              <select value={(round.settings as { maxEdits?: number }).maxEdits ?? ''} disabled={locked} aria-label="Правок ответа"
                onChange={e => {
                  const settings = { ...round.settings } as Record<string, unknown>
                  if (e.target.value === '') delete settings.maxEdits
                  else settings.maxEdits = Number(e.target.value)
                  void patch({ settings: settings as LoadedRound['settings'] })
                }}>
                <option value="">Из пакета · {pack.settings?.max_edits === -1 ? 'без ограничений' : pack.settings?.max_edits ?? 2}</option>
                <option value={0}>без правок</option>
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
                <option value={-1}>без ограничений</option>
              </select>
            </Field>
            {!isAnagram && recapField}
          </Group>}
        {noQuestions && !isAnagram && !isBlitz && !isFourPics && !ownTracks && <Group title="Перед ответами">{recapField}</Group>}

        {/* Музыка блицу как раз нужна (в отличие от таймера/автопролистывания — у него свой таймер на КОМАНДУ):
            раньше поле было скрыто вместе со всем остальным блоком, и раунд играл в тишине. */}
        {!noQuestions && !ownTracks && round.mechanic!=='wager' &&
          <Group title="Звук" className="ed-music">
            <Field label={isFourPics ? 'Фон раунда' : isBlitz ? 'Фон блица' : 'Фон вопросов'} wide
              help={isFourPics
                ? 'Играет на фазах 1–3 каждого вопроса, на разборе замолкает. На бумаге — после «ПРОЧИТАЛ». Пусто — общая музыка пакета.'
                : isBlitz ? 'Играет всё время, пока идёт раунд. Пусто — возьмётся общая музыка пакета.'
                : 'Играет во время таймера, если у вопроса нет своего аудио или видео. Пусто — возьмётся общая музыка пакета.'}>
              <MediaSlot label="" packId={pack.id} accept="audio/*" max={1} compact
                paths={(round.settings as { bg_music?: string }).bg_music
                  ? [(round.settings as { bg_music: string }).bg_music] : []}
                onChange={paths => void patch({ settings: { ...round.settings, bg_music: paths[0] ?? undefined } as never })} />
            </Field>
          </Group>}

        {round.mechanic === 'blitz' && (
          <Group title="Блиц">
            <Field label="Секунд каждой команде" help="Свой таймер на КОМАНДУ, три попытки и очередь ходов.">
              <NumField min={10} max={600} suffix="сек"
                value={Number((round.settings as { teamSeconds?: number }).teamSeconds ?? 60)}
                onCommit={(v: number) => void patch({ settings: { ...round.settings, teamSeconds: v } as never })} />
            </Field>
            <Field label="Штраф за таймаут" help="Штраф вычитается из ОЧКОВ раунда до распределения мест, поэтому он может изменить итоговое место команды. Ноль — штрафа нет. Баллы за места фиксированные: 10 / 7 / 5, дальше по 3.">
              <NumField min={0} max={50} suffix="очк"
                value={Number((round.settings as { timeoutPenalty?: number }).timeoutPenalty ?? 10)}
                onCommit={(v: number) => void patch({ settings: { ...round.settings, timeoutPenalty: v } as never })} />
            </Field>
          </Group>
        )}

        {round.mechanic === 'stakes_unique' && (() => {
          const on = !!(round.settings as { penalizeMissingStakes?: boolean }).penalizeMissingStakes
          const ruleThere = round.rules.includes(STAKES_PENALTY_RULE)
          return (
            <Group title="Штраф за ставки">
              <Field plain wide label={<label className="ed-chk"><input type="checkbox" disabled={locked} checked={on}
                  onChange={e => void patch({ settings: { ...round.settings, penalizeMissingStakes: e.target.checked } as never })} />
                  <span>Штрафовать за непоставленную ставку</span></label>}
                helpTitle="Как считается штраф"
                help="Вопрос без ставки — минус значение неиспользованной ставки (по возрастанию, по порядку вопросов); ставка без ответа считается неверным ответом. Минус начисляется с показа ответов раунда, до этого ведущий видит только предпросмотр. Работает в онлайн-игре; на бумаге баллы вносятся вручную. По умолчанию выключено — старые пакеты считаются как раньше." />
              {on && !ruleThere && !locked && (
                <button type="button" className="ed-btn wide" onClick={() => void patch({ rules: [...round.rules, STAKES_PENALTY_RULE] })}>
                  <EdIcon name="plus" /><span>В правила раунда</span>
                </button>
              )}
            </Group>
          )
        })()}

        <Group title="После раунда">
          <Field plain wide label={<label className="ed-chk"><input type="checkbox" disabled={locked}
              checked={!!(round.settings as { show_scoreboard_after?: boolean }).show_scoreboard_after}
              onChange={e => void patch({ settings: { ...round.settings, show_scoreboard_after: e.target.checked } as never })} />
              <span>Показать табло</span></label>} />
          <Field label="Перерыв, мин">
            <NumField min={0} max={60} width={70} disabled={locked}
              value={(round.settings as { break_after_minutes?: number }).break_after_minutes ?? 0}
              onCommit={v => void patch({ settings: { ...round.settings, break_after_minutes: v || undefined } as never })} />
          </Field>
        </Group>

        {!locked && user.role === 'owner' && <Group title="Раунд">
          <div className="wide">
          <button type="button" className="ed-tbtn danger" onClick={async () => {
            if (!confirm(`Удалить раунд «${round.title_lines.join(' ')}» со всеми вопросами?`)) return
            setDelErr('')
            try {
              await deleteRound(round.id)
              // база могла молча не удалить (нет прав — 0 строк): уходим на пакет, только если раунд правда пропал
              const { data } = await supabase.from('pack_rounds').select('id').eq('id', round.id)
              if (data && data.length > 0) { setDelErr('Раунд не удалён: нет прав или база не ответила. Попробуйте ещё раз.'); return }
              onBack(); onChanged()
            } catch (ex) { setDelErr(`Раунд не удалён: ${ex instanceof Error ? ex.message : 'ошибка базы'}`) }
          }}><EdIcon name="trash" /><span>Удалить раунд</span></button>
          {delErr && <div className="ed-hint" style={{ color: 'var(--danger, #f87171)' }} role="alert">{delErr}</div>}
          </div>
        </Group>}
      </div></div></section>

      <div className="ed-view" hidden={view === 'rules'}>
      {/* Доска/тема задаётся настройками раунда целиком — своего списка
          вопросов нет, поэтому предпросмотр открывается отдельной кнопкой,
          а не из строки вопроса (см. QuestionPreview.tsx — маршрутизация
          по round.mechanic, HANDOFF.md). */}
      {round.mechanic === 'crossword' &&
        <CrosswordEditor round={round} locked={locked} onChanged={onChanged} />}
      {round.mechanic === 'jeopardy' &&
        <JeopardyEditor addThemeRef={addThemeRef} pack={pack} round={round} locked={locked} onChanged={onChanged} />}
      {round.mechanic === 'sprint' &&
        <SprintEditor setOpen={setOpen} round={round} locked={locked} onChanged={onChanged} />}
      {round.mechanic === 'melody' &&
        <MelodyEditor addThemeRef={addThemeRef} pack={pack} round={round} locked={locked} onChanged={onChanged} setOpen={setOpen} />}
      {round.mechanic === 'race' &&
        <RaceEditor pack={pack} round={round} locked={locked} set={setRace} />}
      {raceError && <p role="alert" className="ed-hint">Не удалось сохранить настройки забега.</p>}
      {round.mechanic === 'four_pics' &&
        <RevealEditor setOpen={setOpen} round={round} locked={locked} onChanged={onChanged} />}
      {isAnagram &&
        <AnagramEditor setOpen={setOpen} pack={pack} round={round} locked={locked} onChanged={onChanged} />}

      {isDuel &&
        <DuelEditor pack={pack} round={round} locked={locked} onChanged={onChanged} setOpen={setOpen} onPreview={setPreviewIdx} />}
      {isSpy && <SpyEditor key={round.id} round={round} locked={locked} onChanged={onChanged} onPreview={setPreviewIdx} />}
      {isMaze &&
        <MazeEditor pack={pack} round={round} locked={locked} onChanged={onChanged} setOpen={setOpen} onPreview={setPreviewIdx} />}

      {!noQuestions && !ownTracks && <>
        <section className="ed-card"><div className="ed-ch"><h4>Вопросы · {round.questions.filter(q => !q.hidden).length}</h4>
          {isBlitz && (() => {
            const played = round.questions.filter(q => !q.hidden && q.played_at).length
            const fresh = round.questions.filter(q => !q.hidden && !q.played_at).length
            return <span className="ed-hintline ed-blitz-count">свежих {fresh}, отыграно {played}</span>
          })()}
          {!isBank && estimateRoundMinutes(round) > 0 &&
            <span className="ed-cnt" title="Оценка: вступление + таймеры + разбор ответов">≈ {estimateRoundMinutes(round)} мин</span>}
          <span className="ed-sp" />
          {!isBank && !locked && <button type="button" className="ed-btn" onClick={() => setBankDialog({ roundId: round.id, sendId: null })} title="Взять вопросы из банка"><EdIcon name="bank" /><span>Из банка</span></button>}
        </div>
        <div className="ed-list-rows">
        {round.questions.map((q, i) => (
          <div key={q.id} className={`ed-qrow${q.hidden ? ' dim' : ''}`}>
            <button type="button" className="ed-row-open ed-q-open" disabled={q.hidden} aria-label={`${locked ? 'Просмотреть' : 'Редактировать'} вопрос ${i + 1}`}
              onClick={() => openQuestion(i)}>
              <span className="ed-no">{i + 1}</span>
              <span className="ed-rowm">
                {round.mechanic==='wager'&&<b>{q.service?.topic || 'Без темы'} · </b>}<span className="ed-tx">{q.question_text || <i className="mut">(текст не задан — только медиа)</i>}</span>
                <span className="ed-mt ed-qmt">
                  {answerSnippet(q)
                    ? <span className="ed-achip"><EdIcon name="check" size={14} /><span>{answerSnippet(q)}</span></span>
                    : <span className="ed-achip empty"><span>ответ не задан</span></span>}
                  {(q.media.question ?? []).length > 0 && <span>🖼 {(q.media.question ?? []).length}</span>}
                  {q.hidden && <span>{isBank ? 'скрыт в банке' : 'скрыт из игры'}</span>}
                  {/* Отметка ставится автоматически, когда вопрос показали в игре. Убирать его из банка или нет — решает ведущий. */}
                  {q.played_at && !q.hidden && <span className="warn-t">отыгран {new Date(q.played_at).toLocaleDateString('ru-RU')}</span>}
                </span>
              </span>
            </button>
            <span className="ed-rowacts">
              {!q.hidden && <button className="ed-btn ed-show-m" type="button" onClick={() => openQuestion(i)}>{locked ? 'Открыть' : 'Изменить'}</button>}
              <IconBtn icon="eye" label="Предпросмотр" className="hide-m" onClick={() => setPreviewIdx(i)} />
              {!locked && <>
                <IconBtn icon="up" label="Выше" disabled={i === 0}
                  onClick={() => void changeRow(() => swapQuestions(q, round.questions[i - 1], round.id))} />
                <IconBtn icon="down" label="Ниже" disabled={i === round.questions.length - 1}
                  onClick={() => void changeRow(() => swapQuestions(q, round.questions[i + 1], round.id))} />
              </>}
              <RowMenu caption="Действия" label={isBank ? 'Действия с вопросом в банке' : 'Ещё: просмотр, скрыть, в банк, удалить'} items={[
                // на телефоне «глаз» в ряду скрыт (тесно) — там просмотр живёт только здесь; на широком экране он на виду, дубль не нужен
                { icon: 'eye', text: 'Предпросмотр', cls: 'only-m', run: () => setPreviewIdx(i) },
                ...(!locked ? [
                  { icon: q.hidden ? 'eye' : 'close', text: isBank
                    ? q.hidden ? 'Вернуть в подбор' : 'Скрыть из подбора'
                    : q.hidden ? 'Вернуть в игру' : 'Скрыть из игры',
                    run: () => changeRow(() => hideQuestion(q.id, !q.hidden, round.id)) },
                  ...(!isBank && !q.hidden ? [{ icon: 'bank', text: 'В банк…',
                    run: () => setBankDialog({ roundId: round.id, sendId: q.id }) }] : []),
                  { icon: 'trash', text: isBank ? 'Удалить из банка' : 'Удалить безвозвратно', danger: true, run: () => {
                    if (confirm(isBank ? 'Удалить вопрос из банка навсегда? Копии в раундах сохранятся.' : 'Удалить вопрос безвозвратно?')) {
                      return changeRow(() => deleteQuestion(q.id, round.id))
                    }
                  } },
                ] : []),
              ]} />
            </span>
          </div>
        ))}
        </div>
        {round.questions.filter(q => !q.hidden).length > 0 && <AiRoundReview round={round} />}
        {isBlitz && pack.status !== 'bank' && <BlitzPoolCard roundId={round.id} questions={round.questions} locked={locked} onChanged={onChanged} />}
        {!locked && !isBank && bankDialog?.roundId === round.id &&
          <BankPicker game={pack} round={round} user={user} sendId={bankDialog.sendId}
            onClose={() => setBankDialog(null)} onChanged={onChanged} />}
        </section>
      </>}
      </div>

      <section className="ed-card ed-rulescard" hidden={view !== 'rules'}>
        <div className="ed-ch"><h4>Правила раунда · {round.rules.filter(r => r.trim()).length}</h4></div>
        <RulesEditor rules={round.rules} round={round} disabled={locked} onSave={rules => void patch({ rules })} />
        {round.mechanic === 'melody' && !locked && <MelodyRuleButtons round={round} onChanged={onChanged} />}
        {!noQuestions && !isBlitz && !isFourPics && (
          <div className="ed-rules-audio"><Field label="Музыка правил" help="Звучит, пока ведущий читает правила раунда. Пусто — без музыки.">
            <MediaSlot label="" packId={pack.id} accept="audio/*" max={1} compact
              paths={round.rules_audio ? [round.rules_audio] : []}
              onChange={paths => void patch({ rules_audio: paths[0] ?? null })} />
          </Field></div>
        )}
      </section>
      </div>
    </div>
  )
}

/** «Угадай мелодию»: кнопки «В правила раунда» (топ-ставки, гашение) доступны прямо со вкладки «Правила» (10.111). */
function MelodyRuleButtons({ round, onChanged }: { round: LoadedRound; onChanged: () => void }) {
  const s = round.settings as { topLimit?: number | 'auto'; topLimit2?: number | 'auto'; topLimit4?: number | 'auto'; voidTies?: boolean }
  const addRule = (line: string) => void updateRound(round.id, { rules: [...round.rules, line] }).then(onChanged)
  const topOn = [s.topLimit2 ?? s.topLimit, s.topLimit4 ?? s.topLimit].some(v => v !== undefined && String(v) !== '0')
  if (!topOn && !s.voidTies) return null
  const topLine = melodyTopRuleText(s) ?? MELODY_TOP_RULE_AUTO
  return (
    <div className="ed-rules-add">
      {topOn && (rulesMentionTop(round.rules)
        ? <span className="ed-hintline">✓ топ-ставки уже есть в правилах</span>
        : <button type="button" className="ed-btn" onClick={() => addRule(topLine)}><EdIcon name="plus" /><span>Топ-ставки — в правила раунда</span></button>)}
      {!!s.voidTies && (rulesMentionVoid(round.rules)
        ? <span className="ed-hintline">✓ гашение ставок уже есть в правилах</span>
        : <button type="button" className="ed-btn" onClick={() => addRule(MELODY_VOID_RULE)}><EdIcon name="plus" /><span>Гашение ставок — в правила раунда</span></button>)}
    </div>
  )
}

function RulesEditor({ rules, round, onSave, disabled }: {
  rules: string[]; round: LoadedRound; onSave: (r: string[]) => void; disabled: boolean
}) {
  const [items, setItems] = useState(rules)
  const [dirty, setDirty] = useState(false)
  const [ask, setAsk] = useState(false)          // «заменить / дописать» при непустых ручных строках
  const [note, setNote] = useState('')
  const dragFrom = useRef<number | null>(null)
  const [dropAt, setDropAt] = useState<number | null>(null)
  // правила могли измениться снаружи (кнопка «＋ Добавить в правила раунда»): без
  // правок — просто берём новые; с несохранёнными правками — дописываем только
  // новые строки, ничего из набранного не теряя (раньше помогал key и сбрасывал всё)
  const prevRules = useRef(rules)
  const rulesKey = rules.join('\n')
  useEffect(() => {
    const prev = prevRules.current; prevRules.current = rules
    if (!dirty) { setItems(rules); return }
    const fresh = rules.filter(r => !prev.includes(r))       // появилось снаружи именно сейчас
    if (fresh.length) setItems(cur => [...cur, ...fresh.filter(r => !cur.includes(r))])
  }, [rulesKey]) // eslint-disable-line react-hooks/exhaustive-deps
  const edit = (next: string[]) => { setItems(next); setDirty(true) }
  const generated = generateRoundRules(round)
  const hasManual = items.some(r => r.trim())
  const generate = (mode: 'replace' | 'append' | 'auto') => {
    setAsk(false)
    if (generated.length === 0) { setNote('Для этой механики нечего собрать автоматически — напишите правила вручную.'); return }
    const m = mode === 'auto' ? 'replace' : mode
    const next = mergeRules(items, generated, m)
    const added = m === 'replace' ? next.length : next.length - items.filter(r => r.trim()).length
    edit(next)
    setNote(m === 'replace' ? `Правила собраны заново (${next.length}). Проверьте и нажмите «Сохранить правила».` : added > 0 ? `Дописано строк: ${added}. Проверьте и нажмите «Сохранить правила».` : 'Всё уже есть в ваших правилах — ничего не дописано.')
  }
  return (
    <div className="rules-ed ed-rules">
      <div className="ed-list-rows ed-rules-list">
      {items.map((r, i) => (
        <div key={i} className={`ed-rrow${dropAt === i ? ' drop' : ''}`}
          onDragOver={e => { if (dragFrom.current !== null && !disabled) { e.preventDefault(); setDropAt(i) } }}
          onDrop={e => { e.preventDefault(); const f = dragFrom.current; dragFrom.current = null; setDropAt(null); if (f !== null && !disabled) edit(moveRule(items, f, i)) }}>
          <span className="ed-drag ed-grip hide-m" draggable={!disabled} title="Перетащить строку" aria-label="Перетащить строку"
            onDragStart={e => { dragFrom.current = i; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)) }}
            onDragEnd={() => { dragFrom.current = null; setDropAt(null) }}>⠿</span>
          <span className="ed-no">{i + 1}</span>
          <input value={r} disabled={disabled} className="rules-input" aria-label={`Правило ${i + 1}`}
            onChange={e => { const c = [...items]; c[i] = e.target.value; edit(c) }} />
          <span className="ed-rowacts">
            <IconBtn icon="up" label="Строка выше" disabled={disabled || i === 0} onClick={() => edit(moveRule(items, i, i - 1))} />
            <IconBtn icon="down" label="Строка ниже" disabled={disabled || i === items.length - 1} onClick={() => edit(moveRule(items, i, i + 1))} />
            <RowMenu label="Ещё: удалить строку" items={disabled ? [] : [{ icon: 'trash', text: 'Удалить строку', danger: true, run: () => edit(items.filter((_, j) => j !== i)) }]} />
          </span>
        </div>
      ))}
      </div>
      {!disabled && <>
        <div className="ed-rules-actions">
          <IconBtn icon="plus" label="Добавить строку правила" onClick={() => edit([...items, ''])} />
          <IconBtn icon="sparkle" label="Сгенерировать правила из настроек раунда" onClick={() => hasManual ? setAsk(true) : generate('auto')} />
          {dirty && <button type="button" className="ed-btn pri" title="Сохранить правила" onClick={() => { onSave(items.filter(s => s.trim())); setDirty(false); setNote('') }}>
            <EdIcon name="save" /><span>Сохранить правила</span></button>}
        </div>
        {ask && <div className="rules-ask" role="group" aria-label="Что делать с уже написанными правилами">
          <span>В раунде уже есть правила ({items.filter(r => r.trim()).length}). Что сделать?</span>
          <button onClick={() => generate('replace')}>Заменить все</button>
          <button onClick={() => generate('append')}>Дописать недостающие</button>
          <button className="ghost" onClick={() => setAsk(false)}>Отмена</button>
        </div>}
        {note && <div className="ed-hintline">{note}</div>}
      </>}
    </div>
  )
}

/** Однострочное поле с сохранением по потере фокуса/Enter (замена click-to-edit `EditableText` в настройках, как в макете). */
function TextCommit({ value, onSave, disabled, label }: { value: string; onSave: (v: string) => void; disabled?: boolean; label: string }) {
  const [v, setV] = useState(value)
  const focused = useRef(false)
  useEffect(() => { if (!focused.current) setV(value) }, [value])
  return <input value={v} disabled={disabled} aria-label={label}
    onFocus={() => { focused.current = true }}
    onChange={e => setV(e.target.value)}
    onBlur={() => { focused.current = false; if (v !== value) onSave(v); else setV(value) }}
    onKeyDown={e => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur() }} />
}

// ── Кроссворд: слова берутся из вопросов (mode=crossword_word), сетка — в settings ──
function CrosswordEditor({ round, locked, onChanged }: {
  round: LoadedRound; locked: boolean; onChanged: () => void
}) {
  const [result, setResult] = useState<{ grid: CrosswordGrid | null; unplaced: string[] } | null>(null)
  const [seed, setSeed] = useState(1)
  const settings = round.settings as { grid: CrosswordGrid | null }

  const inputs: CrosswordInput[] = round.questions
    .filter(q => !q.hidden && q.answer.mode === 'crossword_word')
    .map(q => ({ word: (q.answer as { word: string }).word, clue: q.question_text }))

  const canGenerate = inputs.length >= 6 && inputs.length <= 10 &&
    inputs.every(i => i.word.trim())

  return (
    <div style={{ margin: '12px 0', padding: 10, border: '1px dashed #3a4a6b', borderRadius: 8 }}>
      <b>Сетка кроссворда</b> — слова добавляй как вопросы (тип «Слово кроссворда»),
      определение = текст вопроса. Сейчас слов: {inputs.length} (нужно 6–10).
      <div style={{ margin: '8px 0', display: 'flex', gap: 6 }}>
        <button disabled={!canGenerate || locked} onClick={() => {
          setResult(generateCrossword(inputs, 2000, seed))
          setSeed(s => s + 1)
        }}>Собрать сетку</button>
        {result?.grid && !locked && <button onClick={async () => {
          await updateRound(round.id, { settings: { grid: result.grid } })
          setResult(null); onChanged()
        }}>Зафиксировать</button>}
      </div>
      {result && result.unplaced.length > 0 && (
        <div style={{ color: '#f43f5e' }}>
          Не уложились: {result.unplaced.join(', ')} — нет общих букв, замени слово (или «Собрать сетку» ещё раз).
        </div>
      )}
      {(result?.grid ?? settings.grid) && <GridView grid={(result?.grid ?? settings.grid)!} />}
      {settings.grid && !result && <div style={{ opacity: .6 }}>Сетка зафиксирована ✅</div>}
    </div>
  )
}

function GridView({ grid }: { grid: CrosswordGrid }) {
  const cells = new Map<string, { ch: string; num?: number }>()
  for (const w of grid.words) {
    for (let i = 0; i < w.word.length; i++) {
      const r = w.dir === 'down' ? w.row + i : w.row
      const c = w.dir === 'across' ? w.col + i : w.col
      const key = `${r},${c}`
      const prev = cells.get(key)
      cells.set(key, { ch: w.word[i], num: i === 0 ? w.number : prev?.num })
    }
  }
  return (
    <div>
      <div style={{ display: 'grid', gap: 1, width: 'fit-content',
        gridTemplateColumns: `repeat(${grid.cols}, 26px)` }}>
        {Array.from({ length: grid.rows * grid.cols }, (_, i) => {
          const r = Math.floor(i / grid.cols), c = i % grid.cols
          const cell = cells.get(`${r},${c}`)
          return (
            <div key={i} style={{
              width: 26, height: 26, fontSize: 12, position: 'relative',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: cell ? '#fff' : 'transparent',
              border: cell ? '1px solid #999' : 'none',
            }}>
              {cell?.num && <span style={{ position: 'absolute', top: 0, left: 1, fontSize: 7 }}>{cell.num}</span>}
              {cell?.ch}
            </div>
          )
        })}
      </div>
      <div style={{ fontSize: 13, marginTop: 6 }}>
        {(['across', 'down'] as const).map(dir => (
          <div key={dir}>
            <b>{dir === 'across' ? 'По горизонтали' : 'По вертикали'}:</b>{' '}
            {grid.words.filter(w => w.dir === dir).sort((a, b) => a.number - b.number)
              .map(w => `${w.number}. ${w.clue || w.word}`).join('  ')}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Предупреждение перед первым переносом треков/плиток: ключи плиток позиционные (`<тема>-<трек>`), и в пакете, по которому
 *  уже играли, перенос сдвигает соответствие «ключ → трек» в записях старых игр. Один раз на открытие редактора. */
export const MOVE_WARNING = 'Ключи плиток позиционные (тема-номер). Если по этому пакету уже играли, перенос треков/плиток сдвинет соответствие в записях старых игр (сыгранные плитки, звёзды). Для нового, ещё не игранного пакета можно спокойно.\n\nПереносить?'
function useMoveGuard(): () => boolean {
  const ok = useRef(false)
  return () => { if (!ok.current) ok.current = window.confirm(MOVE_WARNING); return ok.current }
}
const MOVE_HINT = <div className="ed-hint">Перенос меняет номера плиток (ключи позиционные) — не переставляйте в пакете, по которому уже играли.</div>

// ── Jeopardy: темы × плитки ──
function JeopardyEditor({ pack, round, locked, onChanged, addThemeRef }: {
  addThemeRef: MutableRefObject<(() => void) | null>
  pack: LoadedPack; round: LoadedRound; locked: boolean; onChanged: () => void
}) {
  const settings = round.settings as { themes: JeopardyTheme[] }
  const [themes, setThemes] = useState<JeopardyTheme[]>(settings.themes ?? [])
  // Всегда свежий список тем: колбэки загрузки файла (MediaSlot) живут дольше одного рендера, и правка/перенос, сделанные
  // за время загрузки, не должны откатываться (10.103). Функциональные обновления считаются от `themesRef`, а не от замыкания.
  const themesRef = useRef(themes)
  const roundRef = useRef(round); roundRef.current = round
  const saveChain = useRef<Promise<unknown>>(Promise.resolve())
  const [dirty, setDirty] = useState(false)
  const moveGuard = useMoveGuard(); const [uploading, setUploading] = useState(0)
  const onBusy = (b: boolean) => setUploading(n => Math.max(0, n + (b ? 1 : -1)))
  const canMove = !locked && uploading === 0
  const jDrag = useRef<Pos | null>(null)
  const [jDrop, setJDrop] = useState<Pos | null>(null)
  const VALUES = [0.5, 1, 1.5, 2]

  const upd = (fn: (t: JeopardyTheme[]) => JeopardyTheme[]) => {
    const next = fn(themesRef.current); themesRef.current = next
    setThemes(next); setDirty(true)
  }
  const addTheme = () => upd(ts => [...ts, {
    name: '', tiles: VALUES.map(v => ({ value: v, audio: '', correct: '' })),
  }])
  const addThemeFn = useRef(addTheme); addThemeFn.current = addTheme
  useEffect(() => {
    addThemeRef.current = locked ? null : () => addThemeFn.current()
    return () => { addThemeRef.current = null }
  }, [addThemeRef, locked])
  /** Перенос плитки: сначала предупреждение про позиционные ключи, и не во время загрузки файла. */
  const mv = (fn: (t: JeopardyTheme[]) => JeopardyTheme[]) => { if (canMove && moveGuard()) upd(fn) }
  /** Изменить И СРАЗУ сохранить. Нужно для медиа: файл уже уехал в хранилище,
   *  и если ссылку не записать немедленно, он останется «ничей». */
  const saveThemes = async (fn: (t: JeopardyTheme[]) => JeopardyTheme[]) => {
    const next = fn(themesRef.current); themesRef.current = next
    setThemes(next)
    // записи идут по очереди и пишут самое свежее состояние, а не снимок на момент вызова
    const w = saveChain.current.then(() => updateRound(roundRef.current.id, { settings: { themes: themesRef.current } }))
    saveChain.current = w.catch(() => undefined)
    await w
    onChanged()
  }

  const swapThemes = (ti: number, to: number) => mv(ts => { if (to < 0 || to >= ts.length) return ts; const c = [...ts]; [c[ti], c[to]] = [c[to], c[ti]]; return c })
  return (
    <section className="ed-card ed-themes-card">
      <div className="ed-ch"><h4>Темы × плитки</h4>
        <span className="ed-cnt" title="Плиток в раунде">{themes.reduce((n, t) => n + t.tiles.length, 0)}</span>
        <InfoPop title="Своя игра">Механика раунда: таймера нет, ведущий открывает плитку, играет трек, ответ показывается сразу по кнопке, баллы = цена плитки.
          Аудио загружай кнопкой в строке плитки — файл уходит в Storage (не в Codespace).</InfoPop>
        <span className="ed-sp" />
        {!locked && <button type="button" className="ed-btn" data-add-theme onClick={addTheme}><EdIcon name="plus" /><span>Тема</span></button>}
        {!locked && dirty && <button type="button" className="ed-btn pri"
          onClick={async () => {
            await updateRound(roundRef.current.id, { settings: { themes: themesRef.current } })
            setDirty(false); onChanged()
          }}><EdIcon name="save" /><span>Сохранить темы</span></button>}
      </div>
      {themes.length > 0 && MOVE_HINT}
      <div className="ed-themes">
      {themes.map((t, ti) => (
        <div key={ti} className="ed-tcard">
          <div className="ed-thead mel-theme-head">
            <input value={t.name} placeholder={`Тема ${ti + 1}`} disabled={locked} aria-label={`Название темы ${ti + 1}`}
              onChange={e => upd(ts => ts.map((x, i) => i === ti ? { ...x, name: e.target.value } : x))} />
            <span className="ed-cnt" title="Плиток в теме">{t.tiles.length}</span>
            <span className="ed-tops">
              <IconBtn icon="up" label="Тему выше" disabled={!canMove || ti === 0} onClick={() => swapThemes(ti, ti - 1)} />
              <IconBtn icon="down" label="Тему ниже" disabled={!canMove || ti === themes.length - 1} onClick={() => swapThemes(ti, ti + 1)} />
              <IconBtn icon="trash" danger label="Удалить тему целиком" disabled={locked} onClick={() => upd(ts => ts.filter((_, i) => i !== ti))} />
            </span>
          </div>
          <input className="ed-thint" value={t.hint ?? ''} placeholder="Подсказка к теме (на проекторе)" disabled={locked} aria-label={`Подсказка к теме ${ti + 1}`}
            onChange={e => upd(ts => ts.map((x, i) =>
              i === ti ? { ...x, hint: e.target.value || undefined } : x))} />
          <div className="jp-ed-tiles ed-tracks">
            {t.tiles.map((tile, i) => (
              <div key={i} className={`jp-ed-tile ed-trow ed-trow-m${jDrop && jDrop.ti === ti && jDrop.i === i ? ' drop' : ''}`}
                onDragOver={e => { if (jDrag.current && !locked) { e.preventDefault(); setJDrop({ ti, i }) } }}
                onDrop={e => { e.preventDefault(); const f = jDrag.current; jDrag.current = null; setJDrop(null); if (f) mv(ts => swapTiles(ts, f, { ti, i })) }}>
                <span className="ed-drag ed-grip hide-m" draggable={canMove} title="Перетащить плитку на другую (содержимое меняется местами, цена остаётся)" aria-label="Перетащить плитку"
                  onDragStart={e => { jDrag.current = { ti, i }; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', `${ti}-${i}`) }}
                  onDragEnd={() => { jDrag.current = null; setJDrop(null) }}>⠿</span>
                <b className="jp-ed-val ed-val">{tile.value}</b>
                {/* Файл уходит в хранилище СРАЗУ, а ссылка на него раньше
                    сохранялась только по кнопке «Сохранить темы». Если её
                    не нажать, файл остаётся в хранилище «ничей», а плитка
                    продолжает ссылаться на старый (уже удалённый) путь.
                    Поэтому медиа сохраняем немедленно. */}
                <MediaSlot label="" packId={pack.id} accept="audio/*" max={1} onBusy={onBusy} compact iconOnly
                  paths={tile.audio ? [tile.audio] : []}
                  onChange={paths => void saveThemes(ts => ts.map((x, xi) => xi === ti ? {
                    ...x, tiles: x.tiles.map((tl, tli) => tli === i ? { ...tl, audio: paths[0] ?? '' } : tl),
                  } : x))} />
                <input className="jp-ed-answer ed-ans" value={tile.correct} placeholder="ответ" disabled={locked} aria-label={`Ответ плитки ${tile.value}`}
                  onChange={e => upd(ts => ts.map((x, xi) => xi === ti ? {
                    ...x, tiles: x.tiles.map((tl, tli) => tli === i ? { ...tl, correct: e.target.value } : tl),
                  } : x))} />
                <span className="mel-track-ops ed-rowacts">
                  <IconBtn icon="up" label="Плитка выше" disabled={!canMove || (ti === 0 && i === 0)}
                    onClick={() => mv(ts => nudgeTile(ts, { ti, i }, -1))} />
                  <IconBtn icon="down" label="Плитка ниже" disabled={!canMove || (ti === themes.length - 1 && i === t.tiles.length - 1)}
                    onClick={() => mv(ts => nudgeTile(ts, { ti, i }, 1))} />
                  {themes.length > 1 && <RowMenu icon="swap" label="Обменять с плиткой той же цены в другой теме" disabled={!canMove}
                    items={themes.map((x, xi) => xi === ti ? null : { icon: 'swap', text: `Тема «${x.name || `Тема ${xi + 1}`}»`,
                      run: () => mv(ts => swapTiles(ts, { ti, i }, { ti: xi, i: Math.min(i, ts[xi].tiles.length - 1) })) }).filter(Boolean) as never} />}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
      </div>
    </section>
  )
}


// ── «120 секунд»: баллы и паузы ──
function SprintEditor({ round, locked, onChanged, setOpen }: {
  round: LoadedRound; locked: boolean; onChanged: () => void
  /** карточка — часть настроек раунда: видна, когда «Настройки» тулбара открыты */
  setOpen: boolean
}) {
  const s = round.settings as { pointsPerQuestion?: number; allCorrectBonus?: number
    startDelaySec?: number; afterTimerSec?: number }
  const set = (patch: Record<string, number>) =>
    void updateRound(round.id, { settings: { ...round.settings, ...patch } as never }).then(onChanged)
  return (
    <div className="ed-card ed-melset" hidden={!setOpen}><h4>«120 секунд»</h4>
      <div className="ed-grid2">
        <div className="ed-field"><label>Баллов за верный ответ</label>
          <NumField
              value={s.pointsPerQuestion ?? 2}
              min={1}
              max={10}
              disabled={locked}
              onCommit={v => set({ pointsPerQuestion: v })}
              />
        </div>
        <div className="ed-field"><label>Бонус за все верные</label>
          <NumField
              value={s.allCorrectBonus ?? 5}
              min={0}
              max={20}
              disabled={locked}
              onCommit={v => set({ allCorrectBonus: v })}
              />
        </div>
        <div className="ed-field"><label>Пауза до старта таймера, сек</label>
          <NumField
              value={s.startDelaySec ?? 5}
              min={0}
              max={30}
              disabled={locked}
              onCommit={v => set({ startDelaySec: v })}
              />
          <div className="ed-hint">Слайд показан, команды читают вопросы</div>
        </div>
        <div className="ed-field"><label>Пауза до разбора, сек</label>
          <NumField
              value={s.afterTimerSec ?? 5}
              min={0}
              max={30}
              disabled={locked}
              onCommit={v => set({ afterTimerSec: v })}
              />
        </div>
      </div>
      <div className="ed-hint">Время раунда — поле «Таймер» выше. Вопросы добавляй ниже как обычно;
        все они показываются на одном слайде, разбор идёт по одному.</div>
    </div>
  )
}

// ── «3 попытки»: тайминги фаз (контент — обычные вопросы ниже) ──
function RevealEditor({ round, locked, onChanged, setOpen }: {
  round: LoadedRound; locked: boolean; onChanged: () => void
  /** карточка — часть настроек раунда: видна, когда «Настройки» тулбара открыты */
  setOpen: boolean
}) {
  const s = round.settings as { p1Sec?: number; p2Sec?: number; p3Sec?: number; shortSec?: number }
  const set = (patch: Record<string, number>) =>
    void updateRound(round.id, { settings: { ...round.settings, ...patch } as never }).then(onChanged)
  return (
    <div className="ed-card ed-melset" hidden={!setOpen}><h4>«3 попытки»</h4>
      <div className="ed-grid2">
        <div className="ed-field"><label>Фаза 1 (2 картинки), сек</label>
          <NumField value={s.p1Sec ?? 30} min={5} max={120} disabled={locked}
            onCommit={v => set({ p1Sec: v })} /></div>
        <div className="ed-field"><label>Фаза 2 (3 картинки), сек</label>
          <NumField value={s.p2Sec ?? 20} min={5} max={120} disabled={locked}
            onCommit={v => set({ p2Sec: v })} /></div>
        <div className="ed-field"><label>Фаза 3 (4 картинки), сек</label>
          <NumField value={s.p3Sec ?? 10} min={5} max={120} disabled={locked}
            onCommit={v => set({ p3Sec: v })} /></div>
        <div className="ed-field"><label>Укороченная фаза, сек</label>
          <NumField value={s.shortSec ?? 10} min={3} max={60} disabled={locked}
            onCommit={v => set({ shortSec: v })} /></div>
      </div>
      <div className="ed-hint">
        Если все команды успели ответить ещё на фазе 1, фазы 2 и 3 идут по
        укороченному времени — ждать полный таймер незачем. Вопросы — как
        обычно ниже: слово ответа задаёт кроссвордный тип, картинки (2–4)
        показываются по нарастающей.
      </div>
    </div>
  )
}

// ── «Скрэмбл»: режим, баллы, подсказки ──
function AnagramEditor({ pack, round, locked, onChanged, setOpen }: {
  pack: LoadedPack; round: LoadedRound; locked: boolean; onChanged: () => void
  /** карточка — часть настроек раунда: видна, когда «Настройки» тулбара открыты */
  setOpen: boolean
}) {
  const hint = useHint()
  const raceRef = useRef<HTMLButtonElement>(null)
  const s = round.settings as { mode?: 'standard' | 'race'; pointsPerQuestion?: number; hintIntervalSec?: number }
  const mode = s.mode ?? 'standard'
  const paper = pack.settings?.play_mode === 'paper'
  const set = (patch: Record<string, unknown>) =>
    void updateRound(round.id, { settings: { ...round.settings, ...patch } as never }).then(onChanged)
  const pickMode = (m: 'standard' | 'race') => {
    if (locked) return
    // кнопка живая (правило §3d): на бумаге гонку не сохраняем, а объясняем
    if (m === 'race' && paper) {
      hint.show('На бумаге гонка недоступна: ответы приходят с телефонов, на бланках времени нет', raceRef.current)
      return
    }
    if (m !== mode) set({ mode: m })
  }
  return (
    <div className="ed-card ed-melset" hidden={!setOpen}><h4>«Скрэмбл»</h4>
      <div className="ed-grid2">
        <div className="ed-field"><label>Режим</label>
          <div className="ed-an-modes">
            <button type="button" className={`ed-an-mode${mode === 'standard' ? ' on' : ''}`}
              disabled={locked} onClick={() => pickMode('standard')}>обычный</button>
            <button type="button" ref={raceRef} className={`ed-an-mode${mode === 'race' ? ' on' : ''}`}
              disabled={locked} onClick={() => pickMode('race')}>гонка</button>
          </div>
          <Hint text={hint.text} />
          <div className="ed-hint">{mode === 'race'
            ? 'Балл получает только команда, чей верный ответ сервер принял первым. Время — серверное.'
            : 'Балл получает каждая команда с верным ответом.'}
            {mode === 'race' && paper && ' Пакет сейчас в режиме «бумага» — раунд посчитается как обычный.'}</div>
        </div>
        <div className="ed-field"><label>Баллов за вопрос</label>
          <NumField value={s.pointsPerQuestion ?? 1} min={1} max={10} disabled={locked}
            onCommit={v => set({ pointsPerQuestion: v || 1 })} /></div>
        <div className="ed-field"><label>Подсказка каждые, сек</label>
          <NumField value={s.hintIntervalSec ?? 10} min={0} max={60} disabled={locked}
            onCommit={v => set({ hintIntervalSec: v })} />
          <div className="ed-hint">0 — без подсказок. Открывается случайная буква (не первая),
            две буквы остаются закрытыми до конца.</div>
        </div>
      </div>
      <div className="ed-hint">
        Ответ показывается сразу после каждого вопроса: сам по концу таймера или
        кнопкой ведущего. Автопролистывание ставь не меньше 5 секунд — иначе
        результат гонки уйдёт с экрана раньше, чем его прочитают. Если поменять
        оценку ответа после показа, на табло окажется другой победитель, чем
        видел зал.
      </div>
    </div>
  )
}

// ── «Угадай мелодию»: темы × треки + тайминги ──
function MelodyEditor({ pack, round, locked, onChanged, setOpen, addThemeRef }: {
  addThemeRef: MutableRefObject<(() => void) | null>
  pack: LoadedPack; round: LoadedRound; locked: boolean; onChanged: () => void
  /** «Настройки» тулбара открыты: тайминги/звёзды/ставки мелодии показываются вместе с общими настройками раунда */
  setOpen: boolean
}) {
  const s = round.settings as { themes?: { name: string; tracks: { audio: string; correct: string; accept?: string[] }[] }[]
    spinSec?: number; bidSec?: number; answerSec?: number; passAnswerSec?: number; trackSec?: number
    starCount?: number; starMult?: number; topLimit?: number | 'auto'; topLimit2?: number | 'auto'; topLimit4?: number | 'auto'; voidTies?: boolean
    autoJudge?: boolean; judgeParts?: 'any' | 'all' }
  const [themes, setThemes] = useState(s.themes ?? [])
  const [openVars, setOpenVars] = useState<Set<string>>(() => new Set())   // «варианты» раскрыты у этих треков (позиционный ключ «тема-трек»)
  const toggleVars = (k: string) => setOpenVars(o => { const n = new Set(o); if (n.has(k)) n.delete(k); else n.add(k); return n })
  const themesRef = useRef(themes)         // свежий список: см. JeopardyEditor (10.103)
  const roundRef = useRef(round); roundRef.current = round
  const saveChain = useRef<Promise<unknown>>(Promise.resolve())
  const [dirty, setDirty] = useState(false)
  const moveGuard = useMoveGuard(); const [uploading, setUploading] = useState(0)
  const onBusy = (b: boolean) => setUploading(n => Math.max(0, n + (b ? 1 : -1)))
  const canMove = !locked && uploading === 0
  const dragRef = useRef<Pos | null>(null)
  const [dropAt, setDropAt] = useState<Pos | null>(null)
  const upd = (fn: (t: typeof themes) => typeof themes) => { const next = fn(themesRef.current); themesRef.current = next; setThemes(next); setDirty(true) }
  const addTheme = () => upd(ts => [...ts, { name: '', tracks: [{ audio: '', correct: '' }] }])
  const addThemeFn = useRef(addTheme); addThemeFn.current = addTheme
  useEffect(() => {
    addThemeRef.current = locked ? null : () => addThemeFn.current()
    return () => { addThemeRef.current = null }
  }, [addThemeRef, locked])
  /** Перенос трека: предупреждение про позиционные ключи; не во время загрузки файла (колбэк загрузки пишет по номеру строки). */
  const mv = (fn: (t: typeof themes) => typeof themes) => { if (canMove && moveGuard()) upd(fn) }
  /** То же, что upd, но с немедленной записью — для медиа (см. «Свою игру»). */
  const saveTracks = async (fn: (t: typeof themes) => typeof themes) => {
    const next = fn(themesRef.current); themesRef.current = next
    setThemes(next)
    const w = saveChain.current.then(() => updateRound(roundRef.current.id, { settings: { ...roundRef.current.settings, themes: themesRef.current } as never }))
    saveChain.current = w.catch(() => undefined)
    await w
    onChanged()
  }
  const setNum = (patch: Record<string, number | string | boolean>) =>
    void updateRound(roundRef.current.id, { settings: { ...roundRef.current.settings, ...patch } as never }).then(onChanged)
  const totalTracks = themes.reduce((n, t) => n + t.tracks.length, 0)
  const swapThemes = (ti: number, to: number) => mv(ts => { if (to < 0 || to >= ts.length) return ts; const c = [...ts]; [c[ti], c[to]] = [c[to], c[ti]]; return c })
  // строки правил для зала: добавляются кнопкой в список правил раунда (ведущий читает их вслух на заставке)
  const topRuleLine = melodyTopRuleText(s) ?? MELODY_TOP_RULE_AUTO
  const addRule = (line: string) => void updateRound(round.id, { rules: [...round.rules, line] }).then(onChanged)

  return (
    <>
    <section className="ed-card ed-melset" hidden={!setOpen}><div className="ed-ch"><h4>Угадай мелодию: тайминги и ставки</h4>
      <InfoPop title="Ставки и баллы"><p>Ставки — 2, 4, 6, 8 или 10 сек. «Топ-ставка» (2 и 4 сек) даёт 2 балла, но их число на команду за раунд
        ограничено (остаток видят на телефоне и на пульте); сверх лимита ставка не отклоняется, а засчитывается как 6 сек.
        Если ставки совпали, они гасятся: первой играет самая маленькая несовпавшая, остальные — по величине, при равных —
        кто раньше поставил (по серверному времени). Звезда разыгрывается при закрытии ставок и до этого не видна.</p><p>Баллы: ставка 2–5 сек — 2 балла, 6–10 сек — 1 балл,
        вторая команда после передачи хода — 0.5. «Звёздные» плитки (они выбираются случайно при входе на
        доску; с 10.91 звезда открывается только после закрытия ставок по треку) умножают ВЕСЬ выигрыш плитки, в том числе половинку второй команды;
        в раунде со звёздами ручного выбора плитки нет — решает рулетка, а число звёзд и множитель ведущий
        может поменять с пульта до первого трека (какие именно плитки звёздные, решается при закрытии ставок). Треки загружай ПОЛНЫМИ (нужны и первая
        секунда, и проигрывание целиком) — «длина треков» должна совпадать с тем, что
        реально залито в этой теме: от неё считается случайная секунда сюрприз-отрывка
        (0…длина−10, с запасом под максимальную ставку), и она же слышна и в подсказке,
        и потом в отрывке по ставке. Короче не соврёт критично — приложение подрежет
        случайную секунду под реальную длину файла, если браузер успеет её сообщить.</p></InfoPop></div>
      <div className="ed-setgrid ed-setgrid-round">
        <Group title="Тайминги">
          <Field label="Анимация выбора, сек"><NumField value={s.spinSec ?? 5} min={2} max={8} disabled={locked} onCommit={v => setNum({ spinSec: v })} /></Field>
          <Field label="Совещание по ставке, сек"><NumField value={s.bidSec ?? 10} min={3} max={60} disabled={locked} onCommit={v => setNum({ bidSec: v })} /></Field>
          <Field label="На ответ первой команде, сек"><NumField value={s.answerSec ?? 30} min={5} max={120} disabled={locked} onCommit={v => setNum({ answerSec: v })} /></Field>
          <Field label="На ответ второй команде, сек"><NumField value={s.passAnswerSec ?? 10} min={5} max={60} disabled={locked} onCommit={v => setNum({ passAnswerSec: v })} /></Field>
          <Field label="Длина треков, сек" help="Должна совпадать с тем, что реально залито: от неё считается случайная секунда сюрприз-отрывка.">
            <NumField value={s.trackSec ?? 30} min={15} max={180} disabled={locked} onCommit={v => setNum({ trackSec: v })} /></Field>
        </Group>
        <Group title="Звёзды">
          <Field label="★ Звёздных плиток (0 — нет)" wide>
            <NumField value={s.starCount ?? 0} min={0} max={99} disabled={locked} onCommit={v => setNum({ starCount: v })} />
            {(s.starCount ?? 0) > totalTracks && <span className="ed-hintline">Треков {totalTracks} — в игре звёзд будет не больше.</span>}</Field>
          <Field label="★ Множитель звёздной плитки" wide>
            <select value={s.starMult === 3 ? 3 : 2} disabled={locked} aria-label="Множитель звёздной плитки"
              onChange={e => setNum({ starMult: Number(e.target.value) })}>
              <option value={2}>×2</option><option value={3}>×3</option>
            </select></Field>
        </Group>
        <Group title="Топ-ставки">
        {([2, 4] as const).map(v => {
          const raw = v === 2 ? (s.topLimit2 ?? s.topLimit) : (s.topLimit4 ?? s.topLimit)
          const val = raw === 'auto' ? 'auto' : String(Math.max(0, Math.floor(Number(raw)) || 0))
          const other = v === 2 ? (s.topLimit4 ?? s.topLimit) : (s.topLimit2 ?? s.topLimit)
          return (
            <Field label={`Топ «${v} сек» на команду за раунд`} wide key={v}>
              <select value={val} disabled={locked} data-testid={`ed-top-${v}`} aria-label={`Топ-ставки «${v} сек» на команду за раунд`}
                onChange={e => {
                  const nv = e.target.value === 'auto' ? 'auto' : Number(e.target.value)
                  // оба значения пишутся явно, старое общее `topLimit` убирается (старые пакеты читаются как «одинаково на оба»)
                  void updateRound(round.id, { settings: { ...round.settings, topLimit: undefined,
                    topLimit2: v === 2 ? nv : (s.topLimit2 ?? s.topLimit ?? 0), topLimit4: v === 4 ? nv : (s.topLimit4 ?? s.topLimit ?? 0) } as never }).then(onChanged)
                }}>
                <option value="0">0 — выкл (если оба 0), иначе «нельзя»</option>
                <option value="auto">{v === 4 ? 'авто — треков ÷ команд ÷ 2' : 'авто — треков ÷ команд ÷ 4'}</option>
                {Array.from({ length: Math.max(totalTracks, 1) }, (_, i) => i + 1).map(n => <option key={n} value={String(n)}>{n}</option>)}
              </select>
              {v === 4 && (val !== '0' || (other !== undefined && String(other) !== '0')) && !locked && (rulesMentionTop(round.rules)
                ? <span className="ed-hintline">✓ уже есть в правилах раунда</span>
                : <button type="button" className="ed-btn" onClick={() => addRule(topRuleLine)}><EdIcon name="plus" /><span>В правила раунда</span></button>)}
            </Field>
          )
        })}
        </Group>
        <Group title="Ставки">
          <Field plain wide label={<label className="ed-chk"><input type="checkbox" checked={!!s.voidTies} disabled={locked}
            onChange={e => setNum({ voidTies: e.target.checked })} /><span>Одинаковые ставки гасятся</span></label>} />
          {!!s.voidTies && !locked && (rulesMentionVoid(round.rules)
            ? <span className="ed-hintline wide">✓ уже есть в правилах раунда</span>
            : <button type="button" className="ed-btn wide" onClick={() => addRule(MELODY_VOID_RULE)}><EdIcon name="plus" /><span>В правила раунда</span></button>)}
        </Group>
        <Group title="Автопроверка ответов">
          <Field plain wide help={<>Команды отвечают с телефонов, а проверяет сама игра: регистр, «ё», порядок слов, опечатки в длинных словах и латиница/кириллица
            (Pink = Пинк) не мешают. Точное совпадение засчитывается сразу, сомнительное ведущий решает одной кнопкой, явный промах — «неверно».
            Варианты ответа задаются у каждого трека кнопкой «варианты». По умолчанию выключено — игра идёт, как раньше.</>} helpTitle="Автопроверка"
            label={<label className="ed-chk"><input type="checkbox" checked={!!s.autoJudge} disabled={locked} data-testid="ed-autojudge"
              onChange={e => setNum({ autoJudge: e.target.checked })} /><span>Автопроверка ответов с телефонов</span></label>} />
          {!!s.autoJudge && (
            <Field label="Засчитывать часть ответа" wide
              help="Если ответ трека — «Исполнитель — Песня»: «целиком» — нужны обе части, одна часть уходит ведущему как сомнительная; «любую часть» — достаточно исполнителя или названия."
              helpTitle="Часть ответа">
              <select value={s.judgeParts === 'any' ? 'any' : 'all'} disabled={locked} aria-label="Засчитывать часть ответа" data-testid="ed-judgeparts"
                onChange={e => setNum({ judgeParts: e.target.value })}>
                <option value="all">Только целиком</option>
                <option value="any">Любую часть</option>
              </select></Field>)}
        </Group>
      </div>
    </section>

    <section className="ed-card ed-themes-card">
      <div className="ed-ch"><h4>Темы и треки</h4>
        <span className="ed-cnt" title="Треков в раунде">{totalTracks}</span>
        <InfoPop title="Угадай мелодию">Треки загружай ПОЛНЫМИ (нужны и первая секунда, и проигрывание целиком).</InfoPop>
        <span className="ed-sp" />
        {!locked && <button type="button" className="ed-btn" data-add-theme onClick={addTheme}>
          <EdIcon name="plus" /><span>Тема</span></button>}
        {!locked && dirty && <button type="button" className="ed-btn pri" onClick={async () => {
          await updateRound(roundRef.current.id, { settings: { ...roundRef.current.settings, themes: themesRef.current } as never })
          setDirty(false); onChanged()
        }}><EdIcon name="save" /><span>Сохранить темы</span></button>}
      </div>
      {themes.length > 0 && MOVE_HINT}
      <div className="ed-themes">
      {themes.map((t, ti) => (
        <div key={ti} className="ed-tcard">
          <div className="ed-thead mel-theme-head">
            <input value={t.name} placeholder={`Тема ${ti + 1}`} disabled={locked} aria-label={`Название темы ${ti + 1}`}
              onChange={e => upd(ts => ts.map((x, i) => i === ti ? { ...x, name: e.target.value } : x))} />
            <span className="ed-cnt" title="Треков в теме">{t.tracks.length}</span>
            <span className="ed-tops">
              <IconBtn icon="up" label="Тему выше" disabled={!canMove || ti === 0} onClick={() => swapThemes(ti, ti - 1)} />
              <IconBtn icon="down" label="Тему ниже" disabled={!canMove || ti === themes.length - 1} onClick={() => swapThemes(ti, ti + 1)} />
              <IconBtn icon="trash" danger label="Удалить тему" disabled={locked} onClick={() => upd(ts => ts.filter((_, i) => i !== ti))} />
            </span>
          </div>
          <div className="ed-tracks">
          {t.tracks.map((tr, i) => (
            <div key={i} className="ed-trwrap">
            <div className={`mel-track-row ed-trow ed-trow-m${dropAt && dropAt.ti === ti && dropAt.i === i ? ' drop' : ''}`}
              onDragOver={e => { if (dragRef.current && !locked) { e.preventDefault(); setDropAt({ ti, i }) } }}
              onDrop={e => { e.preventDefault(); const f = dragRef.current; dragRef.current = null; setDropAt(null); if (f) mv(ts => moveTrack(ts, f, { ti, i })) }}>
              <span className="ed-drag ed-grip hide-m" draggable={canMove} title="Перетащить трек (в другую строку или тему)" aria-label="Перетащить трек"
                onDragStart={e => { dragRef.current = { ti, i }; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', `${ti}-${i}`) }}
                onDragEnd={() => { dragRef.current = null; setDropAt(null) }}>⠿</span>
              <span className="ed-no">{i + 1}</span>
              {/* медиа сохраняется сразу: файл уже в хранилище */}
              <MediaSlot label="" packId={pack.id} accept="audio/*" max={1} onBusy={onBusy} compact iconOnly
                paths={tr.audio ? [tr.audio] : []}
                onChange={paths => void saveTracks(ts => ts.map((x, xi) => xi === ti ? {
                  ...x, tracks: x.tracks.map((y, yi) => yi === i ? { ...y, audio: paths[0] ?? '' } : y),
                } : x))} />
              <input className="mel-track-answer ed-ans" value={tr.correct} placeholder="правильный ответ" disabled={locked} aria-label={`Правильный ответ, трек ${i + 1}`}
                onChange={e => upd(ts => ts.map((x, xi) => xi === ti ? {
                  ...x, tracks: x.tracks.map((y, yi) => yi === i ? { ...y, correct: e.target.value } : y),
                } : x))} />
              <span className="mel-track-ops ed-rowacts">
                <button type="button" className={`ico ed-ib ed-vbtn${openVars.has(`${ti}-${i}`) ? ' on' : ''}${(tr.accept?.length ?? 0) ? ' has-n' : ''}`}
                  aria-label={`Варианты ответа: ${tr.accept?.length ?? 0}`} aria-expanded={openVars.has(`${ti}-${i}`)}
                  data-tip={`Варианты ответа (${tr.accept?.length ?? 0})`} data-testid={`ed-vbtn-${ti}-${i}`}
                  onClick={() => toggleVars(`${ti}-${i}`)}><EdIcon name="variants" size={18} />
                  {(tr.accept?.length ?? 0) > 0 && <i className="ed-ib-n">{tr.accept!.length}</i>}</button>
                <IconBtn icon="up" label="Трек выше" disabled={!canMove || (ti === 0 && i === 0)}
                  onClick={() => mv(ts => nudgeTrack(ts, { ti, i }, -1))} />
                <IconBtn icon="down" label="Трек ниже" disabled={!canMove || (ti === themes.length - 1 && i === t.tracks.length - 1)}
                  onClick={() => mv(ts => nudgeTrack(ts, { ti, i }, 1))} />
                {themes.length > 1 && <RowMenu icon="moveth" label="Перенести трек в другую тему" disabled={!canMove}
                  items={themes.map((x, xi) => xi === ti ? null : { icon: 'moveth', text: x.name || `Тема ${xi + 1}`,
                    run: () => mv(ts => moveTrackToTheme(ts, { ti, i }, xi)) }).filter(Boolean) as never} />}
                <IconBtn icon="trash" danger label="Удалить трек" disabled={locked}
                  onClick={() => upd(ts => ts.map((x, xi) => xi === ti
                    ? { ...x, tracks: x.tracks.filter((_, yi) => yi !== i) } : x))} />
              </span>
            </div>
            {openVars.has(`${ti}-${i}`) && (
              <MelodyVariants trackNo={i + 1} correct={tr.correct} accept={tr.accept ?? []} parts={s.judgeParts === 'any' ? 'any' : 'all'} locked={locked}
                onAccept={next => upd(ts => ts.map((x, xi) => xi === ti ? {
                  ...x, tracks: x.tracks.map((y, yi) => {
                    if (yi !== i) return y
                    const { accept: _drop, ...rest } = y; void _drop
                    return next.length ? { ...rest, accept: next } : rest
                  }),
                } : x))} />)}
            </div>
          ))}
          </div>
          {!locked && <div className="ed-addt"><button type="button" className="ed-addb mel-add-track"
            onDragOver={e => { if (dragRef.current) e.preventDefault() }}
            onDrop={e => { e.preventDefault(); const f = dragRef.current; dragRef.current = null; setDropAt(null); if (f) mv(ts => moveTrack(ts, f, { ti, i: ts[ti].tracks.length })) }}
            onClick={() => upd(ts => ts.map((x, i) => i === ti
              ? { ...x, tracks: [...x.tracks, { audio: '', correct: '' }] } : x))}><EdIcon name="plus" /><span>трек</span></button>
            <span className="ed-drophint hide-m">сюда можно бросить трек</span></div>}
        </div>
      ))}
      </div>
    </section>
    </>
  )
}


// ── «Скачки бульдогов» ──
function RaceEditor({ pack, round, locked, set }: {
  pack: LoadedPack; round: LoadedRound; locked: boolean; set: (patch: RaceSettings) => void
}) {
  const s = round.settings as RaceSettings
  const dogs = dogNames(s)
  // Пробел в конце и пустое поле нужны во время ввода. Прежние пакеты
  // с заменённым набором кличек продолжают показывать имена с проектора.
  const values = dogs.map((name, i) => {
    const raw = s.dogs?.[i]
    return typeof raw === 'string' && (!raw.trim() || raw.trim() === name) ? raw : name
  })
  return (
    <div className="ed-card ed-melset"><h4>«Скачки бульдогов»</h4>
      <div className="ed-hint">Финал-лотерея: команды выбирают бульдога 1–5 (Фрэнк, Зефир, Рокки, Пупс, Луна), забег решает
        случайный сид, который создаётся в момент нажатия «Старт!» — победителя не знает
        никто, включая ведущего. Баллы: 1 место — 5, 2 — 4, 3 — 3, 4 — 2, 5 — 1.</div>
      <div className="ed-grid2">
        <div className="ed-field">
          <label htmlFor="race-arena">Арена</label>
          <select id="race-arena" aria-label="Арена" value={raceArenaId(s)} disabled={locked}
            onChange={e => set({ arenaId: e.target.value === 'winter' ? 'winter' : 'night' })}>
            <option value="night">Ночной забег</option>
            <option value="winter">Новогодняя</option>
          </select>
        </div>
        {dogs.map((name, i) => (
          <div className="ed-field" key={i}><label htmlFor={`race-dog-${i}`}>Бульдог №{i + 1}</label>
            <input id={`race-dog-${i}`} value={values[i]} placeholder={name} disabled={locked}
              onChange={e => set({ dogs: values.map((x, xi) => xi === i ? e.target.value : x) })} />
          </div>
        ))}
        <div className="ed-field" role="group" aria-labelledby="race-music">
          <span id="race-music">Музыка забега</span>
          {locked ? <div>{s.race_music?.split(/[?#]/)[0].split('/').pop() || '—'}</div> :
            <MediaSlot label="" packId={pack.id} accept="audio/*" max={1}
              paths={s.race_music ? [s.race_music] : []}
              onChange={paths => set({ race_music: paths[0] ?? '' })} />}
          <div className="ed-hint">Играет, пока бегут. Пусто — возьмётся общая фоновая музыка пакета</div>
        </div>
        <div className="ed-field"><label>Время дистанции, сек (20–120)
            <NumField
              value={s.courseSec ?? DEFAULT_COURSE_SEC}
              min={COURSE_SEC_MIN}
              max={COURSE_SEC_MAX}
              disabled={locked}
              onCommit={v => set({ courseSec: v || DEFAULT_COURSE_SEC })} />
          </label>
          <div className="ed-hint">За это время дистанцию пробежит бульдог с обычным темпом; весь забег с остановками ≈ 1,3–1,8 раза дольше (по умолчанию 42 → ≈ 1–1,5 минуты)</div>
        </div>
      </div>
    </div>
  )
}

/** Банк блица (9.80): неотыгранные вопросы переезжают между квизами.
 *  «Забрать» — все вопросы из банка в этот раунд (из банка они уходят);
 *  «Вернуть» — неотыгранные отсюда обратно в банк (обычно это делает сам
 *  проектор в конце блица — кнопка на случай, если не смог). */
function BlitzPoolCard({ roundId, questions, locked, onChanged }: {
  questions: LoadedRound['questions']
  roundId: string; locked: boolean; onChanged: () => void
}) {
  const [inBank, setInBank] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const hint = useHint()
  useEffect(() => {
    let alive = true
    void blitzBankCount().then(n => { if (alive) setInBank(n) }).catch(() => { if (alive) setInBank(null) })
    return () => { alive = false }
  }, [roundId, questions])
  const run = async (what: 'take' | 'return') => {
    if (locked) return hint.show('Пакет закрыт для правок — вопросы не перенести')
    if (busy) return
    if (what === 'return') {
      // Отметки «показан» нет ни у одного вопроса: либо блиц ещё не играли,
      // либо игра шла без связи с облаком (локальный режим) — тогда отметки
      // не записались, и в банк ушли бы и уже сыгранные вопросы
      const pc = await blitzPlayedCount(roundId).catch(() => null)
      if (pc && pc.played === 0 && pc.total > 0 && !confirm(
        `Ни один вопрос этого блица не отмечен сыгранным. Блиц ещё не играли или игра шла без интернета?\n\n`
        + `Вернуть в банк все ${pc.total}? Если какие-то уже звучали в зале — они приедут в следующий квиз.`)) return
    }
    setBusy(true); setMsg('')
    try {
      const n = what === 'take' ? await takeBlitzFromBank(roundId) : await returnUnplayedBlitz(roundId)
      setMsg(what === 'take'
        ? (n ? `Забрано из банка: ${n}` : 'В банке блица нет новых вопросов')
        : (n ? `Вернулось в банк: ${n}` : 'Возвращать нечего — всё отыграно или уже в банке'))
      setInBank(await blitzBankCount().catch(() => null))
      onChanged()
    } catch (e) {
      setMsg(`Не получилось: ${e instanceof Error ? e.message : String(e)}`)
    } finally { setBusy(false) }
  }
  return (
    <div className="ed-blitz-pool">
      <div className="ed-blitz-pool-head">Банк блица{inBank != null && <b> · ждут {inBank}</b>}</div>
      <div className="ed-hint">Неотыгранные вопросы блица переезжают из квиза в квиз: в конце
        блица проектор сам возвращает в банк всё, что не успели показать, а сюда их можно забрать
        одной кнопкой. Повторно одно и то же не задвоится.</div>
      <div className="ed-addrow">
        <button onClick={() => void run('take')} disabled={busy}>📥 Забрать все из банка блица</button>
        <button className="ghost" onClick={() => void run('return')} disabled={busy}>📤 Вернуть неотыгранные в банк</button>
        <Hint text={hint.text} />
      </div>
      {msg && <div className="ed-blitz-pool-msg">{msg}</div>}
    </div>
  )
}

