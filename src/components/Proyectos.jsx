import { BriefcaseBusiness } from 'lucide-react'
import Badge from './Badge.jsx'
import Card from './Card.jsx'
import EmptyState from './EmptyState.jsx'

export default function Proyectos({ proyectos }) {
  if (!proyectos || proyectos.length === 0) {
    return (
      <div className="rounded-card border border-line bg-white">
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
        <Card
          key={proyecto.id}
          uniform
          banner={proyecto.imagen}
          bannerAlt={proyecto.alt}
          className="focus-visible:outline-2 focus-visible:outline-accent"
        >
          <div className="mt-auto">
            <Badge tone="brand" icon={BriefcaseBusiness}>
              Caso
            </Badge>
            <h3 className="mt-2 text-lg font-semibold leading-snug">{proyecto.titulo}</h3>
            <p className="mt-2 text-sm text-muted">{proyecto.resumen}</p>
          </div>
        </Card>
      ))}
    </div>
  )
}
