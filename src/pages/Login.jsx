import { useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'

export default function Login({ navigate }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const signIn = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) setError('Credenciales inválidas o MFA requerido.')
    else navigate('/extranet')
  }

  const google = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/` },
    })
  }

  return (
    <main className="max-w-md mx-auto px-5 py-12">
      <div className="card">
        <h1 className="text-2xl font-bold mb-1">Iniciar sesión</h1>
        <p className="text-sm text-[#6b7779] mb-5">Acceso único con perfil institucional.</p>
        <form onSubmit={signIn} className="space-y-3">
          <input className="w-full border rounded px-3 py-2" type="email" placeholder="Correo" value={email} onChange={e => setEmail(e.target.value)} required />
          <input className="w-full border rounded px-3 py-2" type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} required />
          {error && <p className="text-red-700 text-sm" role="alert">{error}</p>}
          <button className="btn-primary w-full" disabled={loading}>{loading ? 'Ingresando…' : 'Ingresar'}</button>
        </form>
        <button onClick={google} className="btn-secondary w-full mt-3">Continuar con Google Workspace</button>
      </div>
    </main>
  )
}
