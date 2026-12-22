import { NextRequest, NextResponse } from "next/server"
import { sendOwnerEmail, sendOwnerText } from "@/lib/notify"
import { SIZES, isValidSize } from "@/lib/pricing"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, phone, size, description, imageBase64, imageName, ledColor, shape } =
      body ?? {}

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof size !== "string" ||
      !isValidSize(size)
    ) {
      return NextResponse.json(
        { error: "Missing or invalid order details." },
        { status: 400 }
      )
    }

    const sizeInfo = SIZES[size]

    const emailHtml = `
      <h2>New custom mirror order</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
      <p><strong>Size:</strong> ${sizeInfo.label} (${sizeInfo.dimensions}) — est. $${sizeInfo.price}</p>
      ${
        typeof ledColor === "string" || typeof shape === "string"
          ? `<p><strong>Preview picks:</strong> ${escapeHtml(String(shape ?? "").slice(0, 20))} mirror, ${escapeHtml(String(ledColor ?? "").slice(0, 20))} LEDs</p>`
          : ""
      }
      <p><strong>Design notes:</strong><br/>${escapeHtml(description || "None provided").replace(/\n/g, "<br/>")}</p>
      ${imageBase64 ? "<p>Design file attached.</p>" : "<p>No design file was uploaded.</p>"}
    `

    const [emailResult, textResult] = await Promise.allSettled([
      sendOwnerEmail({
        subject: `New order: ${sizeInfo.label} mirror — ${name}`,
        html: emailHtml,
        attachment: imageBase64
          ? { filename: imageName || "design.jpg", content: imageBase64 }
          : undefined,
      }),
      sendOwnerText(
        `New mirror order: ${name} (${email}), ${sizeInfo.label} (~$${sizeInfo.price}). Check email for full details/design.`
      ),
    ])

    if (emailResult.status === "rejected") {
      console.error("[api/order] email failed:", emailResult.reason)
    }
    if (textResult.status === "rejected") {
      console.error("[api/order] text failed:", textResult.reason)
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("[api/order] error:", err)
    return NextResponse.json(
      { error: "Something went wrong submitting your order. Please try again." },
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
