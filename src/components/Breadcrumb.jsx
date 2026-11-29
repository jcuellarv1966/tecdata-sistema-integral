import { ChevronRight } from 'lucide-react'

const LABELS = {
  '/': 'Inicio',
  '/intranet': 'Intranet',
  '/intranet/usuarios': 'Usuarios y roles',
  '/intranet/finanzas': 'Operaciones financieras',
  '/intranet/kpis': 'Indicadores',
  '/extranet': 'Extranet',
  '/extranet/pagos': 'Pagos y servicios',
  '/login': 'Acceso',
  '/auth/callback': 'Acceso'
}

export default function Breadcrumb({ path, navigate }) {
  const segments = path.split('/').filter(Boolean)
  const items = [{ label: 'Inicio', to: '/' }]
  let acc = ''
  segments.forEach((seg) => {
    acc += '/' + seg
    if (!['auth', 'callback'].includes(seg)) {
      const etiqueta = acc.startsWith('/servicios/')
        ? 'Detalle de servicio'
        : acc.startsWith('/inmuebles/')
          ? 'Detalle de inmueble'
          : LABELS[acc] || seg
      items.push({ label: etiqueta, to: acc })
    }
  })

  return (
    <nav aria-label="Ruta de navegación" className="text-sm text-muted mb-2">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, i) => (
          <li key={item.to} className="flex items-center gap-1">
            {i > 0 && <ChevronRight aria-hidden="true" className="h-3 w-3 text-muted" />}
            <button
              type="button"
              onClick={() => navigate(item.to)}
              className="inline-flex min-h-11 items-center hover:text-brand hover:underline"
            >
              {item.label}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}
