// Notificación de nuevos contactos.
// Si RESEND_API_KEY no está configurada, la función responde ok con skipped=true
// y el registro queda en public.contactos + bitácora para su posterior envío.

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS })

  const body = await req.json()
  const apiKey = Deno.env.get('RESEND_API_KEY')
  const to = Deno.env.get('CONTACTO_DESTINO') || 'administracion@tecdata.local'

  if (!apiKey) {
    return new Response(JSON.stringify({ ok: true, skipped: true, reason: 'RESEND_API_KEY no configurada' }), {
      status: 200, headers: { ...CORS, 'Content-Type': 'application/json' },
    })
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'SysTecData <onboarding@resend.dev>',
      to: [to],
      subject: `Nuevo contacto: ${body.motivo || 'general'}`,
      html: `<p><strong>${body.nombre}</strong> (${body.email})</p><p>${body.mensaje}</p>`,
    }),
  })

  return new Response(JSON.stringify({ ok: res.ok }), {
    status: 200, headers: { ...CORS, 'Content-Type': 'application/json' },
  })
})
