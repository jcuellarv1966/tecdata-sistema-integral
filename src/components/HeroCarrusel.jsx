import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { HERO_INTERVALO_MS } from '../data/heroImagenes.js'

export default function HeroCarrusel({ imagenes, intervalo = HERO_INTERVALO_MS }) {
  const [indice, setIndice] = useState(0)
  const [pausado, setPausado] = useState(false)

  useEffect(() => {
    if (pausado || imagenes.length <= 1) return undefined
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (reduce) return undefined
    const id = setInterval(() => setIndice((i) => (i + 1) % imagenes.length), intervalo)
    return () => clearInterval(id)
  }, [pausado, intervalo, imagenes.length])

  return (
    <>
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {imagenes.map((imagen, i) => (
          <img
            key={imagen.src}
            data-hero-bg=""
            src={imagen.src}
            alt=""
            width={imagen.ancho}
            height={imagen.alto}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : undefined}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
              i === indice ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        {/* Velo oscuro: deja ver las imágenes y mantiene contraste AA del texto y los botones. */}
        <div className="absolute inset-0 bg-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/10" />
      </div>

      <button
        type="button"
        onClick={() => setPausado((valor) => !valor)}
        aria-label={pausado ? 'Reanudar carrusel de imágenes' : 'Pausar carrusel de imágenes'}
        className="absolute right-4 top-20 z-20 inline-flex min-h-11 items-center gap-1 rounded-control border border-white/50 bg-ink/60 px-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ink/80 sm:top-24"
      >
        {pausado ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
        <span className="hidden sm:inline">{pausado ? 'Reanudar' : 'Pausar'}</span>
      </button>
    </>
  )
}
