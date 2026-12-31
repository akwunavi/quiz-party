// Called from build.cjs. Local fixtures only, including the browser export.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {execFileSync} = require('node:child_process')
const {createHash} = require('node:crypto')
const tv = require('./full.cjs')

module.exports = async function checkFull(out, temp, fixture) {
  fs.writeFileSync(path.join(out, 'full.html'), tv.html())
  const options = { media: tv.folder(temp), hash: tv.hash, theme: 'classic' }
  const input = structuredClone(fixture)
  input.id = 'full-senses'
  const round = input.rounds[0]
  round.rules_audio = 'noise.wav'
  round.questions.push({hidden:true, media:{question:['missing.png']}})
  const layout = { v: 2, imgs: [tv.imgKey('shape.webp')], images: [{x:0,y:0,w:1,h:1}] }
  round.questions[0].service.layout = { question: layout }
  round.questions[0].media.voice = 'noise.wav'
  const source = JSON.stringify(input)
  const {file,blobs,manifest:m} = await tv.compile(input, options)
  assert.equal(JSON.stringify(input),source)
  assert.equal(m.format, 2)
  assert.equal(m.game.id,m.id)
  assert.deepEqual(m.questions, ['q0','q1','q2'])
  assert.equal(m.files.length,3)
  assert.ok(!JSON.stringify(m).includes('NEVER_EXPORT'))
  const first = m.game.rounds[0].questions[0]
  assert.equal(first.media.voice,m.game.rounds[0].rules_audio)
  assert.equal(first.service.layout.question.imgs[0],tv.imgKey(first.media.question[0]))
  const bytes = Buffer.from(await file.arrayBuffer())
  let pos = 4 + bytes.readUInt32LE(0)
  assert.deepEqual(JSON.parse(bytes.subarray(4,pos)),m)
  for (const f of m.files) {
    assert.deepEqual(Buffer.from(await blobs.get(f.hash).arrayBuffer()), bytes.subarray(pos,pos + f.bytes))
    assert.equal(createHash('sha256').update(bytes.subarray(pos,pos + f.bytes)).digest('hex'), f.hash)
    pos += f.bytes
  }
  assert.equal(pos,bytes.length)
  const json = path.join(temp,'source.json')
  fs.writeFileSync(json,source)
  const dest = path.join(temp,'local.qptv')
  execFileSync(process.execPath,[path.join(__dirname,'full.cjs'),json,temp,dest,'--theme','classic'])
  assert.deepEqual(fs.readFileSync(dest),bytes)
  fs.writeFileSync(path.join(out, 'full-sample.qptv'),bytes)

  const backup = { pack:{name:'Квиз'}, rounds:[{mechanic:'standard',title:'Тема',questions:[
    {text:'Город',answer:{mode:'free_text',correct:'Рим'},note:'Пояснение'}]}]}
  const restored = await tv.compile(backup,{id:'my-quiz',revision:4})
  assert.equal(restored.manifest.game.rounds[0].questions[0].answer_note,'Пояснение')
  assert.equal(restored.warnings.length,1)
  await assert.rejects(tv.compile(input,{...options, media:null}),/папку/)
  await assert.rejects(options.media('../secret.webp'))
  assert.throws(()=>tv.relative('https://example.com/image.jpg'))
  assert.throws(()=>tv.prepare({...input,rounds:[round,round]}), /идентификаторы/)
  assert.throws(()=>tv.prepare({...input,rounds:[{...round,mechanic:'future'}]}), /механика/)
  const bad = structuredClone(input)
  bad.rounds[0].questions[0].answer.correct_choice='Щ'
  assert.throws(()=>tv.prepare(bad),/правильного варианта/)

  // Exercise all slots with small test fixtures. No mock decorations are exported.
  const all = {id:'all',name:'Квиз',theme:'theatre',settings:{play_mode:'phones',info_slides:[{images:['shape.webp']}]},rounds:[]}
  for (const mechanic of tv.mechanics) {
    const r = {mechanic,title:mechanic,settings:{},questions:[]}
    const q = {text:'Вопрос',answer:{mode:'free_text',correct:'Ответ'},media:{}}
    if (mechanic==='melody' || mechanic==='jeopardy') {
      r.settings.themes=[{name:'Тема',[mechanic==='melody'?'tracks':'tiles']:[{audio:'noise.wav',correct:'Ответ',value:1}]}]
    } else if (mechanic==='wager') {
      r.questions=Array.from({length:10},(_,i)=>({...q,service:{topic:'Тема '+i}}))
    } else if (mechanic!=='race') {
      if (mechanic==='rebus') q.service={word1:'Кот',word2:'Лес'}
      if (mechanic==='four_pics'||mechanic==='rebus') q.media.question=['shape.webp','shape.webp']
      if (mechanic==='four_pics'||mechanic==='crossword') q.answer={mode:'crossword_word',word:'Кот'}
      if (mechanic==='crossword') r.settings.grid={rows:3,cols:3,words:[{word:'Кот'}]}
      if (mechanic==='anagram') q.answer={mode:'anagram',phrase:'Кот',order:[1,0,2]}
      if (mechanic==='melody_duel'||mechanic==='maze') q.media.question=['noise.wav']
      if (mechanic==='spy') {
        q.media.answer=Array(10).fill('noise.wav')
        q.answer={mode:'none',display:''}
        q.note=JSON.stringify(Array(10).fill({title:'Шум',artist:'Тест'}))
      }
      r.questions=[q]
    }
    all.rounds.push(r)
  }
  await assert.rejects(tv.compile(all,options),/бульдогами/)
  const complete = (await tv.compile(all,{...options, theme:'theatre',decor:async key=>new Blob([key])})).manifest
  assert.equal(complete.game.rounds.length,18)
  assert.equal(Object.keys(complete.decor).length,65)
  assert.ok(!complete.decor['theatre/house.webp'])
  assert.ok(complete.decor['theatre/passage.png'] && complete.decor['theatre/piano.png'])
  assert.ok(complete.decor['arena/theatre/track.jpg'])
  assert.ok(!complete.decor['arena/night-stadium.webp'])
  assert.ok(!complete.decor['arena/village_2.webp'])
  const race = arenaId => ({mechanic:'race',title:'Забег',questions:[],settings:{arenaId}})
  async function sets(theme, ...ids) {
    return (await tv.compile({...all,rounds:ids.map(race)},
      {...options,theme,decor:async key=>new Blob([key])})).manifest.decor
  }
  const winter = await sets('theatre','winter')
  assert.ok(winter['arena/village_mid.webp'] && winter['arena/butterfly.webp'])
  assert.ok(!winter['theatre/passage.png'] && !winter['theatre/piano.png'])
  assert.ok(!winter['arena/theatre/city.jpg'] && !winter['arena/night-stadium.webp'])
  const mixed = await sets('classic','winter','night')
  assert.ok(mixed['arena/village_mid.webp'] && mixed['arena/night-stadium.webp'])
  assert.ok(!mixed['arena/theatre/track.jpg'])
  assert.ok(complete.decor['bulldog/pups/race/run.webp'])
  assert.ok(!JSON.stringify(complete.game).includes('noise.wav'))
  assert.ok(!JSON.stringify(complete.game).includes('shape.webp'))
  console.log('Full TV format: 18 mechanics, media, decor index, hidden rows and manual layout passed.')

  if (!process.env.NODE_PATH) return
  const browser = await require('playwright').chromium.launch()
  try {
    const page = await browser.newPage({viewport:{width:320,height:680}, isMobile:true})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('request',r=>{if (/^https?:/.test(r.url())) errors.push('Unexpected request in offline converter')})
    page.setDefaultTimeout(15000)
    await page.goto(require('node:url').pathToFileURL(path.join(out,'full.html')).href)
    await page.setInputFiles('#json',json)
    await page.waitForFunction(()=>!document.getElementById('build').disabled)
    await page.selectOption('#theme','classic')
    await page.setInputFiles('#media',temp)
    await page.waitForFunction(()=>document.getElementById('media').files.length > 0)
    await page.click('#build')
    await page.waitForFunction(()=>!document.getElementById('save').hidden || document.getElementById('progress').className==='error')
    assert.ok(await page.isVisible('#save'),await page.innerText('#progress'))
    const saved=page.waitForEvent('download')
    await page.click('#save')
    assert.deepEqual(fs.readFileSync(await (await saved).path()),bytes)
    await page.fill('#revision','3')
    assert.ok(await page.isHidden('#save'))
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth))
    assert.deepEqual(errors,[])
    console.log('Full package in a standalone browser at 320px matches CLI byte for byte.')
  } finally {await browser.close()}
}
