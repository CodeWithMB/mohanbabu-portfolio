import { ArrowUp, Github } from 'lucide-react'
import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="site-footer"><div className="section-shell footer-inner"><a className="footer-brand" href="#home"><span className="identity-mark">MB<span>.</span></span><span>{profile.name}</span></a><span className="copyright">© {new Date().getFullYear()} {profile.name}</span><div className="footer-links"><a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={17} /></a><a href="#home" aria-label="Back to top"><ArrowUp size={17} /></a></div></div></footer>
  )
}