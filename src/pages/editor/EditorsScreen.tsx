import { useCallback, useEffect, useRef, useState } from 'react'
import type { EditorUser } from '../../lib/auth'
import { Hint, useHint } from '../../components/Hint'
import { supabase, signupClient } from '../../lib/supabase'
import { EdIcon, InfoPop, IconBtn, Field } from './EdUi'

// ── Управление редакторами (только владелец) ──
// Добавление без SQL: аккаунт создаётся отдельным клиентом (signupClient),
// чтобы не подменить сессию владельца, затем строка прав пишется в editor_roles.
interface RoleRow {
  user_id: string; role: 'owner' | 'editor'; display_name: string
  email: string; can_edit_all: boolean
}

export function EditorsScreen({ me, onBack }: { me: EditorUser; onBack: () => void }) {
  const [rows, setRows] = useState<RoleRow[]>([])
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [dname, setDname] = useState('')
  const [canAll, setCanAll] = useState(false)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)
  const passRef = useRef<HTMLInputElement>(null)
  const hint = useHint()

  const [loadError, setLoadError] = useState(false)
  const load = useCallback(async () => {
    const { data, error } = await supabase.from('editor_roles').select('*').order('role')
    setLoadError(!!error)
    if (!error) setRows((data ?? []) as RoleRow[])
  }, [])
  useEffect(() => { void load() }, [load])

  const add = async () => {
    setBusy(true); setMsg('')
    try {
      const { data, error } = await signupClient.auth.signUp({
        email: email.trim(), password: pass,
      })
      if (error) throw error
      const uid = data.user?.id
      if (!uid) throw new Error('Аккаунт не создался — проверь настройки Auth')
      const { error: e2 } = await supabase.from('editor_roles').insert({
        user_id: uid, role: 'editor', display_name: dname.trim() || email.trim(),
        email: email.trim(), can_edit_all: canAll,
      })
      if (e2) throw e2
      setMsg(`Готово: ${email.trim()} добавлен. Передай ему пароль лично.`)
      setEmail(''); setPass(''); setDname(''); setCanAll(false)
      void load()
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Не получилось')
    } finally { setBusy(false) }
  }

  const toggleAll = async (r: RoleRow) => {
    const { error } = await supabase.from('editor_roles')
      .update({ can_edit_all: !r.can_edit_all }).eq('user_id', r.user_id)
    if (error) alert('Изменение доступа не подтверждено. Проверьте соединение.')
    void load()
  }
  const remove = async (r: RoleRow) => {
    if (!confirm(`Убрать доступ у «${r.display_name}»? Аккаунт останется, но в редактор он не войдёт.`)) return
    const { error } = await supabase.from('editor_roles').delete().eq('user_id', r.user_id)
    if (error) alert('Изменение доступа не подтверждено. Проверьте соединение.')
    void load()
  }

  return (
    <div className="ed-list">
      <header className="ed-hd">
        <IconBtn icon="back" label="К списку пакетов" onClick={onBack} className="ed-hd-back" />
        <div className="ed-hd-t"><div className="ed-h">Редакторы и права</div><div className="ed-sub">доступ к редактору</div></div>
      </header>
      <div className="ed-main">
        {loadError && <div className="ed-card ed-retry" role="alert">Не удалось загрузить права редакторов.
          <button className="ed-btn" onClick={() => void load()}>Повторить</button></div>}
        <section className="ed-card" hidden={loadError}><div className="ed-ch"><h4>Кто может входить</h4><span className="ed-cnt">{rows.length}</span></div>
          <div className="ed-wrapx"><table className="ed-tbl cards">
            <thead><tr><th>Имя</th><th>Email</th><th>Роль</th><th>Чужие пакеты</th><th /></tr></thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.user_id}>
                  <td className="c-name"><b>{r.display_name}</b></td>
                  <td className="c-mail mut">{r.email || '—'}</td>
                  <td className="c-role"><span className={`ed-pill${r.role === 'owner' ? ' neon' : ''}`}>{r.role === 'owner' ? 'владелец' : 'редактор'}</span></td>
                  <td className="c-all">
                    {r.role === 'owner' ? <span className="mut">все пакеты</span> : (
                      <label className="ed-chk">
                        <input type="checkbox" checked={r.can_edit_all} aria-label="Может править чужие пакеты"
                          onChange={() => void toggleAll(r)} />
                        <span className="mut">{r.can_edit_all ? 'может править чужие' : 'только свои'}</span>
                      </label>
                    )}
                  </td>
                  <td className="c-del">{r.role !== 'owner' && r.user_id !== me.id &&
                    <IconBtn icon="trash" danger label="Убрать доступ: аккаунт останется, но в редактор не войдёт" onClick={() => void remove(r)} />}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </section>

        <section className="ed-card"><div className="ed-ch"><h4>Добавить редактора</h4>
          <InfoPop title="Важно">Приватные пакеты в любом случае видит только владелец. Если в Supabase включено подтверждение почты, новому редактору придёт письмо — до подтверждения он не войдёт (можно выключить: Auth → Email → Confirm email).</InfoPop></div>
          <div className="ed-form-grid">
            <Field label="Email"><input ref={emailRef} value={email} onChange={ev => { setEmail(ev.target.value); hint.clear() }}
              placeholder="name@mail.ru" aria-label="Email" /></Field>
            <Field label="Временный пароль"><input ref={passRef} value={pass} onChange={ev => { setPass(ev.target.value); hint.clear() }}
              placeholder="минимум 6 символов" aria-label="Временный пароль" /></Field>
            <Field label="Имя (видно в списке)"><input value={dname} onChange={ev => setDname(ev.target.value)} placeholder="Толян" aria-label="Имя" /></Field>
            <Field label="Права" help="Иначе — только созданные им.">
              <label className="ed-chk"><input type="checkbox" checked={canAll} onChange={ev => setCanAll(ev.target.checked)} />
                <span>может править чужие пакеты</span></label>
            </Field>
          </div>
          <Hint text={hint.text} />
          <div className="ed-form-foot">
            <button type="button" className="ed-btn pri" disabled={busy} onClick={() => {
              // Требования к паролю знает только Supabase — скажем о них до отправки,
              // иначе кнопка просто серая и непонятно, чего ей не хватает.
              if (!email.trim()) return hint.show('Нужен email — на него редактор будет входить.', emailRef.current)
              if (pass.length < 6) return hint.show('Временный пароль — минимум 6 символов. Редактор сменит его сам.', passRef.current)
              hint.clear()
              void add()
            }}><EdIcon name="plus" /><span>{busy ? 'Создаём…' : 'Добавить редактора'}</span></button>
            {msg && <span className="ed-hintline">{msg}</span>}
          </div>
        </section>
      </div>
    </div>
  )
}
