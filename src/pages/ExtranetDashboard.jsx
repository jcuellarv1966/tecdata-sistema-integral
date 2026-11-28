import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'
import { formatMoney, formatDate } from '../lib/format.js'

export default function ExtranetDashboard({ session }) {
  const [facturas, setFacturas] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (!session?.user?.id) return
    supabase.from('facturas')
      .select('id, estado, monto, emitida_at, pdf_url')
      .eq('cliente_id', session.user.id)
      .order('emitida_at', { ascending: false })
      .limit(20)
      .then(({ data, error }) => {
        if (error) setError('No fue posible cargar sus facturas.')
        else setFacturas(data || [])
      })
  }, [session])

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold">Panel del titular</h1>
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="card"><p className="text-xs text-[#6b7779]">Facturas</p><p className="text-2xl font-bold">{facturas.length}</p></div>
        <div className="card"><p className="text-xs text-[#6b7779]">Pendientes</p><p className="text-2xl font-bold">{facturas.filter(f => f.estado !== 'pagada').length}</p></div>
        <div className="card"><p className="text-xs text-[#6b7779]">Total emitido</p><p className="text-xl font-bold">{formatMoney(facturas.reduce((s, f) => s + Number(f.monto || 0), 0))}</p></div>
      </div>

      <section className="card">
        <h2 className="font-bold mb-3">Mis documentos</h2>
        {error && <p className="text-red-700 text-sm">{error}</p>}
        <table className="table w-full">
          <thead><tr><th>Estado</th><th>Importe</th><th>Fecha</th><th>PDF</th></tr></thead>
          <tbody>
            {facturas.length === 0 && <tr><td colSpan="4" className="text-[#6b7779]">No hay facturas registradas para su cuenta.</td></tr>}
            {facturas.map(f => (
              <tr key={f.id}>
                <td>{f.estado}</td>
                <td>{formatMoney(f.monto)}</td>
                <td>{formatDate(f.emitida_at)}</td>
                <td>{f.pdf_url ? <a className="text-[#2f6b68] underline" href={f.pdf_url} target="_blank" rel="noreferrer">Descargar</a> : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}
