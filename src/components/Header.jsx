import { useEffect, useState } from 'react'
import { ChevronDown, LogOut, Mail, UserRound } from 'lucide-react'
import { supabase } from '../lib/supabaseClient.js'
import Button from './Button.jsx'
import Menu from './Menu.jsx'

export default function Header({ session, role, path, navigate, transparente = false }) {
  const [accountOpen, setAccountOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const logout = async () => {
    await supabase.auth.signOut()
    setAccountOpen(false)
    navigate('/')
  }

  const entorno = !session ? 'publico' : ['admin', 'empleado'].includes(role) ? 'intranet' : 'extranet'
  const destino = ['admin', 'empleado'].includes(role) ? '/intranet' : '/extranet'
  const iniciales = (session?.user?.email || '?').slice(0, 2).toUpperCase()

  const irAlInicio = () => {
    navigate('/')
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    window.scrollTo({ top: 0, left: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    if (!transparente) return undefined
    const actualizar = () => setScrolled(window.scrollY > 40)
    actualizar()
    window.addEventListener('scroll', actualizar, { passive: true })
    return () => window.removeEventListener('scroll', actualizar)
  }, [transparente])

  const sobreHero = transparente && !scrolled
  const estadoMenu = !transparente ? 'marca' : scrolled ? 'claro' : 'hero'

  return (
    <header
      className={`${
        transparente
          ? `fixed inset-x-0 top-0 z-[100] ${scrolled ? 'bg-white text-ink shadow-md' : 'bg-transparent text-white'}`
          : 'relative bg-brand text-white'
      } px-4 py-3 transition-colors duration-200`}
    >
      <div className="flex w-full items-center justify-between gap-3 rounded-full px-2 py-1 transition-colors duration-200">
        <button
          type="button"
          aria-label="TEC DATA, ir al inicio"
          onClick={irAlInicio}
          className={`flex items-center gap-2 rounded-md px-2 font-bold tracking-wide text-base sm:text-lg whitespace-nowrap min-h-11 transition-colors duration-200 ${
            sobreHero
              ? 'text-white hover:bg-white/10'
              : scrolled
                ? 'text-brand hover:bg-surface'
                : 'text-white hover:bg-brand-strong'
          }`}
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
          <Menu entorno={entorno} navigate={navigate} path={path} estado={estadoMenu} />

          {!session ? (
            path === '/login' ? null : (
              <Button
                variant={scrolled ? 'primary' : 'light'}
                className="whitespace-nowrap"
                onClick={() => navigate('/login')}
              >
                Iniciar sesión
              </Button>
            )
          ) : (
            <>
              <div className="hidden xl:flex items-center gap-2 min-w-0">
                <span
                  className={`text-sm truncate max-w-44 ${scrolled ? 'text-ink/70' : 'text-white/80'}`}
                  title={session.user.email}
                >
                  {session.user.email}
                </span>
                <Button variant={scrolled ? 'primary' : 'light'} onClick={() => navigate(destino)}>
                  Mi cuenta
                </Button>
                <Button variant={scrolled ? 'primary' : 'light'} onClick={logout}>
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
                  className={`inline-flex h-11 items-center rounded-full px-3 text-sm font-bold border-2 transition-colors duration-200 ${
                    scrolled
                      ? 'bg-brand text-white border-brand hover:bg-brand-dark'
                      : 'bg-white text-brand border-white/60 hover:bg-brand-soft'
                  }`}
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
      </div>
    </header>
  )
}
