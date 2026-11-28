import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'
import Card from '../components/Card.jsx'

const TARGETS = {
  total_facturas: 100,
  facturas_pagadas: 90,
  total_pagos: 90,
  total_transferencias: 30,
  total_transacciones: 30,
  total_documentos: 50,
}

export default function Kpis() {
  const [kpis, setKpis] = useState(null)

  useEffect(() => {
    supabase.from('v_kpis_operativos').select('*').maybeSingle().then(({ data }) => setKpis(data))
  }, [])

  if (!kpis) return <main className="max-w-5xl mx-auto px-5 py-10"><p className="text-muted">Cargando indicadores…</p></main>

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold">Panel de KPIs operativos</h1>
      <p className="text-sm text-muted">Valores consolidados desde la base de datos del sistema. Actualización automática al cargar la pantalla.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(kpis).filter(([k]) => k in TARGETS).map(([key, value]) => {
          const pct = Math.min(Number(value) / TARGETS[key] * 100, 100)
          return (
            <Card key={key}>
              <p className="text-xs text-muted capitalize">{key.replaceAll('_', ' ')}</p>
              <p className="text-3xl font-bold">{value}</p>
              <div className="h-2 rounded bg-surface overflow-hidden mt-2">
                <div className="h-full bg-brand" style={{ width: `${pct}%` }} />
              </div>
              <p className="text-xs text-muted mt-1">Meta referencial: {TARGETS[key]}</p>
            </Card>
          )
        })}
      </div>
      <Card>
        <h2 className="font-bold mb-2">Lectura del panel</h2>
        <p className="text-sm text-muted">Las barras comparan el valor actual con una meta operativa referencial. Estas metas se ajustan en el comité mensual y se auditan con el Plan de Trabajo Operativo.</p>
      </Card>
    </main>
  )
}
