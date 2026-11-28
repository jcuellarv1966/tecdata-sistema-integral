const LABELS = { '/': 'Inicio', '/intranet': 'Intranet', '/intranet/usuarios': 'Usuarios y roles', '/intranet/finanzas': 'Operaciones financieras', '/intranet/kpis': 'Indicadores', '/extranet': 'Extranet', '/extranet/pagos': 'Pagos y servicios', '/login': 'Acceso', '/auth/callback': 'Acceso' }

export default function Breadcrumb({ path, navigate }) {
  const segments = path.split('/').filter(Boolean)
  const items = [{ label: 'Inicio', to: '/' }]
  let acc = ''
  segments.forEach(seg => {
    acc += '/' + seg
    if (!['auth', 'callback'].includes(seg)) {
      items.push({ label: LABELS[acc] || seg, to: acc })
    }
  })

  return (
    <nav aria-label="Ruta de navegación" className="text-xs text-muted mb-2">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, i) => (
          <li key={item.to} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden="true">/</span>}
            <button onClick={() => navigate(item.to)} className="underline hover:text-brand">
              {item.label}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}
