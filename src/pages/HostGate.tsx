// ═══ Вход хоста: проектор и админка требуют логина (RLS не пустит без него) ═══
// Игроков это не касается — /player работает без входа.
import { useState } from 'react'
import { HostOwner } from '../lib/hostOwner'
import { signIn, useEditorUser } from '../lib/auth'
import { isLocalMode } from '../lib/transport/mode'
import { VERSION } from '../version'

export function HostGate({ children }: { children: React.ReactNode }) {
  // Локальный сервер бара (шаг 6 офлайн-устойчивости) не имеет своего
  // Supabase — вход через облако физически недоступен без интернета,
  // а именно ради его отсутствия локальный режим и существует. Вместо
  // логина — физический доступ к серверу: он уже даёт доступ ко всему
  // (см. HostGate.tsx у /local, тот же принцип). Гейт пропускает сразу,
  // без единого сетевого запроса к auth.
  const local = isLocalMode()
  const { user, setUser, loading } = useEditorUser()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  if (local) return <>{children}</>
  if (loading) return <div className="gate-screen"><div className="mono-tag">ПРОВЕРЯЕМ ВХОД…</div></div>
  if (user) return <HostOwner.Provider value={user.role === 'owner' ? user.id : null}>{children}</HostOwner.Provider>

  return (
    <div className="gate-screen">
      <div className="gate-card">
        <div className="mono-tag">QUIZ PARTY · ВХОД ВЕДУЩЕГО · v{VERSION}</div>
        <p className="gate-hint">Это экран ведущего: он управляет игрой (переключает
          раунды, запускает музыку и таймеры), поэтому просит вход — иначе любой
          гость со ссылкой мог бы листать твой квиз.</p>
        <input placeholder="email" value={email} autoComplete="username"
          onChange={e => setEmail(e.target.value)} />
        <input placeholder="пароль" type="password" autoComplete="current-password"
          value={password} onChange={e => setPassword(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') void go() }} />
        {err && <div className="gate-err">{err}</div>}
        <button disabled={busy || !email || !password} onClick={() => void go()}>
          {busy ? 'Входим…' : 'Войти'}
        </button>
        <div className="gate-player-link">
          Ты игрок? Тебе сюда без всяких паролей → <a href="#/player">открыть экран игрока</a>
        </div>
      </div>
    </div>
  )

  async function go() {
    setBusy(true); setErr('')
    try {
      setUser(await signIn(email.trim(), password))
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Не получилось войти')
    } finally {
      setBusy(false)
    }
  }
}
