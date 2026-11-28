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

function MenuIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export default function Menu({ entorno, navigate, path }) {
  const [open, setOpen] = useState(false)
  const items = ITEMS[entorno] || ITEMS.publico

  const go = (to) => {
    setOpen(false)
    const [target, hash] = to.split('#')
    navigate(target || '/')
    if (hash) setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 0)
  }

  const current = (to) => {
    const target = to.split('#')[0]
    return target === '/' ? path === '/' : path === target
  }

  return (
    <nav aria-label={`Menú de ${entorno}`} className="relative">
      <button
        type="button"
        aria-label="Abrir menú de navegación"
        aria-expanded={open}
        aria-controls="menu-principal"
        onClick={() => setOpen(!open)}
        className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-md border border-white/60 text-white hover:bg-brand-dark"
      >
        <MenuIcon />
      </button>
      <ul
        id="menu-principal"
        className={`${open ? 'flex' : 'hidden'} lg:flex flex-col lg:flex-row gap-1 lg:gap-3 absolute lg:static left-0 right-0 lg:left-auto lg:right-auto top-full mt-2 lg:mt-0 bg-brand lg:bg-transparent p-3 lg:p-0 rounded-md shadow-lg lg:shadow-none z-30 max-h-[70vh] overflow-y-auto`}
      >
        {items.map((item) => (
          <li key={item.label}>
            <button
              type="button"
              onClick={() => go(item.to)}
              aria-current={current(item.to) ? 'page' : undefined}
              className={`block w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                current(item.to) ? 'bg-brand-dark font-semibold' : 'hover:bg-brand-dark'
              }`}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
