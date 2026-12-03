export type TechnologyIconName =
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'node'
  | 'express'
  | 'postgresql'
  | 'mongodb'
  | 'prisma'
  | 'python'
  | 'c'
  | 'cplusplus'
  | 'html5'
  | 'css3'
  | 'tailwind'
  | 'redux'
  | 'git'
  | 'github'
  | 'postman'
  | 'vscode'
  | 'githubcopilot'
  | 'chatgpt'
  | 'docker'
  | 'linux'
  | 'sass'
  | 'api'
  | 'jwt'
  | 'rbac'
  | 'ast'
  | 'ai'
  | 'upload'
  | 'cloud'
  | 'code'

export interface TechnologyMetadata {
  icon: TechnologyIconName
  color: string
}

const shared: TechnologyMetadata = { icon: 'code', color: '#A1A1AA' }

export const technologyCatalog: Record<string, TechnologyMetadata> = {
  JavaScript: { icon: 'javascript', color: '#F7DF1E' },
  TypeScript: { icon: 'typescript', color: '#3178C6' },
  React: { icon: 'react', color: '#61DAFB' },
  'React.js': { icon: 'react', color: '#61DAFB' },
  'Node.js': { icon: 'node', color: '#83CD29' },
  'Express.js': { icon: 'express', color: '#E4E4E7' },
  Express: { icon: 'express', color: '#E4E4E7' },
  PostgreSQL: { icon: 'postgresql', color: '#699ECA' },
  MongoDB: { icon: 'mongodb', color: '#47A248' },
  'Prisma ORM': { icon: 'prisma', color: '#A6B7FF' },
  Python: { icon: 'python', color: '#FFD43B' },
  C: { icon: 'c', color: '#659AD2' },
  'C++': { icon: 'cplusplus', color: '#659AD2' },
  HTML5: { icon: 'html5', color: '#E34F26' },
  CSS3: { icon: 'css3', color: '#1572B6' },
  'Tailwind CSS': { icon: 'tailwind', color: '#38BDF8' },
  'Sass (SCSS)': { icon: 'sass', color: '#CC6699' },
  'Redux Toolkit': { icon: 'redux', color: '#A678DD' },
  Git: { icon: 'git', color: '#F05032' },
  GitHub: { icon: 'github', color: '#E4E4E7' },
  Postman: { icon: 'postman', color: '#FF6C37' },
  'GitHub Copilot': { icon: 'githubcopilot', color: '#FFFFFF' },
  ChatGPT: { icon: 'chatgpt', color: '#74AA9C' },
  Docker: { icon: 'docker', color: '#2496ED' },
  Linux: { icon: 'linux', color: '#FCC624' },
  'VS Code': { icon: 'vscode', color: '#23A8F2' },
  'Visual Studio Code': { icon: 'vscode', color: '#23A8F2' },
  'VS Code Extension API': { icon: 'vscode', color: '#23A8F2' },
  'REST API Development': { icon: 'api', color: '#38BDF8' },
  JWT: { icon: 'jwt', color: '#A3E635' },
  'Role-Based Access Control (RBAC)': { icon: 'rbac', color: '#38BDF8' },
  RBAC: { icon: 'rbac', color: '#38BDF8' },
  'Abstract Syntax Trees (AST)': { icon: 'ast', color: '#A3E635' },
  AST: { icon: 'ast', color: '#A3E635' },
  'AI APIs': { icon: 'ai', color: '#38BDF8' },
  Multer: { icon: 'upload', color: '#A1A1AA' },
  Cloudinary: { icon: 'cloud', color: '#7AB6E8' },
}

export function getTechnologyMetadata(name: string): TechnologyMetadata {
  return technologyCatalog[name] ?? shared
}