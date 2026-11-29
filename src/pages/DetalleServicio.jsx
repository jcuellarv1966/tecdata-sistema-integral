import { ArrowLeft, Check, CircleAlert, Mail, Sparkles } from 'lucide-react'
import Button from '../components/Button.jsx'
import { DETALLES } from '../data/servicios.js'

export default function DetalleServicio({ slug, navigate }) {
  const item = DETALLES[slug]

  const volver = () => {
    if (window.history.length > 1) window.history.back()
    else navigate('/')
  }

  const contactar = () => {
    navigate('/')
    setTimeout(() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }), 60)
  }

  if (!item) {
    return (
      <main className="max-w-3xl mx-auto px-5 py-16 text-center space-y-4">
        <CircleAlert aria-hidden="true" className="mx-auto h-10 w-10 text-warning" />
        <h1 className="text-2xl font-bold text-ink">Contenido no disponible</h1>
        <p className="text-muted">No encontramos el detalle de esta tarjeta.</p>
        <Button onClick={() => navigate('/')} icon={ArrowLeft}>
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
          src={item.image}
          alt={item.alt || item.titulo}
          width="800"
          height="500"
          loading="lazy"
          className="h-72 w-full object-cover"
        />
        <div className="space-y-5 p-6">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent-text">
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            Servicio TEC DATA
          </p>
          <h1 className="text-3xl font-bold text-ink">{item.titulo}</h1>
          <p className="text-base leading-relaxed text-muted">{item.detalle || item.desc}</p>

          <section aria-labelledby="beneficios">
            <h2 id="beneficios" className="mb-3 text-xl font-bold text-ink">
              ¿Qué incluye?
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {(item.beneficios || []).map((beneficio) => (
                <li key={beneficio} className="flex items-start gap-2 rounded-control bg-surface p-3 text-sm text-ink">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  {beneficio}
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-wrap gap-2 border-t border-line pt-5">
            <Button icon={Mail} onClick={contactar}>
              Solicitar información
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
