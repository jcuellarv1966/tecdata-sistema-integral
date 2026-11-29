import { useEffect, useState } from 'react'
import { ArrowLeftRight, CheckCircle2, CreditCard, FileText, FolderOpen, Info, Store } from 'lucide-react'
import { supabase } from '../lib/supabaseClient.js'
import Card from '../components/Card.jsx'
import Badge from '../components/Badge.jsx'
import { CardSkeleton } from '../components/Skeleton.jsx'

const TARGETS = {
  total_facturas: { meta: 100, icon: FileText, desc: 'Facturas emitidas en el periodo' },
  facturas_pagadas: { meta: 90, icon: CheckCircle2, desc: 'Facturas canceladas por los titulares' },
  total_pagos: { meta: 90, icon: CreditCard, desc: 'Pagos confirmados por webhook' },
  total_transferencias: { meta: 30, icon: ArrowLeftRight, desc: 'Remesas solicitadas en extranet' },
  total_transacciones: { meta: 30, icon: Store, desc: 'Operaciones registradas en marketplaces' },
  total_documentos: { meta: 50, icon: FolderOpen, desc: 'Documentos vigentes en el gestor' }
}

export default function Kpis() {
  const [kpis, setKpis] = useState(null)

  useEffect(() => {
    supabase
      .from('v_kpis_operativos')
      .select('*')
      .maybeSingle()
      .then(({ data }) => setKpis(data))
  }, [])

  if (!kpis) {
    return (
      <main className="max-w-5xl mx-auto px-5 py-10 space-y-4">
        <p className="text-muted">Cargando indicadores…</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <CardSkeleton key={i} className="card-hover card-uniform" />
          ))}
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold text-ink">Panel de KPIs operativos</h1>
      <p className="text-sm text-muted">
        Valores consolidados desde la base de datos del sistema. Actualización automática al cargar la pantalla.
      </p>
      <div className="grid gap-4 justify-items-center sm:grid-cols-2">
        {Object.entries(kpis)
          .filter(([key]) => key in TARGETS)
          .map(([key, value]) => {
            const { meta, icon, desc } = TARGETS[key]
            const pct = Math.min((Number(value) / meta) * 100, 100)
            return (
              <Card key={key} uniform icon={icon}>
                <p className="text-xs text-muted capitalize">{key.replaceAll('_', ' ')}</p>
                <p className="mt-0.5 text-xs text-muted">{desc}</p>
                <p className="mt-2 text-3xl font-bold">{value}</p>
                <div className="mt-2 h-2 overflow-hidden rounded bg-surface">
                  <div className="h-full rounded bg-brand transition-all" style={{ width: `${pct}%` }} />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-muted">
                    Meta referencial: {meta} · {Math.round(pct)} % alcanzado
                  </p>
                  <Badge tone={Number(value) >= meta ? 'success' : Number(value) === 0 ? 'neutral' : 'accent'}>
                    {Number(value) >= meta ? 'Meta alcanzada' : Number(value) === 0 ? 'Sin datos' : 'En seguimiento'}
                  </Badge>
                </div>
              </Card>
            )
          })}
      </div>
      <Card
        title="Lectura del panel"
        subtitle="Las barras comparan el valor actual con una meta operativa referencial."
        icon={Info}
      >
        <p className="text-sm text-muted">
          Estas metas se ajustan en el comité mensual y se auditan con el Plan de Trabajo Operativo.
        </p>
      </Card>
    </main>
  )
}
