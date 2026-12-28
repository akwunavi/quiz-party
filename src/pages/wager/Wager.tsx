import { Checks } from '../player/AnswerStatus'
import { useEffect, useState } from 'react'
import type { GameState, Team } from '../../types/quiz'
import type { LoadedPack, LoadedRound } from '../../lib/roundMeta'
import { wagerOf, survivor, wagerProblem, parseBid, type Wager } from '../../lib/wager'
import { change, begin, topic, personal, openBids, closeAnswers } from '../../lib/wagerActions'
import { gotoAnswers } from '../../lib/gameActions'
import { navFrom } from '../../lib/navGuard'
import { serverNow } from '../../lib/serverClock'
import { useClock } from '../spy/useSpy'
import { MainButton } from '../admin/Dock'
import { Stage, Fit } from '../../theatre/Stage'
import { Prompt } from '../../theatre/Question'
import './wager.css'

type Props = { gs: GameState; round: LoadedRound }
const fmt = (n: number) => (n / 10).toLocaleString('ru-RU')
function useStatus(w?: Wager) {
  const [status, set] = useState<{ ready?: string[]; sent?: string[]; legacy?:string[] }>({})
  const game = w?.game,
    r = w?.round,
    rev = w?.rev,
    phase = w?.phase
  useEffect(() => {
    if (!w || !['bid', 'answer'].includes(w.phase)) return
    let active = true,
      t: number
    async function poll() {
      try {
        const data = await topic(w!, 'status')
        if (active) set(data)
      } catch {
        if (active) set({})
      }
      if (active) t = window.setTimeout(poll, 1300)
    }
    void poll()
    return () => {
      active = false
      clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game, r, rev, phase])
  return status
}
function useAction() {
  const [busy, wait] = useState(false),
    [error, fail] = useState('')
  async function run(fn: () => Promise<void>) {
    if (busy) return
    wait(true)
    fail('')
    try {
      await fn()
    } catch (e) {
      fail(e instanceof Error ? e.message : 'Нет подтверждения. Повторите.')
    } finally {
      wait(false)
    }
  }
  return { busy, error, run }
}
export function WagerControls({ gs, round, pack, teams }: Props & { teams: Team[]; pack: LoadedPack }) {
  const w = wagerOf(gs),
    now = useClock(),
    { ready, sent, legacy } = useStatus(w)
  const { busy: sending, error, run } = useAction()
  const [waiting, setWaiting] = useState<number>()
  useEffect(() => {
    if (waiting == null) return
    const retry = window.setTimeout(() => setWaiting(undefined), 5000)
    return () => clearTimeout(retry)
  }, [waiting])
  const busy = sending || waiting === (w?.rev ?? 0)
  async function commit(fn: () => Promise<void>) {
    await fn()
    setWaiting(w?.rev ?? 0)
  }
  const why =
    pack.rounds.filter((r) => r.mechanic === 'wager').length > 1
      ? 'Оставьте одну «Последнюю тему» в пакете'
      : wagerProblem(round, pack.settings?.play_mode === 'paper')
  const q = round.questions.find((q) => q.id === survivor(w))
  const name = (id: string) => teams.find((t) => t.id === id)?.name ?? 'Команда выбыла'
  function main(label: string, action: () => Promise<void>, disabled = false) {
    return (
      <MainButton
        className="adm-btn primary"
        disabled={busy || disabled}
        onClick={() => {
          if (label !== 'Закрыть ставки' || confirm('Закрыть ставки и показать вопрос?'))
            void run(() => commit(action))
        }}
      >
        {label}
      </MainButton>
    )
  }
  const left = Math.max(0, Math.ceil(((w?.deadline ?? 0) - now) / 1000))
  function start(extra?: string) {
    return change(gs, { ...w!, phase: 'answer', extra, deadline: serverNow() + 60000 })
  }
  return (
    <div className="wg-panel">
      {error && <p role="alert">{error}</p>}
      {why ? (
        <p>{why}</p>
      ) : !w ? (
        <>
          {!gs.melody?.lastBoard && <p>Табло ещё не показывали. Очередь определит жеребьёвка.</p>}
          {main('Определить очередь', () => begin(gs, pack, teams))}
        </>
      ) : (
        <>
          {w.phase === 'choose' ? (
            <>
              <b>
                {q ? q.service.topic : 'Ход команды «' + name(w.order[w.removed.length % w.order.length]) + '»'}
              </b>
              <div className="wg-grid">
                {w.topics.map((id, i) => (
                  <button
                    className="adm-btn"
                    key={id}
                    disabled={busy || !!q || w.removed.includes(id)}
                    onClick={() => void run(() => commit(() => change(gs, { ...w, removed: [...w.removed, id] })))}
                  >
                    {i + 1} · {round.questions.find((t) => t.id === id)?.service.topic}
                  </button>
                ))}
              </div>
              {!!w.removed.length && (
                <button
                  className="adm-btn"
                  disabled={busy}
                  onClick={() =>
                    void run(() => commit(() => change(gs, { ...w, removed: w.removed.slice(0, -1) })))
                  }
                >
                  Вернуть последний ход
                </button>
              )}
              {q && main('Открыть ставки', () => openBids(gs, pack, w))}
            </>
          ) : (
            <>
              {w.phase !== 'bid' && (
                <>
                  <b>{q?.question_text}</b>
                  <p>Ответ · {q?.answer.mode === 'free_text' && q.answer.correct}</p>
                </>
              )}
              {(w.phase === 'bid' || w.phase === 'answer') && (
                <>
                  <strong>
                    {left} сек · {w.phase === 'bid' ? 'Ставки' : 'Ответы'}
                  </strong>
                  {w.order.map((id) => {
                    const done = (w.phase === 'bid' ? ready : sent)?.includes(id)
                    return (
                      <div key={id}>
                        {name(id)} · {done ? 'Принято' : legacy?.includes(id) ? 'Старая регистрация' : 'Ждём'}
                        {!done && ready && w.phase === 'bid' && (
                          <button
                            disabled={busy}
                            className="adm-btn"
                            onClick={() => {
                              if (confirm('Команда «' + name(id) + '» согласна на нулевую ставку?'))
                                void run(async () => {
                                  await topic(w, 'zero', { team: id })
                                })
                            }}
                          >
                            С согласия команды · 0
                          </button>
                        )}
                        {!done && sent && w.phase === 'answer' && !left && (
                          <button
                            className="adm-btn"
                            disabled={busy}
                            onClick={() => {
                              if (confirm('Дать ещё минуту только этой команде?')) void run(() => start(id))
                            }}
                          >
                            Дослать ответ
                          </button>
                        )}
                      </div>
                    )
                  })}
                </>
              )}
              {w.phase === 'bid' &&
                main(
                  'Закрыть ставки',
                  async () => {
                    await change(gs, { ...w, phase: 'read', text: q?.question_text })
                  },
                  !w.order.every((id) => ready?.includes(id)),
                )}
              {w.phase === 'read' && main('Начать 60 секунд', () => start())}
              {w.phase === 'answer' &&
                main('Завершить приём', () => change(gs, { ...w, phase: 'checking' }), !!left)}
              {w.phase === 'checking' && main('Сохранить ответы', () => closeAnswers(gs, pack, w))}
              {w.phase === 'closed' && main('Показать разбор', () => gotoAnswers(0, false, navFrom(gs)))}
            </>
          )}
        </>
      )}
    </div>
  )
}
export function WagerPhone({ gs, round, team }: Props & { team: Team }) {
  const w = wagerOf(gs),
    now = useClock(),
    { busy, run, error } = useAction()
  const [value, set] = useState(''),
    [mine, save] = useState<Awaited<ReturnType<typeof personal>>>()
  const q = round.questions.find((q) => q.id === survivor(w))
  const active = w && w.order.includes(team.id) && ['bid', 'read', 'answer'].includes(w.phase)
  async function send(op: string) {
    const data = await personal(w!, team.id, op, { value: parseBid(value, mine?.cap ?? 0), text: value })
    save(data)
    set(op === 'bid' || w?.phase === 'bid' ? fmt(data.bid ?? 0) : (data.reply ?? ''))
  }
  useEffect(() => {
    if (active) void run(() => send('mine'))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])
  const left = Math.max(0, Math.ceil(((w?.deadline ?? 0) - now) / 1000))
  return (
    <div className="wg-phone wg-panel">
      <small>{team.name}</small>
      <h2>{q?.service.topic ?? 'Последняя тема'}</h2>
      {error && <p role="alert">{error}</p>}
      {active && !mine && !busy && (
        <button onClick={() => void run(() => send('mine'))}>Повторить подключение</button>
      )}
      {(!w || w.phase === 'choose') && (
        <p>
          {w?.order[w.removed.length % w.order.length] === team.id && !q
            ? 'Ваш ход · назовите тему'
            : 'Смотрите на экран'}
        </p>
      )}
      {w?.phase === 'bid' && mine && (
        <>
          <div>
            {left ? left + ' сек' : 'Приём открыт'} · Лимит {fmt(mine.cap!)}
          </div>
          {mine.cap! > 0 && (
            <>
              <label>
                Тайная ставка · шаг 0,1
                <input
                  aria-label="Ставка"
                  inputMode="decimal"
                  disabled={busy}
                  value={value}
                  onChange={(e) => set(e.target.value)}
                />
              </label>
              <button onClick={() => set(fmt(mine.cap!))} disabled={busy}>
                Максимум
              </button>
              <button
                disabled={busy || parseBid(value, mine.cap!) == null}
                onClick={() => void run(() => send('bid'))}
              >
                {mine.bid == null ? 'Поставить' : 'Изменить ставку'}
              </button>
            </>
          )}
          {(mine.bid != null || busy) && <strong>{mine.bid != null && fmt(mine.bid)} <Checks saved={!busy && mine.bid != null} /></strong>}
        </>
      )}
      {(w?.phase === 'answer' || w?.phase === 'read') && <p>{w.text}</p>}
      {w?.phase === 'answer' && mine && (
        <>
          {!!left && (!w.extra || w.extra === team.id) ? (
            <>
              <strong>{left} сек</strong>
              <input
                aria-label="Ответ"
                placeholder="Ответ"
                maxLength={500}
                disabled={busy}
                value={value}
                onChange={(e) => set(e.target.value)}
              />
              <button disabled={busy || !value.trim()} onClick={() => void run(() => send('answer'))}>
                Отправить
              </button>
            </>
          ) : (
            <p>Приём завершён</p>
          )}
          {(mine.reply || busy) && <strong>{mine.reply} <Checks saved={!busy && !!mine.reply} /></strong>}
        </>
      )}
      {(w?.phase === 'closed' || w?.phase === 'checking') && <p>Идёт проверка</p>}
    </div>
  )
}
export function WagerBoard({ gs, round, teams, preview = false }: Props & { teams: Team[]; preview?: boolean }) {
  const w = wagerOf(gs),
    now = useClock(),
    { ready } = useStatus(preview ? undefined : w)
  const q = round.questions.find((q) => q.id === survivor(w))
  const n = w?.removed.length ?? 0
  const who = (offset: number) => teams.find((t) => t.id === w?.order[(n + offset) % w.order.length])?.name
  const timed = w?.phase === 'bid' || w?.phase === 'answer'
  if (q && w && w.phase !== 'choose')
    return (
      <Stage
        title={q.service.topic ?? ''}
        label={w.phase === 'bid' ? 'Тайные ставки' : 'Вопрос 1 из 1'}
        total={60}
        seconds={timed ? (w.deadline - now) / 1000 : null}
      >
        {w.phase === 'bid' ? (
          <Fit className="wg-count">
            Готовы {ready?.length ?? '—'} из {w.order.length}
          </Fit>
        ) : (
          <Prompt q={q} shown={false} />
        )}
      </Stage>
    )
  return (
    <Stage title="" label="" className="wg-board">
      <Fit className="wg-title">
        {q ? 'Осталась одна тема' : who(0) ? 'Ход команды «' + who(0) + '»' : 'Последняя тема'}
      </Fit>
      {n < 8 && w && w.order.length > 1 && who(1) && <Fit className="wg-next">Дальше — «{who(1)}»</Fit>}
      <div className={'wg-rack' + (q ? ' single' : '')}>
        {(w?.topics ?? round.questions.filter((t) => !t.hidden).map((t) => t.id)).map((id, i) => {
          const gone = w?.removed.includes(id)
          return (
            <div
              key={id}
              className={'wg-sign' + (gone ? ' gone' : q ? ' winner' : '')}
              style={{ left: i % 2 ? '51%' : '9%', top: (i >> 1) * 21 + '%' }}
            >
              <b>{String(i + 1).padStart(2, '0')}</b>
              <Fit>{round.questions.find((t) => t.id === id)?.service.topic}</Fit>
            </div>
          )
        })}
      </div>
      {w && !q && <div className="wg-turn">Ход {n + 1} из 9</div>}
    </Stage>
  )
}
