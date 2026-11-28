import { useEffect, useState } from 'react'
import { ArrowLeftRight, CheckCircle2, CreditCard, FileText, FolderOpen, Info, Store } from 'lucide-react'
import { supabase } from '../lib/supabaseClient.js'
import Card from '../components/Card.jsx'
import { CardSkeleton } from '../components/Skeleton.jsx'

const TARGETS = {
  total_facturas: { meta: 100, icon: FileText },
  facturas_pagadas: { meta: 90, icon: CheckCircle2 },
  total_pagos: { meta: 90, icon: CreditCard },
  total_transferencias: { meta: 30, icon: ArrowLeftRight },
  total_transacciones: { meta: 30, icon: Store },
  total_documentos: { meta: 50, icon: FolderOpen },
}

export default function Kpis() {
  const [kpis, setKpis] = useState(null)

  useEffect(() => {
    supabase.from('v_kpis_operativos').select('*').maybeSingle().then(({ data }) => setKpis(data))
  }, [])

  if (!kpis) {
    return (
      <main className="max-w-5xl mx-auto px-5 py-10 space-y-4">
        <p className="text-muted">Cargando indicadores…</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => <CardSkeleton key={i} />)}
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold text-ink">Panel de KPIs operativos</h1>
      <p className="text-sm text-muted">Valores consolidados desde la base de datos del sistema. Actualización automática al cargar la pantalla.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(kpis).filter(([key]) => key in TARGETS).map(([key, value]) => {
          const { meta, icon } = TARGETS[key]
          const pct = Math.min(Number(value) / meta * 100, 100)
          return (
            <Card key={key} icon={icon}>
              <p className="text-xs text-muted capitalize">{key.replaceAll('_', ' ')}</p>
              <p className="text-3xl font-bold">{value}</p>
              <div className="mt-2 h-2 overflow-hidden rounded bg-surface">
                <div className="h-full rounded bg-brand transition-all" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-1 text-xs text-muted">Meta referencial: {meta}</p>
            </Card>
          )
        })}
      </div>
      <Card title="Lectura del panel" subtitle="Las barras comparan el valor actual con una meta operativa referencial." icon={Info}>
        <p className="text-sm text-muted">Estas metas se ajustan en el comité mensual y se auditan con el Plan de Trabajo Operativo.</p>
      </Card>
    </main>
  )
}
