// Only for player POST /api/answers. Operator grading, paper scores and
// sealed wagers use separate routes. Derive time and identity on the TV.
import { acceptsRoundAnswers } from 'web/lib/roundRoute.ts'
import { applyRemoteTiming } from 'web/lib/remoteTiming.ts'
import { stakeValuesOf, visibleQuestions } from 'web/lib/stakesPenalty.ts'
import { activeJeopardyTile, jeopardyRef } from 'web/lib/jeopardyRef.ts'
import { raceOf, raceRef } from 'web/lib/bulldog/bets.ts'
import { melodyAnswerEnd } from 'web/lib/melodyWindow.ts'
import { MELODY_BIDS, topFor, topButtonState } from 'web/lib/melodyAuction.ts'
import { judgeAnswerLate } from 'web/lib/melodyJudge.ts'
import { revealForQuestion, revealFormState, revealSentPhase, revealSwitchAt } from 'web/lib/reveal.ts'
import { blitzAnswerVisible, currentTeam, liveLeft, NEXT_DELAY_MS } from 'web/lib/blitzState.ts'
import { duelOf, duelSettingsOf, duelActiveTeam, duelBidRef, duelRowRef } from 'web/lib/duel.ts'
import { duelBidRowValid } from 'web/lib/duelPlayer.ts'
import { mazeOf, mazeSettingsOf, mazeDoorRef, mazeMoveRef } from 'web/lib/maze.ts'
import { mazeDoorRowValid } from 'web/lib/mazePlayer.ts'
import { openSpy, spyState, votePrefix } from 'web/lib/spy.ts'

const fields = new Set(['team_id','game_id','round_number','question_ref','answer_text','stake','created_at','updated_at','is_correct'])
const reserved = /^q-(paper-|adjust-|blitz|maze-res-)/

// Duel and maze phones automatically send a nonempty draft when the
// clock reaches zero. Match the judge's delivery allowance for that send.
function inTime(now, deadline) {
  return Number.isFinite(Date.parse(deadline)) && !judgeAnswerLate(new Date(now).toISOString(),deadline)
}

function open(st, r, actor, row, prior, now) {
  const s = st.session, m = s.melody || {}, game = s.game_id, round = s.round_number
  const {question_ref: ref, answer_text: text, stake} = row
  const questions = acceptsRoundAnswers(r) ? visibleQuestions(r) : r.questions
  const index = questions?.findIndex(q => !q.hidden && 'q-' + q.id === ref) ?? -1
  const first = !prior || prior.answer_text === text
  if (stake != null && (!Number.isInteger(stake) || stake < 0 || stake > 100)) return false
  if (acceptsRoundAnswers(r)) {
    // Includes erasure, a stake before any text, partial order/match and
    // free text. Individual question timers do not close this round sheet.
    if (index < 0 || (s.phase !== 'answer_time' && !(index <= s.question_index))) return false
    if (stake == null) return true
    if (r.mechanic === 'stakes_unique') return stakeValuesOf(r).includes(stake)
    return r.mechanic === 'stakes_free' && (stake === 0 || stake === 2)
  }
  if (s.phase !== 'question' || (stake != null && r.mechanic !== 'four_pics')) return false
  if (r.mechanic === 'sprint' || r.mechanic === 'anagram') {
    const running = now < Date.parse(s.timer_started_at) + r.timer_seconds * 1000
    return index >= 0 && (r.mechanic === 'sprint' ? !s.timer_started_at || running :
      index === s.question_index && !s.reveal && running)
  }
  if (!text.trim()) return false
  switch (r.mechanic) {
    case 'jeopardy': {
      const tile = activeJeopardyTile(s)
      return tile != null && !m.jp.answer && ref === jeopardyRef(round,tile)
    }
    case 'race':
      return m.race?.stage === 'betting' && raceOf(m,round,game).stage === 'betting' &&
        ref === raceRef(round) && /^[1-5]$/.test(text)
    case 'melody': {
      if (!m.key) return false
      if (ref === 'q-mel-' + m.key + '-bid') {
        return m.stage === 'bidding' && (!m.bidOpensAt || now >= Date.parse(m.bidOpensAt)) &&
          (!m.deadline || now < Date.parse(m.deadline)) && MELODY_BIDS.some(v => String(v) === text) &&
          topButtonState(topFor(m,round,game),actor,m.key,Number(text)) !== 'spent'
      }
      const end = melodyAnswerEnd(m)
      return ref === 'q-mel-' + m.key && m.order?.[m.turn ?? 0] === actor &&
        (end === 0 || now < end) && (!r.settings?.autoJudge || first)
    }
    case 'four_pics': {
      if (index < 0 || index !== s.question_index) return false
      const rv = revealForQuestion(m.rv,r.questions[index].id)
      const end = revealSwitchAt(rv)
      if (revealFormState(rv.phase,revealSentPhase(null,prior)) !== 'open' || (end && now >= end)) return false
      // An in-flight answer crossing a phase boundary gets the current price.
      return stake != null && stake >= 1 && stake <= rv.phase
    }
    case 'blitz': {
      const entry = st.blitz?.[round], b = entry?.state, c = b?.current
      return entry?.game_id === game && !!c && !b.finished && currentTeam(b) === actor &&
        index >= 0 && ref === 'q-' + c.questionId && !blitzAnswerVisible(c) &&
        liveLeft(b,actor,now) > 0 && (c.pausedAt == null || now < c.pausedAt + NEXT_DELAY_MS)
    }
    case 'melody_duel': {
      const d = duelOf(m,{game,round})
      if (!d) return false
      if (ref === duelBidRef(round,d.track)) {
        const cfg = duelSettingsOf(r.settings,d.over)
        return cfg.bidMode === 'phones' && duelBidRowValid(d,actor,text,cfg.maxBidSec)
      }
      return ref === duelRowRef(round,d.track) && first && duelActiveTeam(d) === actor &&
        (d.stage === 'answering' || d.stage === 'answering2') && inTime(now,d.deadline)
    }
    case 'maze': {
      const d = mazeOf(m,{game,round}), cur = d?.cur
      if (!cur || cur.team !== actor || !d.order.includes(actor)) return false
      if (ref === mazeDoorRef(round,cur.turn)) {
        return mazeSettingsOf(r.settings,d.over).chooseMode === 'phones' &&
          mazeDoorRowValid(d,actor,text,new Date(now).toISOString())
      }
      return ref === mazeMoveRef(round,cur.turn) && first &&
        (d.stage === 'listen' || (d.stage === 'answering' && inTime(now,cur.deadline)))
    }
    case 'spy': {
      const d = spyState(s,r), q = r.questions[d.block]
      if (!q || !openSpy(d,now) || !ref.startsWith(votePrefix(q))) return false
      const vote = /^([0-9])-[a-f0-9]+-\d+$/.exec(ref.slice(votePrefix(q).length))
      return !!vote && !d.removed.includes(Number(vote[1])) && (text === 'Да' || text === 'Нет')
    }
    default:
      return false
  }
}

export function canSubmit(st, actor, rows, wall = Date.now()) {
  try {
    const s = st.session, now = s.paused_at == null ? wall : Date.parse(s.paused_at)
    if (!Array.isArray(rows) || !rows.length || rows.length > 100 || !Number.isFinite(now) ||
        !['question','answer_time'].includes(s.phase) || !st.teams.some(t => t.id === actor)) return false
    const r = applyRemoteTiming(st.packs[s.pack_id],s).rounds[s.round_number]
    const seen = new Set()
    for (const row of rows) {
      const ref = row?.question_ref
      if (typeof ref !== 'string' || ref.length > 300 || reserved.test(ref) || seen.has(ref) ||
          row.game_id !== s.game_id || row.team_id !== actor || row.round_number !== s.round_number ||
          typeof row.answer_text !== 'string' || row.is_correct != null ||
          Object.keys(row).some(k => !fields.has(k))) return false
      seen.add(ref)
      const prior = st.answers.find(a => a.team_id === actor && a.question_ref === ref)
      if (prior && (prior.game_id !== s.game_id || prior.round_number !== s.round_number)) return false
      if (!open(st,r,actor,row,prior,now)) return false
    }
    if (r.mechanic === 'four_pics') rows[0].stake = s.melody.rv.phase
    return true
  } catch {
    return false
  }
}
