import { NextRequest, NextResponse } from "next/server"
import { sendOwnerEmail, sendOwnerText } from "@/lib/notify"

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = (await req.json()) ?? {}

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and question." },
        { status: 400 }
      )
    }

    await Promise.allSettled([
      sendOwnerEmail({
        subject: `New question from ${name}`,
        html: `
          <h2>New question</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Message:</strong><br/>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
        `,
      }),
      sendOwnerText(`New question from ${name} (${email}): ${message.slice(0, 120)}`),
    ])

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("[api/contact] error:", err)
    return NextResponse.json(
      { error: "Something went wrong sending your message. Please try again." },
      { status: 500 }
    )
  }
}

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}
