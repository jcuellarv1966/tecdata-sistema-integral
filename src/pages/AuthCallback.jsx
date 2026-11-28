import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'
import { destinationForRole, exchangeCodeForSession, roleFromSession } from '../lib/auth.js'

export default function AuthCallback({ navigate }) {
  const [error, setError] = useState('')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const code = params.get('code')
    if (!code) { setError('No se recibió el código de autorización.'); return }
    exchangeCodeForSession(code).then(async ({ error }) => {
      if (error) { setError('No se pudo completar el inicio de sesión.'); return }
      const { data } = await supabase.auth.getSession()
      const role = roleFromSession(data.session)
      navigate(destinationForRole(role))
    })
  }, [navigate])

  return (
    <main className="max-w-md mx-auto px-5 py-16 text-center">
      <h1 className="text-xl font-bold">Procesando acceso…</h1>
      {error && <p className="mt-3 text-sm text-danger" role="alert">{error}</p>}
    </main>
  )
}
