// Presentación de las cotizaciones públicas agregadas (Sprint 20).

export function tendenciaVariacion(valor) {
  return Number(valor) >= 0 ? 'positiva' : 'negativa'
}

export function claseVariacion(valor) {
  return tendenciaVariacion(valor) === 'positiva' ? 'text-success' : 'text-danger'
}
