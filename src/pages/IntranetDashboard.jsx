import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'
import { formatDate } from '../lib/format.js'

export default function IntranetDashboard() {
  const [docs, setDocs] = useState([])
  const [users, setUsers] = useState(0)
  const [pending, setPending] = useState(0)

  useEffect(() => {
    supabase.from('documentos').select('id, tipo, version, vigente, created_at').order('created_at', { ascending: false }).limit(10)
      .then(({ data }) => setDocs(data || []))
    supabase.from('usuarios').select('id', { count: 'exact', head: true })
      .then(({ count }) => setUsers(count || 0))
    supabase.from('compras').select('id', { count: 'exact', head: true }).in('estado', ['registrada', 'pendiente'])
      .then(({ count }) => setPending(count || 0))
  }, [])

  return (
    <main className="max-w-6xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold">Panel de intranet</h1>
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="card"><p className="text-xs text-[#6b7779]">Usuarios</p><p className="text-2xl font-bold">{users}</p></div>
        <div className="card"><p className="text-xs text-[#6b7779]">Manuales vigentes</p><p className="text-2xl font-bold">{docs.filter(d => d.vigente).length}</p></div>
        <div className="card"><p className="text-xs text-[#6b7779]">Aprobaciones pendientes</p><p className="text-2xl font-bold">{pending}</p></div>
      </div>
      <section className="card">
        <h2 className="font-bold mb-3">Gestor documental</h2>
        <table className="table w-full">
          <thead><tr><th>Tipo</th><th>Versión</th><th>Vigente</th><th>Fecha</th></tr></thead>
          <tbody>
            {docs.length === 0 && <tr><td colSpan="4" className="text-[#6b7779]">Aún no hay documentos cargados.</td></tr>}
            {docs.map(d => <tr key={d.id}><td>{d.tipo}</td><td>v{d.version}</td><td>{d.vigente ? 'Sí' : 'No'}</td><td>{formatDate(d.created_at)}</td></tr>)}
          </tbody>
        </table>
      </section>
    </main>
  )
}
