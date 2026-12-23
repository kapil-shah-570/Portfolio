'use client'

/**
 * Runs a small script during HTML parsing, before first paint (e.g. applying the saved theme).
 * Pattern from the Next.js 16 guide "Preventing flash before hydration": the server renders
 * type="text/javascript" so the browser executes it; the client renders type="text/plain"
 * so React doesn't warn about rendering a <script>. suppressHydrationWarning covers the mismatch.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
