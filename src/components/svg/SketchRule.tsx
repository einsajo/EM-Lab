interface SketchRuleProps {
  className?: string
}

/**
 * Hand-drawn horizontal rule — a slightly wobbly pencil line used
 * under headings instead of a machine-perfect <hr>.
 */
export function SketchRule({ className }: SketchRuleProps) {
  return (
    <svg
      viewBox="0 0 300 12"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 7 C 40 3, 80 10, 120 6 S 200 4, 237 8 S 285 5, 297 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  )
}
