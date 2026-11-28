import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'

const SERVICIOS = [
  'Planes de negocios y estudios de factibilidad',
  'Corretaje de inmuebles',
  'Asesoría en inversiones financieras',
  'Gestión de cartera de inversiones',
  'Pagarés, letras de cambio y mesa de dinero',
  'Juntas de efectivo',
  'Criptomonedas',
  'Transferencias monetarias',
]

export default function PublicHome({ navigate }) {
  const [institucion, setInstitucion] = useState(null)

  useEffect(() => {
    supabase.from('institucion').select('razon_social, sede').limit(1).maybeSingle()
      .then(({ data }) => setInstitucion(data))
  }, [])

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 space-y-8">
      <section id="inicio" className="card">
        <p className="text-accent-text font-semibold text-xs tracking-widest">ALTA TECNOLOGÍA EN INVERSIONES RENTABLES</p>
        <h1 className="text-3xl font-bold mt-2">{institucion?.razon_social || 'TEC DATA S.A.C.'}</h1>
        <p className="mt-3 text-muted">Información, asesoría e intermediación para PYMES, inversionistas y empresarios.</p>
        <button onClick={() => navigate('/login')} className="btn-primary mt-5">Ingresar a los portales</button>
      </section>

      <section id="servicios">
        <h2 className="text-xl font-bold mb-3">Productos y servicios</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {SERVICIOS.map((s) => <div key={s} className="card text-sm">{s}</div>)}
        </div>
      </section>

      <section id="contacto" className="card">
        <h2 className="text-lg font-bold">Contacto</h2>
        <p className="text-sm text-muted mt-1">{institucion?.sede || 'Nuevo Chimbote, Ancash, Perú'}</p>
      </section>
    </main>
  )
}
