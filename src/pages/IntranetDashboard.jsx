import ResponsiveTable from '../components/ResponsiveTable.jsx'
import { useEffect, useState } from 'react'
import { jsPDF } from 'jspdf'
import { supabase } from '../lib/supabaseClient.js'
import Card from '../components/Card.jsx'
import Button from '../components/Button.jsx'
import Badge from '../components/Badge.jsx'
import { formatDate, formatMoney } from '../lib/format.js'

export default function IntranetDashboard() {
  const [docs, setDocs] = useState([])
  const [users, setUsers] = useState(0)
  const [pending, setPending] = useState(0)
  const [personal, setPersonal] = useState([])
  const [bitacora, setBitacora] = useState([])
  const [file, setFile] = useState(null)
  const [tipo, setTipo] = useState('Manual interno')
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  const load = () => {
    supabase.from('documentos').select('id, tipo, version, vigente, created_at').order('created_at', { ascending: false }).limit(10)
      .then(({ data }) => setDocs(data || []))
    supabase.from('usuarios').select('id', { count: 'exact', head: true }).then(({ count }) => setUsers(count || 0))
    supabase.from('compras').select('id', { count: 'exact', head: true }).in('estado', ['registrada', 'pendiente']).then(({ count }) => setPending(count || 0))
    supabase.from('personal').select('id, documento, nombre, contrato, remuneracion, activo').order('nombre').then(({ data }) => setPersonal(data || []))
    supabase.from('bitacora').select('id, accion, entorno, resultado, fecha').order('fecha', { ascending: false }).limit(8).then(({ data }) => setBitacora(data || []))
  }
  useEffect(() => { load() }, [])

  const upload = async (e) => {
    e.preventDefault(); setError(''); setNotice('')
    if (!file) { setError('Seleccione un archivo.'); return }
    const path = `${Date.now()}-${file.name}`
    const { error: upError } = await supabase.storage.from('documentos').upload(path, file)
    if (upError) { setError('No se pudo subir el archivo.'); return }
    const { error: dbError } = await supabase.from('documentos').insert({
      tipo, version: 1, vigente: true, url: path,
    })
    if (dbError) { setError('El archivo se subió pero no se registró.'); return }
    setFile(null); setNotice('Documento cargado y versionado.'); load()
  }

  const boleta = (row) => {
    const pdf = new jsPDF()
    pdf.setFontSize(16); pdf.text('TEC DATA S.A.C. - Boleta de pago', 20, 25)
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
      <h1 className="text-2xl font-bold">Panel de intranet</h1>
      <div className="grid sm:grid-cols-3 gap-3">
        <div id="usuarios" className="card"><p className="text-xs text-muted">Usuarios</p><p className="text-2xl font-bold">{users}</p></div>
        <div className="card"><p className="text-xs text-muted">Manuales vigentes</p><p className="text-2xl font-bold">{docs.filter(d => d.vigente).length}</p></div>
        <div className="card"><p className="text-xs text-muted">Aprobaciones pendientes</p><p className="text-2xl font-bold">{pending}</p></div>
      </div>

      <section id="documentos" className="card">
        <h2 className="font-bold mb-3">Gestor documental</h2>
        <form onSubmit={upload} className="flex flex-wrap gap-2 mb-4">
          <input type="file" onChange={e => setFile(e.target.files[0])} className="text-sm" aria-label="Archivo a cargar" />
          <input className="border rounded px-3 py-2" value={tipo} onChange={e => setTipo(e.target.value)} placeholder="Tipo de documento" aria-label="Tipo de documento" />
          <Button type="submit">Cargar versión 1</Button>
        </form>
        {error && <p className="text-red-700 text-sm" role="alert">{error}</p>}
        {notice && <p className="text-brand text-sm">{notice}</p>}
        <div className="overflow-x-auto">
          <ResponsiveTable labels={['Tipo', 'Versión', 'Vigente', 'Fecha']} className="w-full min-w-[560px]">
            <thead><tr><th>Tipo</th><th>Versión</th><th>Vigente</th><th>Fecha</th></tr></thead>
            <tbody>
              {docs.length === 0 && <tr><td colSpan="4" className="text-muted">Aún no hay documentos cargados.</td></tr>}
              {docs.map(d => <tr key={d.id}><td>{d.tipo}</td><td>v{d.version}</td><td>{d.vigente ? 'Sí' : 'No'}</td><td>{formatDate(d.created_at)}</td></tr>)}
            </tbody>
          </ResponsiveTable>
        </div>
      </section>

      <section id="personal" className="card">
        <h2 className="font-bold mb-3">Personal y boletas</h2>
        <div className="overflow-x-auto">
          <ResponsiveTable labels={['Nombre', 'Documento', 'Remuneración', '']} className="w-full min-w-[640px]">
            <thead><tr><th>Nombre</th><th>Documento</th><th>Remuneración</th><th></th></tr></thead>
            <tbody>
              {personal.map(p => (
                <tr key={p.id}>
                  <td>{p.nombre}</td><td>{p.documento}</td><td>{formatMoney(p.remuneracion)}</td>
                  <td><Button variant="secondary" onClick={() => boleta(p)}>Generar PDF</Button></td>
                </tr>
              ))}
            </tbody>
          </ResponsiveTable>
        </div>
      </section>

      <section id="bitacora" className="card">
        <h2 className="font-bold mb-3">Bitácora de acciones</h2>
        <ResponsiveTable labels={['Acción', 'Entorno', 'Resultado', 'Fecha']} className="w-full">
          <thead><tr><th>Acción</th><th>Entorno</th><th>Resultado</th><th>Fecha</th></tr></thead>
          <tbody>
            {bitacora.map(b => <tr key={b.id}><td>{b.accion}</td><td><Badge tone="neutral">{b.entorno}</Badge></td><td>{b.resultado}</td><td>{formatDate(b.fecha)}</td></tr>)}
          </tbody>
        </ResponsiveTable>
      </section>
    </main>
  )
}
