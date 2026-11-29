import { useEffect, useState } from 'react'
import { BookOpenCheck, Check, CircleAlert, ClipboardCheck, Plus, Tags, Wallet, X } from 'lucide-react'
import { supabase } from '../lib/supabaseClient.js'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { Input, Select } from '../components/Field.jsx'
import ResponsiveTable from '../components/ResponsiveTable.jsx'
import { TableEmpty } from '../components/EmptyState.jsx'
import { useToast } from '../components/Toast.jsx'
import { formatDate, formatMoney } from '../lib/format.js'

export default function Finanzas() {
  const toast = useToast()
  const [aprobaciones, setAprobaciones] = useState([])
  const [asientos, setAsientos] = useState([])
  const [caja, setCaja] = useState([])
  const [resumen, setResumen] = useState([])
  const [centros, setCentros] = useState([])
  const [mov, setMov] = useState({ tipo: 'ingreso', monto: '', concepto: '', centro_costo_id: '' })
  const [error, setError] = useState('')
  const [confirmar, setConfirmar] = useState(null)
  const [procesando, setProcesando] = useState(false)

  const load = () => {
    supabase
      .from('v_aprobaciones_pendientes')
      .select('id, centro_costo, monto, estado, registrado_por')
      .then(({ data }) => setAprobaciones(data || []))
    supabase
      .from('v_cierre_contable')
      .select('id, operacion_id, cuenta_contable, cargo, abono, created_at')
      .then(({ data }) => setAsientos(data || []))
    supabase
      .from('caja_movimientos')
      .select('id, tipo, monto, concepto, created_at')
      .order('created_at', { ascending: false })
      .then(({ data }) => setCaja(data || []))
    supabase
      .from('v_caja_resumen')
      .select('tipo, operaciones, total')
      .then(({ data }) => setResumen(data || []))
    supabase
      .from('centros_costo')
      .select('id, codigo, nombre')
      .then(({ data }) => setCentros(data || []))
  }
  useEffect(() => {
    load()
  }, [])

  const ejecutarDecision = async (row, estado) => {
    setProcesando(true)
    const { error: updateError } = await supabase
      .from('compras')
      .update({
        estado,
        motivo_rechazo: estado === 'rechazada' ? 'Rechazado por auditoría' : null
      })
      .eq('id', row.id)
    setProcesando(false)
    if (updateError) setError('No se pudo actualizar. Verifique la segregación de funciones.')
    else {
      toast(
        estado === 'aprobada'
          ? 'Compra aprobada: egreso, asiento y movimiento generados.'
          : 'Compra rechazada correctamente.'
      )
      load()
    }
  }

  const confirmarDecision = async () => {
    if (!confirmar) return
    const decision = confirmar
    setConfirmar(null)
    setError('')
    await ejecutarDecision(decision.row, decision.estado)
  }

  const registrar = async (e) => {
    e.preventDefault()
    setError('')
    if (!mov.concepto || Number(mov.monto) <= 0) {
      setError('Concepto y monto son obligatorios.')
      return
    }
    setProcesando(true)
    const { error: insertError } = await supabase.from('caja_movimientos').insert({
      tipo: mov.tipo,
      monto: Number(mov.monto),
      concepto: mov.concepto,
      centro_costo_id: mov.centro_costo_id || null
    })
    setProcesando(false)
    if (insertError) setError('No se pudo registrar el movimiento.')
    else {
      setMov({ tipo: 'ingreso', monto: '', concepto: '', centro_costo_id: '' })
      toast('Movimiento de caja registrado.')
      load()
    }
  }

  const totalAsientos = asientos.reduce((s, a) => s + Number(a.cargo || 0) - Number(a.abono || 0), 0)

  return (
    <main className="max-w-6xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold text-ink">Operaciones financieras</h1>
      {error && (
        <p
          className="flex items-center gap-2 rounded-card border border-danger/30 bg-danger/5 p-3 text-sm text-danger"
          role="alert"
        >
          <CircleAlert aria-hidden="true" className="h-4 w-4" />
          {error}
        </p>
      )}

      {confirmar && (
        <div className="rounded-card border border-accent bg-brand-soft p-4" role="status">
          <p className="text-sm font-semibold text-accent-text">
            {confirmar.estado === 'aprobada'
              ? `Va a aprobar la compra por ${formatMoney(confirmar.row.monto)}. Se generarán egreso, asiento y movimiento.`
              : `Va a rechazar la compra por ${formatMoney(confirmar.row.monto)}.`}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button icon={confirmar.estado === 'aprobada' ? Check : X} loading={procesando} onClick={confirmarDecision}>
              {confirmar.estado === 'aprobada' ? 'Confirmar aprobación' : 'Confirmar rechazo'}
            </Button>
            <Button variant="secondary" disabled={procesando} onClick={() => setConfirmar(null)}>
              Cancelar
            </Button>
          </div>
        </div>
      )}

      <Card
        id="aprobaciones"
        title="Aprobaciones pendientes"
        subtitle="Revise y apruebe las compras registradas."
        icon={ClipboardCheck}
      >
        <div className="overflow-x-auto">
          <ResponsiveTable labels={['Concepto', 'Centro', 'Monto', 'Acciones']} className="w-full min-w-[640px]">
            <thead>
              <tr>
                <th>Concepto</th>
                <th>Centro</th>
                <th>Monto</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {aprobaciones.length === 0 && (
                <TableEmpty colSpan={4} title="Todo al día" description="No hay aprobaciones pendientes." />
              )}
              {aprobaciones.map((a) => (
                <tr key={a.id}>
                  <td>
                    <div>
                      <span className="font-semibold">Compra registrada</span>
                      <span className="block text-sm text-muted">Ref. {a.id.slice(0, 8)}</span>
                    </div>
                  </td>
                  <td>
                    <Badge tone="brand">{a.centro_costo}</Badge>
                  </td>
                  <td className="font-bold text-brand">{formatMoney(a.monto)}</td>
                  <td>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        icon={Check}
                        onClick={() => {
                          setError('')
                          setConfirmar({ row: a, estado: 'aprobada' })
                        }}
                      >
                        Aprobar
                      </Button>
                      <Button
                        variant="secondary"
                        icon={X}
                        onClick={() => {
                          setError('')
                          setConfirmar({ row: a, estado: 'rechazada' })
                        }}
                      >
                        Rechazar
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </ResponsiveTable>
        </div>
      </Card>

      <Card id="caja" title="Caja y tesorería" subtitle="Registre ingresos y egresos del periodo." icon={Wallet}>
        <form onSubmit={registrar} className="mb-4 grid gap-2 sm:grid-cols-4">
          <Select
            label="Tipo de movimiento"
            hideLabel
            value={mov.tipo}
            onChange={(e) => setMov({ ...mov, tipo: e.target.value })}
          >
            <option value="ingreso">Ingreso</option>
            <option value="egreso">Egreso</option>
          </Select>
          <Input
            label="Monto del movimiento"
            hideLabel
            type="number"
            placeholder="Monto"
            value={mov.monto}
            onChange={(e) => setMov({ ...mov, monto: e.target.value })}
          />
          <Input
            label="Concepto del movimiento"
            hideLabel
            placeholder="Concepto"
            value={mov.concepto}
            onChange={(e) => setMov({ ...mov, concepto: e.target.value })}
          />
          <Button type="submit" icon={Plus} loading={procesando}>
            Registrar
          </Button>
        </form>
        <div className="mb-4 grid gap-3 sm:grid-cols-3">
          {resumen.map((r) => (
            <Card key={r.tipo}>
              <p className="text-sm text-muted">{r.tipo}</p>
              <p className="font-bold">{formatMoney(r.total)}</p>
              <p className="text-sm text-muted">{r.operaciones} operaciones</p>
            </Card>
          ))}
        </div>
        <ResponsiveTable labels={['Tipo', 'Concepto', 'Monto', 'Fecha']} className="w-full">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Concepto</th>
              <th>Monto</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {caja.length === 0 && (
              <TableEmpty colSpan={4} title="Sin movimientos" description="Registre el primer movimiento de caja." />
            )}
            {caja.map((c) => (
              <tr key={c.id}>
                <td>
                  <Badge tone={c.tipo === 'ingreso' ? 'success' : 'warning'}>{c.tipo}</Badge>
                </td>
                <td>{c.concepto}</td>
                <td>{formatMoney(c.monto)}</td>
                <td>{formatDate(c.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </ResponsiveTable>
      </Card>

      <Card
        id="asientos"
        title="Asientos y cierre contable"
        subtitle={`Saldo de asientos: ${formatMoney(totalAsientos)}. Meta de cierre: 5 días hábiles.`}
        icon={BookOpenCheck}
      >
        <div className="overflow-x-auto">
          <ResponsiveTable labels={['Cuenta', 'Operación', 'Cargo', 'Abono', 'Fecha']} className="w-full min-w-[640px]">
            <thead>
              <tr>
                <th>Cuenta</th>
                <th>Operación</th>
                <th>Cargo</th>
                <th>Abono</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {asientos.length === 0 && (
                <TableEmpty
                  colSpan={5}
                  title="Sin asientos"
                  description="Los asientos se generan al aprobar compras."
                />
              )}
              {asientos.map((a) => (
                <tr key={a.id}>
                  <td>{a.cuenta_contable}</td>
                  <td>{a.operacion_id.slice(0, 8)}</td>
                  <td>{formatMoney(a.cargo)}</td>
                  <td>{formatMoney(a.abono)}</td>
                  <td>{formatDate(a.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </ResponsiveTable>
        </div>
      </Card>

      <Card id="centros" title="Centros de costo" subtitle="Catálogo disponible para imputaciones." icon={Tags}>
        <div className="flex flex-wrap gap-2">
          {centros.map((c) => (
            <Badge key={c.id} tone="brand" icon={Tags}>
              {c.codigo} · {c.nombre}
            </Badge>
          ))}
        </div>
      </Card>
    </main>
  )
}
