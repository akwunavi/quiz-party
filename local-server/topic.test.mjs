import {test} from 'vitest'
import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {topicAction,publishTopics} from './topic.mjs'

test('личный билет, нулевая ставка, досылка и повторный финал',()=>{
 const game='g',team=randomUUID(),ticket=randomUUID(),other=randomUUID(),missing=randomUUID()
 const w={game,round:0,rev:1,phase:'choose',order:[team,other,missing],topics:['q'],removed:Array(9).fill('x')}
 const state={teams:[],answers:[],session:{game_id:game,round_number:0,phase:'question',melody:{wagers:{0:w}}}}
 const store={state:()=>state,mutate:(_,__,fn)=>fn()}
 const send=(op,data={},host=false)=>topicAction(store,{op,game,team,ticket,rev:1,round:0,...data},host)
 send('register',{name:'Первая'})
 send('register',{team:other,ticket:randomUUID(),name:'Вторая'})
 state.teams.push({id:missing,game_id:game})
 const caps={[team]:125,[other]:0,[missing]:20}
 assert.throws(()=>send('prepare',{caps}))
 send('prepare',{caps},true)
 w.phase='bid'
 assert.deepEqual(send('status').ready,[other])
 assert.throws(()=>send('mine',{ticket:randomUUID()}))
 assert.throws(()=>send('mine',{team:missing}))
 assert.throws(()=>send('bid',{value:126}))
 assert.throws(()=>send('bid',{value:1.2}))
 assert.equal(send('bid',{value:0}).bid,0)
 assert.equal(send('bid',{value:42}).bid,42)
 assert.throws(()=>send('zero',{},true))
 send('zero',{team:missing},true)
 assert.equal(send('status').ready.length,3)
 w.phase='answer'
 w.deadline=0
 assert.throws(()=>send('bid',{value:12}))
 assert.throws(()=>send('answer',{text:'Текст'}))
 w.deadline=Date.now()+10000
 w.extra=other
 assert.throws(()=>send('answer',{text:'Текст'}))
 w.extra=team
 send('answer',{text:'Текст'})
 w.phase='checking'
 w.deadline=0
 assert.throws(()=>send('review'))
 assert.equal(send('review',{},true).sheet[team],'Текст')
 assert.equal(state.answers.length,0)
 w.phase='closed'
 state.answers.push({team_id:team,round_number:0,game_id:game,question_ref:'q-q',is_correct:false})
 publishTopics(state)
 assert.equal(state.answers[1].stake,-4.2)
 state.answers[0].is_correct=true
 publishTopics(state)
 assert.equal(state.answers.length,2)
 assert.equal(state.answers[1].stake,4.2)
})

test('пауза в «Последней теме» сохраняет остаток приёма и не открывает лист проверки раньше времени', () => {
  const game = 'g', team = randomUUID(), ticket = randomUUID()
  const turn = { game, rev: 1, phase: 'answer', deadline: 2000 }
  const session = { game_id: game, round_number: 0, phase: 'question', melody: { wagers: { 0: turn } }, paused_at: new Date(1500).toISOString() }
  const state = { session, vault: { 'g:0': { [team]: { ticket } } } }
  const store = { state: () => state, mutate: (_, __, fn) => fn() }
  const send = op => topicAction(store, { op, game, team, ticket, rev: 1, round: 0, text: 'ответ' }, op === 'review')
  assert.equal(send('answer').reply, 'ответ')
  turn.phase = 'checking'
  assert.throws(() => send('review'))
  session.paused_at = new Date(2000).toISOString()
  assert.equal(send('review').sheet[team], 'ответ')
  turn.phase = 'answer'
  assert.throws(() => send('answer'))
})

test('озвучка и первый отсчёт принимают один и тот же тайный ответ без переноса чужих или старых ходов', () => {
  const game = 'g', team = randomUUID(), ticket = randomUUID(), qid = randomUUID()
  const removed = Array.from({ length: 9 }, () => randomUUID())
  const turn = { game, round: 0, rev: 5, phase: 'read', deadline: 0, topics: [...removed, qid], removed }
  const session = { game_id: game, round_number: 0, phase: 'question', melody: { wagers: { 0: turn } } }
  const vault = { ticket, qid, cap: 70, bid: 35, reply: null }
  const state = { session, vault: { 'g:0': { [team]: vault } } }
  const store = { state: () => state, mutate: (_, __, fn) => fn() }
  const send = (args = {}) => topicAction(store, {
    op: 'answer', game, team, ticket, rev: 5, round: 0, qid, sourcePhase: 'read', text: ' Кот ', ...args,
  }, false)
  assert.equal(send().reply, 'Кот')
  assert.throws(() => send({ op: 'bid', value: 60 }))
  assert.throws(() => send({ text: ' ' }))
  assert.throws(() => send({ text: 'Я'.repeat(501) }))
  assert.deepEqual(send({ op: 'status' }), { legacy: [], ready: [team], sent: [team] })
  Object.assign(turn, { phase: 'answer', rev: 6, deadline: Date.now() + 30000 })
  assert.throws(() => send())
  turn.readRev = 5
  assert.equal(send({ text: 'Кит' }).reply, 'Кит')
  for (const bad of [
    { op: 'mine' }, { op: 'status' }, { op: 'bid', value: 45 }, { sourcePhase: 'answer' }, { rev: 4 },
    { qid: undefined }, { qid: removed[0] }, { team: randomUUID() }, { ticket: randomUUID() },
    { round: 1 }, { game: 'new' },
  ]) assert.throws(() => send(bad))
  turn.extra = team
  assert.throws(() => send())
  delete turn.extra
  turn.rev++
  assert.throws(() => send())
  assert.equal(send({ rev: turn.rev, sourcePhase: 'answer', text: 'Лиса' }).reply, 'Лиса')
  turn.deadline = 0
  assert.throws(() => send({ rev: turn.rev }))
  assert.equal(vault.bid, 35)
  assert.equal(vault.reply, 'Лиса')
})

test('проверка возможности ответа во время озвучки ничего не пишет и не меняет старый ответ', () => {
  const store = { state: () => ({ session: {} }) }
  const check = capability => topicAction(store, { op: 'check', capability }, false)
  assert.deepEqual(check(), {})
  assert.deepEqual(check('unknown'), {})
  assert.deepEqual(check('answersFromRead'), { answersFromRead: true })
})
