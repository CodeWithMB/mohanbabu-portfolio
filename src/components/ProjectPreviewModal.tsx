import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Project } from '../types'
import { ProjectVisual } from './ProjectVisual'
import { TechBadge } from './TechBadge'

interface ProjectPreviewModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectPreviewModal({ project, onClose }: ProjectPreviewModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        const dialog = document.getElementById('project-preview-dialog')
        const focusable = dialog?.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])')
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus()
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section id="project-preview-dialog" className="preview-dialog" role="dialog" aria-modal="true" aria-labelledby="preview-title" aria-describedby="preview-description" tabIndex={-1}>
        <div className="modal-header">
          <div><span className="eyebrow">Project preview</span><h2 id="preview-title">{project.name}</h2></div>
          <button ref={closeButtonRef} className="icon-button" type="button" onClick={onClose} aria-label="Close project preview"><X size={19} /></button>
        </div>
        <div className="modal-visual"><ProjectVisual kind={project.kind} /></div>
        <div className="modal-details">
          <p id="preview-description">{project.description}</p>
          <div className="tech-list">{project.technologies.map((technology) => <TechBadge key={technology}>{technology}</TechBadge>)}</div>
          {project.screenshots?.length ? (
            <div className="screenshot-strip" aria-label="Project screenshots">
              {project.screenshots.map((screenshot) => <img key={screenshot} src={screenshot} alt={`${project.name} screenshot`} loading="lazy" />)}
            </div>
          ) : <p className="placeholder-note">Illustrative preview only. Project screenshots and demo media can be added here.</p>}
          {project.demoVideoUrl && <video className="demo-video" src={project.demoVideoUrl} controls preload="none" aria-label={`${project.name} demo video`} />}
          {project.githubUrl && <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noopener noreferrer">View repository <ArrowUpRight size={16} /></a>}
        </div>
      </section>
    </div>
  )
}