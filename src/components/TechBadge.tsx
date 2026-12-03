import { getTechnologyMetadata } from '../data/technologies'
import { TechnologyIcon } from './TechnologyIcon'

interface TechBadgeProps {
  children: string
}

export function TechBadge({ children }: TechBadgeProps) {
  const technology = getTechnologyMetadata(children)

  return (
    <span className="tech-badge">
      <TechnologyIcon name={technology.icon} color={technology.color} size={15} />
      <span>{children}</span>
    </span>
  )
}