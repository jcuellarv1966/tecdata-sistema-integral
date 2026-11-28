import { useState } from 'react'

const ITEMS = {
  publico: [
    { label: 'Inicio', to: '/' },
    { label: 'Servicios', to: '/#servicios' },
    { label: 'Inmuebles', to: '/#inmuebles' },
    { label: 'Mercado', to: '/#mercado' },
    { label: 'Contacto', to: '/#contacto' },
  ],
  intranet: [
    { label: 'Panel', to: '/intranet' },
    { label: 'Usuarios', to: '/intranet/usuarios' },
    { label: 'Finanzas', to: '/intranet/finanzas' },
    { label: 'KPIs', to: '/intranet/kpis' },
    { label: 'Documentos', to: '/intranet#documentos' },
    { label: 'Personal', to: '/intranet#personal' },
    { label: 'Bitácora', to: '/intranet#bitacora' },
  ],
  extranet: [
    { label: 'Panel', to: '/extranet' },
    { label: 'Documentos', to: '/extranet#documentos' },
    { label: 'Cuentas', to: '/extranet#cuentas' },
    { label: 'Portafolio', to: '/extranet#portafolio' },
    { label: 'Juntas', to: '/extranet#juntas' },
    { label: 'Suscripciones', to: '/extranet#suscripciones' },
    { label: 'Pagos', to: '/extranet/pagos' },
  ],
}

export default function Menu({ entorno, navigate }) {
  const [open, setOpen] = useState(false)
  const items = ITEMS[entorno] || ITEMS.publico

  const go = (to) => {
    setOpen(false)
    const [path, hash] = to.split('#')
    navigate(path || '/')
    if (hash) setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 0)
  }

  return (
    <nav aria-label={`Menú de ${entorno}`} className="relative">
      <button
        aria-label="Abrir menú de navegación"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="sm:hidden rounded border border-white/70 px-2 py-1 text-sm"
      >
        ☰
      </button>
      <ul className={`${open ? 'flex' : 'hidden'} sm:flex flex-col sm:flex-row gap-2 sm:gap-4 absolute sm:static top-full right-0 sm:right-auto mt-2 sm:mt-0 bg-brand sm:bg-transparent p-2 sm:p-0 rounded z-20`}>
        {items.map(item => (
          <li key={item.label}>
            <button onClick={() => go(item.to)} className="block px-2 py-1 text-sm text-white hover:bg-brand-dark focus-visible:bg-brand-dark rounded">
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
