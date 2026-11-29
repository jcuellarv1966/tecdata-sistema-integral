import { useState } from 'react'
import { ChevronDown, LogOut, Mail, UserRound } from 'lucide-react'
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
        aria-label="TEC DATA, ir al inicio"
        onClick={() => navigate('/')}
        className="flex items-center gap-2 rounded-md px-2 font-bold tracking-wide text-base sm:text-lg whitespace-nowrap min-h-11 transition-colors duration-200 hover:bg-brand-strong"
      >
        <img
          src="/images/logo-compacto.svg"
          alt=""
          aria-hidden="true"
          width="32"
          height="32"
          loading="lazy"
          className="h-8 w-8 shrink-0 rounded-md ring-1 ring-white/50"
        />
        <span className="hidden sm:inline">TEC DATA</span>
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
            <div className="hidden xl:flex items-center gap-2 min-w-0">
              <span className="text-sm text-white/80 truncate max-w-44" title={session.user.email}>
                {session.user.email}
              </span>
              <Button variant="light" onClick={() => navigate(destino)}>
                Mi cuenta
              </Button>
              <Button variant="light" onClick={logout}>
                Cerrar sesión
              </Button>
            </div>

            <div className="relative xl:hidden">
              <button
                type="button"
                aria-label="Abrir menú de cuenta"
                aria-expanded={accountOpen}
                aria-haspopup="menu"
                onClick={() => setAccountOpen(!accountOpen)}
                className="inline-flex h-11 items-center rounded-full bg-white px-3 text-sm font-bold text-brand border-2 border-white/60 transition-colors duration-200 hover:bg-brand-soft"
              >
                {iniciales}
                <ChevronDown aria-hidden="true" className="ml-0.5 h-3 w-3" />
              </button>
              {accountOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-full mt-2 w-56 rounded-md border border-line bg-white p-2 text-ink shadow-xl z-40"
                >
                  <p
                    className="flex items-center gap-2 px-2 py-1 text-sm text-muted truncate"
                    title={session.user.email}
                  >
                    <Mail aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    {session.user.email}
                  </p>
                  <button
                    role="menuitem"
                    type="button"
                    onClick={() => {
                      setAccountOpen(false)
                      navigate(destino)
                    }}
                    className="block w-full text-left px-2 py-2 text-sm rounded min-h-11 transition-colors duration-200 hover:bg-brand-soft"
                  >
                    <UserRound aria-hidden="true" className="h-4 w-4" />
                    Mi cuenta
                  </button>
                  <button
                    role="menuitem"
                    type="button"
                    onClick={logout}
                    className="block w-full text-left px-2 py-2 text-sm rounded text-red-700 min-h-11 transition-colors duration-200 hover:bg-brand-soft"
                  >
                    <LogOut aria-hidden="true" className="h-4 w-4" />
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
