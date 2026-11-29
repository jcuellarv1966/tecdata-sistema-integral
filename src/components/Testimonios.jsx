import { Quote } from 'lucide-react'
import EmptyState from './EmptyState.jsx'
import { POLITICA_TESTIMONIOS } from '../data/testimonios.js'

export default function Testimonios({ testimonios }) {
  if (!testimonios || testimonios.length === 0) {
    return (
      <div className="group rounded-card border border-slate-200 bg-white transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500">
        <EmptyState
          image="/images/estado-vacio.webp"
          title={POLITICA_TESTIMONIOS.estadoVacio.titulo}
          description={POLITICA_TESTIMONIOS.estadoVacio.descripcion}
        />
      </div>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {testimonios.map((testimonio) => (
        <article
          key={testimonio.id}
          className="group rounded-card border border-slate-200 bg-white p-4 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500"
        >
          <Quote aria-hidden="true" className="h-6 w-6 text-accent" />
          <p className="mt-2 text-sm text-ink transition-colors duration-200 group-hover:text-blue-600">
            «{testimonio.texto}»
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand"
            >
              {testimonio.iniciales}
            </span>
            <p className="text-sm text-muted">{testimonio.cargo}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
