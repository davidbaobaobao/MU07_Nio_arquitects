import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { name, email, phone, location, project_type, budget, message } = await req.json()

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Campos obligatorios incompletos' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Email inválido' }, { status: 400 })
  }

  const rows = [
    ['Nombre', name], ['Email', email],
    phone        ? ['Teléfono', phone]       : null,
    location     ? ['Solar', location]       : null,
    project_type ? ['Tipología', project_type] : null,
    budget       ? ['Presupuesto', budget]   : null,
  ].filter(Boolean) as [string, string][]

  const tableRows = rows.map(([k, v]) =>
    `<tr><td style="padding:12px 0;border-bottom:1px solid #D5D2C9;font-size:11px;text-transform:uppercase;letter-spacing:0.2em;color:#5C5A55;width:160px;">${k}</td><td style="padding:12px 0;border-bottom:1px solid #D5D2C9;">${v}</td></tr>`
  ).join('')

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Nio Arquitectura <noreply@yele.design>',
        to: ['davidbaobaobao@gmail.com'],
        reply_to: email,
        subject: `Nueva consulta — ${name} · Nio Arquitectura`,
        html: `
          <div style="font-family:Georgia,serif;color:#1A1A18;max-width:600px;">
            <h2 style="font-weight:300;font-size:28px;margin-bottom:32px;">Nueva consulta desde Nio Arquitectura</h2>
            <table style="width:100%;border-collapse:collapse;">${tableRows}</table>
            <div style="margin-top:32px;">
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.2em;color:#5C5A55;margin-bottom:12px;">Mensaje</div>
              <p style="font-size:16px;line-height:1.7;white-space:pre-wrap;">${message}</p>
            </div>
          </div>
        `,
      }),
    })
    if (!res.ok) throw new Error(await res.text())
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json({ error: 'Error al enviar' }, { status: 500 })
  }
}
