import { useCallback, useEffect, useRef, useState } from 'react'
import { useEditorUser, signOut, type EditorUser } from '../../lib/auth'
import { listPacksForEditor, type PackListItem } from '../../lib/editorApi'
import { EdTipLayer } from './EdUi'
import { Login } from './Login'
import { EditorsScreen } from './EditorsScreen'
import { PackList } from './PackList'
import { PackScreen } from './PackScreen'

// Сохраняем прежние именованные экспорты. Экраны внутри редактора
// подключают компоненты и подписи напрямую, без зависимости от EditorApp.
export { MECHANIC_NAMES, MECH_SHORT } from './editorLabels'
export { RowMenu } from './RowMenu'
export { EditableText } from './EditableText'

// ═══ Редактор: вход → пакеты → пакет → раунд → вопрос ═══

export function EditorApp() {
  const { user, setUser, loading } = useEditorUser()
  if (loading) return <div className="cyber" style={{ padding: 24, minHeight: '100vh' }}>Загрузка…</div>
  if (!user) return <div className="cyber" style={{ minHeight: '100vh' }}><Login onDone={setUser} /></div>
  return <EditorMain user={user} onLogout={async () => { await signOut(); setUser(null) }} />
}

function EditorMain({ user, onLogout }: { user: EditorUser; onLogout: () => void }) {
  const [items, setItems] = useState<PackListItem[]>([])
  const [openPackId, setOpenPackId] = useState<string | null>(null)
  const [screen, setScreen] = useState<'list' | 'editors'>('list')

  const [listState, setListState] = useState<'loading' | 'ready' | 'error'>('loading')
  const latest = useRef(0)
  const reload = useCallback(() => {
    const id = ++latest.current
    setListState('loading')
    void listPacksForEditor().then(data => {
      if (latest.current !== id) return
      setItems(data)
      setListState('ready')
    }).catch(() => { if (latest.current === id) setListState('error') })
  }, [])
  useEffect(reload, [reload])

  return (
    <div className="cyber" style={{ minHeight: '100vh' }}>
    <div className="ed-page">
      <EdTipLayer />
      {openPackId
        ? <PackScreen key={openPackId} packId={openPackId} user={user}
            onBack={() => { setOpenPackId(null); reload() }} />
        : screen === 'editors'
          ? <EditorsScreen me={user} onBack={() => setScreen('list')} />
          : <PackList listState={listState} items={items} user={user} onOpen={setOpenPackId} onChanged={reload}
              onEditors={() => setScreen('editors')} onLogout={onLogout} />}
    </div>
    </div>
  )
}
