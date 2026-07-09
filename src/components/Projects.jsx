import { projects } from '../data/projects.js'

function ProjectCard({ project, index }) {
  const isLink = project.href && !project.href.startsWith('[')
  const Tag = isLink ? 'a' : 'div'
  const linkProps = isLink
    ? { href: project.href, target: '_blank', rel: 'noreferrer' }
    : {}

  return (
    <Tag className="card" {...linkProps}>
      <div className="card-media">
        {project.image ? (
          <img className="card-img" src={project.image} alt={project.title} />
        ) : (
          <div className="card-placeholder">
            <span className="card-placeholder-index">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        )}
      </div>
      <div className="card-info">
        <div className="card-info-top">
          <h3 className="card-title">{project.title}</h3>
          <span className="card-year">{project.year}</span>
        </div>
        <p className="card-tagline">{project.tagline}</p>
        {project.tags?.length > 0 && (
          <div className="card-tags">
            {project.tags.map((t, i) => (
              <span key={i} className="card-tag">
                {t}
              </span>
            ))}
          </div>
        )}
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
