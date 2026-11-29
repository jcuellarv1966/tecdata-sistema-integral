// Política y datos de la sección Testimonials (Sprint 25).
// No se publica ningún testimonio sin autorización escrita.

export const POLITICA_TESTIMONIOS = {
  requiereAutorizacion: true,
  plantillaCargo: 'Cliente TEC DATA',
  permiteNombres: true,
  permiteImagenes: true,
  requiereLicenciaImagen: true,
  motivo:
    'BRR-05 revisada: se permiten nombres e imágenes de terceros con autorización escrita y licencia válida; nunca operaciones privadas.',
  estadoVacio: {
    titulo: 'Aún no publicamos testimonios',
    descripcion:
      'Cuando contemos con las autorizaciones, compartiremos aquí las experiencias de quienes trabajan con nosotros.'
  }
}

// Lista vacía a la espera de autorizaciones firmadas.
export const TESTIMONIOS = []

export function testimoniosAutorizados(lista = TESTIMONIOS) {
  return lista.filter((testimonio) => testimonio.autorizado === true && Boolean(testimonio.texto?.trim()))
}
