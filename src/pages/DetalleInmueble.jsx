import { ArrowLeft, Building2, CircleAlert, Mail, MapPin, Tag } from 'lucide-react'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import { formatMoney } from '../lib/format.js'

const IMG_INMUEBLE = {
  Vivienda: '/images/inmueble-1.webp',
  Comercial: '/images/inmueble-2.webp',
  Terreno: '/images/inmueble-3.webp'
}

export default function DetalleInmueble({ slug, navigate }) {
  let inmueble = null
  try {
    inmueble = JSON.parse(sessionStorage.getItem(`inmueble:${slug}`) || 'null')
  } catch {
    inmueble = null
  }

  const volver = () => {
    if (window.history.length > 1) window.history.back()
    else navigate('/')
  }

  const consultar = () => {
    navigate('/')
    setTimeout(() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }), 60)
  }

  if (!inmueble) {
    return (
      <main className="max-w-3xl mx-auto px-5 py-16 text-center space-y-4">
        <CircleAlert aria-hidden="true" className="mx-auto h-10 w-10 text-warning" />
        <h1 className="text-2xl font-bold text-ink">Oferta no disponible</h1>
        <p className="text-muted">La propiedad ya no está publicada o se abrió desde un enlace directo.</p>
        <Button icon={ArrowLeft} onClick={() => navigate('/')}>
          Volver al inicio
        </Button>
      </main>
    )
  }

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 space-y-6">
      <Button variant="secondary" icon={ArrowLeft} onClick={volver}>
        Volver
      </Button>

      <article className="overflow-hidden rounded-card border border-line bg-white shadow-sm">
        <img
          src={IMG_INMUEBLE[inmueble.tipo] || '/images/inmueble-1.webp'}
          alt={`${inmueble.tipo} en ${inmueble.ubicacion || 'Nuevo Chimbote'}`}
          width="800"
          height="480"
          loading="lazy"
          className="h-72 w-full object-cover"
        />
        <div className="space-y-5 p-6">
          <Badge tone="brand" icon={Building2}>
            {inmueble.tipo}
          </Badge>
          <h1 className="text-3xl font-bold text-ink">{inmueble.titulo}</h1>
          <p className="flex items-center gap-2 text-muted">
            <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-brand" />
            {inmueble.ubicacion}
          </p>
          <div className="flex flex-wrap items-baseline gap-2 rounded-control bg-surface p-4">
            <Tag aria-hidden="true" className="h-5 w-5 text-brand" />
            <span className="text-3xl font-bold text-brand">{formatMoney(inmueble.precio)}</span>
            <span className="text-sm text-muted">Precio de referencia</span>
          </div>
          <p className="text-sm text-muted">
            Si desea más información, coordinar una visita o recibir la documentación de esta propiedad, envíenos una
            solicitud desde el formulario de contacto.
          </p>
          <div className="flex flex-wrap gap-2 border-t border-line pt-5">
            <Button icon={Mail} onClick={consultar}>
              Consultar esta propiedad
            </Button>
            <Button variant="secondary" icon={ArrowLeft} onClick={volver}>
              Volver al inicio
            </Button>
          </div>
        </div>
      </article>
    </main>
  )
}
