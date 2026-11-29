// Validación del formulario público de contacto (Sprint 21).

export function esCorreoValido(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(valor || '').trim())
}

export function datosContactoValidos({ nombre, email, mensaje }) {
  return Boolean(String(nombre || '').trim()) && esCorreoValido(email) && Boolean(String(mensaje || '').trim())
}
