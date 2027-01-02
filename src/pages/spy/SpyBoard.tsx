import { projectorMuteOf } from '../../lib/projectorMute'
import { useEffect, useRef, useState } from 'react'
import type { GameState, Team } from '../../types/quiz'
import type { LoadedRound } from '../../lib/roundMeta'
import { mediaUrl } from '../../lib/media'
import { projectorContext } from '../../lib/audioKeepAlive'
import { serverNow } from '../../lib/serverClock'
import { useTeams } from '../../hooks/useTeams'
import { changeSpy } from '../../lib/spyActions'
import { spyState, slots, currentTrack, tracks, spyKey, type SpyState } from '../../lib/spy'
import { useClock } from './useSpy'

type Props = { gameState: GameState; round: LoadedRound }
export function SpyBoard({ gameState, round }: Props) {
  const teams = useTeams(gameState.game_id)
  const d = spyState(gameState, round)
  return <Live key={d.block} gameState={gameState} round={round} teams={teams} d={d} />
}
function Live({ gameState, round, d, teams }: Props & { teams: Team[]; d: SpyState }) {
  const now = useClock()
  const q = round.questions[d.block]
  const latest = useRef({ gameState, round, d })
  latest.current = { gameState, round, d }
  const loadedHere = useRef(false)
  const buffers = useRef(new Map<string, AudioBuffer>())
  const muted = projectorMuteOf(gameState)?.muted
  const gain = useRef<GainNode | null>(null)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)
  useEffect(() => {
    if (gain.current) gain.current.gain.value = muted ? 0 : d.volume / 100
  }, [d.volume, muted])
  const active = d.phase === 'play' || d.phase === 'loading'
  const key = active ? JSON.stringify([q?.id, d.phase, d.start, d.offset, d.removed, retry]) : ''
  useEffect(() => {
    if (!key) return
    const { d: state, round: r } = latest.current
    const item = r.questions[state.block]
    const nodes: AudioBufferSourceNode[] = []
    const ctx = projectorContext()
    let stopped = false,
      failed: number | undefined
    const abort = new AbortController()
    let timer: ReturnType<typeof setTimeout>
    const send = async (patch: Partial<SpyState>) => {
      if (stopped) return
      const snap = latest.current
      if (snap.d.phase !== state.phase || snap.d.start !== state.start || snap.d.block !== state.block) return
      try {
        await changeSpy(snap.gameState, snap.round, patch)
      } catch {
        if (!stopped) timer = setTimeout(() => void send(patch), 900)
      }
    }
    const run = async () => {
      setError('')
      if (!ctx || ctx.state !== 'running') throw new Error('Включите звук на проекторе')
      const sounds: (AudioBuffer | null)[] = []
      for (const i of slots) {
        if (state.removed.includes(i)) {
          sounds.push(null)
          continue
        }
        failed = i
        const path = item.media.answer?.[i]
        if (!path) throw new Error('Нет файла')
        if (!buffers.current.has(path)) {
          const response = await fetch(mediaUrl(path), { signal: abort.signal })
          if (!response.ok) throw new Error('Не удалось скачать')
          const buffer = await ctx.decodeAudioData(await response.arrayBuffer())
          if (stopped) return
          buffers.current.set(path, buffer)
        }
        sounds.push(buffers.current.get(path)!)
      }
      failed = undefined
      let length = 0
      const ends = sounds.map(
        (b, i) => (length += b ? b.duration * 1000 : Math.max(0, (state.ends[i] ?? 0) - (state.ends[i - 1] ?? 0))),
      )
      if (stopped) return
      if (state.phase === 'loading') {
        loadedHere.current = true
        // Снятые до старта позиции нулевые. После аварийного пропуска продолжаем с начала следующей дорожки.
        let offset = state.offset
        while (ends.some((end, i) => end > offset && (ends[i - 1] ?? 0) <= offset && !sounds[i]))
          offset = ends.find((end) => end > offset)!
        if (offset >= length)
          return send({ phase: 'talk', deadline: serverNow() + latest.current.d.seconds * 1000 })
        return send({ phase: 'play', ends, start: serverNow() + 2600, offset })
      }
      const lag = serverNow() - state.start
      if (lag > 250 && loadedHere.current) throw new Error('Старт задержался. Запустите ещё раз')
      loadedHere.current = false
      const base = ctx.currentTime - lag / 1000 - state.offset / 1000
      const g = ctx.createGain()
      gain.current = g
      g.gain.value = projectorMuteOf(latest.current.gameState)?.muted ? 0 : latest.current.d.volume / 100
      g.connect(ctx.destination)
      for (const [i, sound] of sounds.entries()) {
        if (!sound) continue
        const at = base + (ends[i - 1] ?? 0) / 1000
        const skip = Math.max(0, ctx.currentTime - at)
        if (skip >= sound.duration) continue
        const node = ctx.createBufferSource()
        node.buffer = sound
        node.connect(g)
        nodes.push(node)
        node.start(Math.max(ctx.currentTime, at), skip)
      }
      const finish = () => {
        if (!stopped) void send({ phase: 'talk', deadline: serverNow() + latest.current.d.seconds * 1000 })
      }
      if (nodes.length) nodes[nodes.length - 1].onended = finish
      else finish()
    }
    void run().catch((e) => {
      if (stopped) return
      const message = failed == null ? String(e.message) : 'Проверьте звук трека ' + (failed + 1)
      setError(message)
      void send({ phase: 'error', error: message, failed })
    })
    return () => {
      stopped = true
      abort.abort()
      clearTimeout(timer)
      nodes.forEach((n) => {
        n.onended = null
        n.stop()
        n.disconnect()
      })
      gain.current?.disconnect()
      gain.current = null
    }
  }, [key])
  return (
    <>
      <Stage round={round} d={d} teams={teams} now={now} />
      {error && d.phase === 'error' && (
        <button
          className="spy-unlock"
          onClick={() => {
            projectorContext()
            setRetry((x) => x + 1)
            void changeSpy(gameState, round, { phase: 'loading' }).catch(() =>
              setError('Повторите запуск с пульта'),
            )
          }}
        >
          {error} · Повторить
        </button>
      )}
    </>
  )
}
export function SpyPreview({
  round,
  gameState,
  index,
  stage,
  teams,
}: Props & { index: number; stage: string; teams: Team[] }) {
  const now = serverNow()
  const initial = spyState(gameState, round)
  const d: SpyState = {
    ...initial,
    block: index,
    phase: stage === 'play' || stage === 'talk' || stage === 'review' ? stage : 'ready',
    ends: slots.map((i) => (i + 1) * 1000),
    start: now - 3500,
    deadline: now + initial.seconds * 1000,
    sheet: Object.fromEntries(teams.map((t, i) => [t.id, [i % 2 ? 'Нет' : 'Да']])),
  }
  return <Stage d={d} round={round} teams={teams} now={now} />
}
function Stage({ round, d, teams, now }: { round: LoadedRound; d: SpyState; teams: Team[]; now: number }) {
  const q = round.questions[d.block],
    i = currentTrack(d, now)
  if (!q) return <div className="host-screen">Добавьте исполнителя</div>
  const photo = q.media.question?.[0]
  const t = tracks(q)[i]
  const dense =
    teams.some((x) => x.name.length > 26) ||
    q.question_text.length > 22 ||
    (t && t.artist.length + t.title.length > 46)
  const page = dense ? 4 : 8
  const from = (Math.floor(now / 7000) % Math.max(1, Math.ceil(teams.length / page))) * page
  const review = d.phase === 'review'
  const label = {
    ready: 'Слышите этот голос?',
    loading: 'Готовим звук',
    play: i < 0 ? 'Приготовьтесь' : 'Сейчас играет',
    pause: 'Пауза',
    talk: now >= d.deadline ? 'Ответы закрыты' : 'Обсуждение',
    error: 'Пауза',
    review: 'Трек ' + (i + 1),
    done: 'Раунд завершён',
  }[d.phase]
  return (
    <section className="host-screen spy-board">
      <div className="spy-portrait">
        {q.question_text.slice(0, 1)}
        {photo && <img alt="" src={mediaUrl(photo)} onError={(e) => (e.currentTarget.hidden = true)} />}
      </div>
      <div className={dense ? 'spy-copy dense' : 'spy-copy'}>
        <small>
          ШПИОН · {d.block + 1} / {round.questions.length}
        </small>
        <h1>{q.question_text}</h1>
        <div>{label}</div>
        {review && t ? (
          <>
            <strong>
              {d.removed.includes(i) ? 'Вне зачёта' : spyKey(q.question_text, t)} · {t.artist} — {t.title}
            </strong>
            <div className="spy-results">
              {teams.slice(from, from + page).map((team) => (
                <span key={team.id}>
                  {team.name} <b>{d.sheet[team.id]?.[i] ?? '—'}</b>
                </span>
              ))}
            </div>
          </>
        ) : (
          <b className="spy-number">
            {d.phase === 'talk' && now < d.deadline
              ? Math.ceil((d.deadline - now) / 1000) + ' сек'
              : d.phase === 'play' && i >= 0
                ? i + 1 + ' / 10'
                : ''}
          </b>
        )}
        <div className="spy-ticks">
          {slots.map((j) => (
            <b
              key={j}
              className={d.removed.includes(j) ? 'removed' : i === j && (review || d.phase === 'play') ? 'lit' : ''}
            >
              {j + 1}
            </b>
          ))}
        </div>
      </div>
    </section>
  )
}
