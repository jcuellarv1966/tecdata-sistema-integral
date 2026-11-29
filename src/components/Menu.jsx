import { useState } from 'react'
import { Menu as MenuIcon } from 'lucide-react'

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
        className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-md border border-white/60 text-white transition-colors duration-200 hover:bg-brand-strong"
      >
        <MenuIcon />
      </button>
      {open && (
        <button
          type="button"
          tabIndex={-1}
          aria-label="Cerrar menú de navegación"
          onClick={() => setOpen(false)}
          className="fixed inset-x-0 top-[68px] bottom-0 z-20 bg-ink/20 lg:hidden"
        />
      )}
      <ul
        id="menu-principal"
        className={`${open ? 'flex' : 'hidden'} lg:flex flex-col lg:flex-row gap-1 lg:gap-3 fixed lg:static left-3 sm:left-4 lg:left-auto w-1/2 sm:w-80 lg:w-auto top-[72px] lg:top-auto bg-brand lg:bg-transparent p-3 lg:p-0 rounded-md shadow-lg lg:shadow-none z-30 max-h-[70vh] overflow-y-auto overscroll-contain`}
      >
        {items.map((item) => (
          <li key={item.label}>
            <button
              type="button"
              onClick={() => go(item.to)}
              aria-current={current(item.to) ? 'page' : undefined}
              className={`inline-flex min-h-11 w-full items-center gap-2 px-3 py-2 text-left text-sm rounded-md transition-colors duration-200 hover:bg-brand-strong ${
                current(item.to) ? 'bg-brand-dark font-semibold' : ''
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
