import { randomUUID } from 'node:crypto'
import { gameTimeMs } from './gamePause.mjs'
// Материализуем вклад только при входе в финал, в той же записи состояния.
export function publishTopics(st) {
  const s = st.session
  for (const [index, d] of Object.entries(s.melody?.wagers ?? {})) {
    if (d.game !== s.game_id || d.phase !== 'closed') continue
    const rn = Number(index)
    for (const [team, v] of Object.entries(st.vault?.[d.game + ':' + rn] ?? {})) {
      const find = (ref) =>
        st.answers.find(
          (a) => a.game_id === d.game && a.round_number === rn && a.team_id === team && a.question_ref === ref,
        )
      const answer = find('q-' + v.qid)
      if (!answer) continue
      const ref = 'q-paper-wager-' + rn
      let row = find(ref)
      if (!row) {
        row = {
          id: randomUUID(),
          team_id: team,
          game_id: d.game,
          round_number: rn,
          question_ref: ref,
          answer_text: 'Последняя тема',
          is_correct: null,
        }
        st.answers.push(row)
      }
      row.stake = ((answer.is_correct ? 1 : -1) * v.bid) / 10
      row.updated_at = new Date().toISOString()
    }
  }
}
export function topicAction(store, p, host) {
  const st = store.state(),
    s = st.session,
    d = s.melody?.wagers?.[s.round_number]
  if (p.op === 'check') return p.capability === 'answersFromRead' ? { answersFromRead: true } : {}
  if (p.op === 'register') {
    if (
      !p.game ||
      p.game !== s.game_id ||
      typeof p.ticket !== 'string' ||
      p.ticket.length !== 36 ||
      typeof p.team !== 'string' ||
      p.team.length !== 36 ||
      !p.name?.trim()
    )
      throw Error('Проверьте данные команды')
    const existing = st.teams.find((t) => t.id === p.team)
    if (existing) {
      if (st.devices?.[p.team] !== p.ticket || existing.game_id !== p.game)
        throw Error('Команда уже зарегистрирована')
      return existing
    }
    const team = {
      id: p.team,
      name: p.name.trim(),
      color: p.color,
      icon: p.icon,
      game_id: p.game,
      last_seen_at: new Date().toISOString(),
    }
    store.mutate('topic.register', { team: p.team }, () => {
      st.devices ??= {}
      st.devices[p.team] = p.ticket
      st.teams.push(team)
    })
    return team
  }
  // Допустить только уже отправленный ответ с границы озвучки и первого отсчёта.
  const fromReading = p.op === 'answer' && p.sourcePhase === 'read' && typeof p.qid === 'string' &&
    d?.phase === 'answer' && d.extra == null && Number.isSafeInteger(p.rev) &&
    d.readRev === p.rev && d.rev === p.rev + 1
  if (
    !d ||
    p.game !== s.game_id ||
    p.game !== d.game ||
    p.round !== s.round_number ||
    (p.rev !== d.rev && !fromReading) ||
    s.phase !== 'question'
  )
    throw Error('Ход изменился')
  const key = d.game + ':' + p.round
  const vault = st.vault?.[key] ?? {}
  const ids = Object.keys(vault)
  const write = (fn) => store.mutate('topic.' + p.op, { round: p.round }, fn)
  if (host && p.op === 'prepare' && d.phase === 'choose' && d.removed.length === 9) {
    const qid = d.topics.find((id) => !d.removed.includes(id))
    const rows = Object.fromEntries(
      d.order.map((id) => {
        const cap = p.caps[id]
        if (!Number.isSafeInteger(cap) || cap < 0 || !st.teams.some((t) => t.id === id && t.game_id === d.game))
          throw Error('Проверьте состав')
        return [id, { qid, cap, ticket: st.devices?.[id] ?? null, bid: cap === 0 ? 0 : null, reply: null }]
      }),
    )
    write(() => {
      st.vault ??= {}
      st.vault[key] = rows
    })
    return {}
  }
  if (p.op === 'status')
    return { legacy: ids.filter((i) => !vault[i].ticket), ready: ids.filter((i) => vault[i].bid != null), sent: ids.filter((i) => vault[i].reply) }
  if (host && p.op === 'review' && d.phase === 'checking' && gameTimeMs(s) >= d.deadline)
    return { sheet: Object.fromEntries(ids.map((i) => [i, vault[i].reply ?? ''])) }
  if (!ids.includes(p.team)) throw Error('Нет команды')
  const v = vault[p.team]
  if (host && p.op === 'zero' && d.phase === 'bid' && v.bid == null) {
    write(() => {
      v.bid = 0
    })
    return {}
  }
  if (typeof p.ticket !== 'string' || p.ticket.length !== 36 || v.ticket !== p.ticket)
    throw Error('Вернитесь на телефон команды')
  if (
    p.op === 'bid' &&
    d.phase === 'bid' &&
    Number.isSafeInteger(p.value) &&
    p.value >= 0 &&
    p.value <= v.cap &&
    v.cap > 0
  )
    write(() => {
      v.ticket = p.ticket
      v.bid = p.value
    })
  else if (
    p.op === 'answer' &&
    ((d.phase === 'read' && d.extra == null) ||
      (d.phase === 'answer' && (!d.extra || d.extra === p.team) && gameTimeMs(s) < d.deadline)) &&
    (p.qid === undefined || (typeof p.qid === 'string' && p.qid === v.qid &&
      d.removed?.length === 9 && !d.removed.includes(p.qid) && d.topics?.includes(p.qid))) &&
    typeof p.text === 'string' &&
    p.text.trim() &&
    p.text.length <= 500
  )
    write(() => {
      v.ticket = p.ticket
      v.reply = p.text.trim()
    })
  else if (p.op === 'mine' && ['bid', 'read', 'answer'].includes(d.phase)) {
    if (!v.ticket)
      write(() => {
        v.ticket = p.ticket
      })
  } else throw Error('Приём закрыт или действие недоступно')
  return { cap: v.cap, bid: v.bid, reply: v.reply }
}
