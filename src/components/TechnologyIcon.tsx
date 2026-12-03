import { Cloud, Code2, FileCode2, KeyRound, Network, ShieldCheck, Sparkles, Upload } from 'lucide-react'
import { AiOutlineOpenAI } from 'react-icons/ai'
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiDocker,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiLinux,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedux,
  SiSass,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import type { TechnologyIconName } from '../data/technologies'

const technologyIcons = {
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: SiReact,
  node: SiNodedotjs,
  express: SiExpress,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  prisma: SiPrisma,
  python: SiPython,
  c: SiC,
  cplusplus: SiCplusplus,
  html5: SiHtml5,
  css3: SiCss,
  tailwind: SiTailwindcss,
  redux: SiRedux,
  git: SiGit,
  github: SiGithub,
  githubcopilot: SiGithubcopilot,
  chatgpt: AiOutlineOpenAI,
  docker: SiDocker,
  linux: SiLinux,
  sass: SiSass,
  postman: SiPostman,
  vscode: VscVscode,
  api: Network,
  jwt: KeyRound,
  rbac: ShieldCheck,
  ast: FileCode2,
  ai: Sparkles,
  upload: Upload,
  cloud: Cloud,
  code: Code2,
} satisfies Record<TechnologyIconName, typeof SiTypescript>

interface TechnologyIconProps {
  name: TechnologyIconName
  color?: string
  size?: number
}

export function TechnologyIcon({ name, color = 'currentColor', size = 17 }: TechnologyIconProps) {
  const Icon = technologyIcons[name]
  return <Icon aria-hidden="true" color={color} size={size} focusable="false" />
}