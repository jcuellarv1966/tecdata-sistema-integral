import ResponsiveTable from '../components/ResponsiveTable.jsx'
import { useEffect, useState } from 'react'
import { jsPDF } from 'jspdf'
import { supabase } from '../lib/supabaseClient.js'
import Card from '../components/Card.jsx'
import Button from '../components/Button.jsx'
import Badge from '../components/Badge.jsx'
import { formatDate, formatMoney } from '../lib/format.js'

export default function ExtranetDashboard({ session }) {
  const [facturas, setFacturas] = useState([])
  const [cuentas, setCuentas] = useState([])
  const [carteras, setCarteras] = useState([])
  const [aportes, setAportes] = useState([])
  const [suscripciones, setSuscripciones] = useState([])
  const [error, setError] = useState('')
  const [filtro, setFiltro] = useState('')

  const composicionTexto = (valor) => {
    let obj = valor
    if (typeof valor === 'string') {
      try { obj = JSON.parse(valor) } catch { return 'Sin detalle' }
    }
    if (!obj || typeof obj !== 'object') return 'Sin detalle'
    return Object.entries(obj).map(([k, v]) => `${k}: ${v} %`).join(' · ')
  }

  useEffect(() => {
    if (!session?.user?.id) return
    const q = (tabla, cols) => supabase.from(tabla).select(cols).order('id', { ascending: false }).limit(20)
      .then(({ data, error }) => {
        if (error) setError('No fue posible cargar información del titular.')
        return data || []
      })
    Promise.all([
      q('v_facturas_cliente', 'id, estado, monto, emitida_at, pdf_url, cliente'),
      q('v_cuentas_cliente', 'id, concepto, estado, monto, cliente'),
      q('v_cartera_cliente', 'id, composicion, riesgo, rentabilidad, nombre'),
      q('v_saldo_aportante', 'junta_id, total_aportado, saldo_actual'),
      q('v_instrumentos_suscritos', 'id, monto, saldo, tipo, emision, vencimiento'),
    ]).then(([f, c, car, ap, su]) => {
      setFacturas(f); setCuentas(c); setCarteras(car); setAportes(ap); setSuscripciones(su)
    })
  }, [session])

  const descargar = (f) => {
    if (f.pdf_url) { window.open(f.pdf_url, '_blank', 'noopener'); return }
    const pdf = new jsPDF()
    pdf.setFontSize(15); pdf.text('TEC DATA S.A.C. - Factura', 20, 25)
    pdf.setFontSize(11)
    pdf.text(`Factura: ${f.id}`, 20, 42)
    pdf.text(`Cliente: ${f.cliente || session.user.email}`, 20, 52)
    pdf.text(`Importe: ${formatMoney(f.monto)}`, 20, 62)
    pdf.text(`Estado: ${f.estado}`, 20, 72)
    pdf.text(`Fecha: ${formatDate(f.emitida_at)}`, 20, 82)
    pdf.save(`factura-${f.id}.pdf`)
  }

  const visibles = facturas.filter(f =>
    `${f.estado} ${f.monto}`.toLowerCase().includes(filtro.toLowerCase()))

  const cartera = carteras[0]

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold">Panel del titular</h1>
      {error && <p className="text-red-700 text-sm" role="alert">{error}</p>}

      <div className="grid sm:grid-cols-3 gap-3">
        <Card><p className="text-xs text-muted">Facturas</p><p className="text-2xl font-bold">{facturas.length}</p></Card>
        <Card><p className="text-xs text-muted">Pendientes</p><p className="text-2xl font-bold">{facturas.filter(f => f.estado !== 'pagada').length}</p></Card>
        <Card><p className="text-xs text-muted">Total emitido</p><p className="text-xl font-bold">{formatMoney(facturas.reduce((s, f) => s + Number(f.monto || 0), 0))}</p></Card>
      </div>

      <section id="documentos" className="card">
        <h2 className="font-bold mb-3">Mis documentos y facturas</h2>
        <input className="w-full sm:w-64 border rounded px-3 py-2 mb-3" placeholder="Filtrar por estado o importe" value={filtro} onChange={e => setFiltro(e.target.value)} aria-label="Filtrar facturas" />
        <div className="overflow-x-auto">
          <ResponsiveTable labels={['Cliente', 'Estado', 'Importe', 'Fecha', 'PDF']} className="w-full min-w-[600px]">
            <thead><tr><th>Cliente</th><th>Estado</th><th>Importe</th><th>Fecha</th><th>PDF</th></tr></thead>
            <tbody>
              {visibles.length === 0 && <tr><td colSpan="5" className="text-muted">No hay facturas registradas para su cuenta.</td></tr>}
              {visibles.map(f => (
                <tr key={f.id}>
                  <td>{f.cliente || '—'}</td>
                  <td><Badge tone={f.estado === 'pagada' ? 'brand' : 'accent'}>{f.estado}</Badge></td>
                  <td>{formatMoney(f.monto)}</td>
                  <td>{formatDate(f.emitida_at)}</td>
                  <td><Button variant="secondary" onClick={() => descargar(f)}>Descargar</Button></td>
                </tr>
              ))}
            </tbody>
          </ResponsiveTable>
        </div>
      </section>

      <section id="cuentas" className="card">
        <h2 className="font-bold mb-3">Presupuestos y cuentas</h2>
        <ResponsiveTable labels={['Concepto', 'Estado', 'Monto']} className="w-full">
          <thead><tr><th>Concepto</th><th>Estado</th><th>Monto</th></tr></thead>
          <tbody>
            {cuentas.length === 0 && <tr><td colSpan="3" className="text-muted">No hay cuentas registradas.</td></tr>}
            {cuentas.map(c => <tr key={c.id}><td>{c.concepto}</td><td>{c.estado}</td><td>{formatMoney(c.monto)}</td></tr>)}
          </tbody>
        </ResponsiveTable>
      </section>

      <section id="portafolio" className="card">
        <h2 className="font-bold mb-3">Mi portafolio</h2>
        {!cartera && <p className="text-muted">No hay cartera registrada para su perfil.</p>}
        {cartera && (
          <div className="space-y-3">
            <div className="grid sm:grid-cols-3 gap-3">
              <Card><p className="text-xs text-muted">Riesgo</p><p className="text-xl font-bold">{Number(cartera.riesgo).toFixed(2)} %</p></Card>
              <Card><p className="text-xs text-muted">Rentabilidad</p><p className="text-xl font-bold">{Number(cartera.rentabilidad).toFixed(2)} %</p></Card>
              <Card><p className="text-xs text-muted">Composición</p><p className="text-sm">{composicionTexto(cartera.composicion)}</p></Card>
            </div>
            <div>
              <div className="h-2 rounded bg-surface overflow-hidden">
                <div className="h-full bg-brand" style={{ width: `${Math.min(Number(cartera.rentabilidad) || 0, 100)}%` }} />
              </div>
              <p className="text-xs text-muted mt-1">Rentabilidad graficada sobre una escala de 0 a 100 %.</p>
            </div>
          </div>
        )}
      </section>

      <section id="juntas" className="card">
        <h2 className="font-bold mb-3">Juntas y aportes</h2>
        <ResponsiveTable labels={['Junta', 'Total aportado', 'Saldo actual']} className="w-full">
          <thead><tr><th>Junta</th><th>Total aportado</th><th>Saldo actual</th></tr></thead>
          <tbody>
            {aportes.length === 0 && <tr><td colSpan="3" className="text-muted">No hay aportes registrados.</td></tr>}
            {aportes.map((a, i) => <tr key={i}><td>Junta {a.junta_id.slice(0, 8)}</td><td>{formatMoney(a.total_aportado)}</td><td>{formatMoney(a.saldo_actual)}</td></tr>)}
          </tbody>
        </ResponsiveTable>
      </section>

      <section id="suscripciones" className="card">
        <h2 className="font-bold mb-3">Suscripciones e instrumentos</h2>
        <ResponsiveTable labels={['Instrumento', 'Emisión', 'Vencimiento', 'Monto', 'Saldo']} className="w-full">
          <thead><tr><th>Instrumento</th><th>Emisión</th><th>Vencimiento</th><th>Monto</th><th>Saldo</th></tr></thead>
          <tbody>
            {suscripciones.length === 0 && <tr><td colSpan="5" className="text-muted">No hay suscripciones registradas.</td></tr>}
            {suscripciones.map(s => <tr key={s.id}><td>{s.tipo}</td><td>{formatDate(s.emision)}</td><td>{formatDate(s.vencimiento)}</td><td>{formatMoney(s.monto)}</td><td>{formatMoney(s.saldo)}</td></tr>)}
          </tbody>
        </ResponsiveTable>
      </section>
    </main>
  )
}
