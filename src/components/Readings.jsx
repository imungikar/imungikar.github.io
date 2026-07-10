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
        <span className="readings-label">Current Readings</span>
        <span className="readings-hint">{open ? 'hide' : 'show'}</span>
        <span className="readings-chevron">▾</span>
      </button>

      <div className={`readings-drawer${open ? ' open' : ''}`}>
        <div className="readings-drawer-inner">
          <div className="readings-topics">
            {readings.map((topic, i) => (
              <div className="reading-topic" key={i}>
                <span className="reading-topic-label">{topic.topic}</span>
                <ul className="readings-bullets">
                  {topic.items.map((line, j) => (
                    <li key={j}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
