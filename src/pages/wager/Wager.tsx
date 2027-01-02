import { useEffect, useState } from 'react'
import type { GameState, Team } from '../../types/quiz'
import type { LoadedPack, LoadedRound } from '../../lib/roundMeta'
import { wagerOf, survivor, wagerProblem, wagerCountdown, wagerSeconds, type Wager } from '../../lib/wager'
import { change, begin, topic, openBids, closeAnswers } from '../../lib/wagerActions'
import { gotoAnswers } from '../../lib/gameActions'
import { navFrom } from '../../lib/navGuard'
import { serverNow } from '../../lib/serverClock'
import { useClock } from '../spy/useSpy'
import { MainButton } from '../admin/Dock'
import { Stage, Fit } from '../../theatre/Stage'
import { WagerPrompt } from './WagerPrompt'
import './wager.css'

type Props = { gs: GameState; round: LoadedRound }
function useStatus(w?: Wager) {
  const [status, set] = useState<{ ready?: string[]; sent?: string[]; legacy?:string[] }>({})
  const game = w?.game,
    r = w?.round,
    rev = w?.rev,
    phase = w?.phase
  useEffect(() => {
    if (!w || !['bid', 'read', 'answer'].includes(w.phase)) return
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
          if (label === 'Закрыть ставки' && !confirm('Закрыть ставки и показать вопрос?')) return
          if (w?.phase === 'read' && q?.media.voice && !confirm('Прервать озвучку и запустить таймер?')) return
          void run(() => commit(action))
        }}
      >
        {label}
      </MainButton>
    )
  }
  const left = Math.max(0, Math.ceil(((w?.deadline ?? 0) - now) / 1000))
  const seconds = wagerSeconds(round.settings)
  const [backup, setBackup] = useState(false)
  useEffect(() => {
    setBackup(false)
    if (w?.phase !== 'read') return
    const id = window.setTimeout(() => setBackup(true), 6000)
    return () => clearTimeout(id)
  }, [w?.phase, w?.rev, w?.game, w?.round])
  function start(extra?: string) {
    return change(gs, wagerCountdown(w!, round.settings, serverNow(), extra))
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
              {(w.phase === 'bid' || w.phase === 'read' || w.phase === 'answer') && (
                <>
                  <strong>
                    {w.phase === 'read' ? 'Ответы' : `${left} сек · ${w.phase === 'bid' ? 'Ставки' : 'Ответы'}`}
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
                    await change(gs, { ...w, phase: 'read', deadline: 0 })
                  },
                  !w.order.every((id) => ready?.includes(id)),
                )}
              {w.phase === 'read' && backup && main(`Начать ${seconds} с`, () => start())}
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
export function WagerBoard({ gs, round, teams, preview = false }: Props & { teams: Team[]; preview?: boolean }) {
  const w = wagerOf(gs),
    now = useClock(),
    { ready } = useStatus(preview ? undefined : w)
  const q = round.questions.find((q) => q.id === survivor(w))
  const n = w?.removed.length ?? 0
  // On reconnect, already empty slots must not drop a second time.
  const [initiallyGone, setInitiallyGone] = useState(() => w?.removed ?? [])
  useEffect(() => {
    if (initiallyGone.some(id => !w?.removed.includes(id)))
      setInitiallyGone(initiallyGone.filter(id => w?.removed.includes(id)))
  }, [w?.removed, initiallyGone])
  const who = (offset: number) => teams.find((t) => t.id === w?.order[(n + offset) % w.order.length])?.name
  const timed = w?.phase === 'bid' || w?.phase === 'answer'
  if (q && w && w.phase !== 'choose')
    return (
      <Stage
        title={q.service.topic ?? ''}
        label={w.phase === 'bid' ? 'Тайные ставки' : 'Вопрос 1 из 1'}
        total={w.phase === 'bid' ? 60 : w.answerSec ?? wagerSeconds(round.settings)}
        seconds={timed ? (w.deadline - now) / 1000 : null}
      >
        {w.phase === 'bid' ? (
          <Fit className="wg-count">
            Готовы {ready?.length ?? '—'} из {w.order.length}
          </Fit>
        ) : (
          <WagerPrompt key={JSON.stringify([w.game, w.round, q.id])} q={q} round={round}
            live={preview ? undefined : { gs, w }} />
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
              aria-hidden={gone || undefined}
              data-fall={gone && !initiallyGone.includes(id) || undefined}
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
