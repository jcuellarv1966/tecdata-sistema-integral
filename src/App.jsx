import { useCallback, useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient.js'
import Header from './components/Header.jsx'
import PublicHome from './pages/PublicHome.jsx'
import Login from './pages/Login.jsx'
import ExtranetDashboard from './pages/ExtranetDashboard.jsx'
import IntranetDashboard from './pages/IntranetDashboard.jsx'

export default function App() {
  const [path, setPath] = useState(window.location.pathname)
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)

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
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session?.user?.id) { setProfile(null); return }
    supabase.from('usuarios').select('nombre, rol').eq('id', session.user.id).maybeSingle()
      .then(({ data }) => setProfile(data))
  }, [session])

  let page
  if (path === '/login') page = <Login navigate={navigate} />
  else if (path === '/extranet') page = session ? <ExtranetDashboard session={session} /> : <Login navigate={navigate} />
  else if (path === '/intranet') page = session ? <IntranetDashboard /> : <Login navigate={navigate} />
  else page = <PublicHome navigate={navigate} />

  return (
    <div className="min-h-screen">
      <Header session={session} profile={profile} navigate={navigate} />
      {page}
      <footer className="text-center text-xs text-[#6b7779] py-6">TEC DATA S.A.C. · SysTecData · Horizonte 2030</footer>
    </div>
  )
}
