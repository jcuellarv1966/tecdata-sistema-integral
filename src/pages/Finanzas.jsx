import ResponsiveTable from '../components/ResponsiveTable.jsx'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'
import Card from '../components/Card.jsx'
import Button from '../components/Button.jsx'
import Badge from '../components/Badge.jsx'
import { formatDate, formatMoney } from '../lib/format.js'

export default function Finanzas() {
  const [aprobaciones, setAprobaciones] = useState([])
  const [asientos, setAsientos] = useState([])
  const [caja, setCaja] = useState([])
  const [resumen, setResumen] = useState([])
  const [centros, setCentros] = useState([])
  const [mov, setMov] = useState({ tipo: 'ingreso', monto: '', concepto: '', centro_costo_id: '' })
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  const load = () => {
    supabase.from('v_aprobaciones_pendientes').select('id, centro_costo, monto, estado, registrado_por').then(({ data }) => setAprobaciones(data || []))
    supabase.from('v_cierre_contable').select('id, operacion_id, cuenta_contable, cargo, abono, created_at').then(({ data }) => setAsientos(data || []))
    supabase.from('caja_movimientos').select('id, tipo, monto, concepto, created_at').order('created_at', { ascending: false }).then(({ data }) => setCaja(data || []))
    supabase.from('v_caja_resumen').select('tipo, operaciones, total').then(({ data }) => setResumen(data || []))
    supabase.from('centros_costo').select('id, codigo, nombre').then(({ data }) => setCentros(data || []))
  }
  useEffect(() => { load() }, [])

  const decidir = async (row, estado) => {
    setError(''); setNotice('')
    const { error } = await supabase.from('compras').update({
      estado, motivo_rechazo: estado === 'rechazada' ? 'Rechazado por auditoría' : null,
    }).eq('id', row.id)
    if (error) setError('No se pudo actualizar. Verifique la segregación de funciones.')
    else { setNotice(estado === 'aprobada' ? 'Compra aprobada: egreso, asiento y movimiento generados.' : 'Compra rechazada.'); load() }
  }

  const registrar = async (e) => {
    e.preventDefault(); setError('')
    if (!mov.concepto || Number(mov.monto) <= 0) { setError('Concepto y monto son obligatorios.'); return }
    const { error } = await supabase.from('caja_movimientos').insert({
      tipo: mov.tipo, monto: Number(mov.monto), concepto: mov.concepto,
      centro_costo_id: mov.centro_costo_id || null,
    })
    if (error) setError('No se pudo registrar el movimiento.')
    else { setMov({ tipo: 'ingreso', monto: '', concepto: '', centro_costo_id: '' }); setNotice('Movimiento de caja registrado.'); load() }
  }

  const totalAsientos = asientos.reduce((s, a) => s + Number(a.cargo || 0) - Number(a.abono || 0), 0)

  return (
    <main className="max-w-6xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold">Operaciones financieras</h1>
      {error && <p className="text-red-700 text-sm" role="alert">{error}</p>}
      {notice && <p className="text-brand text-sm">{notice}</p>}

      <section id="aprobaciones" className="card">
        <h2 className="font-bold mb-3">Aprobaciones pendientes</h2>
        <div className="overflow-x-auto">
          <ResponsiveTable labels={['Concepto', 'Centro', 'Monto', 'Acciones']} className="w-full min-w-[640px]">
            <thead><tr><th>Concepto</th><th>Centro</th><th>Monto</th><th>Acciones</th></tr></thead>
            <tbody>
              {aprobaciones.length === 0 && <tr><td colSpan="4" className="text-muted">No hay aprobaciones pendientes.</td></tr>}
              {aprobaciones.map(a => (
                <tr key={a.id}>
                  <td><div><span className="font-medium">Compra registrada</span><span className="block text-xs text-muted">Ref. {a.id.slice(0, 8)}</span></div></td>
                  <td>{a.centro_costo}</td><td>{formatMoney(a.monto)}</td>
                  <td>
                    <div className="flex flex-wrap gap-2">
                      <Button onClick={() => decidir(a, 'aprobada')}>Aprobar</Button>
                      <Button variant="secondary" onClick={() => decidir(a, 'rechazada')}>Rechazar</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </ResponsiveTable>
        </div>
      </section>

      <section id="caja" className="card">
        <h2 className="font-bold mb-3">Caja y tesorería</h2>
        <form onSubmit={registrar} className="grid sm:grid-cols-4 gap-2 mb-4">
          <select aria-label="Tipo de movimiento" className="border rounded px-3 py-2" value={mov.tipo} onChange={e => setMov({...mov, tipo: e.target.value})}>
            <option value="ingreso">Ingreso</option><option value="egreso">Egreso</option>
          </select>
          <input className="border rounded px-3 py-2" type="number" placeholder="Monto" value={mov.monto} onChange={e => setMov({...mov, monto: e.target.value})} aria-label="Monto del movimiento" />
          <input className="border rounded px-3 py-2" placeholder="Concepto" value={mov.concepto} onChange={e => setMov({...mov, concepto: e.target.value})} aria-label="Concepto del movimiento" />
          <Button type="submit">Registrar</Button>
        </form>
        <div className="grid sm:grid-cols-3 gap-3 mb-4">
          {resumen.map(r => <Card key={r.tipo}><p className="text-xs text-muted">{r.tipo}</p><p className="font-bold">{formatMoney(r.total)}</p><p className="text-xs text-muted">{r.operaciones} operaciones</p></Card>)}
        </div>
        <ResponsiveTable labels={['Tipo', 'Concepto', 'Monto', 'Fecha']} className="w-full">
          <thead><tr><th>Tipo</th><th>Concepto</th><th>Monto</th><th>Fecha</th></tr></thead>
          <tbody>
            {caja.length === 0 && <tr><td colSpan="4" className="text-muted">Sin movimientos registrados.</td></tr>}
            {caja.map(c => <tr key={c.id}><td><Badge tone={c.tipo === 'ingreso' ? 'brand' : 'accent'}>{c.tipo}</Badge></td><td>{c.concepto}</td><td>{formatMoney(c.monto)}</td><td>{formatDate(c.created_at)}</td></tr>)}
          </tbody>
        </ResponsiveTable>
      </section>

      <section id="asientos" className="card">
        <h2 className="font-bold mb-3">Asientos y cierre contable</h2>
        <p className="text-sm text-muted mb-3">Saldo de asientos: <strong>{formatMoney(totalAsientos)}</strong>. Meta de cierre: 5 días hábiles.</p>
        <div className="overflow-x-auto">
          <ResponsiveTable labels={['Cuenta', 'Operación', 'Cargo', 'Abono', 'Fecha']} className="w-full min-w-[640px]">
            <thead><tr><th>Cuenta</th><th>Operación</th><th>Cargo</th><th>Abono</th><th>Fecha</th></tr></thead>
            <tbody>
              {asientos.length === 0 && <tr><td colSpan="5" className="text-muted">No hay asientos registrados.</td></tr>}
              {asientos.map(a => <tr key={a.id}><td>{a.cuenta_contable}</td><td>{a.operacion_id.slice(0, 8)}</td><td>{formatMoney(a.cargo)}</td><td>{formatMoney(a.abono)}</td><td>{formatDate(a.created_at)}</td></tr>)}
            </tbody>
          </ResponsiveTable>
        </div>
      </section>

      <section id="centros" className="card">
        <h2 className="font-bold mb-3">Centros de costo</h2>
        <div className="flex flex-wrap gap-2">
          {centros.map(c => <Badge key={c.id} tone="brand">{c.codigo} · {c.nombre}</Badge>)}
        </div>
      </section>
    </main>
  )
}
