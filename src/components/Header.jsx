import { supabase } from '../lib/supabaseClient.js'

export default function Header({ session, role, navigate }) {
  const logout = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <header className="bg-[#2f6b68] text-white px-5 py-3 flex items-center justify-between gap-4">
      <button onClick={() => navigate('/')} className="font-bold tracking-wide text-lg">
        TEC DATA
      </button>
      <nav className="flex items-center gap-3 text-sm">
        {!session ? (
          <button onClick={() => navigate('/login')} className="rounded border border-white/70 px-3 py-1">
            Iniciar sesión
          </button>
        ) : (
          <>
            <span className="hidden sm:inline">{session.user.email}</span>
            <button onClick={() => navigate(['admin', 'empleado'].includes(role) ? '/intranet' : '/extranet')} className="rounded border border-white/70 px-3 py-1">
              Mi cuenta
            </button>
            <button onClick={logout} className="rounded bg-white text-[#2f6b68] px-3 py-1 font-semibold">
              Cerrar sesión
            </button>
          </>
        )}
      </nav>
    </header>
  )
}
