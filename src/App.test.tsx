import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('portfolio experience', () => {
  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it('presents the role, availability, supplied portrait, and resume action', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /building useful software/i })).toBeInTheDocument()
    expect(screen.getByText('Available for full-time opportunities')).toBeInTheDocument()
    expect(screen.getByText('March 2027')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /mohan babu/i })).toHaveAttribute('src', '/images/mohanbabu.jpeg')
    expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute('download', 'Mohan-Babu-Resume.pdf')
  })

  it('shows only the six requested Hero toolkit icons', () => {
    const { container } = render(<App />)
    const toolkit = within(container.querySelector('.hero-toolkit-icons')!)
    expect(Array.from(toolkit.getAllByRole('button')).map((button) => button.getAttribute('aria-label'))).toEqual([
      'TypeScript', 'JavaScript', 'Node.js', 'PostgreSQL', 'React', 'Tailwind CSS', 'Express.js',
    ])
    expect(toolkit.getByRole('button', { name: 'TypeScript' }).querySelector('svg')).toHaveAttribute('width', '34')
    expect(toolkit.getByRole('button', { name: 'Express.js' }).querySelector('svg')).toHaveAttribute('width', '34')
    fireEvent.focus(toolkit.getByRole('button', { name: 'TypeScript' }))
    expect(screen.getByRole('tooltip')).toHaveTextContent('TypeScript')
  })

  it('does not render a LinkedIn action when no profile URL is configured', () => {
    render(<App />)
    expect(screen.queryByRole('link', { name: /linkedin/i })).not.toBeInTheDocument()
  })

  it('renders the two alternating case studies and education with research', () => {
    const { container } = render(<App />)
    const caseStudies = container.querySelectorAll('.case-study')
    expect(caseStudies).toHaveLength(2)
    expect(caseStudies[0]).not.toHaveClass('case-study-reversed')
    expect(caseStudies[1]).toHaveClass('case-study-reversed')
    expect(caseStudies[0].querySelector('.case-study-visual h3')).toHaveTextContent('RouteLens')
    expect(caseStudies[0].querySelector('.case-study-visual .project-tagline')).toHaveTextContent('Understand your Express.js API without jumping between files.')
    expect(caseStudies[0].querySelector('.case-study-content h3')).not.toBeInTheDocument()
    expect(caseStudies[1].querySelector('.case-study-visual h3')).toHaveTextContent('AI-Powered Recruitment Management System')
    expect(caseStudies[1].querySelector('.case-study-visual .project-tagline')).toHaveTextContent('Simplifying recruitment workflows through a unified hiring platform.')
    expect(caseStudies[1].querySelector('.case-study-content h3')).not.toBeInTheDocument()
    expect(caseStudies[0].querySelector('.project-description')).toHaveTextContent('RouteLens is a VS Code extension that analyses Express.js applications to discover API endpoints, connect routes to controllers, and inspect authentication and authorization middleware using AST-based source-code analysis.')
    expect(caseStudies[1].querySelector('.project-description')).toHaveTextContent('A full-stack recruitment platform that helps recruiters and administrators manage job postings, applications, and candidate evaluation through dedicated dashboards.')
    expect(caseStudies[0].querySelectorAll('.engineering-highlights li')).toHaveLength(3)
    expect(caseStudies[1].querySelectorAll('.engineering-highlights li')).toHaveLength(3)
    expect(caseStudies[0].querySelector('.project-status')).toHaveTextContent('Open-source project under development.')
    expect(caseStudies[1].querySelector('.project-status')).toHaveTextContent('Completed academic project.')
    expect(Array.from(caseStudies[0].querySelectorAll('.tech-badge')).map((badge) => badge.textContent)).toEqual(['TypeScript', 'Node.js', 'VS Code Extension API', 'AST'])
    expect(Array.from(caseStudies[1].querySelectorAll('.tech-badge')).map((badge) => badge.textContent)).toEqual(['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux Toolkit', 'JWT', 'Tailwind CSS', 'Multer', 'Cloudinary', 'AI APIs'])
    expect(caseStudies[0].querySelector('.project-repo')).toHaveAttribute('href', 'https://github.com/CodeWithMB/routelens-vscode')
    expect(caseStudies[1].querySelector('.project-repo')).toBeNull()
    expect(screen.getAllByText(/Multer and Cloudinary/i)).toHaveLength(1)
    expect(screen.getByText('8.73 / 10')).toBeInTheDocument()
    expect(screen.getByText(/Audio-Visual Sensor Fusion/)).toBeInTheDocument()
  })

  it('renders all 28 technology icons with accessible names and SVG marks', () => {
    const { container } = render(<App />)
    const gallery = container.querySelector('.technology-gallery')!
    const icons = gallery.querySelectorAll('.technology-icon-button')
    expect(icons).toHaveLength(28)
    expect(gallery.querySelectorAll('.technology-icon-frame svg')).toHaveLength(28)
    expect(Array.from(icons).map((icon) => icon.getAttribute('aria-label'))).toEqual([
      'JavaScript', 'TypeScript', 'Python', 'C', 'C++', 'React.js', 'HTML5', 'CSS3',
      'Sass (SCSS)', 'Tailwind CSS', 'Redux Toolkit', 'Node.js', 'Express.js', 'REST API Development',
      'PostgreSQL', 'MongoDB', 'Prisma ORM', 'Git', 'GitHub', 'GitHub Copilot', 'ChatGPT',
      'Docker', 'Linux', 'Postman',
      'Visual Studio Code', 'VS Code Extension API', 'JWT', 'Role-Based Access Control (RBAC)',
    ])
  })

  it('shows the technology name on hover and keyboard focus', () => {
    const { container } = render(<App />)
    const gallery = within(container.querySelector('.technology-gallery')!)
    const technologyButton = gallery.getByRole('button', { name: 'TypeScript' })

    fireEvent.mouseEnter(technologyButton)
    expect(gallery.getByRole('tooltip')).toHaveTextContent('TypeScript')
    fireEvent.mouseLeave(technologyButton)
    expect(gallery.queryByRole('tooltip')).not.toBeInTheDocument()

    fireEvent.focus(technologyButton)
    expect(gallery.getByRole('tooltip')).toHaveTextContent('TypeScript')
    fireEvent.blur(technologyButton)
    expect(gallery.queryByRole('tooltip')).not.toBeInTheDocument()

    for (const name of ['GitHub Copilot', 'ChatGPT', 'Docker', 'Linux', 'Sass (SCSS)']) {
      const addedTechnology = gallery.getByRole('button', { name })
      fireEvent.focus(addedTechnology)
      expect(gallery.getByRole('tooltip')).toHaveTextContent(name)
      fireEvent.blur(addedTechnology)
    }
  })

  it('toggles technology names on touch-style taps', () => {
    const { container } = render(<App />)
    const gallery = within(container.querySelector('.technology-gallery')!)
    const technologyButton = gallery.getByRole('button', { name: 'PostgreSQL' })

    fireEvent.pointerUp(technologyButton, { pointerType: 'touch' })
    fireEvent.click(technologyButton)
    expect(technologyButton).toHaveAttribute('aria-pressed', 'true')
    expect(gallery.getByRole('tooltip')).toHaveTextContent('PostgreSQL')

    fireEvent.pointerUp(technologyButton, { pointerType: 'touch' })
    fireEvent.click(technologyButton)
    expect(technologyButton).toHaveAttribute('aria-pressed', 'false')
    expect(gallery.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  it('opens the project preview and closes it with Escape', async () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: /preview interface/i })[0])
    expect(screen.getByRole('dialog', { name: /routelens/i })).toBeInTheDocument()
    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    fireEvent.click(screen.getAllByRole('button', { name: /preview interface/i })[1])
    expect(screen.getByRole('dialog', { name: /recruitment management system/i })).toBeInTheDocument()
    fireEvent.mouseDown(screen.getByRole('dialog').parentElement!)
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('opens and closes the mobile navigation with keyboard access', () => {
    render(<App />)
    const menuButton = screen.getByRole('button', { name: /open navigation menu/i })
    fireEvent.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    expect(within(screen.getByRole('navigation', { name: /main navigation/i }).querySelector('#mobile-navigation')!).getByRole('link', { name: /experience/i })).toBeInTheDocument()
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.getByRole('button', { name: /open navigation menu/i })).toHaveAttribute('aria-expanded', 'false')
  })

  it('confirms email copy only after the clipboard operation succeeds', async () => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: vi.fn().mockResolvedValue(undefined) } })
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /copy email address/i }))
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Email copied'))
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('mohan243200s@gmail.com')
  })

  it('shows a graceful message when clipboard access fails', async () => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: vi.fn().mockRejectedValue(new Error('Permission denied')) } })
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /copy email address/i }))
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Could not copy'))
  })
})