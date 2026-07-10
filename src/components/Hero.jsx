import { useState } from 'react'
import { Icon } from './Icons.jsx'
import { profile } from '../data/profile.js'

function EmailButton({ email }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      // clipboard may be unavailable; fall through to visual feedback anyway
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }

  return (
    <div className="email-btn-wrap">
      <button
        className={`email-copy-btn${copied ? ' copied' : ''}`}
        onClick={copy}
        aria-label="Copy email address"
        title={email}
      >
        <Icon name={copied ? 'check' : 'mail'} />
      </button>
      {copied && <span className="copied-label">copied</span>}
    </div>
  )
}

function InfoBox({ box }) {
  return (
    <div className={`info-box${box.live ? ' info-box-live' : ''}`}>
      <div className="label-row">
        <span className="label">{box.label}</span>
        {box.live ? (
          <span className="live-badge">Live</span>
        ) : (
          box.badge && <span className="year-badge">{box.badge}</span>
        )}
      </div>
      <div className="value-row">
        {box.logo && (
          <img
            className="logo"
            src={box.logo}
            alt=""
            style={box.logoSize ? { width: box.logoSize, height: box.logoSize } : undefined}
          />
        )}
        <div className="value-stack">
          <span className="value">{box.value}</span>
          {box.subValue && <span className="sub-value">{box.subValue}</span>}
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <header className="hero-container">
      <div className="hero">
        <div className="hero-left">
          <h1>
            {profile.highlight &&
            profile.name.includes(profile.highlight) ? (
              <>
                {profile.name.split(profile.highlight)[0]}
                <span>{profile.highlight}</span>
                {profile.name.split(profile.highlight)[1]}
              </>
            ) : (
              profile.name
            )}
          </h1>
          {profile.role && (
            <p className="hero-descriptor" style={{ marginTop: 0 }}>
              {profile.role}
            </p>
          )}
          <p className="hero-descriptor">{profile.descriptor}</p>

          <div className="social-links">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                title={s.label}
              >
                <Icon name={s.icon} />
              </a>
            ))}
            <EmailButton email={profile.email} />
          </div>
        </div>

        <div className="info-grid">
          {profile.infoBoxes.map((box, i) => (
            <InfoBox key={i} box={box} />
          ))}
        </div>
      </div>
    </header>
  )
}
