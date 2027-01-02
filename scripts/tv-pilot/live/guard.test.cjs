// Run next to live/build.cjs with the same QUIZ_TV_WEB and NODE_PATH.
const assert = require('node:assert/strict')
const fs = require('node:fs'), path = require('node:path'), os = require('node:os')
const root = path.resolve(__dirname, '../../..')
const web = path.resolve(process.env.QUIZ_TV_WEB || path.join(root,'.tv-web'))
const temp = fs.mkdtempSync(path.join(os.tmpdir(),'tv-guard-'))
let canSubmit, phoneView
try {
  const outfile = path.join(temp,'guard.cjs')
  require('esbuild').buildSync({
    entryPoints:[path.join(root,'labs/android-tv/live/guard.js')], outfile,
    alias:{web:path.join(web,'src')}, nodePaths:[path.join(web,'node_modules')],
    platform:'node', format:'cjs', bundle:true, treeShaking:true,
    define:{'import.meta.env':'{}','process.env.NODE_ENV':'"production"'}
  })
  canSubmit = require(outfile).canSubmit
  const views=path.join(temp,'views.cjs')
  require('esbuild').buildSync({entryPoints:[path.join(root,'labs/android-tv/live/phoneView.js')],outfile:views,platform:'node',bundle:true})
  phoneView=require(views).phoneView
} finally {
  fs.rmSync(temp,{recursive:true,force:true})
}

const now = 1_000_000, iso = offset => new Date(now + offset).toISOString()
const who = {game_id:'g',team_id:'a',round_number:0}
const row = (question_ref='q-one',answer_text='Рио-де-Жанейро',extra={}) => ({...who,question_ref,answer_text,...extra})
const scope = {game:'g',round:0}, r = {id:'r',timer_seconds:30,settings:{},questions:[{id:'one'},{id:'two'}]}
const s = {game_id:'g',pack_id:'p',round_number:0,question_index:0,phase:'question',melody:{}}
const st = {session:s,packs:{p:{rounds:[r]}},teams:[{id:'a'},{id:'b'}],answers:[]}
const send = (...rows) => canSubmit(st,'a',rows,now)
const yes = (...args) => assert.equal(send(row(...args)),true,r.mechanic+' '+args[0])
const no = (...args) => assert.equal(send(row(...args)),false,r.mechanic+' '+args[0])
for (const kind of ['standard','test_stop','rebus','thematic_x2','crossword']) {
  r.mechanic = kind
  yes(); yes('q-one',''); no('q-two'); no('q-one','Б',{stake:2})
}
for (const extra of [{game_id:'old'},{team_id:'b'},{round_number:1},{is_correct:true},{accepted_at:iso(0)}])
  no('q-one','А',extra)
assert(!send(row(),null) && !send(row(),row()) && !send(row(),row('q-adjust-0')))
r.questions.unshift({id:'secret',hidden:true})
yes(); no('q-secret')
r.questions.shift()
s.phase = 'answer_time'
yes('q-two','ВАГБ')
r.mechanic = 'stakes_unique'
yes('q-one','',{stake:5}); no('q-one','Б',{stake:6})
r.mechanic = 'stakes_free'
yes('q-one','А',{stake:2}); no('q-one','А',{stake:1})
s.phase = 'show_answers'; no()
s.phase = 'question'
r.mechanic = 'sprint'
yes('q-two')
s.timer_started_at = iso(-30_000); no()
s.paused_at = iso(-200); yes()
s.paused_at = null
s.melody = {remoteTiming:{game:'g',rounds:{r:{timer_seconds:60}}}}
yes()
s.melody = {}
r.mechanic = 'anagram'
no(); s.timer_started_at = iso(-1000); yes(); no('q-two')
s.reveal = true; no(); s.reveal = false
r.mechanic = 'jeopardy'
s.melody = {jp:{tile:0}}
yes('q-t0-0'); no('q-t0-1')
s.melody.jp.answer = true; no('q-t0-0')
r.mechanic = 'race'
s.melody = {race:{...scope,stage:'betting'}}
yes('q-race-0','5'); no('q-race-0','6')
s.melody.race.stage = 'running'; no('q-race-0','1')
r.mechanic = 'melody'
s.melody = {key:'song',order:['a','b'],stage:'bidding',deadline:iso(500)}
yes('q-mel-song-bid','6'); no('q-mel-song-bid','7'); no('q-mel-song')
s.melody.stage = 'snippet'; s.melody.deadline = iso(-1)
yes('q-mel-song'); no('q-mel-song-bid','6')
s.melody.stage = 'answering'; no('q-mel-song')
s.melody.deadline = iso(500); yes('q-mel-song')
s.melody.turn = 1; no('q-mel-song')
r.mechanic = 'four_pics'
s.melody = {rv:{qid:'one',phase:2,startedAt:iso(-5000),phaseSec:20}}
const crossing = row('q-one','Ответ',{stake:1})
assert(send(crossing)); assert.equal(crossing.stake,2)
st.answers = [row('q-one','Другой',{stake:1})]
no('q-one','Ответ',{stake:2})
st.answers = []
r.mechanic = 'blitz'
st.blitz = {0:{game_id:'g',state:{order:['a','b'],turn:0,left:{a:5000},current:{questionId:'one',shownAt:now}}}}
yes(); yes('q-one','__skip__'); no('q-two')
st.blitz[0].state.left.a=0
yes(); yes('q-one','__skip__')
st.blitz[0].state.current.verdict = 'ok'; no()
r.mechanic = 'melody_duel'
r.settings = {bidMode:'phones'}
const duel = {...scope,track:0,stage:'bidding',circle:0,match:0,schedule:[[{teams:['a','b']}]],bids:[],order:['a','b']}
s.melody = {duel}
yes('q-duel-0-0-bid','5'); no('q-duel-0-0-bid','42')
duel.stage = 'answering'; duel.deadline = iso(-200)
yes('q-duel-0-0'); duel.deadline = iso(-2001); no('q-duel-0-0')
r.mechanic = 'maze'
r.settings = {chooseMode:'phones'}
const maze = {...scope,order:['a'],cur:{team:'a',turn:1,fork:0},stage:'choose',moves:[],teamSeeds:{a:1},seed:3}
s.melody = {maze}
yes('q-maze-0-1-door','1'); no('q-maze-0-1-door','99')
maze.stage = 'listen'; yes('q-maze-0-1'); no('q-maze-res-0')
maze.cur.team = 'b'; no('q-maze-0-1')
r.mechanic = 'spy'
s.melody = {spy:{...scope,id:'r',block:0,phase:'talk',deadline:now+50,removed:[2]}}
yes('q-spy-one-0-abc-1','Да'); no('q-spy-one-2-abc-2','Нет')
r.mechanic = 'wager'
no() // bids and answers go to /api/topic
const privateSession={melody:{judge:{team:'b',text:'private'},jlog:{},spy:{sheet:{b:['Да'],a:['Нет']}},
  lot:{raw:{a:3,b:5},eff:{a:4,b:5},capped:['a','b'],void:[]}}}
const own=phoneView('/api/session',privateSession,'a').melody
assert.equal(own.judge,undefined)
assert.equal(own.jlog,undefined)
assert.deepEqual(own.spy.sheet,{a:['Нет']})
assert.deepEqual(own.lot.raw,{a:3})
assert.equal(privateSession.melody.judge.text,'private')
const pack={rounds:[{mechanic:'crossword',settings:{grid:{words:[{word:'ТЕАТР'}]}},
  questions:[{service:{note:'private'},answer:{mode:'crossword_word',word:'Театр'}}]}]}
const masked=phoneView('/api/pack/quiz',pack,'a').rounds[0]
assert.equal(masked.questions[0].answer.word.length,5)
assert.equal(masked.questions[0].answer.word,masked.settings.grid.words[0].word)
assert.doesNotMatch(JSON.stringify(masked),/театр|private/i)
console.log('TV live player guard OK')
