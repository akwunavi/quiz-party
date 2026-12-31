/* global structuredClone */
// Called after the shared server's sanitizer. Never edit the original session
// or pack: the projector and the operator still need the complete answers.
export function phoneView(route, value, actor) {
  if(!value) return value
  const mine = obj => obj && (Object.hasOwn(obj,actor) ? {[actor]:obj[actor]} : {})
  if(route==='/api/session'){
    const m=structuredClone(value.melody || {})
    delete m.jlog
    for(const entry of [m,m.duel,m.maze?.cur]){
      if(entry?.judge && entry.judge.team!==actor)delete entry.judge
    }
    if(m.spy?.sheet)m.spy.sheet=mine(m.spy.sheet)
    if(m.top)for(const key of ['spent','spent2','spent4'])if(m.top[key])m.top[key]=mine(m.top[key])
    if(m.lot){
      for(const key of ['eff','raw'])m.lot[key]=mine(m.lot[key])
      for(const key of ['void','capped'])m.lot[key]=(m.lot[key]||[]).filter(team=>team===actor)
    }
    if(m.res)for(const result of Object.values(m.res))if(result?.eff)result.eff=mine(result.eff)
    return {...value,melody:m}
  }
  if(route==='/api/blitz' && value.current && value.order?.[value.turn]!==actor){
    const current={...value.current}
    delete current.lastAnswer
    return {...value,current}
  }
  if(!route.startsWith('/api/pack/')||!value.rounds)return value
  const pack=structuredClone(value)
  for(const round of pack.rounds){
    // The crossword form joins clues to placements by word and length.
    // Replace both with the same opaque, equal-length key per placement.
    const codes=new Map()
    const mask=word=>{
      const key=word.toUpperCase().replace(/Ё/g,'Е').replace(/[^А-ЯA-Z0-9]/g,'')
      if(!codes.has(key))codes.set(key,codes.size.toString(36).toUpperCase().padStart(key.length,'0'))
      return codes.get(key)
    }
    if(round.mechanic==='crossword'){
      for(const item of round.settings?.grid?.words || [])item.word=mask(item.word)
    }
    for(const q of round.questions || []){
      q.service=round.mechanic==='wager'?{topic:q.service?.topic}:{}
      if(q.answer?.mode==='crossword_word' && typeof q.answer.word==='string')
        q.answer.word=mask(q.answer.word)
    }
  }
  return pack
}
