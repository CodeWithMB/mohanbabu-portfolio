export type TechnologyCategory =
  | 'Language'
  | 'Frontend'
  | 'Backend'
  | 'Database & ORM'
  | 'Tools'
  | 'AI & assistants'
  | 'Authentication & security'

export interface TechnologyGalleryItem {
  name: string
  category: TechnologyCategory
}

export const technologies: TechnologyGalleryItem[] = [
  { name: 'JavaScript', category: 'Language' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Python', category: 'Language' },
  { name: 'C', category: 'Language' },
  { name: 'C++', category: 'Language' },
  { name: 'React.js', category: 'Frontend' },
  { name: 'HTML5', category: 'Frontend' },
  { name: 'CSS3', category: 'Frontend' },
  { name: 'Sass (SCSS)', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'Redux Toolkit', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'REST API Development', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Database & ORM' },
  { name: 'MongoDB', category: 'Database & ORM' },
  { name: 'Prisma ORM', category: 'Database & ORM' },
  { name: 'Git', category: 'Tools' },
  { name: 'GitHub', category: 'Tools' },
  { name: 'GitHub Copilot', category: 'AI & assistants' },
  { name: 'ChatGPT', category: 'AI & assistants' },
  { name: 'Docker', category: 'Tools' },
  { name: 'Linux', category: 'Tools' },
  { name: 'Postman', category: 'Tools' },
  { name: 'Visual Studio Code', category: 'Tools' },
  { name: 'VS Code Extension API', category: 'Tools' },
  { name: 'JWT', category: 'Authentication & security' },
  { name: 'Role-Based Access Control (RBAC)', category: 'Authentication & security' },
]