import { useEffect, useState } from 'react'
import {
  CheckCircle2,
  CircleAlert,
  ClipboardCheck,
  FileCheck2,
  FileDown,
  FileUp,
  History,
  Paperclip,
  Users
} from 'lucide-react'
import { supabase } from '../lib/supabaseClient.js'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { Input } from '../components/Field.jsx'
import ResponsiveTable from '../components/ResponsiveTable.jsx'
import { TableEmpty } from '../components/EmptyState.jsx'
import { CardSkeleton, TableSkeleton } from '../components/Skeleton.jsx'
import { useToast } from '../components/Toast.jsx'
import { formatDate, formatMoney } from '../lib/format.js'

export default function IntranetDashboard() {
  const toast = useToast()
  const [docs, setDocs] = useState([])
  const [users, setUsers] = useState(0)
  const [pending, setPending] = useState(0)
  const [personal, setPersonal] = useState([])
  const [bitacora, setBitacora] = useState([])
  const [file, setFile] = useState(null)
  const [tipo, setTipo] = useState('Manual interno')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(true)
  const [subiendo, setSubiendo] = useState(false)

  const load = () => {
    Promise.all([
      supabase
        .from('documentos')
        .select('id, tipo, version, vigente, created_at')
        .order('created_at', { ascending: false })
        .limit(10)
        .then(({ data }) => setDocs(data || [])),
      supabase
        .from('usuarios')
        .select('id', { count: 'exact', head: true })
        .then(({ count }) => setUsers(count || 0)),
      supabase
        .from('compras')
        .select('id', { count: 'exact', head: true })
        .in('estado', ['registrada', 'pendiente'])
        .then(({ count }) => setPending(count || 0)),
      supabase
        .from('personal')
        .select('id, documento, nombre, contrato, remuneracion, activo')
        .order('nombre')
        .then(({ data }) => setPersonal(data || [])),
      supabase
        .from('bitacora')
        .select('id, accion, entorno, resultado, fecha')
        .order('fecha', { ascending: false })
        .limit(8)
        .then(({ data }) => setBitacora(data || []))
    ]).finally(() => setCargando(false))
  }
  useEffect(() => {
    load()
  }, [])

  const upload = async (e) => {
    e.preventDefault()
    setError('')
    if (!file) {
      setError('Seleccione un archivo.')
      return
    }
    setSubiendo(true)
    const path = `${Date.now()}-${file.name}`
    const { error: upError } = await supabase.storage.from('documentos').upload(path, file)
    if (upError) {
      setError('No se pudo subir el archivo.')
      setSubiendo(false)
      return
    }
    const { error: dbError } = await supabase.from('documentos').insert({ tipo, version: 1, vigente: true, url: path })
    setSubiendo(false)
    if (dbError) {
      setError('El archivo se subió pero no se registró.')
      return
    }
    setFile(null)
    toast('Documento cargado y versionado correctamente.')
    load()
  }

  const boleta = async (row) => {
    const { jsPDF } = await import('jspdf')
    const pdf = new jsPDF()
    pdf.setFontSize(16)
    pdf.text('TEC DATA S.A.C. - Boleta de pago', 20, 25)
    pdf.setFontSize(11)
    pdf.text(`Personal: ${row.nombre}`, 20, 45)
    pdf.text(`Documento: ${row.documento}`, 20, 55)
    pdf.text(`Contrato: ${row.contrato || '-'}`, 20, 65)
    pdf.text(`Remuneracion: ${formatMoney(row.remuneracion)}`, 20, 75)
    pdf.text(`Generada: ${formatDate(new Date().toISOString())}`, 20, 85)
    pdf.save(`boleta-${row.documento}.pdf`)
  }

  return (
    <main className="max-w-6xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold text-ink">Panel de intranet</h1>
      <div className="grid gap-3 sm:grid-cols-3">
        {cargando ? (
          [0, 1, 2].map((i) => <CardSkeleton key={i} />)
        ) : (
          <>
            <Card icon={Users}>
              <p className="text-xs text-muted">Usuarios</p>
              <p className="text-2xl font-bold">{users}</p>
            </Card>
            <Card icon={FileCheck2}>
              <p className="text-xs text-muted">Manuales vigentes</p>
              <p className="text-2xl font-bold">{docs.filter((d) => d.vigente).length}</p>
            </Card>
            <Card icon={ClipboardCheck}>
              <p className="text-xs text-muted">Aprobaciones pendientes</p>
              <p className="text-2xl font-bold">{pending}</p>
            </Card>
          </>
        )}
      </div>

      <Card
        id="documentos"
        title="Gestor documental"
        subtitle="Cargue una nueva versión de un manual o documento vigente."
        icon={FileUp}
      >
        <form
          onSubmit={upload}
          role="group"
          aria-label="Cargar documento"
          className="mb-4 flex flex-wrap items-end gap-2 rounded-control bg-surface p-3"
        >
          <label className="min-w-48 flex-1 text-xs font-semibold text-muted">
            Archivo a cargar
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="sr-only"
              aria-label="Archivo a cargar"
            />
            <span className="mt-1 flex min-h-11 items-center gap-2 rounded-control border border-line bg-white px-3 text-sm text-muted">
              <Paperclip aria-hidden="true" className="h-4 w-4 shrink-0 text-brand" />
              <span className="truncate">{file?.name || 'Seleccionar archivo'}</span>
            </span>
          </label>
          <Input
            label="Tipo de documento"
            hideLabel
            placeholder="Tipo de documento"
            className="min-w-44 flex-1"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          />
          <Button type="submit" icon={FileUp} loading={subiendo}>
            Cargar versión 1
          </Button>
        </form>
        {error && (
          <p className="mb-2 flex items-center gap-2 text-sm text-danger" role="alert">
            <CircleAlert aria-hidden="true" className="h-4 w-4" />
            {error}
          </p>
        )}
        {cargando ? (
          <TableSkeleton rows={4} />
        ) : (
          <div className="overflow-x-auto">
            <ResponsiveTable labels={['Tipo', 'Versión', 'Vigente', 'Fecha']} className="w-full min-w-[560px]">
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Versión</th>
                  <th>Vigente</th>
                  <th>Fecha</th>
                </tr>
              </thead>
              <tbody>
                {docs.length === 0 && (
                  <TableEmpty
                    colSpan={4}
                    title="Sin documentos"
                    description="Cargue el primer documento para comenzar."
                  />
                )}
                {docs.map((d) => (
                  <tr key={d.id}>
                    <td>{d.tipo}</td>
                    <td>v{d.version}</td>
                    <td>
                      <Badge tone={d.vigente ? 'success' : 'neutral'}>{d.vigente ? 'Vigente' : 'Historial'}</Badge>
                    </td>
                    <td>{formatDate(d.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </ResponsiveTable>
          </div>
        )}
      </Card>

      <Card id="personal" title="Personal y boletas" subtitle="Descargue boletas de pago en PDF." icon={Users}>
        {cargando ? (
          <TableSkeleton rows={3} />
        ) : (
          <div className="overflow-x-auto">
            <ResponsiveTable
              labels={['Nombre', 'Documento', 'Remuneración', 'Acción']}
              className="w-full min-w-[640px]"
            >
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Documento</th>
                  <th>Remuneración</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {personal.length === 0 && (
                  <TableEmpty colSpan={4} title="Sin personal" description="No hay registros de personal." />
                )}
                {personal.map((p) => (
                  <tr key={p.id}>
                    <td>{p.nombre}</td>
                    <td>{p.documento}</td>
                    <td>{formatMoney(p.remuneracion)}</td>
                    <td>
                      <Button variant="secondary" icon={FileDown} onClick={() => boleta(p)}>
                        Generar PDF
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </ResponsiveTable>
          </div>
        )}
      </Card>

      <Card
        id="bitacora"
        title="Bitácora de acciones"
        subtitle="Registro de operaciones sensibles del sistema."
        icon={History}
      >
        {cargando ? (
          <TableSkeleton rows={4} />
        ) : (
          <ResponsiveTable labels={['Acción', 'Entorno', 'Resultado', 'Fecha']} className="w-full">
            <thead>
              <tr>
                <th>Acción</th>
                <th>Entorno</th>
                <th>Resultado</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {bitacora.length === 0 && (
                <TableEmpty colSpan={4} title="Sin movimientos" description="Todavía no hay acciones registradas." />
              )}
              {bitacora.map((b) => (
                <tr key={b.id}>
                  <td>{b.accion}</td>
                  <td>
                    <Badge tone={b.entorno === 'extranet' ? 'accent' : 'neutral'}>{b.entorno}</Badge>
                  </td>
                  <td>
                    <Badge tone="success" icon={CheckCircle2}>
                      {b.resultado}
                    </Badge>
                  </td>
                  <td>{formatDate(b.fecha)}</td>
                </tr>
              ))}
            </tbody>
          </ResponsiveTable>
        )}
      </Card>
    </main>
  )
}
