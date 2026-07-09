import { useEffect, useRef, useState } from 'react'
import './ScrollClimber.css'

// Vertical layout constants (px)
const SUMMIT_Y = 70 // finish line distance from top
const BASE_PAD = 96 // start line distance from bottom

// Build a checkered grid of <rect>s for the finish line.
function checker(ox, oy, cols, rows, size, aFill, bFill) {
  const cells = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={ox + c * size}
          y={oy + r * size}
          width={size}
          height={size}
          fill={(r + c) % 2 === 0 ? aFill : bFill}
        />
      )
    }
  }
  return cells
}

export default function ScrollClimber() {
  const [progress, setProgress] = useState(0)
  const [viewH, setViewH] = useState(
    typeof window !== 'undefined' ? window.innerHeight : 800
  )
  const raf = useRef(0)

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      setProgress(p)
    }
    const onScroll = () => {
      cancelAnimationFrame(raf.current)
      raf.current = requestAnimationFrame(update)
    }
    const onResize = () => {
      setViewH(window.innerHeight)
      update()
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf.current)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const trackTop = SUMMIT_Y
  const trackBottom = Math.max(trackTop + 120, viewH - BASE_PAD)
  const carY = trackBottom - progress * (trackBottom - trackTop)

  return (
    <>
      {/* Desktop: vertical road the car drives up */}
      <aside className="road-rail" aria-hidden="true">
        {/* road center line (dashed) */}
        <div
          className="road-line"
          style={{ top: trackTop, bottom: viewH - trackBottom }}
        />
        {/* distance travelled, from start line up to the car */}
        <div
          className="road-traveled"
          style={{ top: carY, height: trackBottom - carY }}
        />

        {/* checkered finish line across the road */}
        <div className="finish" style={{ top: trackTop }}>
          <svg viewBox="0 0 80 20" width="80" height="20">
            {checker(28, 6, 6, 2, 4, 'var(--text)', 'var(--bg)')}
          </svg>
        </div>

        {/* the car (top-down), driving up the road */}
        <div className="car" style={{ top: carY }}>
          <svg viewBox="0 0 30 46" width="30" height="46">
            {/* wheels */}
            <g fill="var(--charcoal)">
              <rect x="2" y="9" width="4" height="9" rx="1.5" />
              <rect x="24" y="9" width="4" height="9" rx="1.5" />
              <rect x="2" y="29" width="4" height="9" rx="1.5" />
              <rect x="24" y="29" width="4" height="9" rx="1.5" />
            </g>
            {/* body */}
            <rect x="5" y="3" width="20" height="40" rx="8" fill="var(--car)" stroke="var(--charcoal)" strokeWidth="1.6" />
            {/* windshield + rear window */}
            <rect x="8" y="9" width="14" height="8" rx="3" fill="#cfe0ea" />
            <rect x="8" y="28" width="14" height="7" rx="3" fill="#cfe0ea" opacity="0.85" />
            {/* headlights (front = up) */}
            <circle cx="9.5" cy="5.5" r="1.3" fill="#fff3cf" />
            <circle cx="20.5" cy="5.5" r="1.3" fill="#fff3cf" />
          </svg>
        </div>
      </aside>

      {/* Mobile: slim top progress bar with a car and a finish line */}
      <div className="road-topbar" aria-hidden="true">
        <div className="road-topbar-fill" style={{ width: `${progress * 100}%` }}>
          <span className="road-topbar-car">🚗</span>
        </div>
        <span className="road-topbar-finish" />
      </div>
    </>
  )
}
