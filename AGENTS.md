<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Working on this site

Next.js 16 + React 19 + Tailwind 4, deployed on Vercel from `main`. Pushing to `main` deploys
automatically; there is no separate deploy step. Live at https://jl-mirrors.vercel.app

## Adding a build to the gallery

1. Put the file in `public/images/`.
2. Add one entry to the `GALLERY` array at the top of `app/page.tsx`. Newest first.

```ts
{ type: "image", src: "/images/NAME.jpg", alt: "Custom ... infinity mirror" }
{ type: "video", src: "/images/NAME.mp4", poster: "/images/NAME-poster.jpg", alt: "..." }
```

Every entry needs a real `alt` description — it is what search engines and screen readers get.
Gallery videos autoplay muted, so each one also needs a `poster`, or the tile sits black while
the clip loads.

## Media settings

Photos and clips come off a phone at 3–90 MB. Never commit them untouched.

**Photos:** long edge 1600 px, JPEG quality 82, which lands at 100–400 KB. Phone photos often
carry an EXIF rotation tag; bake the rotation into the pixels rather than relying on the tag, and
look at the result to confirm it is upright before committing.

**Videos:** 720p H.264, plus a poster frame pulled from the clip itself.

```
ffmpeg -i IN.mp4 -c:v libx264 -preset medium -crf 27 -maxrate 1600k -bufsize 3200k \
  -vf scale=-2:720 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart OUT.mp4
ffmpeg -ss 2 -i OUT.mp4 -frames:v 1 -q:v 4 OUT-poster.jpg
```

For a clip shot sideways, use `-vf "transpose=2,scale=-2:720"` (rotates 90° counter-clockwise).
Expect 1–3 MB per clip. A 45-second clip is too long for a gallery tile; trim to about 10 seconds
of the best-framed part with `-ss START -t 10`.

As of 2026-09-26 the whole page carries about 12 MB of media (4 MB photos, 8 MB video), down from
55 MB. Keep it near there — most visitors arrive on a phone.

## Careful

- **Do not submit the site's own forms while testing.** `app/api/order` and `app/api/contact`
  both email *and* text the owner on every submission. See SETUP.md.
- **Do not restore this project from `jl-mirrors-all-branches.bundle`** on the backup drive. That
  bundle stops at May 2026 and is missing months of work, including the pricing step, the order
  and question forms, and most of the gallery. GitHub is the only current source.
