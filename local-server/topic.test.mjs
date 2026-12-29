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
