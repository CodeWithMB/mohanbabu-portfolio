import { ArrowDown, ArrowDownToLine, ArrowUpRight, Github } from 'lucide-react'
import { profile } from '../data/profile'
import { AvailabilityBadge } from '../components/AvailabilityBadge'
import { TechnologyIconGroup } from '../components/TechnologyIconGroup'

const heroTechnologies = ['TypeScript', 'JavaScript', 'Node.js', 'PostgreSQL', 'React', 'Tailwind CSS', 'Express.js']

export function Hero() {
  return (
    <section className="hero section-shell" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <span className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> Software engineer · Bengaluru, India</span>
        <h1 id="hero-title">Building useful software,<br /><span>thoughtfully.</span></h1>
        <p className="hero-role">{profile.title}</p>
        <p className="hero-intro">I build practical full-stack applications with a strong focus on backend engineering, API design, and database-driven systems.</p>
        <p className="hero-support">Currently contributing to real-world software at AdeptView while building developer tools and working with TypeScript, Node.js, React, Express.js, and PostgreSQL.</p>
        <AvailabilityBadge />
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">View projects <ArrowDown size={16} /></a>
          <a className="button button-outline" href={profile.resumePath} download="Mohan-Babu-Resume.pdf">Download resume <ArrowDownToLine size={16} /></a>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
          <span className="social-location">Open to Bengaluru-based roles</span>
        </div>
      </div>
      <div className="hero-aside">
        <div className="portrait-frame">
          <img src={profile.imagePath} alt="Mohan Babu, Full-Stack Software Developer" width="460" height="600" fetchPriority="high" />
        </div>
        <div className="hero-toolkit">
          <span className="stack-label">CURRENT TOOLKIT</span>
          <TechnologyIconGroup names={heroTechnologies} className="hero-toolkit-icons" idPrefix="hero" label="Current toolkit" variant="compact" iconSize={34} />
        </div>
      </div>
    </section>
  )
}