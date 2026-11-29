import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'
import { destinationForRole, exchangeCodeForSession, roleFromSession } from '../lib/auth.js'

export default function AuthCallback({ navigate }) {
  const [error, setError] = useState('')

  useEffect(() => {
    const query = new URLSearchParams(window.location.search)
    const hash = new URLSearchParams(window.location.hash.slice(1))

    const finish = (session) => {
      if (!session) {
        setError('No se pudo completar el inicio de sesión.')
        return
      }
      navigate(destinationForRole(roleFromSession(session)))
    }

    // Flujo PKCE: Supabase devuelve ?code=...
    const code = query.get('code')
    if (code) {
      exchangeCodeForSession(code).then(async ({ error: exchangeError }) => {
        if (exchangeError) {
          setError('No se pudo completar el inicio de sesión.')
          return
        }
        const { data } = await supabase.auth.getSession()
        finish(data.session)
      })
      return
    }

    // Compatibilidad con redirecciones implicit-flow (#access_token=...).
    const accessToken = hash.get('access_token')
    const refreshToken = hash.get('refresh_token')
    if (accessToken && refreshToken) {
      window.history.replaceState({}, '', window.location.pathname)
      supabase.auth
        .setSession({ access_token: accessToken, refresh_token: refreshToken })
        .then(({ data, error: sessionError }) => {
          if (sessionError) {
            setError('No se pudo completar el inicio de sesión.')
            return
          }
          finish(data.session)
        })
      return
    }

    setError('No se recibió el código de autorización.')
  }, [navigate])

  return (
    <main className="max-w-md mx-auto px-5 py-16 text-center">
      <h1 className="text-xl font-bold">Procesando acceso…</h1>
      {error && (
        <p className="mt-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
    </main>
  )
}
