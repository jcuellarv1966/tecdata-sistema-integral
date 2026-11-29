import { BriefcaseBusiness } from 'lucide-react'
import Badge from './Badge.jsx'
import Card from './Card.jsx'
import EmptyState from './EmptyState.jsx'

export default function Proyectos({ proyectos }) {
  if (!proyectos || proyectos.length === 0) {
    return (
      <div className="group rounded-card border border-slate-200 bg-white transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500">
        <EmptyState
          image="/images/estado-vacio.webp"
          title="Aún no publicamos proyectos"
          description="Los casos disponibles se mostrarán aquí."
        />
      </div>
    )
  }

  return (
    <div className="grid gap-3 justify-items-center sm:grid-cols-2">
      {proyectos.map((proyecto) => (
        <Card key={proyecto.id} uniform banner={proyecto.imagen} bannerAlt={proyecto.alt}>
          <div className="mt-auto">
            <Badge tone="brand" icon={BriefcaseBusiness}>
              Caso
            </Badge>
            <h3 className="mt-2 text-lg font-semibold leading-snug transition-colors duration-200 group-hover:text-blue-600">
              {proyecto.titulo}
            </h3>
            <p className="mt-2 text-sm text-muted">{proyecto.resumen}</p>
          </div>
        </Card>
      ))}
    </div>
  )
}
