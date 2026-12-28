interface SpineStitchesProps {
  className?: string
}

/**
 * Thread stitching down the centre of the book spine —
 * two dashed pencil lines like a hand-bound record.
 */
export function SpineStitches({ className }: SpineStitchesProps) {
  return (
    <svg
      viewBox="0 0 16 600"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <line
        x1="5" y1="0" x2="5" y2="600"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="9 9"
        opacity="0.6"
      />
      <line
        x1="11" y1="0" x2="11" y2="600"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="9 9"
        strokeDashoffset="9"
        opacity="0.6"
      />
    </svg>
  )
}
