export interface Profile {
  name: string
  title: string
  email: string
  phone: string
  location: string
  githubUrl: string
  linkedinUrl: string
  imagePath: string
  resumePath: string
}

export interface Project {
  id: string
  name: string
  category: string
  tagline: string
  status: string
  description: string
  technologies: string[]
  highlights: ProjectHighlight[]
  kind: 'routelens' | 'recruitment'
  githubUrl?: string
  screenshots?: string[]
  demoVideoUrl?: string
}

export interface ProjectHighlight {
  title: string
  description: string
}

