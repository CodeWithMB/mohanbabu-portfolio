import { MapPin } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { TechBadge } from '../components/TechBadge'
import { experience } from '../data/experience'

export function Experience() {
  return (
    <section className="section-shell content-section" id="experience" aria-labelledby="experience-title">
      <SectionHeading eyebrow="01 / Experience" title="Where I contribute" description="Building software for real-world workflows and engineering challenges." titleId="experience-title" />
      <article className="experience-card">
        <header className="experience-heading"><div><span className="company-name">{experience.company}</span><h3>{experience.role}</h3></div><div className="experience-meta"><span>{experience.period}</span><span><MapPin size={14} /> {experience.location}</span></div></header>
        <div className="experience-copy">{experience.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        <div className="experience-project"><span className="project-mini-label">PRODUCT</span><strong>{experience.project}</strong><span className="experience-project-desc">{experience.projectDescription}</span></div>
        <div className="experience-stack"><span className="project-mini-label">TECHNOLOGY</span><div className="tech-list">{experience.technologies.map((technology) => <TechBadge key={technology}>{technology}</TechBadge>)}</div></div>
      </article>
    </section>
  )
}