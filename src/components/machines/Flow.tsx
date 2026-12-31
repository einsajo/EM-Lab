interface FlowProps {
  /** SVG path the dots travel along, e.g. "M 24 36 L 336 36" */
  path: string
  /** Seconds per full traversal. */
  dur?: number
  /** Number of staggered dots. */
  dots?: number
  reverse?: boolean
}

/**
 * Animated current-flow dots riding an SVG path (CSS offset-path).
 * Continuous ambient motion; pause via the parent's demo-paused class.
 */
export function Flow({ path, dur = 3, dots = 3, reverse = false }: FlowProps) {
  return (
    <>
      {Array.from({ length: dots }, (_, i) => (
        <circle
          key={i}
          r="3"
          fill="currentColor"
          style={{
            offsetPath: `path('${path}')`,
            animation: `d-flow ${dur}s linear infinite`,
            animationDirection: reverse ? 'reverse' : 'normal',
            animationDelay: `${(-i * dur) / dots}s`,
          }}
        />
      ))}
    </>
  )
}

export interface CircuitProps {
  /** Pill selection inside multi-variant circuits (e.g. DC shunt/series/compound). */
  variant?: string
  /** Motor ↔ Generator (DC machines). */
  mode?: 'motor' | 'generator'
}
