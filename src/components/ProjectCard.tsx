import { ArrowDownRight, ArrowUpRight, Eye } from 'lucide-react'
import type { Project } from '../types'
import { ProjectVisual } from './ProjectVisual'
import { TechBadge } from './TechBadge'

interface ProjectCardProps {
  project: Project
  index: number
  onPreview: (project: Project) => void
}

export function ProjectCard({ project, index, onPreview }: ProjectCardProps) {
  const reversed = index % 2 === 1

  return (
    <article className={`case-study${reversed ? ' case-study-reversed' : ''}`}>
      <div className="case-study-visual">
        <header className="case-study-intro">
          <div className="case-study-kicker"><span className="project-number">{String(index + 1).padStart(2, '0')} /</span><span>{project.category}</span></div>
          <h3 id={`project-${project.id}-title`}>{project.name}</h3>
          <p className="project-tagline">{project.tagline}</p>
        </header>
        <ProjectVisual kind={project.kind} />
      </div>
      <div className="case-study-content">
        <p className="project-status"><span className="status-dot" />{project.status}</p>
        <p className="project-description">{project.description}</p>
        <div className="engineering-highlights">
          <h4>What it does</h4>
          <ul>{project.highlights.map((highlight) => <li key={highlight.title}><span className="highlight-marker" aria-hidden="true">↳</span><span><strong>{highlight.title}</strong><span className="highlight-description">{highlight.description}</span></span></li>)}</ul>
        </div>
        <div className="project-stack">
          <h4>Built with</h4>
          <div className="tech-list">{project.technologies.map((technology) => <TechBadge key={technology}>{technology}</TechBadge>)}</div>
        </div>
        <div className="project-actions">
          <button type="button" className="project-action" onClick={() => onPreview(project)}><Eye size={16} /> Preview interface <ArrowDownRight size={15} /></button>
          {project.githubUrl ? (
            <a className="project-action project-repo" href={project.githubUrl} target="_blank" rel="noopener noreferrer">View repository <ArrowUpRight size={16} /></a>
          ) : null}
        </div>
      </div>
    </article>
  )
}