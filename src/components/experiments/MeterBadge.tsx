interface MeterBadgeProps {
  at: [number, number]
  id: string
  label: string
  active: boolean
  playing: boolean
  onMeter: (id: string) => void
  /** Render the role label left / right (default) / below the circle. */
  labelSide?: 'left' | 'right' | 'bottom'
}

/**
 * A meter on an experiment circuit (A/V/W circle + bracketed role label).
 * Tap-links with the observation table: active → accent ring + label.
 */
export function MeterBadge({ at, id, label, active, playing, onMeter, labelSide = 'right' }: MeterBadgeProps) {
  const letter = id.charAt(0)
  return (
    <g
      transform={`translate(${at[0]} ${at[1]})`}
      onClick={() => onMeter(id)}
      className="cursor-pointer"
      role="button"
      aria-label={`Meter ${id} (${label})`}
    >
      <circle
        r="11"
        strokeWidth="1.5"
        className={`transition-colors duration-150 ${
          active ? 'fill-accent stroke-accent' : 'fill-bench stroke-neutral-300'
        } ${playing ? 'animate-pulse' : ''}`}
      />
      <text
        textAnchor="middle"
        dy="4"
        className={`font-mono text-[10px] ${active ? 'fill-bench font-semibold' : 'fill-neutral-200'}`}
      >
        {letter}
      </text>
      <text
        x={labelSide === 'right' ? 16 : labelSide === 'left' ? -16 : 0}
        y={labelSide === 'bottom' ? 28 : 4}
        textAnchor={labelSide === 'right' ? 'start' : labelSide === 'left' ? 'end' : 'middle'}
        className={`font-mono text-[9px] transition-colors duration-150 ${
          active ? 'fill-accent' : 'fill-neutral-400'
        }`}
      >
        {`${id} (${label})`}
      </text>
    </g>
  )
}
