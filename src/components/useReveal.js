import { useEffect } from 'react'

// Adds `.in` to any `.reveal` element as it scrolls into view.
// Designed so nothing can get "stuck" hidden — sections near the
// footer always reveal, and there's a fallback if anything is missed.
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))
    if (!els.length) return

    const revealAll = () => els.forEach((el) => el.classList.add('in'))

    // No observer support, or user prefers reduced motion → just show everything.
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      revealAll()
      return
    }

    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            obs.unobserve(entry.target)
          }
        })
      },
      // threshold 0 = reveal as soon as any pixel enters; the small
      // negative bottom margin makes it trigger just before fully in view.
      { threshold: 0, rootMargin: '0px 0px -60px 0px' }
    )
    els.forEach((el) => io.observe(el))

    // Safety net: reveal anything already within a screen of the viewport
    // shortly after mount, in case the observer's first pass missed it.
    const t = setTimeout(() => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top < window.innerHeight * 1.5) el.classList.add('in')
      })
    }, 400)

    return () => {
      clearTimeout(t)
      io.disconnect()
    }
  }, [])
}
