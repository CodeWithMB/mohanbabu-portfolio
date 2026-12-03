import { BookOpenText, GraduationCap, MapPin } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { education, research } from '../data/education'

export function EducationResearch() {
  return (
    <section className="section-shell content-section background-section" id="education" aria-labelledby="education-title">
      <SectionHeading eyebrow="04 / Background" title="Education & research" description="A computer science foundation alongside collaborative applied research." titleId="education-title" />
      <div className="background-grid">
        <article className="background-card education-card">
          <div className="background-card-top"><span className="background-icon"><GraduationCap size={19} /></span><span className="background-date">{education.duration}</span></div>
          <h3>{education.institution}</h3>
          <p className="background-subtitle">{education.degree}</p>
          <p className="education-location"><MapPin size={14} /> {education.campus}</p>
          <p className="education-description">{education.description}</p>
          <div className="education-score"><span>CGPA</span><strong>{education.cgpa}</strong></div>
        </article>
        <article className="background-card research-card">
          <div className="background-card-top"><span className="background-icon research-icon"><BookOpenText size={18} /></span><span className="background-date">{research.date}</span></div>
          <span className="research-label">Co-authored publication</span>
          <h3>{research.title}</h3>
          <p className="research-description">{research.description}</p>
          <p className="research-publication">{research.publication}</p>
        </article>
      </div>
    </section>
  )
}