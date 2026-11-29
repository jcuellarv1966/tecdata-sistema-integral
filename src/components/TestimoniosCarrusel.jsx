import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { AVISO_ILUSTRATIVO, TESTIMONIOS_ILUSTRATIVOS } from '../data/testimoniosIlustrativos.js'

export default function TestimoniosCarrusel({ testimonios = TESTIMONIOS_ILUSTRATIVOS }) {
  const [indice, setIndice] = useState(0)
  const total = testimonios.length
  const actual = testimonios[indice]
  const porGrupo = 3
  const grupos = Math.ceil(total / porGrupo)
  const grupoActivo = Math.floor(indice / porGrupo)

  const anterior = () => setIndice((i) => (i - 1 + total) % total)
  const siguiente = () => setIndice((i) => (i + 1) % total)
  const irAGrupo = (grupo) => setIndice(grupo * porGrupo)

  return (
    <div role="region" aria-label="Carrusel de testimonios ilustrativos">
      <div className="group rounded-card border border-slate-200 bg-white p-4 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500">
        <div aria-live="polite" className="transition-opacity duration-200 motion-reduce:transition-none">
          <Quote aria-hidden="true" className="h-6 w-6 text-accent" />
          <p className="mt-2 text-base text-ink transition-colors duration-200 group-hover:text-blue-600">
            «{actual.texto}»
          </p>
          <div className="mt-3 flex items-center gap-2">
            <img
              src={actual.imagen}
              alt=""
              aria-hidden="true"
              width="48"
              height="48"
              loading="lazy"
              className="h-12 w-12 rounded-full bg-brand-soft object-cover"
            />
            <p className="text-sm text-muted">{actual.cargo}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center gap-2 border-t border-line pt-3 sm:flex-row sm:justify-between sm:gap-3">
          <button
            type="button"
            aria-label="Testimonio anterior"
            onClick={anterior}
            className="inline-flex min-h-11 items-center gap-1 rounded-control px-3 text-sm font-semibold text-brand transition-colors duration-200 hover:bg-brand-soft"
          >
            <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            Anterior
          </button>
          <div
            className="flex items-center justify-center gap-1"
            role="group"
            aria-label="Seleccionar grupo de testimonios"
          >
            {Array.from({ length: grupos }, (_, grupo) => (
              <button
                key={grupo}
                type="button"
                aria-label={`Ir al grupo ${grupo + 1}`}
                aria-current={grupo === grupoActivo ? 'true' : undefined}
                onClick={() => irAGrupo(grupo)}
                className="flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 motion-reduce:transition-none hover:bg-brand-soft"
              >
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 rounded-full ${grupo === grupoActivo ? 'bg-brand' : 'bg-brand/30'}`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Testimonio siguiente"
            onClick={siguiente}
            className="inline-flex min-h-11 items-center gap-1 rounded-control px-3 text-sm font-semibold text-brand transition-colors duration-200 hover:bg-brand-soft"
          >
            Siguiente
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>
      <p role="note" className="mt-2 text-sm text-muted">
        {AVISO_ILUSTRATIVO}
      </p>
    </div>
  )
}
