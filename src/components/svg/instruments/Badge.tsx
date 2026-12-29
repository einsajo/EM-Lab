/** Props every instrument schematic accepts: badge highlight state + toggle. */
export interface SchematicProps {
  active: string | null
  onBadge: (badge: string) => void
}

interface BadgeProps {
  at: [number, number]
  label: string
  active: boolean
  onBadge: (badge: string) => void
}

/**
 * Lettered callout badge rendered on a schematic. Cyan when its
 * callout row is selected; tapping toggles the linked callout.
 */
export function Badge({ at, label, active, onBadge }: BadgeProps) {
  return (
    <g
      transform={`translate(${at[0]} ${at[1]})`}
      onClick={() => onBadge(label)}
      className="cursor-pointer"
      role="button"
      aria-label={`Callout ${label}`}
    >
      <circle
        r="10"
        strokeWidth="1.5"
        className={
          active
            ? 'fill-accent stroke-accent'
            : 'fill-bench stroke-neutral-500 transition-colors duration-150 hover:stroke-accent'
        }
      />
      <text
        textAnchor="middle"
        dy="3.5"
        className={`font-mono text-[10px] ${
          active ? 'fill-bench font-semibold' : 'fill-neutral-300'
        }`}
      >
        {label}
      </text>
    </g>
  )
}
