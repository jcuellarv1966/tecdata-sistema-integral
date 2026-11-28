import { useEffect, useState } from 'react'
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
      const { factors, error } = await listTotpFactors()
      if (error) { setError(error.message); return }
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
    const { error } = await verifyTotp(factorId, code.trim())
    setLoading(false)
    if (error) setError('Código inválido o vencido. Intente nuevamente.')
    else onSuccess()
  }

  return (
    <div className="card mt-4">
      <h2 className="font-bold mb-2">Verificación en dos pasos</h2>
      {qr && (
        <div className="mb-3">
          <img src={qr} alt="Código QR de autenticación" className="w-40 h-40" />
          <p className="text-xs text-[#6b7779] mt-1">Escanee con su app de autenticación o use el secreto:</p>
          <code className="text-xs break-all">{secret}</code>
        </div>
      )}
      <form onSubmit={submit} className="space-y-3">
        <input
          className="w-full border rounded px-3 py-2"
          inputMode="numeric"
          placeholder="Código de 6 dígitos"
          value={code}
          onChange={e => setCode(e.target.value)}
          required
        />
        {error && <p className="text-red-700 text-sm" role="alert">{error}</p>}
        <button className="btn-primary w-full" disabled={loading || !factorId}>
          {loading ? 'Verificando…' : 'Verificar y continuar'}
        </button>
      </form>
    </div>
  )
}
