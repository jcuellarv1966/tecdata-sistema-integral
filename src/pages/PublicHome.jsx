import ResponsiveTable from '../components/ResponsiveTable.jsx'
import { useEffect, useState } from 'react'
import { supabase, publicSupabase } from '../lib/supabaseClient.js'
import Badge from '../components/Badge.jsx'
import Card from '../components/Card.jsx'
import Button from '../components/Button.jsx'
import { formatMoney } from '../lib/format.js'

const SERVICIOS = [
  'Planes de negocios y estudios de factibilidad',
  'Corretaje de inmuebles',
  'Asesoría en inversiones financieras',
  'Gestión de cartera de inversiones',
  'Oferta de participaciones en Fondo de Inversiones',
  'Pagarés, letras de cambio e instrumentos de mesa de dinero',
  'Organización y gestión de juntas de efectivo',
  'Líneas de crédito para capital de trabajo',
  'Oferta de criptomonedas',
  'Transferencias monetarias',
]

export default function PublicHome({ navigate }) {
  const [institucion, setInstitucion] = useState(null)
  const [inmuebles, setInmuebles] = useState([])
  const [cotizaciones, setCotizaciones] = useState([])
  const [form, setForm] = useState({ nombre: '', email: '', motivo: '', mensaje: '' })
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    publicSupabase.from('institucion').select('razon_social, sede').limit(1).maybeSingle()
      .then(({ data }) => setInstitucion(data))
    publicSupabase.from('v_ofertas_publicas').select('titulo, ubicacion, tipo, precio').limit(6)
      .then(({ data }) => setInmuebles(data || []))
    publicSupabase.from('v_cotizaciones_publicas').select('instrumento, valor, variacion, fecha').limit(6)
      .then(({ data }) => setCotizaciones(data || []))
  }, [])

  const enviar = async (e) => {
    e.preventDefault()
    setError(''); setNotice('')
    if (!form.nombre || !form.email.includes('@') || !form.mensaje) {
      setError('Complete nombre, correo válido y mensaje.'); return
    }
    setSending(true)
    const { error: dbError } = await supabase.from('contactos').insert({
      nombre: form.nombre.trim(), email: form.email.trim(),
      motivo: form.motivo || 'general', mensaje: form.mensaje.trim(),
    })
    if (dbError) { setSending(false); setError('No se pudo registrar su solicitud.'); return }
    await supabase.functions.invoke('notify-contact', { body: form }).catch(() => {})
    setSending(false)
    setNotice('Gracias. Registramos su solicitud y le contactaremos pronto.')
    setForm({ nombre: '', email: '', motivo: '', mensaje: '' })
  }

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 space-y-8">
      <section id="inicio" className="card">
        <p className="text-accent-text font-semibold text-xs tracking-widest">ALTA TECNOLOGÍA EN INVERSIONES RENTABLES</p>
        <h1 className="text-3xl font-bold mt-2">{institucion?.razon_social || 'TEC DATA S.A.C.'}</h1>
        <p className="mt-3 text-muted">Información, asesoría e intermediación para PYMES, inversionistas y empresarios.</p>
        <Button className="mt-5" onClick={() => navigate('/login')}>Ingresar a los portales</Button>
      </section>

      <section id="servicios">
        <h2 className="text-xl font-bold mb-3">Productos y servicios</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {SERVICIOS.map((s) => <Card key={s} className="text-sm">{s}</Card>)}
        </div>
      </section>

      <section id="inmuebles">
        <h2 className="text-xl font-bold mb-3">Portal inmobiliario</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          {inmuebles.length === 0 && <p className="text-muted text-sm">No hay ofertas publicadas.</p>}
          {inmuebles.map((inm, i) => (
            <Card key={i}>
              <Badge tone="brand">{inm.tipo}</Badge>
              <h3 className="font-semibold mt-2">{inm.titulo}</h3>
              <p className="text-xs text-muted">{inm.ubicacion}</p>
              <p className="text-brand font-bold mt-1">{formatMoney(inm.precio)}</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="mercado">
        <h2 className="text-xl font-bold mb-3">Información de mercado</h2>
        <Card>
          <ResponsiveTable labels={['Instrumento', 'Valor', 'Variación', 'Fecha']} className="w-full">
            <thead><tr><th>Instrumento</th><th>Valor</th><th>Variación</th><th>Fecha</th></tr></thead>
            <tbody>
              {cotizaciones.map((c, i) => (
                <tr key={i}>
                  <td>{c.instrumento}</td><td>{Number(c.valor).toFixed(2)}</td>
                  <td>{Number(c.variacion).toFixed(2)} %</td><td>{c.fecha}</td>
                </tr>
              ))}
            </tbody>
          </ResponsiveTable>
        </Card>
      </section>

      <section id="contacto" className="card">
        <h2 className="text-lg font-bold">Contacto</h2>
        <p className="text-sm text-muted mt-1">{institucion?.sede || 'Nuevo Chimbote, Ancash, Perú'}</p>
        <form onSubmit={enviar} className="grid sm:grid-cols-2 gap-3 mt-4">
          <input className="border rounded px-3 py-2" placeholder="Nombre" aria-label="Nombre" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required />
          <input className="border rounded px-3 py-2" type="email" placeholder="Correo" aria-label="Correo electrónico" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          <input className="border rounded px-3 py-2 sm:col-span-2" placeholder="Motivo" aria-label="Motivo" value={form.motivo} onChange={e => setForm({...form, motivo: e.target.value})} />
          <textarea className="border rounded px-3 py-2 sm:col-span-2" placeholder="Mensaje" aria-label="Mensaje" rows="3" value={form.mensaje} onChange={e => setForm({...form, mensaje: e.target.value})} required />
          <div className="sm:col-span-2">
            <Button type="submit" disabled={sending}>{sending ? 'Enviando…' : 'Enviar solicitud'}</Button>
            {error && <p className="text-red-700 text-sm mt-2" role="alert">{error}</p>}
            {notice && <p className="text-brand text-sm mt-2">{notice}</p>}
          </div>
        </form>
      </section>
    </main>
  )
}
