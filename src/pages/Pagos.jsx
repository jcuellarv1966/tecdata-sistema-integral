import { useEffect, useState } from 'react'
import {
  ArrowLeftRight,
  CheckCircle2,
  CircleAlert,
  CreditCard,
  FileDown,
  Plus,
  ReceiptText,
  Send,
  Store
} from 'lucide-react'
import { supabase } from '../lib/supabaseClient.js'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { Input, Select } from '../components/Field.jsx'
import ResponsiveTable from '../components/ResponsiveTable.jsx'
import { TableEmpty } from '../components/EmptyState.jsx'
import { useToast } from '../components/Toast.jsx'
import { formatDate, formatMoney } from '../lib/format.js'

const vacio = { destinatario: '', monto: '', descripcion: '' }

export default function Pagos({ session }) {
  const toast = useToast()
  const [facturas, setFacturas] = useState([])
  const [pagos, setPagos] = useState([])
  const [transferencias, setTransferencias] = useState([])
  const [transacciones, setTransacciones] = useState([])
  const [perfil, setPerfil] = useState(null)
  const [form, setForm] = useState(vacio)
  const [mercado, setMercado] = useState({ tipo: 'oferta', descripcion: '', contraparte: '', monto: '' })
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [confirmar, setConfirmar] = useState(null)
  const [procesando, setProcesando] = useState(false)

  const load = () => {
    if (!session?.user?.id) return
    supabase
      .from('v_facturas_cliente')
      .select('id, estado, monto, emitida_at, cliente')
      .order('emitida_at', { ascending: false })
      .then(({ data }) => setFacturas(data || []))
    supabase
      .from('v_mis_pagos')
      .select('id, factura_id, monto, medio, estado, referencia, created_at')
      .order('created_at', { ascending: false })
      .then(({ data }) => setPagos(data || []))
    supabase
      .from('v_mis_transferencias')
      .select('id, destinatario, monto, estado, calificado, referencia, created_at')
      .then(({ data }) => setTransferencias(data || []))
    supabase
      .from('v_mis_transacciones')
      .select('id, tipo, descripcion, contraparte, monto, estado, created_at')
      .then(({ data }) => setTransacciones(data || []))
    supabase
      .from('clientes')
      .select('nombre, perfil_riesgo, activo')
      .eq('id', session.user.id)
      .maybeSingle()
      .then(({ data }) => setPerfil(data))
  }
  useEffect(() => {
    load()
  }, [session])

  const ejecutarPago = async (f) => {
    setProcesando(true)
    const { data: pago, error: e1 } = await supabase
      .from('pagos')
      .insert({
        factura_id: f.id,
        cliente_id: session.user.id,
        monto: f.monto,
        medio: 'tarjeta',
        estado: 'pendiente'
      })
      .select('id')
      .single()
    if (e1) {
      setError('No se pudo iniciar el pago.')
      setProcesando(false)
      return
    }
    const { error: e2 } = await supabase.functions.invoke('payment-webhook', {
      body: { event_id: crypto.randomUUID(), pago_id: pago.id, estado: 'pagado' }
    })
    setProcesando(false)
    if (e2) {
      setError('El pago se registró pero no se confirmó.')
      return
    }
    setNotice('Pago confirmado y factura actualizada.')
    toast('Pago confirmado y factura actualizada.')
    load()
  }

  const ejecutarRemesa = async (datos) => {
    setProcesando(true)
    const { error: insertError } = await supabase.from('transferencias').insert({
      cliente_id: session.user.id,
      destinatario: datos.destinatario,
      monto: Number(datos.monto),
      calificado: true,
      estado: 'pendiente',
      referencia: crypto.randomUUID()
    })
    setProcesando(false)
    if (insertError) {
      setError('No se pudo registrar la transferencia.')
      return
    }
    setForm(vacio)
    setNotice('Transferencia registrada y en seguimiento.')
    toast('Transferencia registrada y en seguimiento.')
    load()
  }

  const confirmarAccion = async () => {
    if (!confirmar) return
    const accion = confirmar
    setConfirmar(null)
    setError('')
    setNotice('')
    if (accion.tipo === 'pago') await ejecutarPago(accion.factura)
    else await ejecutarRemesa(accion.datos)
  }

  const comprobante = async (p) => {
    const { jsPDF } = await import('jspdf')
    const pdf = new jsPDF()
    pdf.setFontSize(15)
    pdf.text('TEC DATA S.A.C. - Comprobante de pago', 20, 25)
    pdf.setFontSize(11)
    pdf.text(`Pago: ${p.id}`, 20, 45)
    pdf.text(`Factura: ${p.factura_id}`, 20, 55)
    pdf.text(`Importe: ${formatMoney(p.monto)}`, 20, 65)
    pdf.text(`Medio: ${p.medio} · Referencia: ${p.referencia || '-'}`, 20, 75)
    pdf.save(`comprobante-${p.id}.pdf`)
  }

  const transferir = (e) => {
    e.preventDefault()
    setError('')
    if (!perfil?.activo || !perfil?.perfil_riesgo) {
      setError('Su perfil no está calificado para transferencias.')
      return
    }
    if (!form.destinatario || Number(form.monto) <= 0) {
      setError('Destinatario y monto son obligatorios.')
      return
    }
    setConfirmar({ tipo: 'remesa', datos: { ...form } })
  }

  const publicar = async (e) => {
    e.preventDefault()
    setError('')
    if (!mercado.descripcion || Number(mercado.monto) <= 0) {
      setError('Descripción y monto son obligatorios.')
      return
    }
    setProcesando(true)
    const { error: insertError } = await supabase.from('market_transacciones').insert({
      cliente_id: session.user.id,
      tipo: mercado.tipo,
      descripcion: mercado.descripcion,
      contraparte: mercado.contraparte,
      monto: Number(mercado.monto),
      estado: 'registrada'
    })
    setProcesando(false)
    if (insertError) setError('No se pudo registrar la operación.')
    else {
      setMercado({ tipo: 'oferta', descripcion: '', contraparte: '', monto: '' })
      setNotice('Operación de marketplace registrada.')
      toast('Operación de marketplace registrada.')
      load()
    }
  }

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold text-ink">Pagos y servicios</h1>
      {error && (
        <p
          className="flex items-center gap-2 rounded-card border border-danger/30 bg-danger/5 p-3 text-sm text-danger"
          role="alert"
        >
          <CircleAlert aria-hidden="true" className="h-4 w-4" />
          {error}
        </p>
      )}
      {notice && (
        <p className="flex items-center gap-2 text-sm text-brand">
          <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
          {notice}
        </p>
      )}

      {confirmar && (
        <div className="rounded-card border border-accent bg-brand-soft p-4" role="status">
          <p className="text-sm font-semibold text-accent-text">
            {confirmar.tipo === 'pago'
              ? `Va a pagar ${formatMoney(confirmar.factura.monto)}. Esta acción es irreversible.`
              : `Va a enviar ${formatMoney(confirmar.datos.monto)} a ${confirmar.datos.destinatario}.`}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button icon={CheckCircle2} loading={procesando} onClick={confirmarAccion}>
              {confirmar.tipo === 'pago' ? 'Confirmar pago' : 'Confirmar remesa'}
            </Button>
            <Button variant="secondary" disabled={procesando} onClick={() => setConfirmar(null)}>
              Cancelar
            </Button>
          </div>
        </div>
      )}

      <Card
        id="facturas"
        title="Facturas pendientes"
        subtitle="Seleccione una factura para pagarla en línea."
        icon={ReceiptText}
      >
        <div className="overflow-x-auto">
          <ResponsiveTable labels={['Cliente', 'Importe', 'Estado', 'Acción']} className="w-full min-w-[600px]">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Importe</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {facturas.filter((f) => f.estado !== 'pagada').length === 0 && (
                <TableEmpty
                  colSpan={4}
                  title="Sin facturas pendientes"
                  description="Todas sus facturas están al día."
                />
              )}
              {facturas
                .filter((f) => f.estado !== 'pagada')
                .map((f) => (
                  <tr key={f.id}>
                    <td>{f.cliente || '—'}</td>
                    <td>{formatMoney(f.monto)}</td>
                    <td>
                      <Badge tone="warning">{f.estado}</Badge>
                    </td>
                    <td>
                      <Button
                        icon={CreditCard}
                        onClick={() => {
                          setError('')
                          setNotice('')
                          setConfirmar({ tipo: 'pago', factura: f })
                        }}
                      >
                        Pagar
                      </Button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </ResponsiveTable>
        </div>
      </Card>

      <Card id="comprobantes" title="Pagos realizados" subtitle="Descargue sus comprobantes en PDF." icon={FileDown}>
        <ResponsiveTable labels={['Referencia', 'Importe', 'Estado', 'Fecha', 'Acción']} className="w-full">
          <thead>
            <tr>
              <th>Referencia</th>
              <th>Importe</th>
              <th>Estado</th>
              <th>Fecha</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {pagos.length === 0 && (
              <TableEmpty colSpan={5} title="Sin pagos" description="Aún no hay pagos registrados." />
            )}
            {pagos.map((p) => (
              <tr key={p.id}>
                <td>{p.referencia?.slice(0, 8) || '—'}</td>
                <td>{formatMoney(p.monto)}</td>
                <td>
                  <Badge tone="success">{p.estado}</Badge>
                </td>
                <td>{formatDate(p.created_at)}</td>
                <td>
                  <Button variant="secondary" icon={FileDown} onClick={() => comprobante(p)}>
                    PDF
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </ResponsiveTable>
      </Card>

      <Card
        id="transferencias"
        title="Transferencias"
        subtitle="Solicite una remesa a un destinatario."
        icon={ArrowLeftRight}
      >
        <form onSubmit={transferir} className="mb-4 grid gap-2 sm:grid-cols-3">
          <Input
            label="Destinatario"
            hideLabel
            placeholder="Destinatario"
            value={form.destinatario}
            onChange={(e) => setForm({ ...form, destinatario: e.target.value })}
          />
          <Input
            label="Monto de transferencia"
            hideLabel
            type="number"
            placeholder="Monto"
            value={form.monto}
            onChange={(e) => setForm({ ...form, monto: e.target.value })}
          />
          <Button type="submit" icon={Send} loading={procesando}>
            Solicitar remesa
          </Button>
        </form>
        <ResponsiveTable labels={['Destinatario', 'Monto', 'Estado', 'Calificado']} className="w-full">
          <thead>
            <tr>
              <th>Destinatario</th>
              <th>Monto</th>
              <th>Estado</th>
              <th>Calificado</th>
            </tr>
          </thead>
          <tbody>
            {transferencias.map((t) => (
              <tr key={t.id}>
                <td>{t.destinatario}</td>
                <td>{formatMoney(t.monto)}</td>
                <td>
                  <Badge tone="brand">{t.estado}</Badge>
                </td>
                <td>{t.calificado ? 'Sí' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </ResponsiveTable>
      </Card>

      <Card id="marketplaces" title="Marketplaces" subtitle="Registre ofertas y propuestas del titular." icon={Store}>
        <form onSubmit={publicar} className="mb-4 grid gap-2 sm:grid-cols-4">
          <Select
            label="Tipo de operación"
            hideLabel
            value={mercado.tipo}
            onChange={(e) => setMercado({ ...mercado, tipo: e.target.value })}
          >
            <option value="oferta">Oferta</option>
            <option value="propuesta">Propuesta</option>
          </Select>
          <Input
            label="Descripción de la operación"
            hideLabel
            placeholder="Descripción"
            value={mercado.descripcion}
            onChange={(e) => setMercado({ ...mercado, descripcion: e.target.value })}
          />
          <Input
            label="Contraparte"
            hideLabel
            placeholder="Contraparte"
            value={mercado.contraparte}
            onChange={(e) => setMercado({ ...mercado, contraparte: e.target.value })}
          />
          <Button type="submit" icon={Plus} loading={procesando}>
            Registrar
          </Button>
        </form>
        <ResponsiveTable labels={['Tipo', 'Descripción', 'Contraparte', 'Monto', 'Estado']} className="w-full">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Descripción</th>
              <th>Contraparte</th>
              <th>Monto</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {transacciones.length === 0 && (
              <TableEmpty colSpan={5} title="Sin operaciones" description="No hay operaciones registradas." />
            )}
            {transacciones.map((t) => (
              <tr key={t.id}>
                <td>{t.tipo}</td>
                <td>{t.descripcion}</td>
                <td>{t.contraparte || '—'}</td>
                <td>{formatMoney(t.monto)}</td>
                <td>
                  <Badge tone="neutral">{t.estado}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </ResponsiveTable>
      </Card>
    </main>
  )
}
