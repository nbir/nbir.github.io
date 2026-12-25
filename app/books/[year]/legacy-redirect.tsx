'use client'

import { useEffect } from 'react'

export default function LegacyRedirect({ year }: { year: string }) {
  const href = `/books#${year}`

  useEffect(() => {
    // GitHub Pages serves a static file, so retain a real fallback link as
    // well as redirecting after hydration. Preserve old per-book anchors.
    const hash = window.location.hash.slice(1)
    const destination = hash && /^[a-z0-9-]+$/.test(hash)
      ? `/books#${year}-${hash}`
      : href
    window.location.replace(destination)
  }, [year, href])

  return (
    <section>
      <h1 className="title font-semibold text-2xl tracking-tighter mb-4">Books — {year}</h1>
      <p>The reading journal has moved to a single page.</p>
      <a href={href} className="underline underline-offset-4">Continue to {year}</a>
    </section>
  )
}
