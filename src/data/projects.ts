import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'routelens',
    name: 'RouteLens',
    category: 'VS Code extension / developer tool',
    tagline: 'Understand your Express.js API without jumping between files.',
    status: 'Open-source project under development.',
    description:
      'RouteLens is a VS Code extension that analyses Express.js applications to discover API endpoints, connect routes to controllers, and inspect authentication and authorization middleware using AST-based source-code analysis.',
    technologies: ['TypeScript', 'Node.js', 'VS Code Extension API', 'AST'],
    highlights: [
      { title: 'Route Discovery', description: 'Identifies Express endpoints and connects them to their associated controllers.' },
      { title: 'Middleware Analysis', description: 'Maps authentication and authorization chains, including JWT and RBAC patterns.' },
      { title: 'Interactive API Explorer', description: 'Lets developers browse endpoints, filter routes, and navigate directly to source code.' },
    ],
    kind: 'routelens',
    githubUrl: 'https://github.com/CodeWithMB/routelens-vscode',
  },
  {
    id: 'recruitment',
    name: 'AI-Powered Recruitment Management System',
    category: 'Full-stack web application',
    tagline: 'Simplifying recruitment workflows through a unified hiring platform.',
    status: 'Completed academic project.',
    description:
      'A full-stack recruitment platform that helps recruiters and administrators manage job postings, applications, and candidate evaluation through dedicated dashboards.',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redux Toolkit',
      'JWT',
      'Tailwind CSS',
      'Multer',
      'Cloudinary',
      'AI APIs',
    ],
    highlights: [
      { title: 'Recruitment Management', description: 'Dedicated recruiter and administrator dashboards for job postings and applicant tracking.' },
      { title: 'Resume Processing', description: 'Implemented resume uploads using Multer and Cloudinary.' },
      { title: 'AI-Assisted Evaluation', description: 'Integrated AI APIs for resume analysis and candidate-job matching.' },
    ],
    kind: 'recruitment',
  },
]