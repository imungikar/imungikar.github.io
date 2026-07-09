import { useState } from 'react'
import { readings } from '../data/readings.js'

export default function Readings() {
  const [open, setOpen] = useState(false)

  return (
    <section id="readings" className="section reveal">
      <button
        className="readings-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span className="readings-label">Readings</span>
        <span className="readings-hint">{open ? 'hide' : 'show'}</span>
        <span className="readings-chevron">▾</span>
      </button>

      <div className={`readings-drawer${open ? ' open' : ''}`}>
        <div className="readings-drawer-inner">
          <ul className="readings-bullets">
            {readings.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
