import { useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectPreviewModal } from '../components/ProjectPreviewModal'
import { SectionHeading } from '../components/SectionHeading'
import { projects } from '../data/projects'
import type { Project } from '../types'

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section className="section-shell content-section" id="projects" aria-labelledby="projects-title">
      <SectionHeading eyebrow="02 / Selected work" title="Projects built around real engineering problems" description="Developer tools and applications built to solve practical problems through thoughtful software engineering." titleId="projects-title" />
      <div className="case-study-list">
        {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onPreview={setSelectedProject} />)}
      </div>
      <ProjectPreviewModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}