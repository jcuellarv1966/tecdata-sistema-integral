// Scroll reveal decorativo y accesible (Sprint 26).
// El contenido es visible por defecto: solo se oculta cuando este módulo puede
// activar el IntersectionObserver y el usuario no prefiere movimiento reducido.

export const UMBRAL_REVEAL = 0.15
export const DISTANCIA_MAX_REVEAL = 24
export const DURACION_REVEAL_MS = 700
export const CLASE_REVEAL = 'reveal-visible'
export const CLASE_ACTIVA = 'js-reveal'

export function debeActivarReveal(prefiereMovimientoReducido) {
  return !prefiereMovimientoReducido
}

export function activarReveal(selector = '[data-reveal]', root = document) {
  const elementos = Array.from(root.querySelectorAll(selector))
  if (elementos.length === 0 || typeof IntersectionObserver === 'undefined') return () => {}

  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  if (!debeActivarReveal(reduce)) return () => {}

  document.documentElement.classList.add(CLASE_ACTIVA)

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return
        entrada.target.classList.add(CLASE_REVEAL)
        observador.unobserve(entrada.target)
      })
    },
    { threshold: UMBRAL_REVEAL }
  )

  elementos.forEach((elemento) => observador.observe(elemento))

  return () => {
    observador.disconnect()
    document.documentElement.classList.remove(CLASE_ACTIVA)
  }
}
