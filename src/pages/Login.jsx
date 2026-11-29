import { useState } from 'react'
import { CircleAlert, Eye, EyeOff, KeyRound, LockKeyhole, LogIn, Mail, Send } from 'lucide-react'
import MfaPanel from '../components/MfaPanel.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { Input } from '../components/Field.jsx'
import { supabase } from '../lib/supabaseClient.js'
import {
  aalStatus,
  destinationForRole,
  recoverPassword,
  roleFromSession,
  signIn,
  signInWithGoogle
} from '../lib/auth.js'

export default function Login({ session, navigate }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)
  const [mfaRequired, setMfaRequired] = useState(false)
  const [showRecovery, setShowRecovery] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const finish = async (currentSession) => {
    const active = currentSession || (await supabase.auth.getSession()).data.session
    navigate(destinationForRole(roleFromSession(active)))
  }

  const signInFlow = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setNotice('')
    const { data, error: signError } = await signIn(email, password)
    setLoading(false)
    if (signError) {
      setError('Credenciales inválidas. Verifique su correo y contraseña.')
      return
    }
    const { data: aal } = await aalStatus()
    if (aal?.nextLevel === 'aal2' && aal?.currentLevel !== 'aal2') {
      setMfaRequired(true)
      return
    }
    finish(data.session)
  }

  const google = async () => {
    const { error: googleError } = await signInWithGoogle()
    if (googleError) setError('No fue posible iniciar con Google Workspace.')
  }

  const recover = async (e) => {
    e.preventDefault()
    setError('')
    setNotice('')
    const { error: recoverError } = await recoverPassword(email)
    if (recoverError) setError('No fue posible enviar el correo de recuperación.')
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
      <Card title="Iniciar sesión" subtitle="Acceso único con perfil institucional." icon={LockKeyhole}>
        <form onSubmit={signInFlow} className="space-y-3">
          <Input
            label="Correo electrónico"
            type="email"
            placeholder="nombre@tecdata.com"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Contraseña"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            trailing={
              <button
                type="button"
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                onClick={() => setShowPassword(!showPassword)}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded text-muted hover:bg-surface"
              >
                {showPassword ? (
                  <EyeOff aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <Eye aria-hidden="true" className="h-4 w-4" />
                )}
              </button>
            }
            required
          />
          {error && (
            <p className="flex items-start gap-2 text-sm text-danger" role="alert">
              <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
              {error}
            </p>
          )}
          {notice && <p className="text-sm text-brand">{notice}</p>}
          <Button type="submit" icon={LogIn} className="w-full" loading={loading}>
            Ingresar
          </Button>
        </form>
        <Button variant="secondary" icon={Mail} className="mt-3 w-full" onClick={google}>
          Continuar con Google Workspace
        </Button>
        <div className="mt-4 text-sm">
          <button
            type="button"
            onClick={() => setShowRecovery(!showRecovery)}
            className="inline-flex min-h-11 items-center gap-2 text-brand underline"
          >
            <KeyRound aria-hidden="true" className="h-4 w-4" />
            ¿Olvidó su contraseña?
          </button>
          {showRecovery && (
            <form onSubmit={recover} className="mt-3 flex flex-col gap-2 sm:flex-row">
              <Input
                label="Correo para recuperación"
                hideLabel
                type="email"
                placeholder="Su correo"
                className="flex-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button variant="secondary" icon={Send} type="submit">
                Enviar
              </Button>
            </form>
          )}
        </div>
      </Card>
    </main>
  )
}
