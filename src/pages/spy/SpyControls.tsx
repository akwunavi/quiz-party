import { projectorMuteOf } from '../../lib/projectorMute'
import { useState } from 'react'
import type { GameState, Team, Answer } from '../../types/quiz'
import type { LoadedRound } from '../../lib/roundMeta'
import { serverNow } from '../../lib/serverClock'
import {
  spyState,
  spySheet,
  spyKey,
  spyIssues,
  currentTrack,
  spyPosition,
  tracks,
  type SpyState,
} from '../../lib/spy'
import { changeSpy, closeSpy, saveSpyBlock } from '../../lib/spyActions'
import { MainButton } from '../admin/Dock'
import { useClock } from './useSpy'

export function SpyControls({
  round,
  gameState: gs,
  teams,
  answers,
  onFinish,
  back,
  paper,
}: {
  round: LoadedRound
  gameState: GameState
  teams: Team[]
  answers: Answer[]
  onFinish: () => void
  back: () => void
  paper: boolean
}) {
  const d = spyState(gs, round),
    now = useClock()
  const [saving, setSaving] = useState(false)
  const [waiting, set] = useState(-1),
    [error, fail] = useState('')
  const busy = saving || waiting === d.rev
  const q = round.questions[d.block]
  if (!q || paper)
    return (
      <>
        <p>{paper ? 'Для «Шпиона» нужны телефоны команд' : 'Добавьте блок в редакторе'}</p>
        <button className="adm-btn" onClick={back}>
          К правилам
        </button>
      </>
    )
  const issue = spyIssues(q)
  const sheet =
    d.phase === 'review' || d.phase === 'done'
      ? d.sheet
      : spySheet(
          d,
          q,
          answers,
          teams.map((t) => t.id),
          d.deadline || Infinity,
        )
  const max = 10 - d.removed.length
  const count = (id: string) => sheet[id]?.filter(Boolean).length ?? 0
  const full = teams.length > 0 && teams.every((t) => count(t.id) === max)
  const i = currentTrack(d, now),
    t = tracks(q)[i]
  const left = Math.max(0, Math.ceil((d.deadline - now) / 1000))
  const talk = d.phase === 'talk',
    live = d.phase === 'play',
    review = d.phase === 'review'
  const label = {
    ready: 'Начать десятку',
    loading: 'Готовим звук…',
    play: 'Пауза',
    pause: 'Продолжить',
    error: 'Повторить запуск',
    talk: left ? 'Закрыть досрочно' : 'Открыть трек 1',
    review:
      i < 9
        ? 'Открыть трек ' + (i + 2)
        : round.questions[d.block + 1]
          ? 'К исполнителю ' + (d.block + 2)
          : 'Сохранить баллы',
    done: 'Завершить раунд',
  }[d.phase]
  async function run(fn: () => Promise<unknown>) {
    if (busy) return
    setSaving(true)
    set(d.rev)
    fail('')
    try {
      await fn()
      setTimeout(() => set((x) => (x === d.rev ? -1 : x)), 4800)
    } catch (e) {
      set(-1)
      fail(e instanceof Error ? e.message : 'Ошибка связи')
    } finally {
      setSaving(false)
    }
  }
  const patch = (p: Partial<SpyState>) => run(() => changeSpy(gs, round, p))
  function main() {
    switch (d.phase) {
      case 'ready':
      case 'pause':
      case 'error':
        return patch({
          phase: 'loading',
          error: undefined,
          failed: undefined,
          deadline: 0,
          openedAt: d.openedAt ?? serverNow(),
        })
      case 'play':
        return patch({ phase: 'pause', offset: spyPosition(d, serverNow()) })
      case 'talk':
        if (left && !confirm('Закрыть приём ответов для всех команд?')) return
        return run(() => closeSpy(gs, round, q))
      case 'review':
        return i === 9 ? run(() => saveSpyBlock(gs, round)) : patch({ reveal: i + 1 })
      case 'done':
        return onFinish()
    }
  }
  const skip = d.phase === 'error' ? d.failed : d.phase === 'pause' ? i : undefined
  function remove() {
    if (skip == null || skip < 0 || !confirm('Снять трек ' + (skip + 1) + ' с зачёта для всех команд?')) return
    const removed = [...d.removed, skip]
    const offset = d.phase === 'pause' ? d.ends[skip] : d.offset
    void patch({ removed, offset, phase: 'loading', error: undefined, failed: undefined })
  }
  function adjust(delta: number) {
    const seconds = Math.min(600, Math.max(1, (talk ? left : d.seconds) + delta))
    void patch(talk ? { deadline: serverNow() + seconds * 1000 } : { seconds })
  }
  return (
    <div className="spy-remote">
      <small>
        Шпион · исполнитель {d.block + 1} из {round.questions.length} · {d.points} б.
      </small>
      <h2>{q.question_text}</h2>
      <strong>
        {review
          ? 'Разбор'
          : live && i >= 0
            ? 'Играет'
            : talk
              ? left
                ? left + ' сек'
                : 'Приём закрыт'
              : d.phase === 'pause'
                ? 'Пауза'
                : d.phase === 'loading'
                  ? 'Ждём проектор'
                  : d.phase === 'done'
                    ? 'Баллы записаны'
                    : live
                      ? 'Приготовьтесь'
                      : d.error || issue || 'Готово к старту'}
        {t && (review || live || d.phase === 'pause') && ' · ' + (i + 1) + ' / 10'}
      </strong>
      {t && review && (
        <p>
          {t.artist} — {t.title} · {d.removed.includes(i) ? 'Вне зачёта' : spyKey(q.question_text, t)}
        </p>
      )}
      {(projectorMuteOf(gs)?.muted || !d.volume) && <p role="alert">Звук выключен</p>}
      {!teams.length && <p>Ожидаем подключения команд</p>}
      {error && <p role="alert">{error}</p>}
      <MainButton
        className="adm-btn primary"
        disabled={
          busy ||
          d.phase === 'loading' ||
          (d.phase === 'ready' && (!!issue || !teams.length)) ||
          (talk && left > 0 && !full)
        }
        onClick={main}
      >
        {busy ? 'Сохраняем…' : label}
      </MainButton>
      {skip != null && skip >= 0 && (
        <button className="adm-btn" disabled={busy} onClick={remove}>
          Сбой звука · снять трек {skip + 1}
        </button>
      )}
      {d.phase === 'loading' && (
        <button className="adm-btn" disabled={busy} onClick={() => patch({ phase: 'pause' })}>
          Остановить загрузку
        </button>
      )}
      {!review && d.phase !== 'done' && (
        <>
          <div className="spy-step">
            <button disabled={busy || (talk && !left)} onClick={() => adjust(-10)}>
              −10
            </button>
            Обсуждение · {talk ? left : d.seconds} сек
            <button disabled={busy || (talk && !left)} onClick={() => adjust(10)}>
              +10
            </button>
          </div>
          <div className="spy-step">
            <button disabled={busy || !d.volume} onClick={() => patch({ volume: d.volume - 10 })}>
              −
            </button>
            Звук · {d.volume}%
            <button disabled={busy || d.volume === 100} onClick={() => patch({ volume: d.volume + 10 })}>
              +
            </button>
          </div>
          {live && <small>При сбое поставьте на паузу, затем снимите трек.</small>}
        </>
      )}
      <details>
        <summary>
          Команды · {teams.filter((x) => count(x.id) === max).length} из {teams.length} заполнили всё
        </summary>
        {teams.map((x) => (
          <div key={x.id} className="spy-step">
            {x.name}
            <b>{review ? (sheet[x.id]?.[i] ?? '—') : count(x.id) + ' / ' + max}</b>
          </div>
        ))}
      </details>
      {d.phase === 'ready' && (
        <button className="adm-btn" onClick={back}>
          К правилам
        </button>
      )}
    </div>
  )
}
