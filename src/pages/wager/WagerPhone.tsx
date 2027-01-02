import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ConnectionDot } from '../../components/ConnectionDot'
import { playerNow } from '../../lib/playerClock'
import type { LoadedRound } from '../../lib/roundMeta'
import { parseBid, survivor, wagerOf, type Wager } from '../../lib/wager'
import { personal } from '../../lib/wagerActions'
import type { GameState, Team } from '../../types/quiz'
import { TextAnswer } from '../player/AnswerPicker'
import { Checks } from '../player/AnswerStatus'
import { PlayerHeader } from '../player/PlayerHeader'
import { useClock } from '../spy/useSpy'

type Mine = Awaited<ReturnType<typeof personal>>
const fmt = (n: number) => (n / 10).toLocaleString('ru-RU')
const canAnswer = (w: Wager, team: string, now: number) =>
  (!w.extra || w.extra === team) && (w.phase === 'read' || (w.phase === 'answer' && now < w.deadline))

export function WagerPhone({ gs, round, team, roundLabel }: {
  gs: GameState; round: LoadedRound; team: Team; roundLabel: string
}) {
  const w = wagerOf(gs)
  const id = survivor(w)
  const topic = round.questions.find(q => q.id === id)?.service.topic ?? 'Последняя тема'
  const turn = w?.phase === 'choose' && !id && w.order[w.removed.length % w.order.length] === team.id
  const active = w?.order.includes(team.id) && ['bid', 'read', 'answer'].includes(w.phase)
  // Озвучка и отсчёт — одно поле. Меняем форму только для другой команды, темы или ставки.
  const key = JSON.stringify([gs.game_id, gs.round_number, round.id, id, team.id, w?.phase === 'bid'])
  return (
    <div className="pl-root" data-wager-phase={w?.phase ?? 'choose'}>
      <PlayerHeader team={team} round={roundLabel} />
      <ConnectionDot />
      <div className="pl-list">
        <div className="pl-notice">{topic}</div>
        {w && active ? <WagerEntry key={key} w={w} team={team.id} /> : (
          <div className="pl-notice">
            {turn ? 'Ваш ход · назовите тему' : w?.phase === 'checking' || w?.phase === 'closed'
              ? 'Идёт проверка' : 'Смотрите на экран'}
          </div>
        )}
      </div>
    </div>
  )
}

function WagerEntry({ w, team }: { w: Wager; team: string }) {
  const now = useClock()
  const [mine, save] = useState<Mine>()
  const [draft, setDraft] = useState('')
  const [retry, reconnect] = useState(0)
  const [error, fail] = useState('')
  const [pending, wait] = useState(false)
  const busy = useRef(false)
  const current = useRef<Wager | null>(w)
  useLayoutEffect(() => {
    current.current = w
    return () => { current.current = null }
  }, [w])

  const bidding = w.phase === 'bid'
  useEffect(() => {
    if (mine) return
    let live = true
    async function load() {
      fail('')
      try {
        const data = await personal(current.current!, team, 'mine')
        if (!live) return
        save(data)
        setDraft(bidding ? (data.bid == null ? '' : fmt(data.bid)) : data.reply ?? '')
      } catch (e) {
        if (live) fail(e instanceof Error ? e.message : 'Нет подтверждения')
      }
    }
    void load()
    return () => { live = false }
  }, [team, bidding, w.rev, retry, mine])

  if (!mine) return error ? (
    <div className="pl-input-col">
      <small role="alert">{error}</small>
      <button className="pl-send" onClick={() => reconnect(n => n + 1)}>Повторить подключение</button>
    </div>
  ) : null

  const cap = mine.cap ?? 0
  const bid = parseBid(draft, cap)
  const text = draft.trim()
  const matches = (data: Mine) => bidding
    ? bid != null && data.bid === bid
    : !!text && data.reply === text
  const saved = matches(mine) && !error
  const open = canAnswer(w, team, now)
  const left = Math.max(0, Math.ceil((w.deadline - now) / 1000))

  async function send() {
    if (busy.current || saved || (bidding ? bid == null || !cap : !text || !canAnswer(w, team, playerNow()))) return
    busy.current = true
    wait(true)
    fail('')
    try {
      // Ставки и ответы остаются тайными до разбора. Общую очередь ответов здесь не используем.
      let data: Mine
      try {
        data = await personal(w, team, bidding ? 'bid' : 'answer', bidding ? { value: bid } : { text })
      } catch {
        // Сервер мог сохранить ответ до обрыва. Сверяем запись, не повторяем запись вслепую.
        if (!current.current) return
        data = await personal(current.current, team, 'mine')
      }
      if (!current.current) return
      save(data)
      if (matches(data)) setDraft(bidding ? fmt(data.bid!) : text)
      else fail('Нет подтверждения')
    } catch {
      fail('Нет подтверждения')
    } finally {
      busy.current = false
      wait(false)
    }
  }

  return (
    <div className="pl-card">
      <div className="pl-card-body">
        {bidding ? (
          <div className="pl-input-col">
            <div className="pl-stakes-label">
              {left || 'Приём открыт'} · Лимит {fmt(cap)}
            </div>
            {cap > 0 && <>
              <label htmlFor="private-bid">Тайная ставка · шаг 0,1</label>
              <input id="private-bid" aria-label="Ставка" inputMode="decimal" disabled={pending}
                value={draft} onChange={e => setDraft(e.target.value)} />
              <button className="pl-send" onClick={() => setDraft(fmt(cap))} disabled={pending}>Максимум</button>
              <button className="pl-send" disabled={pending || bid == null || saved} onClick={send}>
                {mine.bid == null ? 'Поставить' : 'Изменить ставку'}
              </button>
            </>}
          </div>
        ) : open ? (
          <>
            {w.phase === 'answer' && <div className="pl-qlabel">{left}</div>}
            <TextAnswer value={mine.reply ?? ''} draft={draft} setDraft={setDraft} locked={false}
              pending={pending} issue={!!error} maxLength={500} onChange={send} />
          </>
        ) : (
          <>
            <div className="pl-notice">Приём завершён</div>
            {mine.reply && <div className="pl-input-col"><input aria-label="Ответ" value={mine.reply} readOnly /></div>}
          </>
        )}
        {(pending || error || saved || (!open && !bidding && mine.reply)) &&
          <div className="pl-row-bottom"><Checks saved={!pending && !error} issue={!!error} /></div>}
      </div>
    </div>
  )
}
