// Webhook de pago con verificación HMAC e idempotencia por event_id.
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-webhook-signature',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

async function hmacHex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  )
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message))
  return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, '0')).join('')
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS })

  const raw = await req.text()
  const secret = Deno.env.get('WEBHOOK_SECRET') || ''
  if (secret) {
    const received = req.headers.get('x-webhook-signature') || ''
    const expected = await hmacHex(secret, raw)
    if (received !== expected) {
      return new Response(JSON.stringify({ ok: false, error: 'firma inválida' }), {
        status: 401, headers: { ...CORS, 'Content-Type': 'application/json' },
      })
    }
  }

  const body = JSON.parse(raw)
  const url = (Deno.env.get('SUPABASE_URL') || '').replace(/\/$/, '')
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || ''
  if (!url || !key) {
    return new Response(JSON.stringify({ ok: false, error: 'configuración incompleta' }), {
      status: 500, headers: { ...CORS, 'Content-Type': 'application/json' },
    })
  }
  const headers = { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }

  // Idempotencia: el mismo event_id solo se procesa una vez.
  const eventRes = await fetch(`${url}/rest/v1/webhook_eventos`, {
    method: 'POST', headers: { ...headers, Prefer: 'return=representation' },
    body: JSON.stringify({ id: body.event_id, tipo: 'pago', payload: body }),
  })
  if (!eventRes.ok) {
    return new Response(JSON.stringify({ ok: true, skipped: true, reason: 'evento duplicado' }), {
      status: 200, headers: { ...CORS, 'Content-Type': 'application/json' },
    })
  }

  await fetch(`${url}/rest/v1/pagos?id=eq.${body.pago_id}`, {
    method: 'PATCH', headers,
    body: JSON.stringify({ estado: body.estado || 'pagado', referencia: body.event_id }),
  })
  if ((body.estado || 'pagado') === 'pagado') {
    const pagoRes = await fetch(`${url}/rest/v1/pagos?id=eq.${body.pago_id}&select=factura_id`, { headers })
    const pago = (await pagoRes.json())[0]
    if (pago?.factura_id) {
      await fetch(`${url}/rest/v1/facturas?id=eq.${pago.factura_id}`, {
        method: 'PATCH', headers, body: JSON.stringify({ estado: 'pagada' }),
      })
    }
  }
  await fetch(`${url}/rest/v1/bitacora`, {
    method: 'POST', headers,
    body: JSON.stringify({ accion: 'pago_webhook', entorno: 'extranet', resultado: 'ok' }),
  })

  return new Response(JSON.stringify({ ok: true, event_id: body.event_id }), {
    status: 200, headers: { ...CORS, 'Content-Type': 'application/json' },
  })
})
