import { useRef, useState } from 'react'
import { SecretAnswer } from '../../components/SecretAnswer'
import { TeamName } from '../../components/TeamName'
import { useAnswers } from '../../hooks/useAnswers'
import { useEnsureMelodyStars } from '../../hooks/useEnsureMelodyStars'
import type { useGameState } from '../../hooks/useGameState'
import { useMelodyAutoJudge } from '../../hooks/useMelodyAutoJudge'
import { useNow } from '../../hooks/useNow'
import { useTeams } from '../../hooks/useTeams'
import { runAction as trackAction } from '../../lib/actionStatus'
import { melodyIdle, melodyFree, melodyKeys, melodySpin, melodyPlaySnippetIfFresh, melodyRevealMiss, melodyToBoard, guardMelody, melodyBidSec, melodyEmergencyClose, melodyAcceptAnswer, melodyPick, melodyPoints } from '../../lib/melody'
import { melodyClick, gradeMelody, passMelody, overrideMelodyMissClick } from '../../lib/melodyActions'
import { withTopOnStart, setTopLimit, topFor, topLeft, topLimitAutoFor, currentTopLimits, resolveTopLimits, bidView, melodyRuleLines, melodyVoidNote, MELODY_POINTS_LINE } from '../../lib/melodyAuction'
import { judgeReasonText } from '../../lib/melodyJudge'
import { autoMissOf, currentJudge, jlogOf, judgeScopeOf, judgeStatusText, JUDGE_VERDICT_MARK, ADMIN_MISS_PASS_MS, missWaitMs } from '../../lib/melodyJudgeFlow'
import { starsFor, starsOn, starMultFor, starPoints, starVisible, setStars, starsLabel, starsCountNow, withStarsOnStart } from '../../lib/melodyStars'
import type { LoadedPack } from '../../lib/packLoader'
import type { Answer, MelodySettings, MelodyState, Team } from '../../types/quiz'
import { MainButton } from './Dock'

/** Сколько секунд осталось до автопередачи хода после промаха (тик 0,5 с, серверные часы). */
function MissCountdown({ at, passMs }: { at: string; passMs: number }) {
  const now = useNow(500)
  return <>{Math.ceil(missWaitMs(at, now, passMs) / 1000)}</>
}

/** Журнал автопроверки по трекам (10.114): что ответили команды и какой был вердикт. Спорное/промах можно засчитать «задним
 *  числом» (`overrideMelodyMiss`: ветка по свежему состоянию). Правильный ответ тут НЕ показывается — только слова команд. */
function JudgeLog({ m, teams, answers, gameState, keys, themes, skipTeam, openByDefault }: {
  m: MelodyState; teams: Team[]; answers: Answer[]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  keys: string[]; themes?: MelodySettings['themes']; skipTeam?: string; openByDefault?: boolean
}) {
  // строки журнала — только этого раунда и этой игры (10.115): ключи треков `0-0` повторяются в каждом раунде
  const scope = { round: gameState.round_number, game: gameState.game_id }
  const rows = keys.flatMap(k => jlogOf(m, k, scope).filter(e => e.team !== skipTeam).map(e => ({
    k, e, row: answers.find(a => a.team_id === e.team && a.question_ref === `q-mel-${k}`),
  })))
  // «верно» от автомата без оценки в строке ответа (сеть упала между записью экрана и оценкой; экран уже ушёл на доску,
  // и починка победителя на разборе не сработает) — тоже предлагается засчитать (10.115)
  const needs = (e: { verdict: string }, row?: Answer) => !!row && row.is_correct !== true && (e.verdict !== 'ok' || row.is_correct == null)
  const todo = rows.filter(r => needs(r.e, r.row))
  const shown = themes ? rows : todo
  if (shown.length === 0) return null
  const label = (k: string) => { const [a, b] = k.split('-').map(Number); return `${themes?.[a]?.name ?? '—'} · трек ${(b || 0) + 1}` }
  return (
    <details className="adm-jlog" open={openByDefault} data-testid="adm-jlog">
      <summary>{themes ? `Автопроверка по трекам (${rows.length})` : `Можно засчитать (${todo.length})`}</summary>
      {shown.map(({ k, e, row }) => {
        const t = teams.find(x => x.id === e.team)
        const can = needs(e, row)
        return (
          <div key={`${k}-${e.team}`} className="adm-tally">
            <span>{themes ? `${label(k)} · ` : ''}<b style={{ color: t?.color }}>{t?.name ?? '—'}</b> {JUDGE_VERDICT_MARK[e.verdict]} «{e.text}»{e.by === 'host' ? ' · решил ведущий' : ''}</span>
            {can && row ? <button className="adm-btn" onClick={() => runMelodyButton('засчитать задним числом', () => overrideMelodyMissClick(gameState, row, answers))}>✓ ЗАСЧИТАТЬ</button> : <span />}
          </div>
        )
      })}
    </details>
  )
}

/** Пульт «Угадай мелодию» (8.86) — все девять стадий раунда.
 *
 *  Стадий действительно девять, а не шесть: два коротких автошага
 *  (рулетка/секунда трека) и проигрывание отрывка кнопок не имеют вовсе —
 *  экран просто ждёт, как и проектор; ход ВТОРОЙ команды («передан ход») —
 *  отдельная стадия с теми же кнопками, но другими подписями и другой ценой
 *  ответа. Переходы — общие с проектором (lib/melody.ts + melodyActions.ts). */
export function MelodyControls({ round, gameState, onFinish, paper }: {
  paper?: boolean   // игра в баре на бумаге: топ-ставок и гашения нет (ставки с телефонов невозможны)
  round: LoadedPack['rounds'][number]
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
  onFinish: () => void
}) {
  const s = round.settings as MelodySettings
  const themes = s.themes ?? []
  const teams = useTeams(gameState.game_id)
  const answers = useAnswers(gameState.game_id, gameState.round_number)
  const [manualPick, setManualPick] = useState(false)
  // предупреждение о звуке — один раз за раунд (иначе при одном не скачавшемся треке спрашивало бы перед каждой рулеткой)
  const audioAsked = useRef(false)
  // «Звёздные плитки» (10.88): выбор — при входе на доску (тот же хук, что на проекторе: кто первый, тот и выбрал)
  useEnsureMelodyStars(gameState, s, true)

  const m: MelodyState = gameState.melody ?? {}
  const played = m.played ?? []
  const free = melodyFree(themes, played)
  const total = melodyKeys(themes).length
  const rn = gameState.round_number, gid = gameState.game_id
  const stars = starsFor(m, rn, gid)
  const starsActive = starsOn(m, rn, gid, s.starCount)
  // звезда видна (и считается в подсказке очков) только после закрытия ставок — 10.91
  const curMult = m.key !== undefined && starVisible(m, rn, gid, m.key) ? starMultFor(m, rn, gid, m.key) : 1
  // топ-ставки (10.91): счётчик раунда из мешка, пока его нет — лимит из настройки раунда
  const topRec = topFor(m, rn, gid)
  // раздельные лимиты 2 с / 4 с (10.100): запись в мешке главнее, пока её нет — настройка раунда
  const startLims = paper ? { n2: 0, n4: 0 } : resolveTopLimits(s, total, teams.length)
  const topLims = paper ? { n2: 0, n4: 0 } : currentTopLimits(m, rn, gid, s, total, teams.length)
  const topN = Math.max(topLims.n2, topLims.n4)
  const topView = topRec ?? { n: topN, n2: topLims.n2, n4: topLims.n4, spent: {} }
  const voidTies = !paper && !!s.voidTies
  const topStart = { round: rn, game: gid, limit2: startLims.n2, limit4: startLims.n4 }
  const limsOf = (cur: MelodyState) => currentTopLimits(cur, rn, gid, s, total, teams.length)
  const starOpts = { round: rn, game: gid, allKeys: melodyKeys(themes), fallbackCount: Number(s.starCount) || 0, fallbackMult: s.starMult }
  const starsNowN = starsCountNow(m, rn, gid, s.starCount, total)
  const starsNowOf = (cur: MelodyState) => starsCountNow(cur, rn, gid, s.starCount, total)
  const bids = answers.filter(a => a.question_ref === `q-mel-${m.key}-bid`)
  const currentId = m.order?.[m.turn ?? 0]
  const currentTeam = teams.find(t => t.id === currentId)
  const bidSec = melodyBidSec(bids, m)
  const ans = answers.find(a => a.question_ref === `q-mel-${m.key}` && a.team_id === currentId)
  const [ti, i] = (m.key ?? '0-0').split('-').map(Number)
  // Автопроверка (10.114): запасной путь пульта — те же эффекты, что на проекторе, но с задержкой (проектор может спать).
  // Хук ДО раннего `return` доски (React #310).
  const autoJudge = !paper && !!s.autoJudge
  useMelodyAutoJudge({ gameState, settings: s, track: themes[ti]?.tracks?.[i || 0], answers, enabled: autoJudge, who: 'admin' })
  const jNow = autoJudge ? currentJudge(m, judgeScopeOf(gameState)) : null
  const jMiss = autoJudge && ans?.is_correct == null ? autoMissOf(m, judgeScopeOf(gameState)) : null
  const trackLine = `${themes[ti]?.name ?? '—'} · трек ${(i || 0) + 1}`
  // ADM-02: правильное название — только на пульте ведущего (игрокам оно открывается на проекторе на разборе)
  const trackCorrect = themes[ti]?.tracks?.[i || 0]?.correct?.trim()
  const first = (m.turn ?? 0) === 0
  const hasSecond = (m.order?.length ?? 0) > 1
  // ADM-03: состояние звука на проекторе (пишет проектор, см. MelodyRound.useMelodyBoard).
  // Играющий трек виден по стадии: listen/snippet/passed.
  const au = m.audio
  const playingNow = m.stage === 'listen' || m.stage === 'snippet' || m.stage === 'passed'
  const audioChip = (() => {
    if (!au) return { cls: 'wait', text: '🔈 Проектор: статус звука ещё не пришёл (откройте проектор)' }
    if (au.state === 'locked') return { cls: 'bad', text: '🔇 Проектор: звук заблокирован браузером — кликните по экрану проектора один раз' }
    if (au.state === 'loading') return { cls: 'wait', text: `⏳ Проектор: скачивает треки (всего ${au.total ?? '?'})` }
    if (au.state === 'error') return { cls: 'bad', text: `⚠ Проектор: не скачалось ${au.failed ?? '?'} из ${au.total ?? '?'} треков` }
    return playingNow ? { cls: 'ok', text: 'Запрошено воспроизведение' } : { cls: 'ok', text: '✓ Проектор: звук готов' }
  })()
  const audioProblem = !au || au.state !== 'ready'
  const audioLine = (
    <div className={`adm-audio-chip ${audioChip.cls}`} role="status">{audioChip.text}</div>
  )

  // Аварийный выход: доступен на любой активной стадии, кроме показа
  // результата — интернет у команд отваливается, ответы не долетают, и
  // ведущему нужен способ двигаться дальше, не перезапуская игру.
  // 9.61 (HANDOFF §3bw): переведено на CAS (melodyClick) — раньше пульт
  // ничем не был защищён от отката против автопереходов проектора.
  // 9.62 (находка 5): условие — ЛЮБАЯ активная стадия ТОГО ЖЕ трека, не
  // конкретно та, что была на момент клика — на телефоне confirm() может
  // провисеть несколько секунд, за которые автостадия сменится сама.
  // melodyEmergencyClose — общая функция условия с проектором (её же
  // проверяет тест sessionBag.test.ts, не копия).
  const keyNow = m.key
  const escape = (
    <button className="adm-btn" onClick={() => {
      if (!confirm('Закрыть трек и вернуться к доске?\n\nБаллы за него никто не получит.')) return
      runMelodyButton('закрыть трек мелодии', () => melodyClick(gameState, melodyEmergencyClose(keyNow)))
    }}>ЗАКРЫТЬ</button>
  )

  // ── доска: трек не выбран ──
  if (melodyIdle(m)) {
    return (
      <div className="adm-blitz">
        {audioLine}
        {free.length > 0 ? (<>
          <div className="adm-qtext" style={{ textAlign: 'center' }}>
            🎵 Отыграно {played.length} из {total} треков.
          </div>
          {/* подпись ровно та же, что на проекторе: на первом треке там
              «Стартуем!», дальше «Рулетка» — разные подписи для одного и
              того же действия путали бы */}
          <MainButton className="adm-btn primary" onClick={() => {
            // не блокируем, а предупреждаем: заблокированный звук = трек не заиграет (ADM-03)
            if (audioProblem && !audioAsked.current) {
              if (!confirm(`${audioChip.text}\n\nТрек может не зазвучать. Всё равно запустить?`)) return
              audioAsked.current = true
            }
            const initialTarget = free[Math.floor(Math.random() * free.length)]
            runMelodyButton('рулетка мелодии', () => melodyClick(gameState, cur => {
              if (!melodyIdle(cur)) return null
              const freeNow = melodyFree(themes, cur.played ?? [])
              const target = freeNow.includes(initialTarget)
                ? initialTarget : freeNow[Math.floor(Math.random() * freeNow.length)]
              if (!target) return null
              return withTopOnStart(cur, withStarsOnStart(cur, melodySpin(cur, target, freeNow.length, s.spinSec ?? 5, s.trackSec ?? 30), {
                round: gameState.round_number, game: gameState.game_id, allKeys: melodyKeys(themes), count: s.starCount, mult: s.starMult }), topStart)
            }))
          }}>{played.length === 0 ? 'Начать' : 'Рулетка'}</MainButton>
          {/* ручной выбор трека — то же действие, что клик по колокольчику на проекторе (раньше на пульте его не было) */}
          {/* «Топ-ставки» (10.91): лимит 2 и 4 с на команду за раунд; 0 — выкл; «авто» = ⌈треков ÷ команд⌉. Пишется в мешок (CAS), только на свободной доске */}
          {!paper && <div className="adm-stars adm-top" data-testid="adm-top">
            <div className="adm-stars-head">{topN > 0 ? 'ТОП-СТАВКИ на команду за раунд' : 'ТОП-СТАВКИ выключены'}
              {voidTies ? ' · одинаковые гасятся' : ''}</div>
            {([2, 4] as const).map(v => {
              const key = v === 2 ? 'n2' : 'n4'
              const nv = topLims[key]
              // новое значение считается от СВЕЖЕГО состояния внутри CAS, а не от снимка экрана
              const set = (fn: (curN: number) => number) => runMelodyButton(`топ-ставки ${v} с`, () => melodyClick(gameState,
                cur => setTopLimit(cur, { round: rn, game: gid, [key]: fn(limsOf(cur)[key]), fallback2: startLims.n2, fallback4: startLims.n4 })))
              return (
                <div key={v} className="adm-row-btns adm-top-row" data-testid={`adm-top-${v}`}>
                  <span className="adm-top-val">{v} с</span>
                  <button className="adm-btn" aria-label={`меньше топ-ставок ${v} с`} disabled={nv <= 0}
                    onClick={() => set(c => c - 1)}>−</button>
                  <span className="adm-stars-n">{nv > 0 ? nv : 'выкл'}</span>
                  <button className="adm-btn" aria-label={`больше топ-ставок ${v} с`}
                    onClick={() => set(c => c + 1)}>+</button>
                  <button className="adm-btn" aria-label={`авто для ${v} с`} disabled={teams.length === 0 || nv === topLimitAutoFor(v, total, teams.length)}
                    onClick={() => { if (teams.length > 0) set(() => topLimitAutoFor(v, total, teams.length)) }}>авто</button>
                </div>
              )
            })}
          </div>}
          {/* «Звёздные плитки» (10.88): число и множитель — пока не сыгран ни один трек; со звёздами выбирает только рулетка */}
          {(stars || Number(s.starCount) > 0 || played.length === 0) && (
            <div className="adm-stars" data-testid="adm-stars">
              <div className="adm-stars-head">{starsNowN > 0 ? starsLabel({ round: rn, game: gid, mult: stars?.mult ?? (Number(s.starMult) === 3 ? 3 : 2), count: starsNowN, keys: [], drawn: [] })
                : '★ звёздных плиток нет'}{starsNowN > 0 && ' — выпадают при закрытии ставок'}</div>
              {played.length === 0 ? (
                <div className="adm-row-btns">
                  <button className="adm-btn" aria-label="меньше звёздных плиток" disabled={starsNowN <= 0}
                    onClick={() => runMelodyButton('звёздные плитки', () => melodyClick(gameState,
                      cur => setStars(cur, { ...starOpts, count: starsNowOf(cur) - 1, mult: starsFor(cur, rn, gid)?.mult ?? s.starMult })))}>−</button>
                  <span className="adm-stars-n">{starsNowN} из {total}</span>
                  <button className="adm-btn" aria-label="больше звёздных плиток" disabled={starsNowN >= total}
                    onClick={() => runMelodyButton('звёздные плитки', () => melodyClick(gameState,
                      cur => setStars(cur, { ...starOpts, count: starsNowOf(cur) + 1, mult: starsFor(cur, rn, gid)?.mult ?? s.starMult })))}>+</button>
                  {[2, 3].map(mu => (
                    <button key={mu} className={`adm-btn${(stars?.mult ?? (Number(s.starMult) === 3 ? 3 : 2)) === mu ? ' primary' : ''}`}
                      disabled={starsNowN <= 0 || (stars?.mult ?? (Number(s.starMult) === 3 ? 3 : 2)) === mu}
                      onClick={() => runMelodyButton('множитель звёзд', () => melodyClick(gameState,
                        cur => setStars(cur, { ...starOpts, count: starsNowOf(cur), mult: mu })))}>×{mu}</button>
                  ))}
                </div>
              ) : <div className="adm-dim">Число звёзд меняется только до первого трека.</div>}
            </div>
          )}
          {starsActive ? null : !manualPick
            ? <button className="adm-btn" onClick={() => setManualPick(true)}>ВЫБРАТЬ ТРЕК ВРУЧНУЮ</button>
            : <>
                {themes.map((th, ti) => {
                  const keys = free.filter(k => k.startsWith(`${ti}-`))
                  if (!keys.length) return null
                  return (
                    <div key={ti} className="adm-tally">
                      <span>{th.name}</span>
                      <span className="adm-row-btns">
                        {keys.map(k => (
                          <button key={k} className="adm-btn" onClick={() => {
                            setManualPick(false)
                            runMelodyButton('выбор трека мелодии', () => melodyClick(gameState, cur => (
                              melodyIdle(cur) && !(cur.played ?? []).includes(k) && !starsOn(cur, rn, gid, s.starCount)
                                ? withTopOnStart(cur, melodyPick(cur, k, s.trackSec ?? 30), topStart) : null)))
                          }}>{Number(k.split('-')[1]) + 1}</button>
                        ))}
                      </span>
                    </div>
                  )
                })}
                <button className="adm-btn" onClick={() => setManualPick(false)}>ОТМЕНА</button>
              </>}
        </>) : (<>
          <div className="adm-qtext" style={{ textAlign: 'center' }}>
            Все {total} треков отыграны.
          </div>
          <button className="adm-btn primary" onClick={onFinish}>ЗАВЕРШИТЬ РАУНД →</button>
        </>)}
        {autoJudge && <JudgeLog m={m} teams={teams} answers={answers} gameState={gameState} keys={Object.keys(m.jlog ?? {})} themes={themes} />}
      </div>
    )
  }

  return (
    <div className="adm-blitz">
      <div className="adm-dim">{trackLine}</div>
      {audioLine}
      {trackCorrect && !(jNow?.verdict === 'maybe' && ans && ans.is_correct == null) && <div className="adm-correct" style={{ textAlign: 'center' }}>Ответ:{' '}
        <SecretAnswer revealed={m.stage === 'reveal'} resetKey={`mel-${m.key}`}><b>{trackCorrect}</b></SecretAnswer></div>}

      {/* рулетка и секунда трека — короткие автошаги, доступного действия
          нет ни здесь, ни на проекторе: экран сменится сам */}
      {(m.stage === 'spinning' || m.stage === 'listen') && (
        <div className="adm-qtext" style={{ textAlign: 'center' }}>
          {m.stage === 'spinning' ? '🎲 крутится рулетка…' : '♪ слушаем 1 секунду…'}
        </div>
      )}

      {m.stage === 'bidding' && (<>
        <div className="adm-dim">ЗА СКОЛЬКО СЕКУНД УГАДАЮТ</div>
        <div className="adm-dim adm-mel-rule">{MELODY_POINTS_LINE}</div>
        {melodyRuleLines(topLims, voidTies).map(l => <div key={l} className="adm-dim adm-mel-rule">{l}</div>)}
        {[...teams].sort((a, b) => a.name.localeCompare(b.name)).map(t => {
          const b = bids.find(x => x.team_id === t.id)
          return (
            <div key={t.id} className="adm-tally">
              <span style={{ color: t.color }}><TeamName team={t} markClass="pl-team-icon" /></span>
              <span className={b ? 'ok' : 'adm-dim'}>{b ? 'ставка принята ✓' : '…'}{topN > 0 && ` · топ 2с ${topLeft(topView, t.id, m.key, 2)}/${topLims.n2} 4с ${topLeft(topView, t.id, m.key, 4)}/${topLims.n4}`}</span>
            </div>
          )
        })}
      </>)}

      {m.stage === 'bids' && (<>
        {(m.order ?? []).map((id, pos) => {
          const t = teams.find(x => x.id === id)
          const bv = bidView(m, bids, id)
          return (
            <div key={id} className="adm-tally">
              <span style={{ color: pos === 0 ? t?.color : undefined }}>
                {pos === 0 ? '① ' : `${pos + 1}. `}{t?.name ?? '—'}
              </span>
              <span className="adm-dim">{bv.was ? <><s>{bv.was}</s>→{bv.sec} сек</> : `${bv.sec ?? '—'} сек`}{bv.void && pos !== 0 ? ' · совпала' : ''}</span>
            </div>
          )
        })}
        {(m.order ?? []).length === 0 && <div className="adm-dim">ставок нет</div>}
        {melodyVoidNote(m) && <div className="adm-dim adm-mel-rule">{melodyVoidNote(m)}</div>}
        {curMult > 1 && <div className="adm-dim">★ Звёздная плитка: все баллы ×{curMult}</div>}
        <div className="adm-row-btns">
          {/* 9.61: секунды считаются ПО СВЕЖИМ bids/cur в момент записи
              (Р3) — опоздавшая ставка, поменявшая порядок, учитывается,
              даже если пульт уже отправил клик со старым bidSec. 9.62
              (находка 4): melodyPlaySnippetIfFresh ДОПОЛНИТЕЛЬНО не пишет
              вовсе, если ЛОКАЛЬНЫЕ bids этого пульта (независимый
              REST-поллер useAnswers) ещё не знают лидера свежего
              cur.order — иначе секунды посчитались бы по чужой/старой
              ставке. */}
          <MainButton className="adm-btn primary" disabled={!currentId}
            onClick={() => runMelodyButton('играем отрывок', () => melodyClick(gameState,
              guardMelody({ key: m.key, stage: 'bids' }, cur => melodyPlaySnippetIfFresh(cur, bids))))}>
            ИГРАЕМ {bidSec || 5} СЕК →
          </MainButton>
          <button className="adm-btn"
            onClick={() => runMelodyButton('пропустить трек', () => melodyClick(gameState,
              guardMelody({ key: m.key, stage: 'bids' }, cur => melodyRevealMiss(cur))))}>ПРОПУСТИТЬ ТРЕК</button>
        </div>
      </>)}

      {m.stage === 'snippet' && (<>
        <div className="adm-qtext" style={{ textAlign: 'center', color: currentTeam?.color }}>
          ♪ играет {bidSec || 5} сек для «{currentTeam?.name ?? '—'}»…
        </div>
        {/* раньше кнопка была только на проекторе: если отрывок не пошёл, пульт ждал автоперехода */}
        <MainButton className="adm-btn primary"
          onClick={() => runMelodyButton('принимаем ответ', () => melodyClick(gameState, guardMelody(
            { key: m.key, stage: 'snippet' }, cur => melodyAcceptAnswer(cur, s.answerSec ?? 30))))}>ПРИНИМАЕМ ОТВЕТ →</MainButton>
      </>)}

      {(m.stage === 'answering' || m.stage === 'passed') && (<>
        <div className="adm-tally">
          <span style={{ color: currentTeam?.color, fontWeight: 700 }}>
            {m.stage === 'passed' ? 'ХОД ПЕРЕДАН · ' : ''}{currentTeam?.name ?? '—'}
          </span>
          <span className="adm-dim">
            {m.stage === 'passed' ? `слушает трек целиком · ${starPoints(0.5, curMult)} балла`
              : `ставка ${bidSec} сек → ${starPoints(melodyPoints(bidSec, true), curMult)} балла`}
            {curMult > 1 && ` · ★ ×${curMult}`}
          </span>
        </div>
        <div className="adm-correct">
          {ans?.answer_text ? <>Ответ: <b>{ans.answer_text}</b></> : 'ждём ответ…'}
        </div>
        {/* Автопроверка (10.114): статус, карточка спорного ответа, «всё-таки верно» после промаха */}
        {autoJudge && ans?.answer_text && ans.is_correct == null && (
          <div className={`adm-audio-chip ${!jNow ? 'wait' : jNow.verdict === 'ok' ? 'ok' : jNow.verdict === 'maybe' ? 'wait' : 'bad'}`} role="status" data-testid="adm-judge-status">
            {!jNow ? 'Автопроверка: проверяем…'
              : jNow.verdict === 'miss' && jNow.by !== 'host'
                ? <>Автопроверка: {judgeStatusText(jNow)} · ход уйдёт не позже чем через <MissCountdown at={jNow.at} passMs={ADMIN_MISS_PASS_MS} /> с</>
                : jNow.by === 'host' ? `Решение ведущего: ${judgeStatusText(jNow)}` : `Автопроверка: ${judgeStatusText(jNow)}`}
          </div>
        )}
        {autoJudge && jNow && ans && jNow.text.trim() !== ans.answer_text.trim() && (
          <div className="adm-dim">Ответ изменён после проверки. Проверялось: «{jNow.text}»</div>
        )}
        {jMiss && ans && (
          <div className="adm-row-btns">
            <button className="adm-btn primary" data-testid="adm-judge-override"
              onClick={() => runMelodyButton('засчитать после промаха', () => overrideMelodyMissClick(gameState, ans, answers))}>✓ ВСЁ-ТАКИ ВЕРНО</button>
          </div>
        )}
        {autoJudge && jNow?.verdict === 'maybe' && ans && ans.is_correct == null ? (
          <div className="adm-judge-card" data-testid="adm-judge-card">
            <div className="adm-dim">Сомнительный ответ · {judgeReasonText(jNow)}</div>
            <div className="adm-correct">Верный:{' '}
              <SecretAnswer force revealed={false} resetKey={`jc-${m.key}-${m.turn ?? 0}`}><b>{trackCorrect || '—'}</b></SecretAnswer></div>
            <div className="adm-row-btns">
              <button className="adm-btn primary"
                onClick={() => runMelodyButton('оценка ответа', () => gradeMelody(gameState, ans, true, bidSec))}>✓ ЗАСЧИТАТЬ</button>
              <button className="adm-btn" onClick={() => runMelodyButton('передать ход', () => passMelody(gameState, ans))}>
                ✗ НЕТ
              </button>
            </div>
          </div>
        ) : (
          <div className="adm-row-btns">
            <button className="adm-btn primary" disabled={!ans}
              onClick={() => ans && runMelodyButton('оценка ответа', () => gradeMelody(gameState, ans, true, bidSec))}>✓ ВЕРНО</button>
            <button className="adm-btn" onClick={() => runMelodyButton('передать ход', () => passMelody(gameState, ans))}>
              {first && hasSecond ? '✗ ПЕРЕДАТЬ ХОД' : '✗ ПОКАЗАТЬ ОТВЕТ'}
            </button>
          </div>
        )}
        {/* ход передан — первая команда, которую автомат счёл промахом, ещё может быть засчитана */}
        {autoJudge && m.stage === 'passed' && m.key && (
          <JudgeLog m={m} teams={teams} answers={answers} gameState={gameState} keys={[m.key]} skipTeam={currentId} openByDefault />
        )}
      </>)}

      {m.stage === 'reveal' && (<>
        <div className="adm-correct" style={{ textAlign: 'center' }}>
          {m.wonTeam ? `✓ Верно · +${m.wonPts ?? 0}` : 'Ответ на экране'}
        </div>
        <div className="adm-qtext" style={{ textAlign: 'center',
          color: teams.find(t => t.id === m.wonTeam)?.color }}>
          {m.wonTeam ? `${teams.find(t => t.id === m.wonTeam)?.name ?? '—'} забирает баллы`
            : 'Никто не угадал'}
        </div>
        {autoJudge && m.key && !m.wonTeam && (
          <JudgeLog m={m} teams={teams} answers={answers} gameState={gameState} keys={[m.key]} openByDefault />
        )}
        <MainButton className="adm-btn primary"
          onClick={() => runMelodyButton('к доске мелодии', () => melodyClick(gameState,
            guardMelody({ key: m.key, stage: 'reveal' }, cur => melodyToBoard(cur))))}>К ДОСКЕ →</MainButton>
      </>)}

      {m.stage !== 'reveal' && escape}
    </div>
  )
}

/** Кнопки не ожидают результата. LinkBadge показывает причину отказа,
 *  в том числе когда проектор уже сменил этап. Повторять ход нельзя. */
function runMelodyButton(label: string, action: () => Promise<unknown>) {
  void trackAction(label, action).catch(() => { /* показано через actionStatus */ })
}
