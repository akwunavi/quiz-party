import { useMemo, useState } from 'react'
import { textDrafts } from './textDrafts'

// Для одного поля на ход. Смена фазы внутри трека или вопроса сохраняет ввод.
// Уже отправленная попытка остаётся в очереди и не становится черновиком.
export function useTurnDraft(game: string, team: string, round: string, ref: string, fallback = '') {
  const store = useMemo(() => textDrafts(game, team, round), [game, team, round])
  const turn = useMemo(() => ({ initial: store.read(ref, '') }), [store, ref])
  const [edit, setEdit] = useState<{ turn: typeof turn; text: string }>()
  const draft = edit?.turn === turn ? edit.text : turn.initial || fallback
  function change(text: string) {
    setEdit({ turn, text })
    store.write(ref, '', text)
  }
  function clearDraft() {
    setEdit({ turn, text: draft })
    store.clear(ref)
  }
  return { draft, change, clearDraft }
}
