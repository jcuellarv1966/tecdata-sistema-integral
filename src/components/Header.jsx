import { supabase } from '../lib/supabaseClient.js'
import Button from './Button.jsx'
import Menu from './Menu.jsx'

export default function Header({ session, role, path, navigate }) {
  const logout = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  const entorno = !session ? 'publico' : ['admin', 'empleado'].includes(role) ? 'intranet' : 'extranet'

  return (
    <header className="bg-brand text-white px-5 py-3 flex items-center justify-between gap-4">
      <button onClick={() => navigate('/')} className="font-bold tracking-wide text-lg">
        TEC DATA
      </button>
      <div className="flex items-center gap-3">
        <Menu entorno={entorno} navigate={navigate} />
        {!session ? (
          <Button variant="light" onClick={() => navigate('/login')}>Iniciar sesión</Button>
        ) : (
          <>
            <span className="hidden sm:inline text-sm">{session.user.email}</span>
            <Button variant="light" onClick={() => navigate(['admin', 'empleado'].includes(role) ? '/intranet' : '/extranet')}>Mi cuenta</Button>
            <Button variant="light" onClick={logout}>Cerrar sesión</Button>
          </>
        )}
      </div>
    </header>
  )
}
