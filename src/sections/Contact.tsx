import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data/profile'
import { copyToClipboard } from '../utils/copyToClipboard'

export function Contact() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')

  const handleCopyEmail = async () => {
    const copied = await copyToClipboard(profile.email)
    setCopyStatus(copied ? 'copied' : 'error')
    window.setTimeout(() => setCopyStatus('idle'), 2800)
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="section-shell contact-inner">
        <div className="contact-copy"><span className="eyebrow">Get in touch</span><h2 id="contact-title">Let&apos;s build something<br /><span>meaningful.</span></h2><p>I&apos;m interested in joining an engineering-driven startup where I can contribute to real products, solve backend challenges and continue growing as a software engineer.</p><div className="contact-location"><MapPin size={15} /> {profile.location}</div></div>
        <div className="contact-panel">
          <button type="button" className="contact-row copy-row" onClick={handleCopyEmail} aria-live="polite"><span className="contact-icon"><Mail size={18} /></span><span className="contact-row-copy"><small>Email</small><strong>{profile.email}</strong><span className={`copy-feedback ${copyStatus}`} role="status">{copyStatus === 'copied' ? 'Email copied' : copyStatus === 'error' ? 'Could not copy. Try selecting the address.' : 'Copy email address'}</span></span><span className="copy-icon" aria-hidden="true">{copyStatus === 'copied' ? <Check size={17} /> : <Copy size={17} />}</span></button>
          <a className="contact-row" href={`tel:${profile.phone.replaceAll(' ', '')}`}><span className="contact-icon"><Phone size={18} /></span><span className="contact-row-copy"><small>Phone</small><strong>{profile.phone}</strong></span><ArrowUpRight size={16} /></a>
          <a className="contact-row" href={profile.githubUrl} target="_blank" rel="noopener noreferrer"><span className="contact-icon"><Github size={18} /></span><span className="contact-row-copy"><small>GitHub</small><strong>CodeWithMB</strong></span><ArrowUpRight size={16} /></a>
          {profile.linkedinUrl && <a className="contact-row" href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer"><span className="contact-icon"><Linkedin size={18} /></span><span className="contact-row-copy"><small>LinkedIn</small><strong>Connect with me</strong></span><ArrowUpRight size={16} /></a>}
        </div>
      </div>
    </section>
  )
}