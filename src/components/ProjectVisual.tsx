import { RecruitmentDashboardMockup } from './RecruitmentDashboardMockup'
import { RouteLensMockup } from './RouteLensMockup'

interface ProjectVisualProps {
  kind: 'routelens' | 'recruitment'
}

export function ProjectVisual({ kind }: ProjectVisualProps) {
  return kind === 'routelens' ? <RouteLensMockup /> : <RecruitmentDashboardMockup />
}