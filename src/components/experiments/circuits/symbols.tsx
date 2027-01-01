/**
 * Lab-manual SVG symbol library for experiment circuits.
 * Orthogonal CAD-style drafting: strokeWidth 1.5, #e5e5e5 lines via
 * text-neutral-200, filled junction dots, JetBrains Mono labels.
 */

export const SW = 1.5

/** Filled dot where wires join (T-junctions). */
export function Junction({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r="2.4" fill="currentColor" stroke="none" />
}

/** Label helper (mono, neutral-500). stroke="none" so labels inside
 *  stroked symbol groups don't inherit a glyph outline. */
export function Lab({ x, y, t, anchor = 'middle', size = 8, cls = 'fill-neutral-500' }: {
  x: number; y: number; t: string; anchor?: 'start' | 'middle' | 'end'; size?: number; cls?: string
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} stroke="none" className={`font-mono ${cls}`}>
      {t}
    </text>
  )
}

/** Panel-colored patch that erases a conductor behind an inline symbol. */
function Erase({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} stroke="none" className="fill-panel" />
}

/** DPST switch: two blades, double-dashed mechanical tie. */
export function DpstSwitch({ x, y1, y2, id }: { x: number; y1: number; y2: number; id: string }) {
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      <Erase x={x - 9} y={y1 - 1.5} w={18} h={3} />
      <Erase x={x - 9} y={y2 - 1.5} w={18} h={3} />
      <line x1={x - 9} y1={y1} x2={x + 9} y2={y1 - 8} />
      <line x1={x - 9} y1={y2} x2={x + 9} y2={y2 - 8} />
      <line x1={x} y1={y1 - 8} x2={x} y2={y2 - 8} strokeDasharray="2 3" />
      <Lab x={x} y={y2 + 20} t={id} size={8} />
    </g>
  )
}

/** Fuse (L) / neutral link (NL): box with conductor through. */
export function FuseBox({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      <rect x={x - 13} y={y - 8} width="26" height="16" />
      <Lab x={x} y={y - 13} t={label} size={7} />
    </g>
  )
}

/**
 * 3-Point starter: compact box at rail level, per lab manuals.
 * Terminal dots L · F · A on the top edge at x+10 / x+28 / x+46, letters above.
 * The supply line ends at L; A continues at rail level to the motor brush;
 * F exits the box bottom into the vertical field branch.
 */
export function StarterBlock({ x, y }: { x: number; y: number }) {
  const w = 56
  const h = 28
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      <rect x={x} y={y} width={w} height={h} rx="2" />
      <Lab x={x + w / 2} y={y + 13} t="3-POINT" size={7} />
      <Lab x={x + w / 2} y={y + 23} t="STARTER" size={7} />
      <Junction x={x + 10} y={y} />
      <Junction x={x + 28} y={y} />
      <Junction x={x + 46} y={y} />
      <Lab x={x + 10} y={y - 4} t="L" size={7} />
      <Lab x={x + 28} y={y - 4} t="F" size={7} />
      <Lab x={x + 46} y={y - 4} t="A" size={7} />
    </g>
  )
}

/** Vertical rheostat on a vertical run: tall box + diagonal variable arrow. */
export function RheostatBoxV({ x, y, h = 42, label, labelSide = 'left' }: {
  x: number; y: number; h?: number; label: string; labelSide?: 'left' | 'right'
}) {
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      <Erase x={x - 7.5} y={y} w={15} h={h} />
      <rect x={x - 7.5} y={y} width="15" height={h} />
      <line x1={x - 3} y1={y + h - 6} x2={x + 3} y2={y + 6} />
      <path d={`M ${x + 3} ${y + 6} l -6.5 -0.5 l 1.8 5.8 Z`} fill="currentColor" stroke="none" />
      <Lab x={labelSide === 'left' ? x - 12 : x + 12} y={y + h / 2 + 3} t={label} size={7} anchor={labelSide === 'left' ? 'end' : 'start'} />
    </g>
  )
}

/** DC armature: circle with letter and A1/A2 brush blocks at top/bottom. */
export function Armature({ cx, cy, letter }: { cx: number; cy: number; letter: 'M' | 'G' }) {
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      <circle cx={cx} cy={cy} r="24" />
      <Lab x={cx} y={cy + 5} t={letter} size={13} cls="fill-neutral-200" />
      <rect x={cx - 7} y={cy - 33} width="14" height="9" />
      <rect x={cx - 7} y={cy + 24} width="14" height="9" />
      <Lab x={cx - 16} y={cy - 27} t="A1" size={8} anchor="end" />
      <Lab x={cx - 16} y={cy + 34} t="A2" size={8} anchor="end" />
    </g>
  )
}

/** M–G shaft coupling: double shaft lines + flanged block. */
export function ShaftCouple({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      <line x1={x1} y1={y - 4} x2={x2} y2={y - 4} />
      <line x1={x1} y1={y + 4} x2={x2} y2={y + 4} />
      <rect x={(x1 + x2) / 2 - 5} y={y - 9} width="10" height="18" />
    </g>
  )
}

/** Semicircular inductor coil (field winding), horizontal. */
export function FieldCoil({ x, y, label, labelY }: { x: number; y: number; label: string; labelY?: number }) {
  const loops = [0, 1, 2].map((i) => `M ${x + i * 10} ${y} a 5 5 0 0 1 10 0`)
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      <Erase x={x} y={y - 7} w={30} h={14} />
      {loops.map((d, i) => (
        <path key={i} d={d} />
      ))}
      <Lab x={x + 15} y={labelY ?? y + 16} t={label} size={7} />
    </g>
  )
}

/** Vertical field coil (loops bulge right); terminal labels default E1/E2. */
export function FieldCoilV({ x, y, top = 'E1', bottom = 'E2' }: { x: number; y: number; top?: string; bottom?: string }) {
  const loops = [0, 1, 2].map((i) => `M ${x} ${y + i * 10} a 5 5 0 0 1 0 10`)
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      {loops.map((d, i) => (
        <path key={i} d={d} />
      ))}
      <Lab x={x + 10} y={y + 4} t={top} size={7} anchor="start" />
      <Lab x={x + 10} y={y + 32} t={bottom} size={7} anchor="start" />
    </g>
  )
}

/** Rheostat: resistor block + diagonal variable arrow. */
export function RheostatBox({ x, y, w = 42, h = 15, label, labelY, labelX }: {
  x: number; y: number; w?: number; h?: number; label: string; labelY?: number; labelX?: number
}) {
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      <Erase x={x} y={y} w={w} h={h} />
      <rect x={x} y={y} width={w} height={h} />
      <line x1={x + 4} y1={y + h + 6} x2={x + w - 4} y2={y - 6} />
      <path d={`M ${x + w - 4} ${y - 6} l -7 1 l 2 6 Z`} fill="currentColor" stroke="none" />
      <Lab x={labelX ?? x + w / 2} y={labelY ?? y - 5} t={label} size={7} />
    </g>
  )
}

/** Wattmeter gauge: M–L current coil at top, C–V pressure coil zigzag at bottom. */
export function WattGauge({ cx, cy, active }: { cx: number; cy: number; active: boolean }) {
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW} className={active ? 'text-accent' : undefined}>
      <circle cx={cx} cy={cy} r="21" strokeWidth={active ? 2 : SW} className={active ? 'fill-accent/10' : undefined} />
      {/* current coil M–L (top), letters at the circle corners like the manual */}
      <path d={`M ${cx - 16} ${cy - 8} a 5 5 0 0 1 10 0 a 5 5 0 0 1 10 0 a 5 5 0 0 1 10 0`} />
      <Lab x={cx - 16} y={cy - 22} t="M" size={7} anchor="end" cls={active ? 'fill-accent' : 'fill-neutral-500'} />
      <Lab x={cx + 16} y={cy - 22} t="L" size={7} anchor="start" cls={active ? 'fill-accent' : 'fill-neutral-500'} />
      {/* pressure coil C–V (bottom) */}
      <path d={`M ${cx - 12} ${cy + 10} l 4 -6 l 4 6 l 4 -6 l 4 6 l 4 -6`} />
      <Lab x={cx - 16} y={cy + 32} t="C" size={7} anchor="end" cls={active ? 'fill-accent' : 'fill-neutral-500'} />
      <Lab x={cx + 16} y={cy + 32} t="V" size={7} anchor="start" cls={active ? 'fill-accent' : 'fill-neutral-500'} />
      <Lab x={cx} y={cy + 3} t="W" size={10} cls={active ? 'fill-accent' : 'fill-neutral-200'} />
    </g>
  )
}

/** Brake drum + belt to two dial spring balances on a hatched support. */
export function BrakeSet({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      {/* overhead hatched support */}
      <line x1={cx - 34} y1={cy - 78} x2={cx + 34} y2={cy - 78} strokeWidth="2" />
      {[-30, -20, -10, 0, 10, 20, 30].map((dx) => (
        <line key={dx} x1={cx + dx} y1={cy - 78} x2={cx + dx - 5} y2={cy - 72} strokeWidth="1" />
      ))}
      {/* belts */}
      <line x1={cx - 16} y1={cy - 6} x2={cx - 16} y2={cy - 68} />
      <line x1={cx + 16} y1={cy - 6} x2={cx + 16} y2={cy - 68} />
      {/* drum */}
      <circle cx={cx} cy={cy} r="16" />
      {/* spring balance dials */}
      <circle cx={cx - 16} cy={cy - 62} r="7" />
      <circle cx={cx + 16} cy={cy - 62} r="7" />
      <Lab x={cx - 24} y={cy - 58} t="S1" size={7} anchor="end" />
      <Lab x={cx + 24} y={cy - 58} t="S2" size={7} anchor="start" />
      <Lab x={cx} y={cy + 28} t="DRUM" size={7} />
    </g>
  )
}

/** Variac: vertical coil with A top, C bottom; E slider arrow into the coil. */
export function VariacCoil({ x, yTop, yBottom }: { x: number; yTop: number; yBottom: number }) {
  const h = yBottom - yTop
  const mid = (yTop + yBottom) / 2
  const loops = Array.from({ length: Math.max(3, Math.round(h / 16)) }, (_, i) => `M ${x} ${yTop + i * 16} a 8 8 0 0 1 0 16`)
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      {loops.map((d, i) => (
        <path key={i} d={d} />
      ))}
      {/* slider E: arrow points into the coil, as in the manual */}
      <line x1={x + 24} y1={mid + 4} x2={x + 7} y2={mid} />
      <path d={`M ${x + 7} ${mid} l 7.5 -0.7 l -2.2 -6.2 Z`} fill="currentColor" stroke="none" />
      <Lab x={x - 8} y={yTop + 4} t="A" size={8} anchor="end" />
      <Lab x={x - 8} y={yBottom + 16} t="C" size={8} anchor="end" />
      <Lab x={x + 28} y={mid + 12} t="E" size={8} anchor="start" />
      <Lab x={x - 22} y={mid + 4} t="VARIAC" size={7} anchor="end" />
    </g>
  )
}

/** 1-Ph transformer: LV and HV coiled windings around two iron-core lines. */
export function CoreTransformer({ cx, cy, primary }: { cx: number; cy: number; primary: 'LV' | 'HV' }) {
  const loops = (x: number, n: number, dir: 1 | -1) =>
    Array.from({ length: n }, (_, i) => `M ${x} ${cy - 22 + i * 11} q ${8 * dir} 5.5 0 11`)
  const leftLabel = primary === 'LV' ? 'LV' : 'HV'
  const rightLabel = primary === 'LV' ? 'HV' : 'LV'
  const leftN = primary === 'LV' ? 3 : 5
  const rightN = primary === 'LV' ? 5 : 3
  const leftW = primary === 'LV' ? 2.4 : 1.4
  const rightW = primary === 'LV' ? 1.4 : 2.4
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      {loops(cx - 26, leftN, -1).map((d, i) => (
        <path key={`l${i}`} d={d} strokeWidth={leftW} />
      ))}
      {loops(cx + 26, rightN, 1).map((d, i) => (
        <path key={`r${i}`} d={d} strokeWidth={rightW} />
      ))}
      <line x1={cx - 6} y1={cy - 34} x2={cx - 6} y2={cy + 34} strokeWidth="1.6" />
      <line x1={cx} y1={cy - 34} x2={cx} y2={cy + 34} strokeWidth="1.6" />
      <line x1={cx + 6} y1={cy - 34} x2={cx + 6} y2={cy + 34} strokeWidth="1.6" />
      <Lab x={cx - 40} y={cy - 28} t={leftLabel} size={8} anchor="end" />
      <Lab x={cx + 40} y={cy - 28} t={rightLabel} size={8} anchor="start" />
    </g>
  )
}

/**
 * Resistive load bank. Feed drops onto the input junction at (x, yFeed);
 * main switch → top bus → two switched resistor branches to the bottom rail.
 */
export function LoadBank({ x, yFeed, yBottom }: { x: number; yFeed: number; yBottom: number }) {
  const mid = (yFeed + yBottom) / 2
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      {/* main switch */}
      <Junction x={x} y={yFeed} />
      <line x1={x} y1={yFeed} x2={x} y2={yFeed + 8} />
      <line x1={x} y1={yFeed + 8} x2={x + 12} y2={yFeed - 1} />
      <Junction x={x + 16} y={yFeed} />
      {/* top bus */}
      <line x1={x + 16} y1={yFeed} x2={x + 34} y2={yFeed} />
      {/* two parallel switched branches */}
      {[x + 20, x + 34].map((bx) => (
        <g key={bx}>
          <line x1={bx} y1={yFeed} x2={bx} y2={yFeed + 12} />
          <line x1={bx} y1={yFeed + 12} x2={bx + 8} y2={yFeed + 6} />
          <polyline points={`${bx},${yFeed + 18} ${bx - 4},${mid - 8} ${bx + 4},${mid} ${bx - 4},${mid + 8} ${bx},${yBottom}`} />
          <Junction x={bx} y={yBottom} />
        </g>
      ))}
      <Lab x={x + 27} y={yBottom + 12} t="LOAD" size={7} />
      <Lab x={x + 27} y={yBottom + 22} t="BANK" size={7} />
    </g>
  )
}

/** Water/rheostat tank load: two plates dipped from above, return plate
 *  protrudes below the tank wall. */
export function TankLoad({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g stroke="currentColor" fill="none" strokeWidth={SW}>
      <rect x={cx - 26} y={cy - 16} width="52" height="40" rx="2" />
      <line x1={cx - 26} y1={cy - 6} x2={cx + 26} y2={cy - 6} strokeDasharray="3 3" />
      <line x1={cx - 20} y1={cy - 30} x2={cx - 20} y2={cy + 30} strokeWidth="2.4" />
      <line x1={cx + 20} y1={cy - 30} x2={cx + 20} y2={cy + 12} strokeWidth="2.4" />
      <Lab x={cx} y={cy + 2} t="WATER" size={6} />
      <Lab x={cx} y={cy + 11} t="LOAD" size={6} />
    </g>
  )
}
