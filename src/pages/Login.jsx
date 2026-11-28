import { useState } from 'react'
import MfaPanel from '../components/MfaPanel.jsx'
import { supabase } from '../lib/supabaseClient.js'
import { aalStatus, destinationForRole, recoverPassword, roleFromSession, signIn, signInWithGoogle } from '../lib/auth.js'

export default function Login({ session, navigate }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)
  const [mfaRequired, setMfaRequired] = useState(false)
  const [showRecovery, setShowRecovery] = useState(false)

  const finish = async (currentSession) => {
    const active = currentSession || (await supabase.auth.getSession()).data.session
    const role = roleFromSession(active)
    navigate(destinationForRole(role))
  }

  const signInFlow = async (e) => {
    e.preventDefault()
    setLoading(true); setError(''); setNotice('')
    const { data, error } = await signIn(email, password)
    setLoading(false)
    if (error) { setError('Credenciales inválidas. Verifique su correo y contraseña.'); return }
    const { data: aal } = await aalStatus()
    if (aal?.nextLevel === 'aal2' && aal?.currentLevel !== 'aal2') {
      setMfaRequired(true)
      return
    }
    finish(data.session)
  }

  const google = async () => {
    const { error } = await signInWithGoogle()
    if (error) setError('No fue posible iniciar con Google Workspace.')
  }

  const recover = async (e) => {
    e.preventDefault()
    setError(''); setNotice('')
    const { error } = await recoverPassword(email)
    if (error) setError('No fue posible enviar el correo de recuperación.')
    else setNotice('Le enviamos un enlace para restablecer su contraseña.')
  }

  if (mfaRequired) {
    return (
      <main className="max-w-md mx-auto px-5 py-12">
        <h1 className="text-2xl font-bold mb-4">Segundo factor</h1>
        <MfaPanel onSuccess={() => finish()} />
      </main>
    )
  }

  return (
    <main className="max-w-md mx-auto px-5 py-12">
      <div className="card">
        <h1 className="text-2xl font-bold mb-1">Iniciar sesión</h1>
        <p className="text-sm text-muted mb-5">Acceso único con perfil institucional.</p>
        <form onSubmit={signInFlow} className="space-y-3">
          <input className="w-full border rounded px-3 py-2" type="email" placeholder="Correo" aria-label="Correo electrónico" value={email} onChange={e => setEmail(e.target.value)} required />
          <input className="w-full border rounded px-3 py-2" type="password" placeholder="Contraseña" aria-label="Contraseña" value={password} onChange={e => setPassword(e.target.value)} required />
          {error && <p className="text-red-700 text-sm" role="alert">{error}</p>}
          {notice && <p className="text-[#2f6b68] text-sm">{notice}</p>}
          <button className="btn-primary w-full" disabled={loading}>{loading ? 'Ingresando…' : 'Ingresar'}</button>
        </form>
        <button onClick={google} className="btn-secondary w-full mt-3">Continuar con Google Workspace</button>
        <div className="mt-4 text-sm">
          <button onClick={() => setShowRecovery(!showRecovery)} className="text-[#2f6b68] underline">
            ¿Olvidó su contraseña?
          </button>
          {showRecovery && (
            <form onSubmit={recover} className="mt-3 flex gap-2">
              <input className="flex-1 border rounded px-3 py-2" type="email" placeholder="Su correo" aria-label="Correo para recuperación" value={email} onChange={e => setEmail(e.target.value)} required />
              <button className="btn-secondary">Enviar</button>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
