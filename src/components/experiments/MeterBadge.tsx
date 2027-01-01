interface MeterBadgeProps {
  at: [number, number]
  id: string
  label: string
  active: boolean
  onMeter: (id: string) => void
  /** Render the role label left / right (default) / below / above the circle. */
  labelSide?: 'left' | 'right' | 'bottom' | 'top'
}

/**
 * A meter on an experiment circuit (A/V/W circle + bracketed role label).
 * Tap-links with the observation table: active → accent ring + label.
 */
export function MeterBadge({ at, id, label, active, onMeter, labelSide = 'right' }: MeterBadgeProps) {
  const letter = id.charAt(0)
  return (
    <g
      transform={`translate(${at[0]} ${at[1]})`}
      onClick={() => onMeter(id)}
      className="cursor-pointer outline-none focus-visible:opacity-100"
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          onMeter(id)
        }
      }}
      aria-label={`Meter ${id} (${label})`}
    >
      <circle r="17" fill="transparent" stroke="none" />
      <circle
        r="12.5"
        strokeWidth="1.8"
        className={`transition-colors duration-150 ${
          active ? 'fill-accent stroke-accent' : 'fill-bench stroke-neutral-300'
        }`}
      />
      <text
        textAnchor="middle"
        dy="4"
        className={`font-mono text-[11px] ${active ? 'fill-bench font-semibold' : 'fill-neutral-200'}`}
      >
        {letter}
      </text>
      <text
        x={labelSide === 'right' ? 16 : labelSide === 'left' ? -16 : 0}
        y={labelSide === 'bottom' ? 28 : labelSide === 'top' ? -16 : 4}
        textAnchor={labelSide === 'right' ? 'start' : labelSide === 'left' ? 'end' : 'middle'}
        className={`font-mono text-[10px] transition-colors duration-150 ${
          active ? 'fill-accent' : 'fill-neutral-400'
        }`}
      >
        {`${id} (${label})`}
      </text>
    </g>
  )
}
