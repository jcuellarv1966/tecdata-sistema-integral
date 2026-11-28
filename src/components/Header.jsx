import { useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'
import Button from './Button.jsx'
import Menu from './Menu.jsx'

export default function Header({ session, role, path, navigate }) {
  const [accountOpen, setAccountOpen] = useState(false)
  const logout = async () => {
    await supabase.auth.signOut()
    setAccountOpen(false)
    navigate('/')
  }

  const entorno = !session ? 'publico' : ['admin', 'empleado'].includes(role) ? 'intranet' : 'extranet'
  const destino = ['admin', 'empleado'].includes(role) ? '/intranet' : '/extranet'
  const iniciales = (session?.user?.email || '?').slice(0, 2).toUpperCase()

  return (
    <header className="bg-brand text-white px-4 py-3 flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={() => navigate('/')}
        className="flex items-center gap-2 font-bold tracking-wide text-base sm:text-lg whitespace-nowrap min-h-11"
      >
        <span aria-hidden="true" className="inline-block h-4 w-4 rounded-sm border-2 border-accent" />
        TEC DATA
      </button>

      <div className="flex items-center gap-2 min-w-0">
        <Menu entorno={entorno} navigate={navigate} path={path} />

        {!session ? (
          path === '/login' ? null : (
            <Button variant="light" className="whitespace-nowrap" onClick={() => navigate('/login')}>
              Iniciar sesión
            </Button>
          )
        ) : (
          <>
            <div className="hidden lg:flex items-center gap-2 min-w-0">
              <span className="text-sm text-white/80 truncate max-w-44" title={session.user.email}>
                {session.user.email}
              </span>
              <Button variant="light" onClick={() => navigate(destino)}>Mi cuenta</Button>
              <Button variant="light" onClick={logout}>Cerrar sesión</Button>
            </div>

            <div className="relative lg:hidden">
              <button
                type="button"
                aria-label="Abrir menú de cuenta"
                aria-expanded={accountOpen}
                aria-haspopup="menu"
                onClick={() => setAccountOpen(!accountOpen)}
                className="h-11 w-11 rounded-full bg-white text-brand text-sm font-bold border-2 border-white/60"
              >
                {iniciales}
              </button>
              {accountOpen && (
                <div role="menu" className="absolute right-0 top-full mt-2 w-56 rounded-md border border-line bg-white p-2 text-ink shadow-xl z-40">
                  <p className="px-2 py-1 text-xs text-muted truncate" title={session.user.email}>
                    {session.user.email}
                  </p>
                  <button
                    role="menuitem"
                    type="button"
                    onClick={() => { setAccountOpen(false); navigate(destino) }}
                    className="block w-full text-left px-2 py-2 text-sm rounded hover:bg-surface min-h-11"
                  >
                    Mi cuenta
                  </button>
                  <button
                    role="menuitem"
                    type="button"
                    onClick={logout}
                    className="block w-full text-left px-2 py-2 text-sm rounded hover:bg-surface text-red-700 min-h-11"
                  >
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </header>
  )
}
