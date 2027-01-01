import { ArrowRight, Activity, Zap } from 'lucide-react'
import { COVER_OBJECTIVES } from '../data/cover'
import type { SectionId } from '../data/types'

interface CoverPageProps {
  onEnter: (section?: SectionId) => void
  leaving: boolean
  onTransitionEnd: (e: React.AnimationEvent) => void
}

export function CoverPage({ onEnter, leaving, onTransitionEnd }: CoverPageProps) {
  return (
    <main
      className={`launch-screen relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-14 text-neutral-100 ${leaving ? 'animate-launch-out' : 'animate-launch-in'}`}
      onAnimationEnd={onTransitionEnd}
    >
      <div className="launch-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-neutral-400">
          <Zap size={12} className="text-cyan-300" />
          ELECTRICAL MACHINES · INTERACTIVE LAB
        </div>

        <div className="motor-visual mb-7 w-full max-w-[560px]" role="img" aria-label="Continuously rotating cutaway of a three-phase electric motor">
          <svg viewBox="0 0 560 190" className="h-auto w-full" aria-hidden="true">
            <defs>
              <radialGradient id="motor-housing"><stop offset="0" stopColor="#17212a"/><stop offset="1" stopColor="#080a0e"/></radialGradient>
              <linearGradient id="phase-u" x1="0" x2="1"><stop stopColor="#22d3ee"/><stop offset="1" stopColor="#0e7490"/></linearGradient>
              <linearGradient id="phase-v" x1="0" x2="1"><stop stopColor="#10b981"/><stop offset="1" stopColor="#047857"/></linearGradient>
              <linearGradient id="phase-w" x1="0" x2="1"><stop stopColor="#a78bfa"/><stop offset="1" stopColor="#6d28d9"/></linearGradient>
            </defs>
            <g transform="translate(280 91)">
              <circle r="77" fill="url(#motor-housing)" stroke="#475569" strokeWidth="2"/>
              <circle r="66" fill="none" stroke="#64748b" strokeWidth="5" strokeDasharray="2 5" opacity=".65"/>
              <circle r="53" fill="none" stroke="#334155" strokeWidth="1.5"/>
              {Array.from({length:12},(_,i)=><g key={i} className={`stator-coil phase-${i%3}`} transform={`rotate(${i*30})`}><rect x="-7" y="-77" width="14" height="18" rx="3" fill={i%3===0?'url(#phase-u)':i%3===1?'url(#phase-v)':'url(#phase-w)'} opacity=".88"/><path d="M0 -57 V-49" stroke="#94a3b8" strokeWidth="2"/></g>)}
              <circle r="43" fill="#080b10" stroke="#64748b" strokeWidth="1.5"/>
              <g className="rotating-field" aria-hidden="true">
                <circle r="35" fill="none" stroke="none"/>
                <path d="M0 0 V-34 M-5 -27 L0 -35 L5 -27" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </g>
              <g className="motor-rotor">
                <path d="M-8 -37 A38 38 0 0 1 8 -37 L8 -12 L-8 -12 Z" fill="#22d3ee" opacity=".95"/>
                <path d="M8 37 A38 38 0 0 1 -8 37 L-8 12 L8 12 Z" fill="#a78bfa" opacity=".95"/>
                <circle r="28" fill="none" stroke="#64748b" strokeWidth="2"/>
                <path d="M-21 -18 L21 18 M21 -18 L-21 18" stroke="#94a3b8" strokeWidth="2" opacity=".65"/>
              </g>
              <circle r="13" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2"/>
              <circle r="5" fill="#94a3b8"/>
              <path d="M0 -13 V-5 M0 5 V13 M-13 0 H-5 M5 0 H13" stroke="#e2e8f0" strokeWidth="1.5"/>
            </g>
            <path d="M357 91 H440" stroke="#64748b" strokeWidth="5" strokeLinecap="round"/>
            <path d="M440 91 H474" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round"/>
            <path d="M78 91 H187" stroke="#334155" strokeWidth="1" strokeDasharray="3 6"/>
            <text x="280" y="184" fill="#94a3b8" fontSize="8" fontFamily="monospace" textAnchor="middle" letterSpacing="1">3-PHASE SUPPLY  →  ROTATING FIELD  →  ROTOR TORQUE</text>
            <text x="86" y="82" fill="#22d3ee" fontSize="9" fontFamily="monospace">3Φ</text>
            <text x="447" y="78" fill="#94a3b8" fontSize="9" fontFamily="monospace">SHAFT</text>
          </svg>
        </div>

        <h1 className="text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">EM-Lab</h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-400 sm:text-base">
          An interactive electrical machines laboratory companion.
        </p>
        <button
          type="button"
          onClick={() => onEnter()}
          className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full border border-neutral-600 bg-white/[0.045] px-6 font-medium text-neutral-100 transition-all duration-200 hover:border-cyan-400/60 hover:bg-white/[0.075] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
        >
          Enter Bench <ArrowRight size={16} />
        </button>

        <div className="mt-14 grid w-full max-w-xl gap-2 text-left sm:grid-cols-2">
          {COVER_OBJECTIVES.map((objective) => (
            <button
              key={objective.tag}
              type="button"
              onClick={() => onEnter(objective.target)}
              aria-label={objective.cta}
              className="group rounded-xl border border-white/[0.075] bg-white/[0.025] px-4 py-3 text-left transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.045] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 focus-visible:outline-offset-2"
            >
              <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-neutral-400">
                <Activity size={12} className="text-emerald-400" /> {objective.tag}
              </span>
              <span className="mt-1.5 block text-xs leading-relaxed text-neutral-500 group-hover:text-neutral-300">
                {objective.points.join(' · ')}
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.08em] text-neutral-300 transition-colors group-hover:text-cyan-300">
                {objective.cta} <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </main>
  )
}
