import { DraftNote } from './DraftNote'
import { useTurnDraft } from './useTurnDraft'
import { markTiming, useLiveTiming } from '../../hooks/useLiveTiming'
import { ClosingNotice } from './ClosingNotice'
import { AnswerStatus } from './AnswerStatus'
import { useEffect, useRef, useState } from 'react'
import { ConnectionDot } from '../../components/ConnectionDot'
import { Hint, useHint } from '../../components/Hint'
import { MelStar } from '../../components/MelStar'
import { useLiveWindow } from '../../hooks/useLiveWindow'
import { windowState } from '../../lib/liveWindow'
import { useAnswers } from '../../hooks/useAnswers'
import type { useGameState } from '../../hooks/useGameState'
import { enqueueAnswer, dropPending, hasPending, pendingAnswer } from '../../lib/answerQueue'
import { melodyPoints } from '../../lib/melody'
import { MELODY_BIDS, topFor, topLeft, topLimitsOf, topButtonState, normalizeBid, effSec } from '../../lib/melodyAuction'
import { currentJudge, judgeScopeOf } from '../../lib/melodyJudgeFlow'
import { starMultFor, starPoints, starVisible } from '../../lib/melodyStars'
import { playerNow } from '../../lib/playerClock'
import { resolveStake } from '../../lib/stakesPenalty'
import type { Team } from '../../types/quiz'
import { PlayerHeader } from './PlayerHeader'

/** «Угадай мелодию» у игрока: понятное состояние на каждой стадии. */
export function MelodyPlayer({ team, gameState, roundLabel, voidTies, autoJudge }: {
  team: Team; roundLabel: string; voidTies: boolean
  /** автопроверка включена в раунде (10.114): одна попытка на трек, вердикты «проверяем / не угадали» */
  autoJudge: boolean
  gameState: NonNullable<ReturnType<typeof useGameState>['gameState']>
}) {
  const m = gameState.melody ?? {}
  const ansRef = `q-mel-${m.key}`
  const [bid, setBid] = useState<number | null>(null)
  const [sent, setSent] = useState<string | null>(null)
  // сбрасываем поля только при СМЕНЕ ТРЕКА (иначе ответ стирался при переходе стадии)
  useEffect(() => {
    setBid(null)
    const row = pendingAnswer(team.id, ansRef)
    setSent(row && row.game_id === gameState.game_id && row.round_number === gameState.round_number
      ? row.answer_text : null)
  }, [ansRef, team.id, gameState.game_id, gameState.round_number])
  // 10.91: хуки ниже — БЕЗУСЛОВНО (React #310); `useAnswers(null)` не опрашивает. Своя строка ставки читается с сервера:
  // после перезагрузки страницы выбранная ставка не пропадает, а со второго телефона команды — подхватывается
  const hint = useHint()
  const bidRef = `q-mel-${m.key}-bid`
  const stageNow = m.stage ?? 'idle'
  const myTurn = m.order?.[m.turn ?? 0] === team.id
  // После обновления восстанавливаем ответ и при ручной проверке.
  // Во время хода опрашивает только отвечающая команда.
  const answering = myTurn && (stageNow === 'snippet' || stageNow === 'answering' || stageNow === 'passed')
  const myRows = useAnswers((stageNow === 'bidding' || stageNow === 'bids' || answering)
    ? gameState.game_id : null, gameState.round_number, 2000, team.id)
  const bidSetAt = useRef(0)
  const serverRow = myRows.find(a => a.question_ref === bidRef)
  const serverBid = serverRow ? normalizeBid(serverRow.answer_text) ?? undefined : undefined
  const myBid = resolveStake({
    local: bid ?? undefined, server: serverBid, pending: hasPending(team.id, bidRef),
    localAt: bidSetAt.current || undefined, serverAt: serverRow ? new Date(serverRow.updated_at).getTime() : undefined,
  })
  // ставки закрыты — отложенная в очереди ставка уже не нужна (она бы дописалась после закрытия приёма)
  useEffect(() => {
    if (m.key && ['snippet', 'answering', 'passed', 'reveal', 'done'].includes(stageNow)) dropPending(team.id, bidRef)
  }, [stageNow, m.key, team.id, bidRef])

  const send = (ref: string, text: string) => void enqueueAnswer({
    team_id: team.id, game_id: gameState.game_id, question_ref: ref,
    round_number: gameState.round_number, answer_text: text,
  })

  const stage = m.stage ?? 'idle'
  const start = stage === 'bidding' && m.bidOpensAt ? Date.parse(m.bidOpensAt) : 0
  const end = stage === 'bidding' && m.deadline ? Date.parse(m.deadline) : 0
  const bidWindow = useLiveWindow(start, end, 'bid')
  useLiveTiming('bid', end, bidWindow, serverRow?.accepted_at ?? serverRow?.updated_at, start)
  // «звёздная плитка» ×N (10.88); с 10.91 видна только после закрытия ставок
  const mult = starVisible(m, gameState.round_number, gameState.game_id, m.key) ? starMultFor(m, gameState.round_number, gameState.game_id, m.key) : 1
  const top = topFor(m, gameState.round_number, gameState.game_id)
  const lims = top ? topLimitsOf(top) : { n2: 0, n4: 0 }
  const lot = m.lot && m.lot.key === m.key ? m.lot : null
  const myEff = effSec(m, [], team.id) || (Number(myBid) || 10)
  // моя команда уже играла этот трек и провалила ход
  // одна попытка на трек при автопроверке (решение ведущего): отправили — поле заблокировано, судьба ответа решается сразу
  const myAnsRow = myRows.find(a => a.question_ref === ansRef && a.team_id === team.id
    && a.game_id === gameState.game_id && a.round_number === gameState.round_number)
  const sentText = sent ?? (myAnsRow?.answer_text?.trim() || null)
  const { draft, change, clearDraft } = useTurnDraft(
    gameState.game_id, team.id, String(gameState.round_number), ansRef, sentText ?? '',
  )
  const locked = autoJudge && (sentText != null || hasPending(team.id, ansRef))
  const myJudge = autoJudge ? currentJudge(m, judgeScopeOf(gameState)) : null
  const myIdx = m.order?.indexOf(team.id) ?? -1
  const alreadyFailed = myIdx > -1 && myIdx < (m.turn ?? 0)

  const Wait = ({ text, sub }: { text: string; sub?: string }) => (
    <div className="mel-wait">
      <div className="pl-wait">{text}</div>
      {sub && <div className="pl-wait-sub">{sub}</div>}
    </div>
  )

  return (
    <div className="pl-root">
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        {(<>
          {(stage === 'idle' || stage === 'done') && <Wait text="ЖДИТЕ СЛЕДУЮЩЕГО ТРЕКА" />}
          {stage === 'reveal' && (m.wonTeam === team.id
            ? <Wait text={`ВЫ УГАДАЛИ! +${m.wonPts ?? 0}`} sub="Баллы ваши — смотрите на экран" />
            : m.wonTeam
              ? <Wait text="ТРЕК УГАДАН" sub="Увы, не вами. Ждите следующего" />
              : <Wait text="НИКТО НЕ УГАДАЛ" sub="Ответ — на экране" />)}
          {stage === 'spinning' && <Wait text="ВЫБИРАЕМ ТРЕК" sub="Смотрите на экран" />}
          {stage === 'listen' && <Wait text="СЛУШАЕМ 1 СЕКУНДУ" sub="Приготовьтесь к ставке" />}

          {stage === 'bidding' && bidWindow === 'waiting' && <Wait text="ПРИГОТОВЬТЕСЬ К СТАВКЕ" />}
          {stage === 'bidding' && bidWindow === 'closed' && <Wait text="СТАВКИ ЗАКРЫТЫ" />}
          {stage === 'bidding' && bidWindow === 'open' && (
            <div className="pl-card"><div className="pl-qlabel">ЗА СКОЛЬКО СЕКУНД УГАДАЕТЕ?</div>
              <div className="pl-card-body">
                {!!end && <ClosingNotice end={end} answered={!!myBid} />}
                <div className="mel-keys">
                  {MELODY_BIDS.map(v => {
                    const st = topButtonState(top, team.id, m.key, v)
                    const left = st === 'off' ? 0 : topLeft(top, team.id, m.key, v)
                    return (
                      <button key={v} className={`${myBid === v ? 'sel' : ''}${st === 'spent' ? ' spent' : ''}`}
                        aria-disabled={st === 'spent' || undefined}
                        aria-label={st === 'off' ? `${v} секунд` : `${v} секунд, топ-ставка, осталось ${left}`}
                        tabIndex={st === 'spent' ? -1 : undefined}
                        onClick={() => {
                          // 10.100: кончившаяся топ-ставка недоступна (заблюрена, `pointer-events: none`, подпись «0 осталось»);
                          // страховка на случай клика мимо CSS — ставка не уходит. Сверх лимита всё равно засчитается как 6 (applyAuction)
                          if (st === 'spent' || windowState(playerNow(), start, end) !== 'open') return
                          markTiming('bid', 'tap', end, start)
                          setBid(v)
                          bidSetAt.current = playerNow()
                          void enqueueAnswer({
                            team_id: team.id, game_id: gameState.game_id, question_ref: bidRef,
                            round_number: gameState.round_number, answer_text: String(v),
                            ...(end ? { expiresAt: end } : {}),
                          })
                        }}>
                        <span className="mk-v">{v}</span>
                        <small className="mk-top">{st === 'off' ? null : <><b>{left}</b>{' '}<span>осталось</span></>}</small>
                      </button>
                    )
                  })}
                </div>
                <Hint text={hint.text} />
                <div className="mel-points-hint">2 и 4 сек → 2 балла · 6, 8, 10 сек → 1 балл</div>
                {top && (lims.n2 > 0 || lims.n4 > 0) && <div className="mel-points-hint mel-top-left">Топ-ставки осталось: 2 с — {lims.n2 > 0 ? `${topLeft(top, team.id, m.key, 2)} из ${lims.n2}` : 'нельзя'} · 4 с — {lims.n4 > 0 ? `${topLeft(top, team.id, m.key, 4)} из ${lims.n4}` : 'нельзя'}{voidTies ? ' · совпавшие ставки гасятся' : ''}</div>}
                {(!top || (lims.n2 <= 0 && lims.n4 <= 0)) && voidTies && <div className="mel-points-hint">Совпавшие ставки гасятся</div>}
                {myBid && <AnswerStatus teamId={team.id} questionRef={bidRef} pending={`Ставка в очереди: ${myBid} сек`}>{serverBid === myBid ? 'Ставка принята' : 'Проверяем ставку'}: {myBid} сек · можно изменить</AnswerStatus>}
              </div>
            </div>
          )}

          {stage === 'bids' && (<>
            {myTurn
              ? <Wait text="ВЫ ИГРАЕТЕ!" sub="Ждите включения музыки" />
              : alreadyFailed
                ? <Wait text="ВЫ НЕ УГАДАЛИ" sub="Ждём другую команду" />
                : <Wait text="ЖДЁМ ДРУГУЮ КОМАНДУ" sub="Ход достанется следующей команде по ставке" />}
            {lot?.capped.includes(team.id) && <div className="mel-points-hint mel-note-me">Ваша ставка {lot.raw[team.id]} с засчитана как {lot.eff[team.id]} с — топ-ставки кончились</div>}
            {lot?.void.includes(team.id) && <div className="mel-points-hint mel-note-me">Ваша ставка совпала с другой командой — ход достанется по скорости</div>}
            {mult > 1 && <div className="mel-star-note"><MelStar mult={mult} /> Звёздная плитка: все баллы ×{mult}</div>}
          </>)}

          {(stage === 'snippet' || stage === 'answering' || stage === 'passed') && (myTurn ? (
            <div className="pl-card">
              <div className="pl-qlabel">ВАШ ХОД — НАЗОВИТЕ ТРЕК</div>
              <div className="mel-points-hint">
                {m.turn === 0 ? `за верный ответ — ${starPoints(melodyPoints(myEff, true), mult)} балла`
                  : `за верный ответ — ${starPoints(0.5, mult)} балла`}{mult > 1 && ` · ★ ×${mult}`}
              </div>
              <div className="pl-card-body">
                {!locked && stage !== 'snippet' && m.deadline && Number.isFinite(Date.parse(m.deadline)) &&
                  <ClosingNotice end={Date.parse(m.deadline)} answered={!!sentText} />}
                <div className="pl-input-col">
                  <input value={locked ? (sentText ?? draft) : draft} onChange={e => change(e.target.value)} placeholder="Ответ"
                    disabled={locked} readOnly={locked} />
                  {!locked && <button className="pl-send" disabled={!draft.trim() || draft.trim() === sentText}
                    onClick={() => { send(ansRef, draft.trim()); clearDraft(); setSent(draft.trim()) }}>
                    {sentText ? 'Изменить ответ' : 'Отправить'}
                  </button>}
                  {!locked && draft.trim() && draft.trim() !== sentText && <DraftNote />}
                </div>
                {autoJudge && !locked && <div className="mel-points-hint">Регистр, ё и опечатки не важны. Ответ отправляется один раз.</div>}
                {!autoJudge && sentText && <AnswerStatus teamId={team.id} questionRef={ansRef}>Отправлено: {sentText}</AnswerStatus>}
                {locked && !myJudge && <AnswerStatus teamId={team.id} questionRef={ansRef}>Ответ принят: {sentText} — проверяем</AnswerStatus>}
                {locked && myJudge?.team === team.id && myJudge.verdict === 'maybe' && <div className="pl-sent" role="status">Ведущий проверяет ответ</div>}
                {locked && myJudge?.team === team.id && myJudge.verdict === 'miss' && <div className="pl-sent" role="status">✗ Не угадали</div>}
              </div>
            </div>
          ) : alreadyFailed
            ? <Wait text="ВЫ НЕ УГАДАЛИ" sub="Ждём вторую команду" />
            : <Wait text="ЖДЁМ ДРУГУЮ КОМАНДУ"
                sub={`Слушайте трек. Если не угадают, ход достанется следующей по ставке — за ${starPoints(0.5, mult)} балла`} />)}
        </>)}
      </div>
    </div>
  )
}
