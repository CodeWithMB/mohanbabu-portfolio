import { SectionHeading } from '../components/SectionHeading'
import { TechnologyIconGroup } from '../components/TechnologyIconGroup'
import { technologies } from '../data/skills'

export function Skills() {
  return (
    <section className="section-shell content-section" id="skills" aria-labelledby="skills-title">
      <SectionHeading eyebrow="03 / Technical toolkit" title="Technologies I work with" description="A practical stack for building, connecting, and securing applications." titleId="skills-title" />
      <TechnologyIconGroup names={technologies.map((technology) => technology.name)} className="technology-gallery" idPrefix="skills" label="Technology icons" />
    </section>
  )
}