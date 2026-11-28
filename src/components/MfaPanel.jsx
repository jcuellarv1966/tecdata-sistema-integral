import { useEffect, useState } from 'react'
import { CircleAlert, ShieldCheck } from 'lucide-react'
import Button from './Button.jsx'
import Card from './Card.jsx'
import { Input } from './Field.jsx'
import { enrollTotp, listTotpFactors, verifyTotp } from '../lib/auth.js'

export default function MfaPanel({ onSuccess }) {
  const [code, setCode] = useState('')
  const [factorId, setFactorId] = useState('')
  const [qr, setQr] = useState('')
  const [secret, setSecret] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    ;(async () => {
      const { factors, error: listError } = await listTotpFactors()
      if (listError) { setError(listError.message); return }
      if (factors.length) { setFactorId(factors[0].id); return }
      const { data, error: enrollError } = await enrollTotp()
      if (enrollError) { setError(enrollError.message); return }
      setFactorId(data.id)
      setQr(data.totp.qr_code)
      setSecret(data.totp.secret)
    })()
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    const { error: verifyError } = await verifyTotp(factorId, code.trim())
    setLoading(false)
    if (verifyError) setError('Código inválido o vencido. Intente nuevamente.')
    else onSuccess()
  }

  return (
    <Card title="Verificación en dos pasos" subtitle="Proteja su cuenta con un código temporal." icon={ShieldCheck} className="mt-4">
      {qr && (
        <div className="mb-3">
          <img src={qr} alt="Código QR de autenticación" className="h-40 w-40 rounded-control border border-line" />
          <p className="mt-1 text-xs text-muted">Escanee con su app de autenticación o use el secreto:</p>
          <code className="break-all text-xs">{secret}</code>
        </div>
      )}
      <form onSubmit={submit} className="space-y-3">
        <Input label="Código de 6 dígitos" hideLabel inputMode="numeric" placeholder="000000" value={code} onChange={e => setCode(e.target.value)} required />
        {error && <p className="flex items-start gap-2 text-sm text-danger" role="alert"><CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />{error}</p>}
        <Button type="submit" className="w-full" loading={loading} disabled={!factorId}>Verificar y continuar</Button>
      </form>
    </Card>
  )
}
