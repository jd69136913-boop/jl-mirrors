import type { Metadata } from "next"
import { Bebas_Neue, Manrope, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const display = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
})

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
})

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://jl-mirrors.vercel.app"),
  title: "JL Mirrors — Custom LED Infinity Mirrors",
  description:
    "Handbuilt custom LED infinity mirrors. Upload your logo or artwork, preview it instantly, and start your build.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
