/**
 * Notification helpers. Each function is defensive: if the required env vars
 * aren't set yet, it logs a warning and returns instead of throwing, so the
 * order/payment flow keeps working even before every channel is configured.
 */

type EmailAttachment = {
  filename: string
  content: string // base64, no data: prefix
}

export async function sendOwnerEmail(opts: {
  subject: string
  html: string
  attachment?: EmailAttachment
}) {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM
  const to = process.env.OWNER_EMAIL

  if (!apiKey || !from || !to) {
    console.warn(
      "[notify] Skipping email — missing RESEND_API_KEY, RESEND_FROM, or OWNER_EMAIL"
    )
    return { skipped: true }
  }

  const body: Record<string, unknown> = {
    from,
    to,
    subject: opts.subject,
    html: opts.html,
  }

  if (opts.attachment) {
    body.attachments = [
      { filename: opts.attachment.filename, content: opts.attachment.content },
    ]
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const text = await res.text()
    console.error("[notify] Resend email failed:", res.status, text)
    return { skipped: false, ok: false }
  }

  return { skipped: false, ok: true }
}

export async function sendOwnerText(message: string) {
  const sid = process.env.TWILIO_ACCOUNT_SID
  const authToken = process.env.TWILIO_AUTH_TOKEN
  const from = process.env.TWILIO_FROM_NUMBER
  const to = process.env.OWNER_PHONE

  if (!sid || !authToken || !from || !to) {
    console.warn(
      "[notify] Skipping text — missing TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM_NUMBER, or OWNER_PHONE"
    )
    return { skipped: true }
  }

  const res = await fetch(
    `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${sid}:${authToken}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ From: from, To: to, Body: message }),
    }
  )

  if (!res.ok) {
    const text = await res.text()
    console.error("[notify] Twilio text failed:", res.status, text)
    return { skipped: false, ok: false }
  }

  return { skipped: false, ok: true }
}
