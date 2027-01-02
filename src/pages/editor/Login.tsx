import { useState } from 'react'
import { signIn, type EditorUser } from '../../lib/auth'

export function Login({ onDone }: { onDone: (u: EditorUser) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  return (
    <form onSubmit={async e => {
      e.preventDefault()
      if (busy || !email.trim() || !password) return
      setBusy(true); setErr('')
      try { onDone(await signIn(email.trim(), password)) }
      catch (e) { setErr(e instanceof Error ? e.message : 'Ошибка входа') }
      finally { setBusy(false) }
    }} style={{ maxWidth: 364, padding: 12, margin: '15vh auto', display: 'grid', gap: 8 }}>
      <h2>Вход в редактор</h2>
      <input placeholder="email" aria-label="Электронная почта" inputMode="email" value={email} onChange={e => setEmail(e.target.value)}
        style={{ padding: 8 }} autoComplete="username" />
      <input placeholder="пароль" aria-label="Пароль" type="password" value={password}
        onChange={e => setPassword(e.target.value)} style={{ padding: 8 }}
        autoComplete="current-password" />
      {err && <div role="alert" style={{ color: '#fb7185' }}>{err}</div>}
      <button type="submit" disabled={busy || !email.trim() || !password} style={{ minHeight: 44 }}>{busy ? 'Входим…' : 'Войти'}</button>
    </form>
  )
}
