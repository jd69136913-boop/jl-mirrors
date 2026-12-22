"use client"

import { useRef, useState } from "react"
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

const LED_COLORS = [
  { id: "blue", label: "Blue", rgb: "70,120,255" },
  { id: "teal", label: "Teal", rgb: "76,229,194" },
  { id: "red", label: "Red", rgb: "255,72,60" },
  { id: "violet", label: "Violet", rgb: "180,144,255" },
  { id: "white", label: "White", rgb: "235,240,255" },
  { id: "cycle", label: "Color cycle", rgb: "255,72,60" },
] as const

type LedColorId = (typeof LED_COLORS)[number]["id"]
type MirrorShape = "square" | "round"

const TUNNEL_DEPTH = 11
const DESIGN_ECHOES = 4

function MirrorPreview({
  image,
  color,
  shape,
}: {
  image: string | null
  color: LedColorId
  shape: MirrorShape
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const led = LED_COLORS.find((c) => c.id === color) ?? LED_COLORS[0]
  const radius = shape === "round" ? "9999px" : "14px"

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -12, y: px * 12 })
  }

  return (
    <div
      className="relative aspect-square w-full max-w-[340px]"
      style={{ perspective: "900px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      {/* glow the mirror throws onto the wall */}
      <div
        className={`tunnel-pulse pointer-events-none absolute -inset-6 ${color === "cycle" ? "led-cycle" : ""}`}
        style={{
          borderRadius: radius,
          background: `radial-gradient(circle at center, rgba(${led.rgb},0.35), transparent 70%)`,
          filter: "blur(28px)",
        }}
      />

      <div
        className="relative h-full w-full transition-transform duration-200 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {/* frame */}
        <div
          className="absolute inset-0 border border-white/10 bg-[#050507] shadow-[0_25px_60px_rgba(0,0,0,0.7)]"
          style={{ borderRadius: radius, padding: "6%" }}
        >
          {/* glass */}
          <div
            className="relative h-full w-full overflow-hidden bg-black"
            style={{ borderRadius: radius }}
          >
            {/* LED tunnel: dotted rings read like real LED strips repeating into the depth */}
            <div className={`absolute inset-0 ${color === "cycle" ? "led-cycle" : ""}`}>
              {Array.from({ length: TUNNEL_DEPTH }, (_, i) => {
                const fade = 1 - i / TUNNEL_DEPTH
                const dot = Math.max(1.5, 4 - i * 0.3)
                return (
                  <div
                    key={i}
                    className="pointer-events-none absolute"
                    style={{
                      inset: `${2 + i * 3.4}%`,
                      borderRadius: radius,
                      border: `${dot}px dotted rgba(${led.rgb},${0.95 * fade})`,
                      boxShadow: `0 0 ${10 - i * 0.6}px rgba(${led.rgb},${0.45 * fade}), inset 0 0 ${10 - i * 0.6}px rgba(${led.rgb},${0.25 * fade})`,
                    }}
                  />
                )
              })}
            </div>

            {image ? (
              <>
                {/* echoes of the design receding into the mirror, like the real builds */}
                {Array.from({ length: DESIGN_ECHOES }, (_, j) => DESIGN_ECHOES - 1 - j).map((j) => (
                  <img
                    key={j}
                    src={image}
                    alt={j === 0 ? "Your design inside the mirror preview" : ""}
                    aria-hidden={j !== 0}
                    className="pointer-events-none absolute inset-0 m-auto h-[56%] w-[56%] object-contain"
                    style={{
                      transform: `translateY(${-j * 3.5}%) scale(${1 - j * 0.07})`,
                      opacity: j === 0 ? 1 : 0.42 - j * 0.09,
                      filter:
                        j === 0
                          ? `drop-shadow(0 0 10px rgba(${led.rgb},0.45))`
                          : "blur(0.5px)",
                    }}
                  />
                ))}
              </>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
                <p
                  className="font-heading text-3xl tracking-wide sm:text-4xl"
                  style={{
                    color: `rgb(${led.rgb})`,
                    textShadow: `0 0 18px rgba(${led.rgb},0.8)`,
                  }}
                >
                  Your design here
                </p>
                <p className="mt-1 text-xs text-muted">Add a file to light it up</p>
              </div>
            )}

            {/* glass sheen */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                borderRadius: radius,
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0) 38%)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ----------------------------- DESIGN UPLOAD ----------------------------- */

function DesignDropzone({
  file,
  thumbUrl,
  busy,
  onFile,
  onClear,
}: {
  file: File | null
  thumbUrl: string | null
  busy: boolean
  onFile: (f: File) => void
  onClear: () => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  function pick(files: FileList | null | undefined) {
    const f = files?.[0]
    if (f) onFile(f)
  }

  const input = (
    <input
      ref={inputRef}
      type="file"
      accept="image/*"
      className="sr-only"
      onChange={(e) => {
        pick(e.target.files)
        e.target.value = ""
      }}
    />
  )

  if (file) {
    return (
      <div className="flex items-center gap-4 rounded-2xl border border-teal/40 bg-teal/5 p-3 shadow-[0_0_24px_rgba(76,229,194,0.12)]">
        {input}
        <div
          className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-line"
          style={{
            backgroundColor: "#222",
            backgroundImage:
              "linear-gradient(45deg,#2c2c30 25%,transparent 25%,transparent 75%,#2c2c30 75%),linear-gradient(45deg,#2c2c30 25%,transparent 25%,transparent 75%,#2c2c30 75%)",
            backgroundSize: "12px 12px",
            backgroundPosition: "0 0,6px 6px",
          }}
        >
          {thumbUrl && <img src={thumbUrl} alt="" className="h-full w-full object-contain" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{file.name}</p>
          <p className="text-xs text-muted">
            {busy ? "Getting it ready…" : `${(file.size / 1024 / 1024).toFixed(1)} MB · ready to send`}
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-1.5 sm:flex-row">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold transition hover:bg-white/10"
          >
            Replace
          </button>
          <button
            type="button"
            onClick={onClear}
            className="rounded-lg px-3 py-1.5 text-xs text-muted transition hover:text-ink"
          >
            Remove
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
    {input}
    <button
      type="button"
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        pick(e.dataTransfer.files)
      }}
      className={`group relative block w-full overflow-hidden rounded-2xl border-2 border-dashed px-6 py-8 text-center transition ${
        dragging
          ? "border-teal bg-teal/10 shadow-[0_0_40px_rgba(76,229,194,0.25)]"
          : "border-teal/35 bg-black/40 hover:border-teal/70 hover:bg-teal/5"
      }`}
    >
      <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-teal/50 shadow-[0_0_22px_rgba(76,229,194,0.35)] transition group-hover:scale-105">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-teal/30">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-teal" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 16V4" />
            <path d="M7 9l5-5 5 5" />
            <path d="M5 20h14" />
          </svg>
        </span>
      </span>
      <span className="block font-heading text-2xl tracking-wide">
        {dragging ? "Drop it here" : "Add your design"}
      </span>
      <span className="mt-1 block text-sm text-muted">
        <span className="hidden sm:inline">Drag a file here or </span>
        <span className="text-teal underline-offset-4 group-hover:underline">choose a file</span>
        <span className="sm:hidden"> from your phone</span>
      </span>
      <span className="mt-3 block font-num text-[11px] uppercase tracking-wider text-muted/80">
        Logo · artwork · photo · sketch
      </span>
    </button>
    </>
  )
}

const DESIGN_EXAMPLES = [
  { src: "/images/mirror-dj-magic.jpg", label: "Logos & signs", alt: "DJ Magic crown monogram infinity mirror" },
  { src: "/images/mirror6.jpg", label: "Pets & portraits", alt: "Pet portrait infinity mirror" },
  { src: "/images/mirror12.jpg", label: "Cars & trucks", alt: "Porsche outline infinity mirror" },
]

function DesignExamples() {
  return (
    <div>
      <p className="mb-2 text-xs text-muted">Designs that come out great</p>
      <div className="grid grid-cols-3 gap-2">
        {DESIGN_EXAMPLES.map((ex) => (
          <a
            key={ex.src}
            href="#gallery"
            className="group relative block aspect-[4/5] overflow-hidden rounded-xl border border-line"
          >
            <img
              src={ex.src}
              alt={ex.alt}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-2 pb-1.5 pt-6 text-[11px] font-semibold leading-tight">
              {ex.label}
            </span>
          </a>
        ))}
      </div>
      <p className="mt-3 text-xs leading-5 text-muted">
        Bold shapes and strong contrast glow best. A PNG with a see-through background previews
        cleanest, but a phone photo of a sketch works too.
      </p>
    </div>
  )
}

/* ----------------------------- BUILD / ORDER SECTION ----------------------------- */

function BuildSection() {
  const [file, setFile] = useState<File | null>(null)
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null)
  const [displayUrl, setDisplayUrl] = useState<string | null>(null)
  const [compressing, setCompressing] = useState(false)
  const [ledColor, setLedColor] = useState<LedColorId>("blue")
  const [shape, setShape] = useState<MirrorShape>("square")

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [description, setDescription] = useState("")
  const [size, setSize] = useState<SizeId>("medium")

  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  async function handleFile(f: File) {
    if (f.type && !f.type.startsWith("image/")) {
      setErrorMsg("That file isn't an image. Try a PNG, JPG, or a photo from your phone.")
      return
    }
    setFile(f)
    setPreviewDataUrl(null)
    setErrorMsg(null)
    setCompressing(true)
    // Show the original in the preview so transparent PNGs keep their see-through background;
    // the compressed JPEG is only what gets attached to the order email.
    setDisplayUrl((old) => {
      if (old) URL.revokeObjectURL(old)
      return URL.createObjectURL(f)
    })
    try {
      const dataUrl = await compressImage(f)
      setPreviewDataUrl(dataUrl)
    } catch {
      setErrorMsg("Couldn't read that image — try a different file.")
      clearFile()
    } finally {
      setCompressing(false)
    }
  }

  function clearFile() {
    setFile(null)
    setPreviewDataUrl(null)
    setDisplayUrl((old) => {
      if (old) URL.revokeObjectURL(old)
      return null
    })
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
          ledColor: LED_COLORS.find((c) => c.id === ledColor)?.label,
          shape: shape === "round" ? "Round" : "Square",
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
            <div className="space-y-6">
              <div>
                <p className="mb-3 font-num text-xs uppercase tracking-wider text-teal">
                  01 — Upload your design
                </p>
                <DesignDropzone
                  file={file}
                  thumbUrl={displayUrl}
                  busy={compressing}
                  onFile={handleFile}
                  onClear={clearFile}
                />
              </div>

              <div className="rounded-2xl border border-line bg-black/40 p-5">
                <div className="flex justify-center py-4">
                  <MirrorPreview image={displayUrl} color={ledColor} shape={shape} />
                </div>

                <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="mb-2 text-xs text-muted">LED color</p>
                    <div className="flex gap-2">
                      {LED_COLORS.map((c) => (
                        <button
                          type="button"
                          key={c.id}
                          onClick={() => setLedColor(c.id)}
                          aria-label={c.label}
                          aria-pressed={ledColor === c.id}
                          title={c.label}
                          className={`h-7 w-7 rounded-full border-2 transition ${
                            ledColor === c.id ? "scale-110 border-ink" : "border-transparent hover:scale-105"
                          }`}
                          style={{
                            background:
                              c.id === "cycle"
                                ? "conic-gradient(#ff483c, #ffd23c, #4ce5c2, #4678ff, #b490ff, #ff483c)"
                                : `rgb(${c.rgb})`,
                            boxShadow: `0 0 12px rgba(${c.rgb},0.6)`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-xs text-muted">Shape</p>
                    <div className="flex rounded-lg border border-line p-0.5 text-xs">
                      {(["square", "round"] as const).map((s) => (
                        <button
                          type="button"
                          key={s}
                          onClick={() => setShape(s)}
                          aria-pressed={shape === s}
                          className={`rounded-md px-3 py-1.5 capitalize transition ${
                            shape === s ? "bg-white/15 text-ink" : "text-muted hover:text-ink"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-xs text-muted">
                  Rough preview only. The real mirror has far more depth and glow.
                </p>
              </div>

              <DesignExamples />
            </div>

            {/* RIGHT: order details */}
            <div className="space-y-6">
              <div>
                <p className="mb-3 font-num text-xs uppercase tracking-wider text-teal">
                  02 — Choose your size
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
                  03 — Your details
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
