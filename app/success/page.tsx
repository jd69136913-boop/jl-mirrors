export default function SuccessPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 py-20 text-center text-ink">
      <div className="max-w-md rounded-3xl border border-line bg-white/5 p-8">
        <h1 className="mb-3 font-heading text-4xl tracking-wide text-teal">
          Design Received
        </h1>
        <p className="mb-5 text-muted">
          Your design and details are in. We’ll review everything and reach out
          shortly to confirm the details and next steps.
        </p>
        <a
          href="/"
          className="inline-block rounded-xl bg-teal px-6 py-3 font-semibold text-black transition hover:scale-[1.02]"
        >
          Back to Home
        </a>
      </div>
    </main>
  )
}
