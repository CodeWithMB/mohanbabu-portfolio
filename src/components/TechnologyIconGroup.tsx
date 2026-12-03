import { useLayoutEffect, useRef, useState } from 'react'
import { getTechnologyMetadata } from '../data/technologies'
import { TechnologyIcon } from './TechnologyIcon'

interface TechnologyIconGroupProps {
  names: readonly string[]
  className: string
  idPrefix: string
  label: string
  variant?: 'gallery' | 'compact'
  iconSize?: number
}

export function TechnologyIconGroup({
  names,
  className,
  idPrefix,
  label,
  variant = 'gallery',
  iconSize = 44,
}: TechnologyIconGroupProps) {
  const [hoveredTechnology, setHoveredTechnology] = useState<string | null>(null)
  const [focusedTechnology, setFocusedTechnology] = useState<string | null>(null)
  const [selectedTechnology, setSelectedTechnology] = useState<string | null>(null)
  const [tooltipAlignment, setTooltipAlignment] = useState<'center' | 'start' | 'end'>('center')
  const activeTechnology = hoveredTechnology ?? focusedTechnology ?? selectedTechnology
  const activeButtonRef = useRef<HTMLButtonElement>(null)
  const tooltipRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (!activeTechnology) return

    const updateAlignment = () => {
      const buttonBounds = activeButtonRef.current?.getBoundingClientRect()
      const tooltipBounds = tooltipRef.current?.getBoundingClientRect()
      if (!buttonBounds || !tooltipBounds) return

      const centeredLeft = buttonBounds.left + buttonBounds.width / 2 - tooltipBounds.width / 2
      if (centeredLeft < 8) setTooltipAlignment('start')
      else if (centeredLeft + tooltipBounds.width > window.innerWidth - 8) setTooltipAlignment('end')
      else setTooltipAlignment('center')
    }

    updateAlignment()
    window.addEventListener('resize', updateAlignment)
    return () => window.removeEventListener('resize', updateAlignment)
  }, [activeTechnology])

  const dismissHover = (name: string) => {
    setHoveredTechnology((current) => current === name ? null : current)
  }
  const compactClass = variant === 'compact' ? ' technology-tile-compact' : ''

  return (
    <div className={className} role="group" aria-label={label}>
      {names.map((name) => {
        const metadata = getTechnologyMetadata(name)
        const isActive = activeTechnology === name
        const tooltipId = `${idPrefix}-technology-tooltip-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

        return (
          <div className={`technology-tile${compactClass}${isActive ? ' is-active' : ''}`} key={name}>
            <button
              ref={isActive ? activeButtonRef : null}
              className={`technology-icon-button${variant === 'compact' ? ' technology-icon-button-compact' : ''}`}
              type="button"
              aria-label={name}
              aria-describedby={isActive ? tooltipId : undefined}
              aria-pressed={selectedTechnology === name}
              onMouseEnter={() => setHoveredTechnology(name)}
              onMouseLeave={() => dismissHover(name)}
              onFocus={() => setFocusedTechnology(name)}
              onBlur={() => setFocusedTechnology((current) => current === name ? null : current)}
              onPointerUp={(event) => {
                if (event.pointerType === 'touch') event.currentTarget.blur()
              }}
              onClick={() => setSelectedTechnology((current) => current === name ? null : name)}
            >
              <span className={`technology-icon-frame${variant === 'compact' ? ' technology-icon-frame-compact' : ''}`}>
                <TechnologyIcon name={metadata.icon} color={metadata.color} size={iconSize} />
              </span>
            </button>
            {isActive && <span ref={tooltipRef} className={`technology-tooltip align-${tooltipAlignment}`} id={tooltipId} role="tooltip">{name}</span>}
          </div>
        )
      })}
    </div>
  )
}