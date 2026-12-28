interface MachineDoodleProps {
  className?: string
}

/**
 * Pencil-sketch DC machine for the intro page — a taste of the
 * interactive terminal-board SVGs that ship with the Machines module.
 * Terminal labels use the real panel markings: A1-A2 (armature),
 * F1-F2 (shunt field).
 */
export function MachineDoodle({ className }: MachineDoodleProps) {
  return (
    <svg viewBox="0 0 220 190" aria-hidden="true" className={className}>
      {/* machine body — slightly irregular circle, like a freehand sketch */}
      <path
        d="M110 25 C 145 24, 168 50, 167 80 C 166 112, 142 134, 108 135 C 76 136, 52 113, 53 81 C 54 50, 77 26, 110 25 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* end-shield hint */}
      <circle cx="110" cy="80" r="14" fill="none" stroke="currentColor" strokeWidth="1.6" opacity="0.65" />
      {/* shaft */}
      <path
        d="M167 74 L 196 73 L 197 86 L 167 87 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* base */}
      <path
        d="M62 137 L 158 136 M72 137 L 66 152 M148 136 L 154 152 M58 153 L 162 152"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* terminal drops */}
      <path
        d="M78 136 L 78 162 M100 136 L 100 162 M122 136 L 122 162 M144 135 L 144 162"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity="0.7"
      />
      {/* terminals */}
      <g fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="71" y="162" width="14" height="12" rx="2" />
        <rect x="93" y="162" width="14" height="12" rx="2" />
        <rect x="115" y="162" width="14" height="12" rx="2" />
        <rect x="137" y="162" width="14" height="12" rx="2" />
      </g>
      {/* terminal labels */}
      <g fontFamily="var(--font-mono)" fontSize="10" fill="currentColor" textAnchor="middle">
        <text x="78" y="186">A1</text>
        <text x="100" y="186">A2</text>
        <text x="122" y="186">F1</text>
        <text x="144" y="186">F2</text>
      </g>
    </svg>
  )
}
