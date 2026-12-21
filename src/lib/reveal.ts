// ═══ «3 попытки»: 2–4 картинки → слово ═══
//
// Переходы фаз — общие для проектора и админки, ЧИСТЫЕ (без сети, без
// serverNow() по умолчанию — параметр `now`), тот же приём, что у мелодии
// (lib/melody.ts) и «Своей игры» (lib/jeopardyRef.ts): если бы каждый
// экран считал следующую фазу по-своему, они рано или поздно разошлись бы
// (см. HANDOFF.md про блиц). Автопереход по таймеру — ТОЛЬКО на проекторе
// (RevealRound.tsx), админка двигает фазу вручную кнопкой.
//
// Фазы: 1 (2 картинки, верно → 2 балла) → 2 (3 картинки → 1 балл) →
// 3 (4 картинки → 0.5 балла) → 'review' (разбор, все буквы открыты).
// Фазы 2/3 укорачиваются (`short`), если ВСЕ команды успели ответить ещё
// на фазе 1 — ждать полное время незачем.
import type { RevealSettings, RevealState } from '../types/quiz'
import { serverNow } from './serverClock'

/** Запас между истечением времени фазы и реальным переключением: даёт
 *  ведущему/залу увидеть «00» на таймере, а не прыжок в пустоту. */
export const REVEAL_GRACE_MS = 3000

export const REVEAL_DEFAULTS = { p1Sec: 30, p2Sec: 20, p3Sec: 10, shortSec: 10 } as const

/** Длительность конкретной фазы с учётом настроек раунда и укорачивания. */
export function revealPhaseSec(s: RevealSettings, phase: 1 | 2 | 3, short: boolean): number {
  if (phase === 1) return s.p1Sec ?? REVEAL_DEFAULTS.p1Sec
  if (short) return s.shortSec ?? REVEAL_DEFAULTS.shortSec
  return phase === 2 ? (s.p2Sec ?? REVEAL_DEFAULTS.p2Sec) : (s.p3Sec ?? REVEAL_DEFAULTS.p3Sec)
}

/** Между вопросами в сессии ещё может оставаться разбор предыдущего. */
export function revealForQuestion(rv: RevealState | undefined, questionId: string | undefined): RevealState {
  return questionId !== undefined && rv?.qid === questionId ? rv : {}
}

/** Старт вопроса: всегда с фазы 1, не укорочена. */
export function revealStart(qid: string, s: RevealSettings, now = serverNow()): RevealState {
  return {
    qid, phase: 1, startedAt: new Date(now).toISOString(),
    phaseSec: revealPhaseSec(s, 1, false),
  }
}

/** Дедлайн текущей фазы в мс, 0 — если фаза не идёт (например, review). */
export function revealDeadline(rv: RevealState): number {
  if (!rv.startedAt || !rv.phaseSec) return 0
  return new Date(rv.startedAt).getTime() + rv.phaseSec * 1000
}

/** Момент, когда автопереход РЕАЛЬНО должен сработать — с запасом на «00». */
export function revealSwitchAt(rv: RevealState): number {
  const d = revealDeadline(rv)
  return d ? d + REVEAL_GRACE_MS : 0
}

/** Следующая фаза. `allAnswered` учитывается только на переходе 1→2 (решает,
 *  укорачивать ли фазы 2/3) — дальше `short` просто переносится как было. */
export function revealNext(
  rv: RevealState, s: RevealSettings, allAnswered: boolean, now = serverNow(),
): RevealState {
  if (rv.phase === 1) {
    const short = allAnswered
    return { ...rv, phase: 2, startedAt: new Date(now).toISOString(),
      phaseSec: revealPhaseSec(s, 2, short), short }
  }
  if (rv.phase === 2) {
    const short = !!rv.short
    return { ...rv, phase: 3, startedAt: new Date(now).toISOString(),
      phaseSec: revealPhaseSec(s, 3, short), short }
  }
  if (rv.phase === 3) {
    return { ...rv, phase: 'review', startedAt: undefined, phaseSec: undefined }
  }
  // review → review: идемпотентно, кнопка «Дальше» на разборе уже уводит
  // к следующему вопросу отдельным действием, а не через revealNext
  return rv
}

/** Индексы картинок (0-based), видимые на текущей фазе. В фазах 1–3 картинки
 *  ЗАМЕНЯЮТСЯ, а не накапливаются — на экране никогда не больше 2 сразу:
 *  фаза 1 — [0,1], фаза 2 — [2] (первые две убраны), фаза 3 — [3] (третья
 *  убрана). Если картинок меньше 4 — менять не на что, показываем то же,
 *  что было. `review` — особый случай, там по-прежнему ВСЕ картинки. */
export function revealVisibleIndices(count: number, phase: 1 | 2 | 3 | 'review'): number[] {
  if (phase === 'review') return Array.from({ length: count }, (_, i) => i)
  const phase1 = Array.from({ length: Math.min(2, count) }, (_, i) => i)
  if (phase === 1) return phase1
  if (count < 3) return phase1
  if (phase === 2) return [2]
  return count >= 4 ? [3] : [2]
}

/** Слово(-а) ответа → группы букв по словам (пробел разделяет группы).
 *  "КРАСНАЯ ПЛОЩАДЬ" → [['К','Р',...],['П','Л',...]]. */
export function revealGroups(word: string): string[][] {
  return (word ?? '').trim().toUpperCase().split(/\s+/).filter(Boolean)
    .map(w => w.split(''))
}

/** Открыта ли буква с данным ПЛОСКИМ индексом (без учёта пробелов). */
export function revealLetterOpen(
  flatIdx: number, open: number[] | undefined, phase: 1 | 2 | 3 | 'review',
): boolean {
  if (phase === 'review') return true
  return (open ?? []).includes(flatIdx)
}

/** Все команды успели ответить (непустым текстом) — решает, укорачивать ли
 *  фазы 2/3. Пустой список команд — никогда true: некому было отвечать. */
export function revealAllAnswered(
  teamIds: string[], rows: { team_id: string; answer_text: string }[],
): boolean {
  if (teamIds.length === 0) return false
  return teamIds.every(id => {
    const row = rows.find(r => r.team_id === id)
    return !!row && !!row.answer_text.trim()
  })
}

/** Решение о сокращении принимаем только при выходе из первой фазы. */
export function revealShouldShorten(
  phase: RevealState['phase'], paper: boolean,
  teams: { id: string }[], rows: { team_id: string; answer_text: string }[],
): boolean {
  return phase === 1 && !paper && revealAllAnswered(teams.map(t => t.id), rows)
}

/** Фаза, в которой команда УЖЕ прислала ответ, — по двум источникам: своя отправка с этого телефона (ещё может лететь в очереди)
 *  и строка в базе (`answers.stake` = фаза последней отправки; переживает перезагрузку страницы). Пустой ответ — не ответ. Нет ни того ни другого — null. */
export function revealSentPhase(
  local: number | null | undefined, row: { answer_text: string; stake: number | null } | null | undefined,
): number | null {
  const fromRow = row && row.answer_text.trim() && typeof row.stake === 'number' ? row.stake : null
  const l = typeof local === 'number' ? local : null
  if (l == null) return fromRow
  if (fromRow == null) return l
  return Math.max(l, fromRow)
}

/** Состояние формы ответа на телефоне («3 попытки»):
 *  - `open` — можно отправлять/менять: ничего ещё не присылали ИЛИ присылали в ЭТОЙ ЖЕ фазе (правка внутри фазы разрешена, как и раньше);
 *  - `locked` — ответ уже принят в прошлой фазе (`sentPhase`): в следующих фазах форма недоступна, команда ждёт разбор
 *    (одна команда — один ответ на фазу; верный ответ оценивается по фазе, в которой он принят);
 *  - `closed` — фазы нет (разбор или ещё не началась): отправлять нечего.
 *  Команда, молчавшая в фазе 1, спокойно отвечает в фазе 2 или 3 — её `sentPhase` пуст. */
export function revealFormState(
  phase: 1 | 2 | 3 | 'review' | undefined, sentPhase: number | null,
): 'open' | 'locked' | 'closed' {
  if (phase !== 1 && phase !== 2 && phase !== 3) return 'closed'
  return sentPhase == null || sentPhase === phase ? 'open' : 'locked'
}

/** Фоновая музыка «3 попыток»: какой трек должен играть СЕЙЧАС (или null).
 *  Играет на фазах 1–3 текущего вопроса, на разборе и пока фаза не стартовала
 *  (на бумаге — до «▶ ПРОЧИТАЛ») молчит. Свой трек раунда, иначе общий пакета.
 *  Возвращаемое значение не меняется при переходе 1→2→3 — поэтому эффект,
 *  зависящий от него, НЕ перезапускает трек на каждой фазе (HANDOFF §3fc). */
export function revealMusicSrc(
  rv: RevealState, qid: string | undefined, roundMusic: string | undefined, packMusic: string | undefined,
): string | null {
  const src = roundMusic || packMusic
  if (!src || !qid || rv.qid !== qid) return null
  if (rv.phase !== 1 && rv.phase !== 2 && rv.phase !== 3) return null
  return src
}
