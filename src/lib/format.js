export function formatMoney(value, currency = 'PEN') {
  const n = Number(value || 0)
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2
  }).format(n)
}

export function formatDate(value) {
  if (!value) return '—'
  return new Intl.DateTimeFormat('es-PE', { dateStyle: 'medium' }).format(new Date(value))
}

export function roleLabel(role) {
  return (
    {
      admin: 'Administrador',
      empleado: 'Empleado',
      cliente: 'Cliente',
      proveedor: 'Proveedor',
      socio: 'Socio estratégico'
    }[role] ||
    role ||
    'Sin rol'
  )
}
