import { useEffect, useState } from 'react'
import { Check, CircleAlert, Copy, ShieldCheck } from 'lucide-react'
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
  const [copiado, setCopiado] = useState(false)

  useEffect(() => {
    ;(async () => {
      const { factors, error: listError } = await listTotpFactors()
      if (listError) {
        setError(listError.message)
        return
      }
      if (factors.length) {
        setFactorId(factors[0].id)
        return
      }
      const { data, error: enrollError } = await enrollTotp()
      if (enrollError) {
        setError(enrollError.message)
        return
      }
      setFactorId(data.id)
      setQr(data.totp.qr_code)
      setSecret(data.totp.secret)
    })()
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error: verifyError } = await verifyTotp(factorId, code.trim())
    setLoading(false)
    if (verifyError) setError('Código inválido o vencido. Intente nuevamente.')
    else onSuccess()
  }

  return (
    <Card
      title="Verificación en dos pasos"
      subtitle="Proteja su cuenta con un código temporal."
      icon={ShieldCheck}
      className="mt-4"
    >
      {qr && (
        <div className="mb-4 flex flex-col items-center gap-3 rounded-control bg-surface p-4">
          <img
            src={qr}
            alt="Código QR de autenticación"
            width="160"
            height="160"
            className="h-40 w-40 max-w-full rounded-control border border-line bg-white object-contain"
          />
          <div className="w-full text-center">
            <p className="text-sm text-muted">
              Escanee el código con su app de autenticación. Si no puede hacerlo, copie el secreto:
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              <code className="break-all rounded bg-white px-2 py-1 text-sm">{secret}</code>
              <Button
                variant="secondary"
                icon={copiado ? Check : Copy}
                onClick={() => {
                  navigator.clipboard
                    ?.writeText(secret)
                    .then(() => setCopiado(true))
                    .catch(() => setCopiado(false))
                }}
              >
                {copiado ? 'Copiado' : 'Copiar secreto'}
              </Button>
            </div>
          </div>
        </div>
      )}
      <form onSubmit={submit} className="space-y-3">
        <Input
          label="Código de 6 dígitos"
          hideLabel
          inputMode="numeric"
          placeholder="000000"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
        {error && (
          <p className="flex items-start gap-2 text-sm text-danger" role="alert">
            <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
          </p>
        )}
        <Button type="submit" className="w-full" loading={loading} disabled={!factorId}>
          Verificar y continuar
        </Button>
      </form>
    </Card>
  )
}
