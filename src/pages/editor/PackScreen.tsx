import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { EditorUser } from '../../lib/auth'
import { canEditPack, isLiveNow, whyReadOnly } from '../../lib/packRights'
import { loadPack, type LoadedPack } from '../../lib/packLoader'
import { estimateRoundMinutes } from '../../lib/duration'
import { setPackStatus, listPackPlays } from '../../lib/editorApi'
import { RoundTiles } from './RoundTiles'
import { packMediaSize } from '../../lib/mediaUpload'
import { validatePack, type Problem } from '../../lib/validate'
import { RoundScreen } from './RoundScreen'
import { EdIcon, EdToolbar, Chip, IconBtn } from './EdUi'
import { MECH_SHORT, STATUS_RU, THEME_RU } from './editorLabels'
import { AddRound } from './AddRound'
import { PackSettings } from './PackSettings'
import { usePackOptions } from './usePackOptions'

import { Rehearsal, checkSignature, type Report } from './Rehearsal'

// ── Экран пакета ──
export function PackScreen({ packId, user, onBack }: {
  packId: string; user: EditorUser; onBack: () => void
}) {
  const [pack, setPack] = useState<LoadedPack | null>(null)
  // Индекс может измениться при перезагрузке после правок другого редактора.
  const [openRoundId, setOpenRoundId] = useState<string | null>(null)
  const [targetId, setTargetId] = useState<string>()
  const [rehearsing, setRehearsing] = useState(false)
  const [report, setReport] = useState<Report | null>(null)
  const [problems, setProblems] = useState<Problem[] | null>(null)
  const [adding, setAdding] = useState(false)
  const [view, setView] = useState<'pack' | 'settings'>('pack')
  // «Проверить» должна отвечать у самой кнопки: idle → «проверяем…» → итог строкой рядом (замечание ведущего 10.109)
  const [checkPhase, setCheckPhase] = useState<'idle' | 'running' | 'done'>('idle')
  const [playsN, setPlaysN] = useState(0)
  // результат «Проверить» привязан к содержимому пакета: любая сохранённая правка делает его устаревшим
  const [checkedSig, setCheckedSig] = useState<string | null>(null)
  const packSig = useMemo(() => pack ? checkSignature(pack) : '', [pack])

  const [loadError, setLoadError] = useState(false)
  const latest = useRef(0)
  const protectedRound = useRef<string | null>(null)
  const onDraft = useCallback((id: string | null) => { protectedRound.current = id }, [])
  const [detachedRound, setDetachedRound] = useState(false)
  const checking = useRef(false)
  const reloadP = useCallback(async () => {
    const id = latest.current + 1
    latest.current = id
    try {
      const data = await loadPack(packId, true, true)
      if (id !== latest.current) return
      // Удаление раунда другим редактором не должно размонтировать
      // форму с правками. Оставляем локальную копию до явного закрытия.
      if (protectedRound.current && !data.rounds.some(r => r.id === protectedRound.current)) {
        setDetachedRound(true)
        setLoadError(true)
        return
      }
      setDetachedRound(false)
      setPack(data)
      setOpenRoundId(open => open && data.rounds.some(r => r.id === open) ? open : null)
      setLoadError(false)
    } catch { if (id === latest.current) setLoadError(true) }
  }, [packId])
  const reload = useCallback(() => void reloadP(), [reloadP])
  useEffect(() => {
    reload()
    return () => { latest.current++; checking.current = false }
  }, [reload])
  useEffect(() => {
    if (report && report.signature !== packSig) setReport(null)
    if (checkedSig !== null && checkedSig !== packSig) { setProblems(null); setCheckPhase('idle'); setCheckedSig(null) }
  }, [packSig, checkedSig, report])
  useEffect(() => {
    let off = false
    listPackPlays(packId).then(p => { if (!off) setPlaysN(p.length) }).catch(() => {})
    return () => { off = true }
  }, [packId])

  // При выходе из раунда или после очистки pack.updated_at может не измениться.
  const [mediaSizeMb, setMediaSizeMb] = useState<number | null | undefined>()
  useEffect(() => {
    let off = false
    if (!pack || openRoundId) return
    void packMediaSize(packId).then(mb => { if (!off) setMediaSizeMb(mb) }).catch(() => { if (!off) setMediaSizeMb(null) })
    return () => { off = true }
  }, [packId, pack, openRoundId])

  const locked = loadError || !pack || !canEditPack(user, pack)
  const options = usePackOptions(pack, locked, reloadP)
  if (!pack) return loadError ? <section role="alert" className="ed-card ed-retry">
    <strong>Не удалось открыть пакет</strong>
    <button className="ed-btn pri" onClick={() => { setLoadError(false); reload() }}>Повторить</button>
    <button className="ed-btn" onClick={onBack}>К списку пакетов</button>
  </section> : <div role="status">Загрузка пакета…</div>
  const liveNow = isLiveNow(pack)
  const readOnlyWhy = whyReadOnly(user, pack)
  // банк — хранилище, а не игра: игровые настройки в нём бессмысленны
  const isBank = pack.status === 'bank'

  const openRound = (index: number) => {
    if (!checking.current && !rehearsing) {
      setTargetId(undefined)
      setOpenRoundId(pack.rounds[index]?.id ?? null)
    }
  }
  const jump = ({ roundIdx, questionIdx }: Problem) => {
    if (checking.current || rehearsing) return
    if (roundIdx < 0) { setView('settings'); return }
    const round = pack.rounds[roundIdx]
    if (!round) return
    // Валидатор и прогон нумеруют только видимые вопросы. При открытии ищем по id.
    const target = questionIdx == null ? undefined : round.questions.filter(q => !q.hidden)[questionIdx]
    setTargetId(target?.id)
    setOpenRoundId(round.id)
  }
  const openRoundIdx = pack.rounds.findIndex(r => r.id === openRoundId)
  if (openRoundIdx >= 0) {
    return <RoundScreen key={pack.rounds[openRoundIdx].id} pack={pack} roundIdx={openRoundIdx} initialQuestionId={targetId} user={user} loadError={loadError}
      detachedRound={detachedRound} onDraft={onDraft}
      onBack={() => { onDraft(null); setOpenRoundId(null); reload() }} onChanged={reload} />
  }

  const runCheck = async () => {
    if (checking.current || rehearsing || locked || options.savingOption) return
    checking.current = true
    let validated = false
    setCheckedSig(null)
    setProblems(null)
    setCheckPhase('running')
    try {
      if (options.renameP.current) await options.renameP.current
      const generation = latest.current
      // Обе кнопки используют одну проверку. За время ожидания содержимое
      // мог изменить и другой редактор, проверяем свежий снимок пакета.
      await new Promise(r => setTimeout(r, 350))
      if (!checking.current || generation !== latest.current) { setCheckPhase('idle'); return }
      const current = await loadPack(packId, true, true)
      if (!checking.current || generation !== latest.current) { setCheckPhase('idle'); return }
      const probs = validatePack(current)
      validated = true
      setPack(current)
      setProblems(probs)
      setCheckedSig(checkSignature(current))
      if (probs.length === 0 && current.status === 'draft' && canEditPack(user, current)) {
        await setPackStatus(current.id, 'ready')
        reload()
      }
      setCheckPhase('done')
    } catch {
      if (!checking.current) return
      if (validated) alert('Проверка завершена, но статус пакета не сохранён.')
      else setLoadError(true)
      setCheckPhase('idle')
      setProblems(null)
      setCheckedSig(null)
    } finally { checking.current = false }
  }
  const openProblems = () => {
    setView('pack')
    setTimeout(() => document.getElementById('ed-problems')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }
  const fmtMin = (m: number) => m >= 60 ? `${Math.floor(m / 60)} ч ${String(m % 60).padStart(2, '0')} мин` : `${m} мин`
  const playsWord = (n: number) => `${n} ${n % 100 >= 11 && n % 100 <= 14 ? 'отыгрышей' : n % 10 === 1 ? 'отыгрыш' : n % 10 >= 2 && n % 10 <= 4 ? 'отыгрыша' : 'отыгрышей'}`
  const total = pack.rounds.reduce((n, r) => n + estimateRoundMinutes(r), 0)
  const playLbl = (pack.settings?.play_mode ?? 'phones') === 'paper' ? 'на бумаге' : 'на телефонах'
  const revealLbl = { after_question: 'ответы сразу', after_round: 'ответы в конце раунда', never: 'ответы не показываются' }[pack.settings?.answers_reveal ?? 'after_round']
  const editsN = pack.settings?.max_edits ?? 2
  const themeRu = THEME_RU[pack.theme] ?? pack.theme

  return (
    <div className="ed-pack">
      <header className="ed-hd">
        <IconBtn icon="back" label="К списку пакетов" onClick={() => void (options.renameP.current ?? Promise.resolve()).then(onBack)} className="ed-hd-back" />
        <div className="ed-hd-t">
          <div className="ed-h">{pack.name}</div>
          <div className="ed-sub">{isBank ? pack.is_private ? 'Приватная библиотека' : 'Общая библиотека' : view === 'settings' ? 'настройки пакета' : `${STATUS_RU[pack.status]} · тема: ${themeRu}`}</div>
        </div>
      </header>
      <EdToolbar label="Пакет" items={[
        { key: 'add', icon: 'plus', label: isBank ? 'Добавить рубрику' : 'Добавить раунд', short: isBank ? 'Рубрика' : 'Раунд', disabled: rehearsing || checkPhase === 'running', hidden: locked, onClick: () => setAdding(true) },
        { key: 'pack', icon: 'pack', label: isBank ? 'Рубрики' : 'Пакет', disabled: checkPhase === 'running', active: view === 'pack', onClick: () => setView('pack') },
        { key: 'settings', icon: 'sliders', label: 'Настройки', disabled: rehearsing, active: view === 'settings', onClick: () => setView('settings') },
      ]} />
      <div className="ed-main">
      {loadError && <div className="ed-card ed-retry" role="alert">Не удалось обновить пакет. На экране прежние данные.
        <button className="ed-btn" onClick={reload}>Обновить пакет</button></div>}
      {/* Молчаливой серости больше нет: если правки закрыты — сказано, почему.
          Если пакет прямо сейчас играется — предупреждение, а не блокировка. */}
      {readOnlyWhy && <div className="ed-note ed-note-lock"><EdIcon name="lock" /><span>{readOnlyWhy}</span></div>}
      {!readOnlyWhy && liveNow &&
        <div className="ed-note ed-note-live"><EdIcon name="play" /><span>Пакет сейчас в игре — правки видны на
          проекторе сразу. Лучше дождаться конца игры.</span></div>}
      {adding && <AddRound isBank={isBank} packId={pack.id} nextPos={pack.rounds.length}
        onDone={created => { setAdding(false); if (created) reload() }} />}

      {view === 'settings' ? (
        <PackSettings pack={pack} user={user} locked={locked} loadError={loadError}
          reload={reload} mediaSizeMb={mediaSizeMb} options={options}
          check={{ phase: checkPhase, problems, run: runCheck, open: openProblems, reset: () => setCheckPhase('idle') }} />
      ) : (<>
        {isBank ? <div className="ed-note">Чтобы добавить вопросы в игру, откройте нужный раунд и нажмите «Из банка».</div> :
        <section className="ed-card ed-sum"><div className="ed-ch"><h4>Пакет</h4><span className="ed-hintline ed-hide-m">настройки, статус, выгрузка — кнопка «Настройки» в панели</span></div>
          <p className="ed-hintline ed-show-m">настройки, статус, выгрузка — кнопка «Настройки» в панели</p>
          <div className="ed-chips">
            <Chip tone={pack.status === 'ready' ? 'ok' : pack.status === 'active' ? 'amber' : undefined}>{STATUS_RU[pack.status]}</Chip>
            {user.role === 'owner' && <Chip>{pack.is_private ? 'приватный' : 'для редакторов'}</Chip>}
            <Chip tone="accent">{themeRu}</Chip>
            <Chip>{playLbl}</Chip>
            <Chip>{revealLbl}</Chip>
            <Chip>{editsN === -1 ? 'правок без ограничений' : `правок: ${editsN}`}</Chip>
            <Chip>папка {mediaSizeMb === undefined ? '…' : mediaSizeMb === null ? 'нет данных' : `${mediaSizeMb} МБ`}</Chip>
            {playsN > 0 && <Chip>{playsWord(playsN)}</Chip>}
          </div>
        </section>}

        {!isBank && <Rehearsal source={pack} signature={packSig} report={loadError ? null : report}
          save={setReport} onBusy={setRehearsing} open={jump} reload={reload}
          disabled={loadError || adding || checkPhase === 'running' || options.savingOption} />}

        {problems && (
          <section id="ed-problems" className={`ed-card ed-problems${problems.length ? '' : ' ok'}`}>
            <div className="ed-ch"><h4>{problems.length === 0 ? 'Проблем нет' : `Проблемы · ${problems.length}`}</h4>
              <IconBtn icon="close" label="Закрыть список" className="ed-x" onClick={() => setProblems(null)} /></div>
            {problems.length === 0 ? <div className="ed-prob-ok"><EdIcon name="check" />Проверка пройдена — проблем нет{pack.status === 'ready' ? ' (пакет готов)' : ''}.</div> : (
              <ul className="ed-prob-list">
                {problems.map((p, i) => (
                  <li key={i}><button type="button" className="ed-prob" disabled={rehearsing}
                    onClick={() => jump(p)}>
                    <EdIcon name="warn" size={16} />
                    <span className="ed-prob-t">{p.roundIdx >= 0 && <b>Раунд {p.roundIdx + 1}{p.questionIdx !== undefined && <>, вопрос {p.questionIdx + 1}</>}: </b>}{p.text}</span>
                    {p.roundIdx >= 0 && <EdIcon name="right" size={16} />}
                  </button></li>
                ))}
              </ul>
            )}
          </section>
        )}

        <section className="ed-card"><div className="ed-ch"><h4>{isBank ? 'Рубрики' : 'Раунды'} · {pack.rounds.length}</h4>
          {!isBank && total > 0 && <span className="ed-cnt" title="Сумма по раундам, без перерывов и финала">≈ {fmtMin(total)}</span>}
          <span className="ed-sp" />{!isBank && <span className="ed-hintline ed-hide-m">нажми на раунд, чтобы открыть · перетащи, чтобы поменять порядок (на телефоне — удержи) · порядок: сверху вниз по колонкам</span>}</div>
        <RoundTiles pack={pack} problems={problems} locked={locked || rehearsing} mechShort={MECH_SHORT} onOpen={openRound} onChanged={reloadP} />
        </section>
      </>)}
      </div>
    </div>
  )
}
