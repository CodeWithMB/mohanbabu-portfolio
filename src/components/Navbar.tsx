import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'

const navigation = [
  ['Home', 'home'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Education', 'education'],
  ['Contact', 'contact'],
] as const

export function Navbar() {
  const activeSection = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (menuOpen) firstLinkRef.current?.focus()
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="identity" href="#home" onClick={() => setMenuOpen(false)} aria-label="Mohan Babu, home">
          <span className="identity-mark">MB<span>.</span></span>
          <span className="identity-copy"><strong>Mohan Babu</strong><small>Developer</small></span>
        </a>
        <div className="desktop-nav">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? 'nav-link active' : 'nav-link'} aria-current={activeSection === id ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </div>
        <a className="nav-contact" href="#contact">Let&apos;s talk <ArrowUpRight size={14} /></a>
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div id="mobile-navigation" className={`mobile-nav${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
          {navigation.map(([label, id], index) => (
            <a
              ref={index === 0 ? firstLinkRef : undefined}
              key={id}
              href={`#${id}`}
              tabIndex={menuOpen ? 0 : -1}
              aria-current={activeSection === id ? 'location' : undefined}
              onClick={closeMenu}
            >
              <span>{label}</span><ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}