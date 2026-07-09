import { useState } from 'react'
import { experiences } from '../data/experiences.js'

function ExperienceItem({ item, index }) {
  const [open, setOpen] = useState(index === 0)

  return (
    <div className={`exp-item${open ? ' open' : ''}`}>
      <button
        className="exp-header"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span className="exp-logo-wrap">
          {item.logo ? (
            <img className="exp-logo" src={item.logo} alt="" />
          ) : (
            <span className="exp-logo-placeholder">
              {item.company.replace(/[[\]]/g, '').trim().charAt(0) || '·'}
            </span>
          )}
        </span>
        <span className="exp-info">
          <span className="exp-company">{item.company}</span>
          <span className="exp-role">{item.role}</span>
        </span>
        <span className="exp-date">{item.date}</span>
        <span className="exp-chevron">▾</span>
      </button>

      <div className="exp-drawer">
        <div className="exp-drawer-inner">
          {item.headline && <p className="exp-headline">{item.headline}</p>}
          <ul className="exp-list">
            {item.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
          {item.link && (
            <a
              className="exp-link"
              href={item.link.href}
              target="_blank"
              rel="noreferrer"
            >
              {item.link.label}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <div>
      {experiences.map((item, i) => (
        <ExperienceItem key={i} item={item} index={i} />
      ))}
    </div>
  )
}
