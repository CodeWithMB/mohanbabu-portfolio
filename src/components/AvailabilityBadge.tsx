import { CalendarDays } from 'lucide-react'

export function AvailabilityBadge() {
  return (
    <div className="availability-badge">
      <span className="status-dot" aria-hidden="true" />
      <span>Available for full-time opportunities</span>
      <span className="availability-divider" aria-hidden="true" />
      <CalendarDays size={14} aria-hidden="true" />
      <span>March 2027</span>
    </div>
  )
}