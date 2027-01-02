import { useState } from 'react'
import type { EditorUser } from '../../lib/auth'
import type { LoadedPack } from '../../lib/packLoader'
import { setPackStatus, setPackTheme, setPackSettings } from '../../lib/editorApi'
import { MediaSlot } from './QuestionForm'
import { supabase } from '../../lib/supabase'
import type { Problem } from '../../lib/validate'
import { InfoSlidesModal } from './InfoSlidesModal'
import { EdIcon, Seg, Field, Group } from './EdUi'
import { STATUS_RU } from './editorLabels'
import { PackExport } from './PackExport'
import { TvPublication } from './TvPublication'
import { MediaCleanup } from './MediaCleanup'
import type { usePackOptions } from './usePackOptions'

interface Props {
  pack: LoadedPack
  user: EditorUser
  locked: boolean
  loadError: boolean
  reload: () => void
  mediaSizeMb: number | null | undefined
  options: ReturnType<typeof usePackOptions>
  check: {
    phase: 'idle' | 'running' | 'done'
    problems: Problem[] | null
    run: () => Promise<void>
    reset: () => void
    open: () => void
  }
}

export function PackSettings({ pack, user, locked, loadError, reload, mediaSizeMb, options, check }: Props) {
  const [uploads, setUploads] = useState(0)
  const uploadChanged = (inProgress: boolean) => setUploads(n => Math.max(0, n + (inProgress ? 1 : -1)))
  const { slidesOpen, setSlidesOpen, nameDraft, setNameDraft, nameErr, saveName, savingOption, saveOption } = options
  const { phase: checkPhase, problems, run: runCheck, open: openProblems } = check
  const isBank = pack.status === 'bank'

  return (
    <section className="ed-card ed-settings" aria-busy={savingOption}>
      <fieldset className="ed-setgrid" disabled={uploads > 0 || savingOption || locked || checkPhase === 'running'}>
        <Group title="Пакет">
          <Field label="Название пакета" wide>
            <input value={nameDraft} disabled={locked} aria-label="Название пакета" onChange={e => setNameDraft(e.target.value)}
              onBlur={saveName}
              onKeyDown={e => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur() }} />
            {nameErr && <div className="ed-hint" style={{ color: 'var(--danger, #f87171)' }} role="alert">{nameErr}</div>}
          </Field>
          <Field label="Статус" wide help="«Проверить» ищет проблемы в любой момент, даже если пакет готов. «Готов» ставится, только если проблем нет. «Черновик» можно вернуть в любой момент." helpTitle="Статус пакета">
            {user.role === 'owner'
              ? <>
                  <div className="ed-stt">
                    <Seg label="Статус пакета" value={pack.status === 'draft' || pack.status === 'ready' ? pack.status : null} disabled={isBank || checkPhase === 'running'}
                      options={[{ v: 'draft', label: 'Черновик' }, { v: 'ready', label: 'Готов', icon: 'check' }]}
                      onChange={v => {
                        if (v === 'ready') return void runCheck()
                        // пакет «в игре» нельзя тихо уронить в черновик — спрашиваем
                        if (pack.status === 'active' && !confirm('Пакет сейчас помечен «идёт игра». Перевести в черновик?')) return
                        check.reset(); void saveOption(() => setPackStatus(pack.id, 'draft'))
                      }} />
                    <button type="button" className="ed-btn" disabled={checkPhase === 'running'} onClick={() => void runCheck()}
                      title="Ищет проблемы в любой момент, даже если пакет готов">
                      <EdIcon name={checkPhase === 'running' ? 'reset' : 'check'} /><span>{checkPhase === 'running' ? 'Проверяем…' : 'Проверить'}</span></button>
                  </div>
                  <div className="ed-check-res" role="status" aria-live="polite">
                    {checkPhase === 'running' && <span className="ed-hintline">Проверяем пакет…</span>}
                    {checkPhase === 'done' && problems && problems.length === 0 &&
                      <span className="ed-check-ok"><EdIcon name="check" size={16} />Проверка пройдена — проблем нет</span>}
                    {checkPhase === 'done' && problems && problems.length > 0 &&
                      <button type="button" className="ed-check-bad" onClick={openProblems}><EdIcon name="warn" size={16} /><span>Проблем: {problems.length} — открыть список</span></button>}
                  </div>
                  {isBank && <div className="ed-hint">Это банк вопросов — статус не меняется (иначе он перестанет быть банком).</div>}
                  {!isBank && pack.status !== 'draft' && pack.status !== 'ready' && <div className="ed-hint">Сейчас: {STATUS_RU[pack.status]}</div>}
                </>
              : <b>{STATUS_RU[pack.status]}</b>}
          </Field>
          {user.role === 'owner' && (
            <Field label="Доступ" wide help="Приватный пакет виден только владельцам: редакторы его не увидят в списке и не откроют. «Для редакторов» — виден всем, кто входит в редактор. Жёсткое серверное ограничение (RLS) добавим вместе со входом хоста." helpTitle="Кто видит пакет">
              <Seg label="Доступ к пакету" value={pack.is_private ? 'private' : 'editors'}
                options={[{ v: 'editors', label: 'Для редакторов', icon: 'users' }, { v: 'private', label: 'Приватный', icon: 'lock' }]}
                onChange={v => void saveOption(async () => {
                  const { error } = await supabase.from('packs').update({ is_private: v === 'private' }).eq('id', pack.id).select('id').single()
                  if (error) throw error
                })} />
            </Field>
          )}
          <div className="ed-pair wide">
          <Field label="Тема оформления">
            <select value={pack.theme} disabled={locked} aria-label="Тема оформления"
              onChange={e => void saveOption(() => setPackTheme(pack.id, e.target.value))}>
              <option value="classic">Классика</option>
              <option value="new_year">Новый год</option>
              <option value="potter">Магия</option>
              <option value="ny_book">Новый год · Книга (в разработке)</option>
              <option value="ny_home">Новый год · Тёплый дом (в разработке)</option>
              <option value="enchanted_forest">Волшебный лес</option>
              <option value="theatre">Театр</option>
            </select>
          </Field>
          <Field label="Как играем" help="Бумага: блок «ответы команд» скрыт, баллы вводит ведущий вручную в админке; раунды «Своя игра» и «Угадай мелодию» в этом режиме пропускаются (им нужны телефоны).">
            <select value={pack.settings?.play_mode ?? 'phones'} aria-label="Как играем"
              onChange={ev => void saveOption(() => setPackSettings(pack.id, { ...(pack.settings ?? {}), play_mode: ev.target.value as never }, pack.updated_at))}>
              <option value="phones">на телефонах</option>
              <option value="paper">на бумаге</option>
            </select>
          </Field>
          </div>
        </Group>

        <Group title="Ответы по умолчанию">
          <Field label="Показ ответов" wide help="Настройка по умолчанию для раундов; в раунде можно переопределить.">
            <select value={pack.settings?.answers_reveal ?? 'after_round'} aria-label="Показ ответов (по умолчанию)"
              onChange={ev => void saveOption(() => setPackSettings(pack.id, { ...(pack.settings ?? {}), answers_reveal: ev.target.value as never }, pack.updated_at))}>
              <option value="after_question">сразу после вопроса</option>
              <option value="after_round">в конце раунда</option>
              <option value="never">не показывать</option>
            </select>
          </Field>
          <Field label="Правок ответа" wide help="Сколько раз команда может переписать ответ. Стереть ответ можно всегда.">
            <select value={pack.settings?.max_edits ?? 2} aria-label="Правок ответа (по умолчанию)"
              onChange={ev => void saveOption(() => setPackSettings(pack.id, { ...(pack.settings ?? {}), max_edits: Number(ev.target.value) }, pack.updated_at))}>
              <option value={0}>без правок</option><option value={1}>1</option>
              <option value={2}>2</option><option value={3}>3</option>
              <option value={-1}>без ограничений</option>
            </select>
          </Field>
        </Group>

        <Group title="Музыка" className="ed-music">
          {([
            ['bg_music', 'Фоновая', 'Один трек на весь пакет — экономит место. Раунд может переопределить.'],
            ['lobby_music', 'Лобби', 'Играет на экране ожидания, пока собираются команды. Если пусто — общая фоновая музыка.'],
            ['title_music', 'Титульный экран', undefined],
            ['finale_music', 'Финал / табло', 'Если пусто — играет общая фоновая музыка.'],
          ] as const).map(([key, label, help]) => (
            <Field key={key} label={label} help={help}>
              <MediaSlot label="" packId={pack.id} accept="audio/*" max={1} compact
                paths={pack.settings?.[key] ? [pack.settings[key] as string] : []}
                onBusy={uploadChanged}
                onChange={paths => void saveOption(() =>
                  setPackSettings(pack.id, { ...(pack.settings ?? {}), [key]: paths[0] }, pack.updated_at))} />
            </Field>
          ))}
        </Group>

        <Group title="Заставки и слайды">
          <Field plain wide label={<label className="ed-chk"><input type="checkbox" checked={!!pack.settings?.show_intro}
              onChange={ev => void saveOption(() => setPackSettings(pack.id, { ...(pack.settings ?? {}), show_intro: ev.target.checked }, pack.updated_at))} />
              <span>Интро перед 1-м раундом</span></label>} help="Отсчёт, пролёт по фразам, разлом экрана — киберпанк-заставка на весь экран. Идёт один раз, сразу после лобби и перед слайдом «lobby» (если он есть) или раундом 1." />
          <Field plain wide label={<label className="ed-chk"><input type="checkbox" checked={!!pack.settings?.show_final_cinematic}
              onChange={ev => void saveOption(() => setPackSettings(pack.id, { ...(pack.settings ?? {}), show_final_cinematic: ev.target.checked }, pack.updated_at))} />
              <span>Финальная заставка перед финалом</span></label>} help="Дрон летит через киберпанк-пространство мимо надписей, врезается в последнюю — экран трескается и рассыпается. Идёт один раз, сразу после последнего вопроса, ДО ретроспективы по раундам и показа победителя." />
          <Field label="Слайды-брифинги" wide help="Правила, туториал, реклама. Показываются кнопкой из админки в любой момент игры — к раундам не привязаны.">
            <button type="button" className="ed-btn wide" onClick={() => setSlidesOpen(true)}>
              <EdIcon name="slides" /><span>Открыть редактор слайдов · {(pack.settings?.info_slides ?? []).length}</span></button>
          </Field>
          {slidesOpen && (
            <InfoSlidesModal pack={pack} loaded={pack} reload={reload}
              onClose={() => setSlidesOpen(false)} />
          )}
        </Group>

      </fieldset>
      <fieldset className="ed-setgrid" disabled={uploads > 0 || savingOption || loadError || checkPhase === 'running'}>
        <Group title="Выгрузка">
          <PackExport key={pack.id} pack={pack} />
          {user.role === 'owner' && !isBank && <TvPublication key={user.id + ':' + pack.id} pack={pack} ownerId={user.id} />}
        </Group>

        <Group title="Хранилище">
          <div className="ed-hintline wide"><EdIcon name="help" size={14} />В папке пакета <b>{mediaSizeMb === undefined ? '…' : mediaSizeMb === null ? 'нет данных' : `${mediaSizeMb} МБ`}</b></div>
          <div className="ed-expo wide"><MediaCleanup pack={pack} owner={user.role === 'owner'} onDone={reload} /></div>
        </Group>
      </fieldset>
    </section>
  )
}
