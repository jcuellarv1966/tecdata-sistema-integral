import ResponsiveTable from '../components/ResponsiveTable.jsx'
import { useEffect, useState } from 'react'
import { jsPDF } from 'jspdf'
import { supabase } from '../lib/supabaseClient.js'
import Card from '../components/Card.jsx'
import Button from '../components/Button.jsx'
import Badge from '../components/Badge.jsx'
import { formatDate, formatMoney } from '../lib/format.js'

const vacio = { destinatario: '', monto: '', descripcion: '' }

export default function Pagos({ session }) {
  const [facturas, setFacturas] = useState([])
  const [pagos, setPagos] = useState([])
  const [transferencias, setTransferencias] = useState([])
  const [transacciones, setTransacciones] = useState([])
  const [perfil, setPerfil] = useState(null)
  const [form, setForm] = useState(vacio)
  const [mercado, setMercado] = useState({ tipo: 'oferta', descripcion: '', contraparte: '', monto: '' })
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  const load = () => {
    if (!session?.user?.id) return
    supabase.from('v_facturas_cliente').select('id, estado, monto, emitida_at, cliente').order('emitida_at', { ascending: false }).then(({ data }) => setFacturas(data || []))
    supabase.from('v_mis_pagos').select('id, factura_id, monto, medio, estado, referencia, created_at').order('created_at', { ascending: false }).then(({ data }) => setPagos(data || []))
    supabase.from('v_mis_transferencias').select('id, destinatario, monto, estado, calificado, referencia, created_at').then(({ data }) => setTransferencias(data || []))
    supabase.from('v_mis_transacciones').select('id, tipo, descripcion, contraparte, monto, estado, created_at').then(({ data }) => setTransacciones(data || []))
    supabase.from('clientes').select('nombre, perfil_riesgo, activo').eq('id', session.user.id).maybeSingle().then(({ data }) => setPerfil(data))
  }
  useEffect(() => { load() }, [session])

  const pagar = async (f) => {
    setError(''); setNotice('')
    const { data: pago, error: e1 } = await supabase.from('pagos').insert({
      factura_id: f.id, cliente_id: session.user.id, monto: f.monto, medio: 'tarjeta', estado: 'pendiente',
    }).select('id').single()
    if (e1) { setError('No se pudo iniciar el pago.'); return }
    const eventId = crypto.randomUUID()
    const { error: e2 } = await supabase.functions.invoke('payment-webhook', {
      body: { event_id: eventId, pago_id: pago.id, estado: 'pagado' },
    })
    if (e2) { setError('El pago se registró pero no se confirmó.'); return }
    setNotice('Pago confirmado y factura actualizada.'); load()
  }

  const comprobante = (p) => {
    const pdf = new jsPDF()
    pdf.setFontSize(15); pdf.text('TEC DATA S.A.C. - Comprobante de pago', 20, 25)
    pdf.setFontSize(11)
    pdf.text(`Pago: ${p.id}`, 20, 45)
    pdf.text(`Factura: ${p.factura_id}`, 20, 55)
    pdf.text(`Importe: ${formatMoney(p.monto)}`, 20, 65)
    pdf.text(`Medio: ${p.medio} · Referencia: ${p.referencia || '-'}`, 20, 75)
    pdf.save(`comprobante-${p.id}.pdf`)
  }

  const transferir = async (e) => {
    e.preventDefault(); setError('')
    if (!perfil?.activo || !perfil?.perfil_riesgo) { setError('Su perfil no está calificado para transferencias.'); return }
    if (!form.destinatario || Number(form.monto) <= 0) { setError('Destinatario y monto son obligatorios.'); return }
    const { error } = await supabase.from('transferencias').insert({
      cliente_id: session.user.id, destinatario: form.destinatario,
      monto: Number(form.monto), calificado: true, estado: 'pendiente',
      referencia: crypto.randomUUID(),
    })
    if (error) setError('No se pudo registrar la transferencia.')
    else { setForm(vacio); setNotice('Transferencia registrada y en seguimiento.'); load() }
  }

  const publicar = async (e) => {
    e.preventDefault(); setError('')
    if (!mercado.descripcion || Number(mercado.monto) <= 0) { setError('Descripción y monto son obligatorios.'); return }
    const { error } = await supabase.from('market_transacciones').insert({
      cliente_id: session.user.id, tipo: mercado.tipo, descripcion: mercado.descripcion,
      contraparte: mercado.contraparte, monto: Number(mercado.monto), estado: 'registrada',
    })
    if (error) setError('No se pudo registrar la operación.')
    else { setMercado({ tipo: 'oferta', descripcion: '', contraparte: '', monto: '' }); setNotice('Operación de marketplace registrada.'); load() }
  }

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold">Pagos y servicios</h1>
      {error && <p className="text-red-700 text-sm" role="alert">{error}</p>}
      {notice && <p className="text-brand text-sm">{notice}</p>}

      <section id="facturas" className="card">
        <h2 className="font-bold mb-3">Facturas pendientes</h2>
        <div className="overflow-x-auto">
          <ResponsiveTable labels={['Cliente', 'Importe', 'Estado', '']} className="w-full min-w-[600px]">
            <thead><tr><th>Cliente</th><th>Importe</th><th>Estado</th><th></th></tr></thead>
            <tbody>
              {facturas.filter(f => f.estado !== 'pagada').length === 0 && <tr><td colSpan="4" className="text-muted">No hay facturas pendientes.</td></tr>}
              {facturas.filter(f => f.estado !== 'pagada').map(f => (
                <tr key={f.id}>
                  <td>{f.cliente || '—'}</td><td>{formatMoney(f.monto)}</td>
                  <td><Badge tone="accent">{f.estado}</Badge></td>
                  <td><Button onClick={() => pagar(f)}>Pagar</Button></td>
                </tr>
              ))}
            </tbody>
          </ResponsiveTable>
        </div>
      </section>

      <section id="comprobantes" className="card">
        <h2 className="font-bold mb-3">Pagos realizados</h2>
        <ResponsiveTable labels={['Referencia', 'Importe', 'Estado', 'Fecha', '']} className="w-full">
          <thead><tr><th>Referencia</th><th>Importe</th><th>Estado</th><th>Fecha</th><th></th></tr></thead>
          <tbody>
            {pagos.length === 0 && <tr><td colSpan="5" className="text-muted">Aún no hay pagos registrados.</td></tr>}
            {pagos.map(p => <tr key={p.id}><td>{p.referencia?.slice(0, 8) || '—'}</td><td>{formatMoney(p.monto)}</td><td>{p.estado}</td><td>{formatDate(p.created_at)}</td><td><Button variant="secondary" onClick={() => comprobante(p)}>PDF</Button></td></tr>)}
          </tbody>
        </ResponsiveTable>
      </section>

      <section id="transferencias" className="card">
        <h2 className="font-bold mb-3">Transferencias</h2>
        <form onSubmit={transferir} className="grid sm:grid-cols-3 gap-2 mb-4">
          <input className="border rounded px-3 py-2" placeholder="Destinatario" value={form.destinatario} onChange={e => setForm({...form, destinatario: e.target.value})} aria-label="Destinatario" />
          <input className="border rounded px-3 py-2" type="number" placeholder="Monto" value={form.monto} onChange={e => setForm({...form, monto: e.target.value})} aria-label="Monto de transferencia" />
          <Button type="submit">Solicitar remesa</Button>
        </form>
        <ResponsiveTable labels={['Destinatario', 'Monto', 'Estado', 'Calificado']} className="w-full">
          <thead><tr><th>Destinatario</th><th>Monto</th><th>Estado</th><th>Calificado</th></tr></thead>
          <tbody>
            {transferencias.map(t => <tr key={t.id}><td>{t.destinatario}</td><td>{formatMoney(t.monto)}</td><td>{t.estado}</td><td>{t.calificado ? 'Sí' : 'No'}</td></tr>)}
          </tbody>
        </ResponsiveTable>
      </section>

      <section id="marketplaces" className="card">
        <h2 className="font-bold mb-3">Marketplaces</h2>
        <form onSubmit={publicar} className="grid sm:grid-cols-4 gap-2 mb-4">
          <select aria-label="Tipo de operación" className="border rounded px-3 py-2" value={mercado.tipo} onChange={e => setMercado({...mercado, tipo: e.target.value})}>
            <option value="oferta">Oferta</option><option value="propuesta">Propuesta</option>
          </select>
          <input className="border rounded px-3 py-2" placeholder="Descripción" value={mercado.descripcion} onChange={e => setMercado({...mercado, descripcion: e.target.value})} aria-label="Descripción de la operación" />
          <input className="border rounded px-3 py-2" placeholder="Contraparte" value={mercado.contraparte} onChange={e => setMercado({...mercado, contraparte: e.target.value})} aria-label="Contraparte" />
          <Button type="submit">Registrar</Button>
        </form>
        <ResponsiveTable labels={['Tipo', 'Descripción', 'Contraparte', 'Monto', 'Estado']} className="w-full">
          <thead><tr><th>Tipo</th><th>Descripción</th><th>Contraparte</th><th>Monto</th><th>Estado</th></tr></thead>
          <tbody>
            {transacciones.length === 0 && <tr><td colSpan="5" className="text-muted">No hay operaciones registradas.</td></tr>}
            {transacciones.map(t => <tr key={t.id}><td>{t.tipo}</td><td>{t.descripcion}</td><td>{t.contraparte || '—'}</td><td>{formatMoney(t.monto)}</td><td>{t.estado}</td></tr>)}
          </tbody>
        </ResponsiveTable>
      </section>
    </main>
  )
}
