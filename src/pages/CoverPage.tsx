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
          B.TECH EEE · INTERACTIVE BENCH
        </div>

        <div className="waveform-wrap mb-7 w-full max-w-[560px]" aria-label="Animated electrical waveform">
          <svg viewBox="0 0 560 116" role="img" aria-hidden="true" className="h-auto w-full overflow-visible">
            <defs>
              <linearGradient id="wave-cyan" x1="0" x2="1"><stop stopColor="#22d3ee"/><stop offset="1" stopColor="#10b981"/></linearGradient>
              <linearGradient id="wave-violet" x1="0" x2="1"><stop stopColor="#10b981"/><stop offset="1" stopColor="#a855f7"/></linearGradient>
            </defs>
            <path d="M0 58 H560" stroke="#25252d" strokeWidth="1" strokeDasharray="3 8"/>
            <path className="wave-line wave-one" d="M0 58 C35 58 35 18 70 18 S105 98 140 98 S175 18 210 18 S245 98 280 98 S315 18 350 18 S385 98 420 98 S455 18 490 18 S525 58 560 58" fill="none" stroke="url(#wave-cyan)" strokeWidth="2.2" strokeLinecap="round"/>
            <path className="wave-line wave-two" d="M0 58 C35 58 35 28 70 28 S105 88 140 88 S175 28 210 28 S245 88 280 88 S315 28 350 28 S385 88 420 88 S455 28 490 28 S525 58 560 58" fill="none" stroke="#a855f7" strokeWidth="1.2" strokeLinecap="round" opacity=".7"/>
            <circle cx="280" cy="98" r="3" fill="#10b981"/>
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
              className="group rounded-xl border border-white/[0.075] bg-white/[0.025] px-4 py-3 text-left transition-colors hover:border-white/20 hover:bg-white/[0.045]"
            >
              <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-neutral-400">
                <Activity size={12} className="text-emerald-400" /> {objective.tag}
              </span>
              <span className="mt-1.5 block text-xs leading-relaxed text-neutral-500 group-hover:text-neutral-300">
                {objective.points.join(' · ')}
              </span>
            </button>
          ))}
        </div>
      </div>
    </main>
  )
}
