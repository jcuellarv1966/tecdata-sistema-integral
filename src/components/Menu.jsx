import { useState } from 'react'
import {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CreditCard,
  FileText,
  History,
  Home,
  IdCard,
  Layers,
  Mail,
  Menu as MenuIcon,
  TrendingUp,
  Users,
  Wallet,
  LayoutDashboard
} from 'lucide-react'

const ITEMS = {
  publico: [
    { label: 'Inicio', to: '/', icon: Home },
    { label: 'Nosotros', to: '/#about', icon: Users },
    { label: 'Servicios', to: '/#servicios', icon: BriefcaseBusiness },
    { label: 'Proyectos', to: '/#proyectos', icon: Layers },
    { label: 'Inmuebles', to: '/#inmuebles', icon: Building2 },
    { label: 'Mercado', to: '/#mercado', icon: TrendingUp },
    { label: 'Contacto', to: '/#contacto', icon: Mail }
  ],
  intranet: [
    { label: 'Panel', to: '/intranet', icon: LayoutDashboard },
    { label: 'Usuarios', to: '/intranet/usuarios', icon: Users },
    { label: 'Finanzas', to: '/intranet/finanzas', icon: Wallet },
    { label: 'KPIs', to: '/intranet/kpis', icon: BarChart3 },
    { label: 'Documentos', to: '/intranet#documentos', icon: FileText },
    { label: 'Personal', to: '/intranet#personal', icon: IdCard },
    { label: 'Bitácora', to: '/intranet#bitacora', icon: History }
  ],
  extranet: [
    { label: 'Panel', to: '/extranet', icon: LayoutDashboard },
    { label: 'Documentos', to: '/extranet#documentos', icon: FileText },
    { label: 'Cuentas', to: '/extranet#cuentas', icon: Wallet },
    { label: 'Portafolio', to: '/extranet#portafolio', icon: BriefcaseBusiness },
    { label: 'Juntas', to: '/extranet#juntas', icon: Users },
    { label: 'Suscripciones', to: '/extranet#suscripciones', icon: Layers },
    { label: 'Pagos', to: '/extranet/pagos', icon: CreditCard }
  ]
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
        className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-md border border-white/60 text-white transition-colors duration-200 hover:bg-brand-strong"
      >
        <MenuIcon />
      </button>
      {open && (
        <button
          type="button"
          tabIndex={-1}
          aria-label="Cerrar menú de navegación"
          onClick={() => setOpen(false)}
          className="fixed inset-x-0 top-[68px] bottom-0 z-20 bg-ink/20 md:hidden"
        />
      )}
      <ul
        id="menu-principal"
        className={`${open ? 'flex' : 'hidden'} md:flex flex-col md:flex-row md:flex-wrap xl:flex-nowrap gap-1 md:gap-2 xl:gap-3 fixed md:static left-3 sm:left-4 md:left-auto w-1/2 sm:w-80 md:w-auto top-[72px] md:top-auto bg-brand md:bg-transparent p-3 md:p-0 rounded-md shadow-lg md:shadow-none z-30 max-h-[70vh] md:max-h-none overflow-y-auto md:overflow-visible overscroll-contain`}
      >
        {items.map(({ label, to, icon: ItemIcon }) => (
          <li key={label}>
            <button
              type="button"
              onClick={() => go(to)}
              aria-current={current(to) ? 'page' : undefined}
              className={`inline-flex min-h-11 w-full items-center gap-1.5 px-2 py-2 text-left text-sm rounded-md transition-colors duration-200 hover:bg-brand-strong xl:gap-2 xl:px-3 ${
                current(to) ? 'bg-brand-dark font-semibold' : ''
              }`}
            >
              <ItemIcon aria-hidden="true" className="h-4 w-4 shrink-0 text-white/80" />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
