"use client"

import { useMemo, useState } from "react"
import { compressImage } from "@/lib/image"
import { SIZES, type SizeId } from "@/lib/pricing"

const GALLERY: { type: "image" | "video"; src: string; alt: string; poster?: string }[] = [
  { type: "image", src: "/images/mirror-dj-magic.jpg", alt: "Custom DJ Magic crown and laurel monogram infinity mirror glowing blue" },
  { type: "image", src: "/images/mirror-dj-magic-booth.jpg", alt: "DJ Magic monogram infinity mirror mounted in the front of a DJ booth" },
  { type: "video", src: "/images/mirror-49ers.mp4", poster: "/images/mirror-49ers-poster.jpg", alt: "Custom San Francisco 49ers fan infinity mirror cycling through green and blue" },
  { type: "image", src: "/images/mirror-boo.jpg", alt: "Custom Halloween BOO ghost infinity mirror with orange lettering and red eyes" },
  { type: "image", src: "/images/mirror-grinch.jpg", alt: "Custom Grinch infinity mirror with green crackle frame and blue glow" },
  { type: "video", src: "/images/mirror-astronaut.mp4", poster: "/images/mirror-astronaut-poster.jpg", alt: "Custom astronaut infinity mirror glowing pink and purple" },
  { type: "video", src: "/images/mirror-boo.mp4", poster: "/images/mirror-boo-poster.jpg", alt: "Halloween BOO ghost infinity mirror lit up" },
  { type: "video", src: "/images/mirror-grinch.mp4", poster: "/images/mirror-grinch-poster.jpg", alt: "Grinch infinity mirror cycling through blue and cyan" },
  { type: "image", src: "/images/mirror.jpg", alt: "Custom Highland Renovations business sign infinity mirror" },
  { type: "image", src: "/images/mirror1.jpg", alt: "Custom 'Chance Taken' logo infinity mirror" },
  { type: "image", src: "/images/mirror5.jpg", alt: "Custom dirt bike riders infinity mirror" },
  { type: "image", src: "/images/mirror6.jpg", alt: "Custom pet portrait infinity mirror" },
  { type: "image", src: "/images/mirror7.jpg", alt: "Custom skull and cannabis leaf infinity mirror" },
  { type: "image", src: "/images/mirror8.jpg", alt: "Custom infinity mirror for Patricia and Paul" },
  { type: "image", src: "/images/mirror10.jpg", alt: "Custom yin-yang billiard ball infinity mirror" },
  { type: "image", src: "/images/mirror11.jpg", alt: "Custom Give Thanks wreath infinity mirror" },
  { type: "image", src: "/images/mirror12.jpg", alt: "Custom Porsche outline infinity mirror" },
  { type: "image", src: "/images/mirror13.jpg", alt: "Custom iCandy round infinity mirror with lightning bolt design" },
  { type: "image", src: "/images/mirror14.jpg", alt: "Custom iCandy infinity mirror lightning bolt detail" },
  { type: "video", src: "/images/mirror-glow.mp4", alt: "Infinity mirror lit up and glowing" },
  { type: "video", src: "/images/mirror15.mp4", alt: "Infinity mirror lit up and glowing" },
  { type: "image", src: "/images/mirror-lucys-2.jpg", alt: "Custom infinity mirror for Lucy's Bar and Grill" },
  { type: "image", src: "/images/mirror-jeep.jpg", alt: "Custom off-road Jeep with American flags infinity mirror" },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-ink font-copy">
      <Nav />
      <Hero />
      <Gallery />
      <Features />
      <BuildSection />
      <ContactSection />
      <Footer />
    </main>
  )
}

/* ----------------------------- NAV ----------------------------- */

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#" className="font-heading text-2xl tracking-wide text-ink">
          JL MIRRORS
        </a>
        <nav className="flex items-center gap-6 text-sm text-muted">
          <a href="#gallery" className="hidden hover:text-ink sm:inline transition">
            Gallery
          </a>
          <a href="#contact" className="hidden hover:text-ink sm:inline transition">
            Questions
          </a>
          <a
            href="#build"
            className="rounded-lg bg-teal px-4 py-2 font-semibold text-black transition hover:scale-[1.03]"
          >
            Start Your Build
          </a>
        </nav>
      </div>
    </header>
  )
}

/* ----------------------------- HERO ----------------------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-14 md:px-10 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-xl rise-in">
            <p className="mb-5 inline-block rounded-full border border-teal/30 bg-teal/10 px-4 py-1 text-sm text-teal">
              Handbuilt • Custom Designed • LED Lit
            </p>

            <h1 className="mb-5 font-heading text-5xl leading-[0.95] tracking-wide sm:text-6xl lg:text-7xl">
              Custom LED Infinity Mirrors That Actually Look Premium
            </h1>

            <p className="mb-7 max-w-lg text-base leading-7 text-muted sm:text-lg">
              Turn your logo, artwork, brand, garage theme, sports design, or personal
              image into a custom infinity mirror with real depth, glow, and a finished
              look that stands out.
            </p>

            <div className="mb-8 grid gap-3 text-sm text-ink/90">
              <div className="rounded-xl border border-line bg-white/5 px-4 py-3">
                Built to order for garages, businesses, gifts, game rooms, bars, and custom decor.
              </div>
              <div className="rounded-xl border border-line bg-white/5 px-4 py-3">
                Real handcrafted presentation with LED glow and visual depth — not cheap
                mass-produced wall junk.
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#build"
                className="rounded-xl bg-teal px-6 py-3 font-semibold text-black transition hover:scale-[1.02]"
              >
                Start Your Custom Build
              </a>
              <a
                href="#gallery"
                className="rounded-xl border border-line px-6 py-3 font-semibold text-ink transition hover:bg-white/10"
              >
                View Recent Builds
              </a>
            </div>
          </div>

          {/* RIGHT: live glowing video + signature frame motif */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px]">
              <div
                className="tunnel-pulse absolute -inset-6 rounded-[36px]"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(76,229,194,0.18), rgba(180,144,255,0.08) 45%, transparent 72%)",
                  filter: "blur(24px)",
                }}
              />
              <video
                className="relative z-10 w-full rounded-[28px] border border-line bg-panel object-cover shadow-2xl"
                src="/images/mirror-glow.mp4"
                poster="/images/mirror.jpg"
                autoPlay
                muted
                loop
                playsInline
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------- GALLERY ----------------------------- */

function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="gallery" className="px-6 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h2 className="font-heading text-4xl tracking-wide md:text-5xl">Recent Builds</h2>
          <p className="mt-2 text-muted">Real custom work. Real depth. Real visual impact.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY.map((item, i) => (
            <button
              key={item.src}
              onClick={() => setOpenIndex(i)}
              className="group relative h-56 overflow-hidden rounded-2xl border border-line bg-panel text-left"
            >
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              ) : (
                <>
                  <video
                    src={item.src}
                    poster={item.poster}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    muted
                    loop
                    playsInline
                    autoPlay
                  />
                  <span className="absolute bottom-2 right-2 rounded-full bg-black/70 px-3 py-1 text-xs text-teal">
                    See it glow ▸
                  </span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {openIndex !== null && (
        <Lightbox
          item={GALLERY[openIndex]}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  )
}

function Lightbox({
  item,
  onClose,
}: {
  item: { type: "image" | "video"; src: string; alt: string }
  onClose: () => void
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute right-6 top-6 text-3xl text-white/70 hover:text-white"
      >
        ×
      </button>
      <div onClick={(e) => e.stopPropagation()} className="max-h-[85vh] max-w-4xl">
        {item.type === "image" ? (
          <img src={item.src} alt={item.alt} className="max-h-[85vh] rounded-2xl" />
        ) : (
          <video
            src={item.src}
            className="max-h-[85vh] rounded-2xl"
            controls
            autoPlay
            loop
          />
        )}
      </div>
    </div>
  )
}

/* ----------------------------- FEATURES ----------------------------- */

function Features() {
  const items = [
    {
      title: "Built Around Your Design",
      body: "Logos, names, memorial pieces, garage signs, sports themes, automotive designs, business branding, and one-off custom concepts.",
    },
    {
      title: "Made To Stand Out",
      body: "The goal is not just decoration. The goal is a piece with visual depth, glow, contrast, and presence when somebody walks into the room.",
    },
    {
      title: "Real Custom Work",
      body: "Every build is treated like a real project. That means stronger presentation, cleaner detail, and a more premium finished result.",
    },
  ]

  return (
    <section className="px-6 py-10 md:px-10 md:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="font-heading text-4xl tracking-wide md:text-5xl">
            Built To Be Seen. Built To Be Remembered.
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-muted">
            These are not flat printed signs and not cheap plastic decor. Every custom
            infinity mirror is built to create depth, glow, and a finished look that
            gets attention.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl border border-line bg-white/5 p-6">
              <h3 className="mb-3 text-xl font-semibold">{it.title}</h3>
              <p className="text-muted">{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------- MIRROR PREVIEW (shared visual) ----------------------------- */

function MirrorPreview({ image }: { image: string | null }) {
  const rings = useMemo(() => Array.from({ length: 10 }, (_, i) => i), [])
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -14, y: px * 14 })
  }

  function resetTilt() {
    setTilt({ x: 0, y: 0 })
  }

  return (
    <div
      className="relative flex h-[240px] w-[240px] items-center justify-center"
      style={{ perspective: "700px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <div
        className="tunnel-pulse absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(76,229,194,0.14) 0%, rgba(0,0,0,0.9) 75%)",
        }}
      />
      <div
        className="relative h-full w-full transition-transform duration-200 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        <div className="absolute inset-0 rounded-2xl border border-teal/40 shadow-[0_0_45px_rgba(76,229,194,0.22)]" />

        {image ? (
          <>
            {rings.map((i) => {
              const inset = 16 + i * 8
              const color = i % 2 === 0 ? "76,229,194" : "180,144,255"
              const opacity = 0.9 - i * 0.07
              return (
                <div
                  key={i}
                  className="absolute rounded-xl pointer-events-none"
                  style={{
                    inset: `${inset}px`,
                    border: `1px solid rgba(${color},${opacity})`,
                    boxShadow: `0 0 ${12 + i * 2}px rgba(${color},${opacity * 0.55})`,
                    transform: `translateZ(${-i * 16}px)`,
                  }}
                />
              )
            })}

            <img
              src={image}
              alt=""
              className="absolute inset-0 m-auto h-[140px] w-[140px] object-contain"
              style={{ transform: "translateZ(24px)" }}
            />

            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{ boxShadow: "inset 0 0 25px rgba(255,255,255,0.08)" }}
            />
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-muted">
            Upload a design to generate your preview.
          </div>
        )}
      </div>
    </div>
  )
}

/* ----------------------------- BUILD / ORDER SECTION ----------------------------- */

function BuildSection() {
  const [file, setFile] = useState<File | null>(null)
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null)
  const [compressing, setCompressing] = useState(false)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [description, setDescription] = useState("")
  const [size, setSize] = useState<SizeId>("medium")

  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    setFile(f)
    setErrorMsg(null)
    setCompressing(true)
    try {
      const dataUrl = await compressImage(f)
      setPreviewDataUrl(dataUrl)
    } catch {
      setErrorMsg("Couldn't read that image — try a different file.")
    } finally {
      setCompressing(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) {
      setErrorMsg("Please add your name and email so we can reach you.")
      return
    }

    setSubmitting(true)
    setErrorMsg(null)

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          size,
          description,
          imageBase64: previewDataUrl ? previewDataUrl.split(",")[1] : undefined,
          imageName: file?.name,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.")
      }

      window.location.href = "/success"
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.")
      setSubmitting(false)
    }
  }

  return (
    <section id="build" className="px-6 py-10 pb-24 md:px-10 md:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl border border-line bg-white/5 p-6 md:p-10">
          <div className="mb-8">
            <h2 className="font-heading text-4xl tracking-wide md:text-5xl">
              Start Your Custom Build
            </h2>
            <p className="mt-2 max-w-3xl text-muted">
              Upload your design, see a live preview, and send us your details.
              We’ll follow up personally to confirm pricing and next steps.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            {/* LEFT: upload + preview */}
            <div>
              <label className="mb-3 block text-sm font-medium text-ink/90">
                Upload your design
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="mb-2 block w-full text-sm text-ink file:mr-4 file:rounded-xl file:border-0 file:bg-teal file:px-4 file:py-3 file:font-semibold file:text-black"
              />
              {compressing && (
                <p className="mb-4 text-sm text-muted">Processing image…</p>
              )}

              <div className="my-6 flex justify-center">
                <MirrorPreview image={previewDataUrl} />
              </div>

              <div className="space-y-3 text-sm text-muted">
                <div className="rounded-xl border border-line bg-black/40 p-4">
                  Best results: logos, bold artwork, strong contrast images, or clean designs.
                </div>
                <div className="rounded-xl border border-line bg-black/40 p-4">
                  PNG files with transparent backgrounds usually look best in the live preview.
                </div>
              </div>
            </div>

            {/* RIGHT: order details */}
            <div className="space-y-6">
              <div>
                <p className="mb-3 font-num text-xs uppercase tracking-wider text-teal">
                  01 — Choose your size
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {(Object.keys(SIZES) as SizeId[]).map((id) => {
                    const info = SIZES[id]
                    const selected = size === id
                    return (
                      <button
                        type="button"
                        key={id}
                        onClick={() => setSize(id)}
                        className={`rounded-xl border p-4 text-left transition ${
                          selected
                            ? "border-teal bg-teal/10"
                            : "border-line bg-black/30 hover:border-white/25"
                        }`}
                      >
                        <div className="font-semibold">{info.label}</div>
                        <div className="text-sm text-muted">{info.dimensions}</div>
                        <div className="mt-1 font-num text-teal">~${info.price}</div>
                      </button>
                    )
                  })}
                </div>
                <p className="mt-2 text-xs text-muted">
                  Estimated pricing — we’ll confirm the exact price with you directly.
                </p>
              </div>

              <div>
                <p className="mb-3 font-num text-xs uppercase tracking-wider text-teal">
                  02 — Your details
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="rounded-xl border border-line bg-black/30 px-4 py-3 text-sm outline-none focus:border-teal"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-xl border border-line bg-black/30 px-4 py-3 text-sm outline-none focus:border-teal"
                  />
                  <input
                    type="tel"
                    placeholder="Phone (optional)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="rounded-xl border border-line bg-black/30 px-4 py-3 text-sm outline-none focus:border-teal sm:col-span-2"
                  />
                  <textarea
                    placeholder="Tell us about the design — colors, mounting, deadline, anything else"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    className="rounded-xl border border-line bg-black/30 px-4 py-3 text-sm outline-none focus:border-teal sm:col-span-2"
                  />
                </div>
              </div>

              {errorMsg && (
                <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting || compressing}
                className="w-full rounded-xl bg-white px-6 py-3.5 font-semibold text-black shadow-[0_0_20px_rgba(255,255,255,0.2)] transition hover:scale-[1.01] disabled:opacity-60"
              >
                {submitting ? "Sending…" : "Submit Your Design"}
              </button>
              <p className="text-center text-xs text-muted">
                No payment is collected here — we’ll reach out to confirm details first.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}


/* ----------------------------- CONTACT / QUESTIONS ----------------------------- */

function ContactSection() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and question.")
      return
    }
    setSending(true)
    setError(null)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Something went wrong.")
      setSent(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="px-6 py-10 pb-20 md:px-10">
      <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-white/5 p-6 md:p-10">
        <h2 className="mb-2 font-heading text-3xl tracking-wide md:text-4xl">
          Have A Question First?
        </h2>
        <p className="mb-6 text-muted">
          Not ready to start a build? Ask us anything and we’ll get back to you fast.
        </p>

        {sent ? (
          <p className="rounded-xl border border-teal/30 bg-teal/10 p-4 text-teal">
            Thanks — your message is in. We’ll be in touch shortly.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
            <input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl border border-line bg-black/30 px-4 py-3 text-sm outline-none focus:border-teal"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-xl border border-line bg-black/30 px-4 py-3 text-sm outline-none focus:border-teal"
            />
            <textarea
              placeholder="What do you want to know?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="rounded-xl border border-line bg-black/30 px-4 py-3 text-sm outline-none focus:border-teal sm:col-span-2"
            />
            {error && <p className="text-sm text-red-300 sm:col-span-2">{error}</p>}
            <button
              type="submit"
              disabled={sending}
              className="rounded-xl bg-teal px-6 py-3 font-semibold text-black transition hover:scale-[1.02] disabled:opacity-60 sm:col-span-2"
            >
              {sending ? "Sending…" : "Send Question"}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

/* ----------------------------- FOOTER ----------------------------- */

function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8 text-sm text-muted md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-heading tracking-wide text-ink">JL MIRRORS</p>
        <p>Handbuilt custom LED infinity mirrors.</p>
      </div>
    </footer>
  )
}
