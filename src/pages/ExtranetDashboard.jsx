import { useEffect, useState } from 'react'
import {
  BriefcaseBusiness,
  CircleAlert,
  Clock3,
  Coins,
  FileDown,
  FileText,
  Gauge,
  Layers,
  PieChart,
  Search,
  TrendingUp,
  Users,
  Wallet
} from 'lucide-react'
import { supabase } from '../lib/supabaseClient.js'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { Input } from '../components/Field.jsx'
import ResponsiveTable from '../components/ResponsiveTable.jsx'
import EmptyState, { TableEmpty } from '../components/EmptyState.jsx'
import { CardSkeleton, TableSkeleton } from '../components/Skeleton.jsx'
import { formatDate, formatMoney } from '../lib/format.js'

export default function ExtranetDashboard({ session }) {
  const [facturas, setFacturas] = useState([])
  const [cuentas, setCuentas] = useState([])
  const [carteras, setCarteras] = useState([])
  const [aportes, setAportes] = useState([])
  const [suscripciones, setSuscripciones] = useState([])
  const [error, setError] = useState('')
  const [filtro, setFiltro] = useState('')
  const [cargando, setCargando] = useState(true)

  const composicionTexto = (valor) => {
    let obj = valor
    if (typeof valor === 'string') {
      try {
        obj = JSON.parse(valor)
      } catch {
        return 'Sin detalle'
      }
    }
    if (!obj || typeof obj !== 'object') return 'Sin detalle'
    return Object.entries(obj)
      .map(([k, v]) => `${k}: ${v} %`)
      .join(' · ')
  }

  useEffect(() => {
    if (!session?.user?.id) return
    const q = (tabla, cols, orderBy = 'id') => {
      let query = supabase.from(tabla).select(cols)
      if (orderBy) query = query.order(orderBy, { ascending: false })
      return query.limit(20).then(({ data, error: queryError }) => {
        if (queryError) setError('No fue posible cargar información del titular.')
        return data || []
      })
    }
    Promise.all([
      q('v_facturas_cliente', 'id, estado, monto, emitida_at, cliente'),
      q('v_cuentas_cliente', 'id, concepto, estado, monto, cliente'),
      q('v_cartera_cliente', 'id, composicion, riesgo, rentabilidad, nombre'),
      q('v_saldo_aportante', 'junta_id, total_aportado, saldo_actual', null),
      q('v_instrumentos_suscritos', 'id, monto, saldo, tipo, emision, vencimiento')
    ])
      .then(([f, c, car, ap, su]) => {
        setFacturas(f)
        setCuentas(c)
        setCarteras(car)
        setAportes(ap)
        setSuscripciones(su)
      })
      .finally(() => setCargando(false))
  }, [session])

  const descargar = async (f) => {
    if (f.pdf_url) {
      window.open(f.pdf_url, '_blank', 'noopener')
      return
    }
    const { jsPDF } = await import('jspdf')
    const pdf = new jsPDF()
    pdf.setFontSize(15)
    pdf.text('TEC DATA S.A.C. - Factura', 20, 25)
    pdf.setFontSize(11)
    pdf.text(`Factura: ${f.id}`, 20, 42)
    pdf.text(`Cliente: ${f.cliente || session.user.email}`, 20, 52)
    pdf.text(`Importe: ${formatMoney(f.monto)}`, 20, 62)
    pdf.text(`Estado: ${f.estado}`, 20, 72)
    pdf.text(`Fecha: ${formatDate(f.emitida_at)}`, 20, 82)
    pdf.save(`factura-${f.id}.pdf`)
  }

  const visibles = facturas.filter((f) => `${f.estado} ${f.monto}`.toLowerCase().includes(filtro.toLowerCase()))
  const cartera = carteras[0]

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold text-ink">Panel del titular</h1>
      {error && (
        <p
          className="flex items-center gap-2 rounded-card border border-danger/30 bg-danger/5 p-3 text-sm text-danger"
          role="alert"
        >
          <CircleAlert aria-hidden="true" className="h-4 w-4 shrink-0" />
          {error}
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        {cargando ? (
          [0, 1, 2].map((i) => <CardSkeleton key={i} />)
        ) : (
          <>
            <Card icon={FileText}>
              <p className="text-xs text-muted">Facturas</p>
              <p className="text-2xl font-bold">{facturas.length}</p>
            </Card>
            <Card icon={Clock3}>
              <p className="text-xs text-muted">Pendientes</p>
              <p className="text-2xl font-bold">{facturas.filter((f) => f.estado !== 'pagada').length}</p>
            </Card>
            <Card icon={Coins}>
              <p className="text-xs text-muted">Total emitido</p>
              <p className="text-xl font-bold">{formatMoney(facturas.reduce((s, f) => s + Number(f.monto || 0), 0))}</p>
            </Card>
          </>
        )}
      </div>

      <Card
        id="documentos"
        title="Mis documentos y facturas"
        subtitle="Descargue sus comprobantes en PDF."
        icon={FileText}
      >
        <Input
          label="Filtrar facturas"
          hideLabel
          icon={Search}
          placeholder="Filtrar por estado o importe"
          className="mb-3 sm:max-w-64"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        />
        {cargando ? (
          <TableSkeleton rows={4} />
        ) : (
          <div className="overflow-x-auto">
            <ResponsiveTable labels={['Cliente', 'Estado', 'Importe', 'Fecha', 'PDF']} className="w-full min-w-[600px]">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Estado</th>
                  <th>Importe</th>
                  <th>Fecha</th>
                  <th>PDF</th>
                </tr>
              </thead>
              <tbody>
                {visibles.length === 0 && (
                  <TableEmpty
                    colSpan={5}
                    title="Sin facturas"
                    description="No hay facturas registradas para su cuenta."
                  />
                )}
                {visibles.map((f) => (
                  <tr key={f.id}>
                    <td>{f.cliente || '—'}</td>
                    <td>
                      <Badge tone={f.estado === 'pagada' ? 'success' : 'warning'}>{f.estado}</Badge>
                    </td>
                    <td>{formatMoney(f.monto)}</td>
                    <td>{formatDate(f.emitida_at)}</td>
                    <td>
                      <Button variant="secondary" icon={FileDown} onClick={() => descargar(f)}>
                        Descargar
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </ResponsiveTable>
          </div>
        )}
      </Card>

      <Card id="cuentas" title="Presupuestos y cuentas" subtitle="Detalle de conceptos aprobados." icon={Wallet}>
        {cargando ? (
          <TableSkeleton rows={3} />
        ) : (
          <ResponsiveTable labels={['Concepto', 'Estado', 'Monto']} className="w-full">
            <thead>
              <tr>
                <th>Concepto</th>
                <th>Estado</th>
                <th>Monto</th>
              </tr>
            </thead>
            <tbody>
              {cuentas.length === 0 && (
                <TableEmpty colSpan={3} title="Sin cuentas" description="No hay cuentas registradas." />
              )}
              {cuentas.map((c) => (
                <tr key={c.id}>
                  <td>{c.concepto}</td>
                  <td>
                    <Badge tone="brand">{c.estado}</Badge>
                  </td>
                  <td>{formatMoney(c.monto)}</td>
                </tr>
              ))}
            </tbody>
          </ResponsiveTable>
        )}
      </Card>

      <Card
        id="portafolio"
        title="Mi portafolio"
        subtitle="Indicadores de riesgo y rentabilidad."
        icon={BriefcaseBusiness}
      >
        {cargando && <CardSkeleton rows={4} />}
        {!cargando && !cartera && (
          <EmptyState title="Sin cartera" description="No hay cartera registrada para su perfil." />
        )}
        {!cargando && cartera && (
          <div className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-3">
              <Card icon={Gauge}>
                <p className="text-xs text-muted">Riesgo</p>
                <p className="text-xl font-bold">{Number(cartera.riesgo).toFixed(2)} %</p>
              </Card>
              <Card icon={TrendingUp}>
                <p className="text-xs text-muted">Rentabilidad</p>
                <p className="text-xl font-bold">{Number(cartera.rentabilidad).toFixed(2)} %</p>
              </Card>
              <Card icon={PieChart}>
                <p className="text-xs text-muted">Composición</p>
                <p className="text-sm">{composicionTexto(cartera.composicion)}</p>
              </Card>
            </div>
            <div>
              <div className="h-2 overflow-hidden rounded bg-surface">
                <div
                  className="h-full rounded bg-brand"
                  style={{ width: `${Math.min(Number(cartera.rentabilidad) || 0, 100)}%` }}
                />
              </div>
              <p className="mt-1 text-xs text-muted">Rentabilidad graficada sobre una escala de 0 a 100 %.</p>
            </div>
          </div>
        )}
      </Card>

      <Card id="juntas" title="Juntas y aportes" subtitle="Aportes registrados y saldo disponible." icon={Users}>
        {cargando ? (
          <TableSkeleton rows={3} />
        ) : (
          <ResponsiveTable labels={['Junta', 'Total aportado', 'Saldo actual']} className="w-full">
            <thead>
              <tr>
                <th>Junta</th>
                <th>Total aportado</th>
                <th>Saldo actual</th>
              </tr>
            </thead>
            <tbody>
              {aportes.length === 0 && (
                <TableEmpty colSpan={3} title="Sin aportes" description="No hay aportes registrados." />
              )}
              {aportes.map((a, i) => (
                <tr key={i}>
                  <td>Junta {a.junta_id.slice(0, 8)}</td>
                  <td>{formatMoney(a.total_aportado)}</td>
                  <td>{formatMoney(a.saldo_actual)}</td>
                </tr>
              ))}
            </tbody>
          </ResponsiveTable>
        )}
      </Card>

      <Card
        id="suscripciones"
        title="Suscripciones e instrumentos"
        subtitle="Instrumentos vigentes del titular."
        icon={Layers}
      >
        {cargando ? (
          <TableSkeleton rows={3} />
        ) : (
          <ResponsiveTable labels={['Instrumento', 'Emisión', 'Vencimiento', 'Monto', 'Saldo']} className="w-full">
            <thead>
              <tr>
                <th>Instrumento</th>
                <th>Emisión</th>
                <th>Vencimiento</th>
                <th>Monto</th>
                <th>Saldo</th>
              </tr>
            </thead>
            <tbody>
              {suscripciones.length === 0 && (
                <TableEmpty colSpan={5} title="Sin suscripciones" description="No hay suscripciones registradas." />
              )}
              {suscripciones.map((s) => (
                <tr key={s.id}>
                  <td>{s.tipo}</td>
                  <td>{formatDate(s.emision)}</td>
                  <td>{formatDate(s.vencimiento)}</td>
                  <td>{formatMoney(s.monto)}</td>
                  <td>{formatMoney(s.saldo)}</td>
                </tr>
              ))}
            </tbody>
          </ResponsiveTable>
        )}
      </Card>
    </main>
  )
}
