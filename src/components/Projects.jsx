import { projects } from '../data/projects.js'

function ProjectCard({ project }) {
  const isLink = project.href && !project.href.startsWith('[')
  const Tag = isLink ? 'a' : 'div'
  const linkProps = isLink
    ? { href: project.href, target: '_blank', rel: 'noreferrer' }
    : {}

  return (
    <Tag className="card" {...linkProps}>
      <div className="card-info">
        <div className="card-head">
          <h3 className="card-title">{project.title}</h3>
          <span className="card-year">{project.year}</span>
        </div>
        <p className="card-blurb">{project.blurb}</p>
        <div className="card-footer">
          {project.tags?.length > 0 && (
            <div className="card-tags">
              {project.tags.map((t, i) => (
                <span key={i} className="card-tag">
                  {t}
                </span>
              ))}
            </div>
          )}
          {isLink && <span className="card-cta">View →</span>}
        </div>
      </div>
    </Tag>
  )
}

export default function Projects() {
  return (
    <div className="project-grid">
      {projects.map((p, i) => (
        <ProjectCard key={i} project={p} index={i} />
      ))}
    </div>
  )
}
