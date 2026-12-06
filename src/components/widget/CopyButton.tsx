'use client'

import { useState } from 'react'

/** Tombol salin ke clipboard dengan umpan balik "Tersalin". */
export function CopyButton({
  text,
  label,
  ariaLabel,
  className = '',
}: {
  text: string
  label: string
  ariaLabel?: string
  className?: string
}) {
  const [tersalin, setTersalin] = useState(false)

  async function salin() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Cadangan untuk browser lama / non-HTTPS.
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'absolute'
      ta.style.left = '-9999px'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setTersalin(true)
    setTimeout(() => setTersalin(false), 2000)
  }

  return (
    <button type="button" onClick={salin} aria-label={ariaLabel} className={`cursor-pointer ${className}`}>
      <span aria-live="polite">{tersalin ? 'Tersalin' : label}</span>
    </button>
  )
}
