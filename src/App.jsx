import { useCallback, useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient.js'
import { roleFromSession } from './lib/auth.js'
import Header from './components/Header.jsx'
import Breadcrumb from './components/Breadcrumb.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import PublicHome from './pages/PublicHome.jsx'
import Login from './pages/Login.jsx'
import AuthCallback from './pages/AuthCallback.jsx'
import ExtranetDashboard from './pages/ExtranetDashboard.jsx'
import IntranetDashboard from './pages/IntranetDashboard.jsx'
import Usuarios from './pages/Usuarios.jsx'
import Finanzas from './pages/Finanzas.jsx'
import Pagos from './pages/Pagos.jsx'
import Kpis from './pages/Kpis.jsx'
import { ToastProvider } from './components/Toast.jsx'
import DetalleServicio from './pages/DetalleServicio.jsx'
import DetalleInmueble from './pages/DetalleInmueble.jsx'
import { pie } from './data/landingCopy.js'
import { activarReveal } from './lib/reveal.js'

export default function App() {
  const [path, setPath] = useState(window.location.pathname)
  const [session, setSession] = useState(null)
  const [ready, setReady] = useState(false)

  const navigate = useCallback((to) => {
    window.history.pushState({}, '', to)
    setPath(to)
  }, [])

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setReady(true)
    })
    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!ready) return undefined
    return activarReveal()
  }, [ready, path])

  const rutaPublica =
    path === '/' || path === '/login' || path.startsWith('/servicios/') || path.startsWith('/inmuebles/')
  if (!ready && !rutaPublica) return <div className="min-h-screen bg-[#f4f6f5]" />

  const role = roleFromSession(session)
  let page
  if (path === '/auth/callback') page = <AuthCallback navigate={navigate} />
  else if (path.startsWith('/servicios/')) page = <DetalleServicio slug={path.split('/')[2]} navigate={navigate} />
  else if (path.startsWith('/inmuebles/')) page = <DetalleInmueble slug={path.split('/')[2]} navigate={navigate} />
  else if (path === '/login') page = <Login session={session} navigate={navigate} />
  else if (path === '/intranet')
    page = (
      <RequireAuth session={session} allow={['admin', 'empleado']} navigate={navigate}>
        <IntranetDashboard />
      </RequireAuth>
    )
  else if (path === '/intranet/usuarios')
    page = (
      <RequireAuth session={session} allow={['admin', 'empleado']} navigate={navigate}>
        <Usuarios />
      </RequireAuth>
    )
  else if (path === '/intranet/finanzas')
    page = (
      <RequireAuth session={session} allow={['admin', 'empleado']} navigate={navigate}>
        <Finanzas />
      </RequireAuth>
    )
  else if (path === '/intranet/kpis')
    page = (
      <RequireAuth session={session} allow={['admin', 'empleado']} navigate={navigate}>
        <Kpis />
      </RequireAuth>
    )
  else if (path === '/extranet/pagos')
    page = (
      <RequireAuth session={session} navigate={navigate}>
        <Pagos session={session} />
      </RequireAuth>
    )
  else if (path === '/extranet')
    page = (
      <RequireAuth session={session} navigate={navigate}>
        <ExtranetDashboard session={session} />
      </RequireAuth>
    )
  else page = <PublicHome navigate={navigate} session={session} role={role} />

  const header = <Header session={session} role={role} path={path} navigate={navigate} transparente={path === '/'} />

  return (
    <ToastProvider>
      <div className="min-h-screen">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[110] focus:rounded-control focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand focus:outline-2 focus:outline-accent"
        >
          Saltar al contenido
        </a>
        {path !== '/' && header}
        {path !== '/' && (
          <div className="max-w-6xl mx-auto px-5 pt-6">
            <Breadcrumb path={path} navigate={navigate} />
          </div>
        )}
        <div id="contenido" tabIndex={-1}>
          {page}
        </div>
        <footer className="border-t border-line bg-surface">
          <div className="max-w-6xl mx-auto px-5 py-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted">TEC DATA S.A.C. · SysTecData · Horizonte 2030</p>
              <nav aria-label="Enlaces legales" className="flex flex-wrap gap-3">
                {pie.enlaces.slice(0, 2).map((etiqueta) => (
                  <a
                    key={etiqueta}
                    href={`#legal-${etiqueta.toLowerCase()}`}
                    className="min-h-11 inline-flex items-center text-sm font-semibold text-brand underline-offset-4 hover:underline"
                  >
                    {etiqueta}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="min-h-11 inline-flex items-center text-sm font-semibold text-brand underline-offset-4 hover:underline"
                >
                  {pie.enlaces[2]}
                </button>
              </nav>
            </div>
            <p className="mt-2 text-sm text-muted">{pie.nota}</p>
            <div id="legal-privacidad" className="mt-4 max-w-3xl text-sm text-muted">
              <h2 className="font-semibold text-ink">Privacidad</h2>
              <p className="mt-1">
                La web pública solo muestra información institucional y datos agregados. No publica identidad de
                terceros ni operaciones privadas.
              </p>
            </div>
            <div id="legal-terminos" className="mt-3 max-w-3xl text-sm text-muted">
              <h2 className="font-semibold text-ink">Términos</h2>
              <p className="mt-1">
                Las cotizaciones y ofertas son referenciales y no constituyen una oferta comercial vinculante.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </ToastProvider>
  )
}
