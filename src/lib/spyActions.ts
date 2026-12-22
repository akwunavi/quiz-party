import type { GameState, Question } from '../types/quiz'
import type { LoadedRound } from './roundMeta'
import { updateMelodyBag } from './sessionBag'
import { room } from './transport'
import { serverNow, serverIso } from './serverClock'
import { spyConfig, spyResult, spyScore, spySheet, spyState, type SpyState } from './spy'

export async function changeSpy(gs: GameState, round: LoadedRound, patch: Partial<SpyState>) {
  const before = spyState(gs, round)
  const result = await updateMelodyBag(
    gs,
    (bag) => {
      const d = spyState({ ...gs, melody: bag }, round)
      if (d.rev !== before.rev || d.block !== before.block || d.phase !== before.phase) return null
      if (d.phase === 'talk' && serverNow() >= d.deadline && patch.deadline != null && patch.phase !== 'review')
        return null
      return { ...bag, spy: { ...d, ...patch, rev: d.rev + 1 } }
    },
    3,
    (s) =>
      s.game_id === gs.game_id &&
      s.pack_id === gs.pack_id &&
      s.round_number === gs.round_number &&
      s.phase === 'question',
  )
  if (result.status !== 'written') throw new Error('Состояние изменилось. Проверьте пульт и повторите.')
  return result.next
}
export async function closeSpy(gs: GameState, round: LoadedRound, q: Question) {
  const d = spyState(gs, round)
  if (d.phase !== 'talk' || round.questions[d.block]?.id !== q.id) return
  const deadline = Math.min(serverNow(), d.deadline)
  const ids = (await room.listTeams(d.game)).map((t) => t.id)
  if (!ids.length) throw new Error('Нет команд. Проверьте соединение и повторите.')
  const rows = await room.listAnswers(d.game, d.round)
  const sheet = spySheet(d, q, rows, ids, deadline)
  if (
    deadline < d.deadline &&
    (!ids.length || Object.values(sheet).some((v) => v.filter(Boolean).length < 10 - d.removed.length))
  )
    throw new Error('Не все команды закончили')
  await changeSpy(gs, round, { sheet, phase: 'review', deadline, reveal: 0 })
}
export async function saveSpyBlock(gs: GameState, round: LoadedRound) {
  const d = spyState(gs, round),
    q = round.questions[d.block]
  if (!q || d.phase !== 'review' || d.reveal !== 9) return
  if (!Object.keys(d.sheet).length) throw new Error('Нет сохранённых ответов команд')
  // Право на запись получаем до upsert. Сбой оставляет пульт на последнем вердикте для повтора.
  const melody = await changeSpy(gs, round, {})
  const rows = Object.keys(d.sheet).map((team_id) => ({
    team_id,
    game_id: d.game,
    round_number: d.round,
    question_ref: spyResult(q.id),
    stake: spyScore(q, d, team_id),
    answer_text: d.sheet[team_id].map((x) => x ?? '—').join(' · '),
    updated_at: serverIso(),
  }))
  if (rows.length) {
    await room.upsertAnswers(rows)
    const saved = await room.listAnswers(d.game, d.round)
    if (
      !rows.every((row) =>
        saved.some(
          (a) =>
            a.team_id === row.team_id &&
            a.question_ref === row.question_ref &&
            a.stake != null &&
            Number(a.stake) === row.stake,
        ),
      )
    )
      throw new Error('Баллы не подтверждены. Повторите сохранение.')
  }
  const next = round.questions[d.block + 1]
  await changeSpy(
    { ...gs, melody },
    round,
    next
      ? {
          phase: 'ready',
          openedAt: undefined,
          seconds: spyConfig(round.settings).seconds,
          block: d.block + 1,
          removed: [],
          sheet: {},
          reveal: 0,
          ends: [],
          offset: 0,
          deadline: 0,
          start: 0,
        }
      : { phase: 'done' },
  )
}
