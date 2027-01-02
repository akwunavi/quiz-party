import { useState } from 'react'
import type { GameState } from '../types/quiz'
import { displayRoundNumber, type LoadedPack, type LoadedRound } from '../lib/roundMeta'
import { updateMelodyBag } from '../lib/sessionBag'
import { timingFields, timingValues, timingError, timingPatch } from '../lib/remoteTiming'
import { duelOf } from '../lib/duel'

type Props = { pack: LoadedPack; round: LoadedRound; gameState: GameState; onClose: () => void }

export function RemoteTiming({ pack,round,gameState,onClose }: Props) {
  const [index,select] = useState(() => Math.max(0,pack.rounds.findIndex(r => r.id === round.id)))
  const target = pack.rounds[index]
  const [original,setOriginal] = useState(() => timingValues(target,gameState,index))
  const [draft,setDraft] = useState(original)
  const [error,setError] = useState('')
  const [busy,setBusy] = useState(false)
  const fields = timingFields(target)
  const duel = target.mechanic === 'melody_duel' && duelOf(gameState.melody,{ game: gameState.game_id, round: index })
  const locked = duel && !['idle','topic'].includes(duel.stage)
  function edit(key: string,n: number) {
    setError('')
    setDraft(old => ({ ...old,[key]: n }))
  }
  async function save() {
    const message = timingError(target,draft)
    if (message) return setError(message)
    setBusy(true)
    try {
      // guardSession is called with the same fresh snapshot as the CAS callback on every retry.
      let snapshot = gameState
      const result = await updateMelodyBag(null, () => timingPatch(snapshot,target,index,draft),3,gs => {
        snapshot = gs
        return typeof gs.state_rev === 'number' && gs.game_id === gameState.game_id && gs.pack_id === pack.id
          && JSON.stringify(timingValues(target,gs,index)) === JSON.stringify(original)
      })
      if (result.status === 'written') onClose()
      else setError('Игра изменилась. Откройте настройки заново.')
    } catch {
      setError('Не удалось сохранить время. Проверьте соединение и повторите.')
    } finally { setBusy(false) }
  }
  const inputStyle = { color:'var(--fg)',background:'#0d1626',border:'1px solid #364568',
    borderRadius:8,fontSize:16,minWidth:0,width:'100%',height:44 } as const
  return <fieldset disabled={busy} style={{ display:'grid',gap:12,padding:0,margin:0,border:0,minWidth:0 }}>
    <select aria-label="Раунд" value={index} style={inputStyle} onChange={e => {
      const n = Number(e.target.value)
      select(n)
      const current = timingValues(pack.rounds[n],gameState,n)
      setOriginal(current)
      setDraft(current)
      setError('')
    }}>
      {pack.rounds.map((r,i) => <option key={r.id} value={i}>
        {i === gameState.round_number ? 'Сейчас · ' : ''}{displayRoundNumber(pack,i)}. {r.title_lines.join(' ')}
      </option>)}
    </select>
    <small>В секундах, кроме отмеченных полей. Только для этой игры. Новый отсчёт начнётся с выбранным временем.</small>
    {fields.map(([key,label,,min,max]) => {
      const n = draft[key]
      const adjust = (delta: number) => edit(key,Math.min(max,Math.max(min,(Number.isNaN(n) ? min : n) + delta)))
      return <div key={key} style={{ display:'grid',alignItems:'center',gridTemplateColumns:'minmax(0,1fr) 44px 54px 44px',gap:5 }}>
        <label htmlFor={'time-'+key} style={{ fontSize:14,overflowWrap:'anywhere' }}>{label}<br/>
          <small style={{ color:'var(--muted)' }}>{min}–{max}</small></label>
        <button type="button" className="adm-btn" aria-label={'Уменьшить — '+label} disabled={n <= min} onClick={() => adjust(-1)}>−</button>
        <input id={'time-'+key} style={{ ...inputStyle,textAlign:'center' }} inputMode="numeric"
          value={Number.isNaN(n) ? '' : n} onChange={e => {
            if (/^\d{0,3}$/.test(e.target.value)) edit(key,e.target.value ? Number(e.target.value) : NaN)
          }}/>
        <button type="button" className="adm-btn" aria-label={'Увеличить — '+label} disabled={n >= max} onClick={() => adjust(1)}>+</button>
      </div>
    })}
    {target.mechanic === 'melody' && <small>Длина трека ограничивает случайную точку старта. Короткий отрывок задаёт ставка.</small>}
    {target.mechanic === 'blitz' && <small>Запас выдаётся при создании очереди. У команд в игре он останется прежним.</small>}
    {target.mechanic === 'jeopardy' && <small>Ответ открывает ведущий вручную.</small>}
    {typeof gameState.state_rev !== 'number' && <small>В этой комнате доступен только просмотр.</small>}
    {locked && <small>Изменить время можно перед торгом следующего матча.</small>}
    {error && <div role="alert" style={{color:'#ffad95'}}>{error}</div>}
    <button type="button" className="adm-btn primary" disabled={!!locked || busy || typeof gameState.state_rev !== 'number'} onClick={() => void save()}>{busy ? 'Сохраняем…' : 'Применить'}</button>
    <button type="button" className="adm-btn" onClick={() => {
      setDraft(Object.fromEntries(fields.map(([key,,initial]) => [key,initial])))
      setError('')
    }}>По умолчанию</button>
  </fieldset>
}
