import { acceptsRoundAnswers } from '../lib/roundRoute'
import './gamePause.css'
import '../theatre/player.css'
import { claimTransfer } from '../lib/transport/teamDevice'
import { isLocalMode } from '../lib/transport/mode'
import {registerWager} from '../lib/wagerActions'
import { WagerPhone } from './wager/WagerPhone'
import {reviewRound} from '../lib/wager'
import {SpyPlayer} from './spy/SpyPlayer'
import { AnswerForm } from './player/AnswerForm'
import { MelodyPlayer } from './player/MelodyPlayer'
import { RacePlayer } from './player/RacePlayer'
import { AnagramPlayer } from './player/AnagramPlayer'
import { Waiting } from './player/Waiting'
import { RevealPlayer } from './player/RevealPlayer'
import { PlayerHeader } from './player/PlayerHeader'
import { JeopardyPlayer } from './player/JeopardyPlayer'
import { BlitzPlayer } from './player/BlitzPlayer'
import { usePackLoad } from '../hooks/useActivePack'
import { RoomPicker } from './RoomPicker'
import { usePlayerTeam } from './player/usePlayerTeam'
import { useState } from 'react'
import { useGameState } from '../hooks/useGameState'
import { displayRoundNumber, type LoadedPack, type LoadedRound } from '../lib/packLoader'
import { registerTeam } from '../lib/gameActions'
import { ThemeLayer } from '../components/ThemeLayer'
import { uuid } from '../lib/uuid'
import type { Team, MelodySettings } from '../types/quiz'
import { useAnswers } from '../hooks/useAnswers'
import { TEAM_PALETTE, TEAM_COLOR_NAMES } from '../lib/teamColors'
import { TEAM_EMOJI_GROUPS } from '../lib/teamEmoji'
import { BottomSheet } from '../components/BottomSheet'
import { Hint, useHint } from '../components/Hint'
import { computeStakesPenalty } from '../lib/stakesPenalty'
import { TeamIcon } from '../components/TeamMark'
import { DuelPlayer } from './player/DuelPlayer'
import { MazePlayer } from './player/MazePlayer'

// ═══ Экран игрока — механика перенесена из старого проекта ═══
// Список ВСЕХ вопросов раунда карточками: открываются по мере зачитывания,
// ответы правятся весь раунд (лимит исправлений), ставки, локальный кеш.
// На фазе ответов — свой разбор с ✓/✗.

export function PlayerPage() {
  const { gameState, loading: gsLoading, roomId } = useGameState(true)
  const { pack, error, retryNow } = usePackLoad(gameState, 'player')
  const { team, remember, reconnect } = usePlayerTeam(gameState?.game_id)

  if (!gsLoading && !roomId) return <RoomPicker route="/player" forPlayer />
  return (
    <ThemeLayer isPlayer theme={pack?.theme ?? 'classic'}>
      {gameState?.paused_at && <div role="status" className="game-pause-note">Таймер на паузе</div>}
      {gameState?.pack_id && !pack && error
        ? <Waiting team={team??undefined} message={error} retry={retryNow} />
        : <PlayerInner gameState={gameState} pack={pack} team={team} setTeam={remember} reconnect={reconnect} />}
    </ThemeLayer>
  )
}

function PlayerInner({ gameState, pack, team, setTeam, reconnect }: {
  reconnect: boolean
  gameState: ReturnType<typeof useGameState>['gameState']
  pack: LoadedPack | null; team: Team | null; setTeam: (t: Team) => void
}) {
  // Проверка сохранённой команды ещё в пути. Не даём отправить ответ
  // или зарегистрироваться повторно от имени команды предыдущей игры.
  if (!gameState || (team && team.game_id !== gameState.game_id)) return <Waiting message="ЗАГРУЗКА…" />
  if(!team&&gameState.pack_id&&!pack)return <Waiting message="ЗАГРУЗКА…"/>
  if (!team) return <Register reconnect={reconnect} key={gameState.game_id} wager={pack?.rounds.some(r=>r.mechanic==='wager')} onDone={setTeam} gameId={gameState.game_id} />

  const round = pack?.rounds[gameState.round_number]
  const phase = gameState.phase

  if (!pack || phase === 'lobby') return <Waiting team={team} message="ОЖИДАЕМ НАЧАЛА ИГРЫ" />
  if (phase === 'round_intro') return <Waiting team={team}
    message={`РАУНД ${pack ? displayRoundNumber(pack, gameState.round_number) : ''}`} sub="Слушай правила · ✓ отправляется · ✓✓ доставлено · ! сообщите ведущему" />
  if (phase === 'scoreboard') return <Waiting team={team} message="ПОДВОДИМ ИТОГИ…" />
  if (phase === 'counting') return <Waiting team={team} message="СЧИТАЕМ БАЛЛЫ"
    sub="Ведущий сводит результаты — скоро объявим победителей" />
  if (phase === 'break') return <Waiting team={team} message="ПЕРЕРЫВ" sub="Разомнись, налей выпить :)" />
  if (phase === 'finale') return <Waiting team={team} message="ИГРА ЗАВЕРШЕНА" sub="Спасибо за игру! Смотри на проектор 🎉" />
  if (phase === 'show_answers' && round)
    return <PlayerReview team={team} round={reviewRound(gameState,round)} roundNumber={gameState.round_number}
      label={displayRoundNumber(pack, gameState.round_number)} gameState={gameState} />
  if (phase === 'question' && round?.mechanic === 'race')
    return <RacePlayer key={`${gameState.game_id}-${gameState.round_number}`} team={team} gameState={gameState} round={round}
      roundLabel={displayRoundNumber(pack, gameState.round_number)} />
  if (phase === 'question' && round?.mechanic === 'melody')
    return <MelodyPlayer team={team} gameState={gameState} voidTies={!!(round.settings as MelodySettings).voidTies}
      autoJudge={!!(round.settings as MelodySettings).autoJudge}
      roundLabel={displayRoundNumber(pack, gameState.round_number)} />
  // «Дуэль мелодий» (10.129, HANDOFF §3hd): свой экран игрока; общий AnswerForm сюда пускать нельзя (у раунда нет «вопроса по порядку»)
  if (phase === 'question' && round?.mechanic === 'melody_duel')
    return <DuelPlayer key={`${gameState.game_id}-${gameState.round_number}`} team={team} gameState={gameState} round={round} />
  // «Лабиринт» (10.138, HANDOFF §3he): свой экран игрока; общий AnswerForm сюда пускать нельзя (у раунда нет «вопроса по порядку»)
  if (phase === 'question' && round?.mechanic === 'wager')
    return <WagerPhone gs={gameState} round={round} team={team}
      roundLabel={displayRoundNumber(pack, gameState.round_number)} />
  if (phase === 'question' && round?.mechanic === 'spy')
    return <SpyPlayer key={gameState.game_id + round.id + team.id} round={round} team={team} gameState={gameState}/>
  if (phase === 'question' && round?.mechanic === 'maze')
    return <MazePlayer key={`${gameState.game_id}-${gameState.round_number}`} team={team} gameState={gameState} round={round}
      paper={pack?.settings?.play_mode === 'paper'} />
  if (phase === 'question' && round?.mechanic === 'four_pics')
    return <RevealPlayer key={JSON.stringify([team.id, gameState.game_id, round.questions[gameState.question_index]?.id])} team={team} gameState={gameState} round={round}
      roundLabel={displayRoundNumber(pack, gameState.round_number)} />
  if (phase === 'question' && round?.mechanic === 'anagram')
    // key по вопросу: состояние доски не должно переживать смену вопроса
    // (ревью 9.74, блокер); вторая линия — ключ внутри самого состояния
    return <AnagramPlayer defaultEdits={pack.settings?.max_edits} key={`${gameState.game_id}-${round.questions[gameState.question_index]?.id ?? 'none'}`}
      team={team} gameState={gameState} round={round}
      roundLabel={displayRoundNumber(pack, gameState.round_number)} />
  // Старый пульт мог выставить answer_time даже для механики без сбора.
  // Её закрытые вопросы и ставки не должны попасть в общую форму.
  if (phase === 'answer_time' && round && !acceptsRoundAnswers(round))
    return <Waiting team={team} message="СМОТРИ НА ЭКРАН" />
  if (phase === 'question' && round?.mechanic === 'jeopardy')
    return <JeopardyPlayer key={JSON.stringify([team.id, gameState.game_id, gameState.round_number, gameState.question_index, !!gameState.timer_started_at])} team={team} gameState={gameState} round={round}
      roundLabel={displayRoundNumber(pack, gameState.round_number)} />
  if (phase === 'question' && round?.mechanic === 'blitz')
    return <BlitzPlayer key={JSON.stringify([team.id, gameState.game_id, gameState.round_number])} team={team} gameState={gameState} round={round} />
  if ((phase === 'question' || phase === 'answer_time') && round)
    // При прямой смене раунда сначала читаем его ответы. Внутри раунда форма остаётся смонтированной.
    return <AnswerForm defaultEdits={pack.settings?.max_edits} key={JSON.stringify([team.id, gameState.game_id, gameState.round_number, round.id])} team={team} round={round} gameState={gameState}
      roundLabel={displayRoundNumber(pack, gameState.round_number)} />
  return <Waiting team={team} message="СМОТРИ НА ЭКРАН" />
}

/** Разбор своих ответов на фазе показа ответов (перенос PlayerReview). */
function PlayerReview({ team, round, roundNumber, label, gameState }: {
  team: Team; round: LoadedRound; roundNumber: number; label: string
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const answers = useAnswers(gameState.game_id, roundNumber, 2000, team.id)
  // Во время смены раунда хук ещё может содержать результат предыдущего опроса.
  const marks = answers.filter(a => a.game_id === gameState.game_id && a.round_number === roundNumber && a.team_id === team.id)

  // 8.59: is_correct пишется в базу, как только ведущий оценит ответ — это
  // может случиться и раньше, чем проектор реально дошёл (и показал залу)
  // именно этот вопрос: экран разбора идёт по вопросам ПО ОДНОМУ
  // (HostScreen.tsx:ShowAnswers, gameState.question_index + reveal), и на
  // самом проекторе есть отдельная задержка записи is_correct именно ради
  // синхронности с зала — но телефон эту задержку не видит, он просто
  // читает уже готовое значение из базы. Раньше отметка на телефоне
  // загоралась раньше, чем ответ появлялся на экране. Индекс — СЫРОЙ (по
  // round.questions, как у проектора), не по отфильтрованному списку:
  // скрытые вопросы тоже занимают свой шаг в question_index.
  const step = gameState.question_index
  const revealed = gameState.reveal
  // штраф за ставки по СТРОКАМ СЕРВЕРА (10.85): только данные таблицы answers
  const penalty = computeStakesPenalty(round, roundNumber, team.id, marks)
  const visible = round.questions
    .map((q, rawIndex) => ({ q, rawIndex }))
    .filter(x => !x.q.hidden)

  return (
    <div className="pl-root pl-calm">
      <PlayerHeader team={team} round={label} />
      <div className="pl-notice acc">СЕЙЧАС УЗНАЕМ ПРАВИЛЬНЫЕ ОТВЕТЫ!</div>
      <div className="pl-list">
        {visible.map(({ q, rawIndex }, i) => {
          const a = marks.find(x => x.question_ref === `q-${q.id}`)
          const shown = rawIndex < step || (rawIndex === step && revealed)
          const correct = shown ? a?.is_correct : null
          return (
            <div key={q.id} className="pl-card" style={{
              borderLeftColor: correct === true ? 'var(--ok)'
                : correct === false ? 'var(--danger)' : 'var(--dim)',
            }}>
              <div className="pl-review-row">
                <span className="num">{i + 1}</span>
                <span className="txt">{a?.answer_text || '—'}</span>
                {correct != null &&
                  <span className="mark" style={{ color: correct ? 'var(--ok)' : 'var(--danger)' }}>
                    {correct ? '✓' : '✗'}</span>}
              </div>
            </div>
          )
        })}
        {penalty && penalty.status !== 'off' && (penalty.amount > 0 || penalty.waived) && (
          <div className="pl-card pl-stk-pen" style={{ borderLeftColor: 'var(--danger)' }}>
            <div className="pl-review-row">
              <span className="txt"><b>Штраф за ставки</b></span>
              <span className="mark" style={{ color: 'var(--danger)' }}>
                {penalty.waived ? 'отменён' : penalty.applied > 0 ? `−${penalty.applied}` : `будет −${penalty.amount}`}
              </span>
            </div>
            <div className="pl-sent">
              {penalty.lines.map(l => `Вопрос ${l.index + 1}: ${l.kind === 'unused' ? 'не поставлена ставка' : 'нет ответа'} −${l.value}`).join(' · ')}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// палитра общая для всего проекта, см. lib/teamColors.ts
const COLORS = TEAM_PALETTE

function Register({ onDone, gameId, wager, reconnect }: {reconnect: boolean; wager?:boolean; onDone: (t: Team) => void; gameId: string }) {
  const [recover, setRecover] = useState(reconnect)
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [color, setColor] = useState(COLORS[0])
  const [icon, setIcon] = useState('')
  const [busy, setBusy] = useState(false)
  const [sheet, setSheet] = useState<'color' | 'icon' | null>(null)
  // 8.58: тут был try/finally без catch — при ошибке записи (например, база
  // ещё не знает колонку icon: миграция 0008 не прогнана) кнопка молча
  // отпускала busy и ничего не происходило. Игрок видел ровно то же самое,
  // что при полном молчании сети: «нажал — ничего». Теперь ошибка говорит,
  // в чём дело, тем же языком подсказок, что у остальной админки/редактора
  // (components/Hint.tsx) — вместо тишины.
  const hint = useHint(10000)
  // 10.80: id команды — один на форму: повторное нажатие/повтор после обрыва
  // сети обновляет ту же команду, а не плодит вторую; одинаковое имя у двух
  // телефонов — две разные команды
  const [teamId] = useState(() => uuid())
  if (recover) return <div className="pl-register">
    <h1>Смена телефона</h1>
    {reconnect && <p role="status">Этот телефон отключён. Чтобы вернуться в команду, попросите у ведущего новый код.</p>}
    <input aria-label="Код от ведущего" autoCapitalize="none" autoComplete="off" disabled={busy}
      placeholder="Код от ведущего" value={code}
      onChange={e => setCode(e.target.value.toLowerCase().replace(/\s/g, ''))} />
    <button disabled={busy || !/^[0-9a-f]{12}$/.test(code)} onClick={async () => {
      setBusy(true)
      try { onDone(await claimTransfer(gameId, code)) }
      catch (e) { hint.show(e instanceof Error ? e.message : 'Не удалось подключиться') }
      finally { setBusy(false) }
    }}>Подключиться</button>
    <button disabled={busy} onClick={() => { setRecover(false); hint.clear() }}>Назад</button>
    <Hint text={hint.text} />
  </div>
  return (
    <div className="pl-register">
      <h1>Регистрация команды</h1>
      <input aria-label="Название команды" value={name} onChange={e => setName(e.target.value)} placeholder="Название команды" />
      <div className="pl-picks">
        <button type="button" className="pl-pick" onClick={() => setSheet('color')}>
          <span className="pl-pick-swatch" style={{ background: color }} />
          <span>Цвет</span>
        </button>
        <button type="button" className="pl-pick" onClick={() => setSheet('icon')}>
          <span className="pl-pick-swatch pl-pick-emoji">{icon ? <TeamIcon icon={icon} /> : '❔'}</span>
          <span>Значок</span>
        </button>
      </div>
      <button disabled={!name.trim() || busy} onClick={async () => {
        setBusy(true)
        try {
          const t = await (wager || !isLocalMode() ? registerWager : registerTeam)(name.trim(), color, gameId, icon || null, teamId)
          hint.clear()
          onDone(t as Team)
        } catch (err) {
          hint.show(`Не получилось зарегистрироваться: ${
            err instanceof Error ? err.message : String(err)}. Проверь связь и нажми ещё раз.`)
        } finally { setBusy(false) }
      }}>Играть!</button>
      {!isLocalMode() && <button type="button" className="pl-transfer-link" disabled={busy} onClick={() => { setRecover(true); hint.clear() }}>Сменить телефон</button>}
      <Hint text={hint.text} />

      {sheet === 'color' && (
        <BottomSheet title="Выберите цвет" onClose={() => setSheet(null)}>
          <div className="colors">
            {COLORS.map(c => (
              <button key={c} type="button" aria-label={TEAM_COLOR_NAMES[c]} aria-pressed={color === c}
                className={`color-dot${color === c ? ' sel' : ''}`}
                onClick={() => { setColor(c); setSheet(null) }} style={{ background: c, color: c }} />
            ))}
          </div>
        </BottomSheet>
      )}
      {sheet === 'icon' && (
        <BottomSheet title="Выберите значок" onClose={() => setSheet(null)}>
          <div className="pl-emoji-groups">
            {TEAM_EMOJI_GROUPS.map(g => (
              <div key={g.label} className="pl-emoji-group">
                <div className="pl-emoji-group-label">{g.label}</div>
                <div className="pl-emoji-grid">
                  {g.items.map(e => (
                    <button key={e} type="button" aria-pressed={icon === e} className={`pl-emoji-cell${icon === e ? ' sel' : ''}`}
                      onClick={() => { setIcon(e); setSheet(null) }}><TeamIcon icon={e} /></button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </BottomSheet>
      )}
    </div>
  )
}
