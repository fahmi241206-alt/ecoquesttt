import { useId } from 'react'
import type { ReactNode } from 'react'

const ST = '#60432F'

/* ---------------- primitives (all in SVG user space) ---------------- */
export function Tree({ x, y, s = 1, c1 = '#79B85A', c2 = '#4f8f3a' }: { x: number; y: number; s?: number; c1?: string; c2?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-6 0l3-36h6l3 36z" fill="#8a5a38" stroke={ST} strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="0" cy="-52" r="30" fill={c2} stroke={ST} strokeWidth="4" />
      <circle cx="-14" cy="-44" r="20" fill={c1} stroke={ST} strokeWidth="3.5" />
      <circle cx="14" cy="-58" r="19" fill={c1} stroke={ST} strokeWidth="3.5" />
      <path d="M-16 -66q8-8 18-6" stroke="#fff" strokeOpacity=".45" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  )
}

export function PalmTree({ x, y, s = 1, lean = 0 }: { x: number; y: number; s?: number; lean?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="anim-sway" style={{ transformOrigin: '0px 0px' }}>
        <path d={`M0 0q${lean} -60 ${lean * 1.6} -118`} fill="none" stroke={ST} strokeWidth="19" strokeLinecap="round" />
        <path d={`M0 0q${lean} -60 ${lean * 1.6} -118`} fill="none" stroke="#c98a4b" strokeWidth="11" strokeLinecap="round" />
        <path d={`M0 0q${lean} -60 ${lean * 1.6} -118`} fill="none" stroke="#8a5a38" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
        <g transform={`translate(${lean * 1.6} -118)`}>
          {[-70, -35, 0, 35, 70, 105, -105].map((a, i) => (
            <path key={i} transform={`rotate(${a})`} d="M0 0q8 -48 58 -52q-14 18 -22 22q22 -6 34 8q-30 6 -42 4q14 6 14 18q-24 -8 -42 -4z" fill={i % 2 ? '#79B85A' : '#4f8f3a'} stroke={ST} strokeWidth="3.5" strokeLinejoin="round" />
          ))}
          <circle cx="-6" cy="6" r="8" fill="#8a5a38" stroke={ST} strokeWidth="3" /><circle cx="8" cy="8" r="8" fill="#8a5a38" stroke={ST} strokeWidth="3" />
        </g>
      </g>
    </g>
  )
}

export function Bush({ x, y, s = 1, c = '#79B85A' }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="4" rx="42" ry="8" fill="#000" opacity=".15" />
      <circle cx="-22" cy="-10" r="20" fill={c} stroke={ST} strokeWidth="3.5" />
      <circle cx="20" cy="-10" r="20" fill={c} stroke={ST} strokeWidth="3.5" />
      <circle cx="0" cy="-22" r="24" fill={c} stroke={ST} strokeWidth="3.5" />
      <path d="M-14 -34q8-6 18-4" stroke="#fff" strokeOpacity=".45" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="-8" cy="-8" r="4" fill="#E9627A" stroke={ST} strokeWidth="2" /><circle cx="14" cy="-14" r="4" fill="#FFD45A" stroke={ST} strokeWidth="2" />
    </g>
  )
}

export function Hut({ x, y, s = 1, wall = '#f3d9a4', roof = '#c8662a' }: { x: number; y: number; s?: number; wall?: string; roof?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="4" rx="64" ry="9" fill="#000" opacity=".18" />
      <rect x="-46" y="-62" width="92" height="64" rx="6" fill={wall} stroke={ST} strokeWidth="4.5" />
      <path d="M-60 -58L0 -112L60 -58z" fill={roof} stroke={ST} strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M-40 -66L0 -98" stroke="#fff" strokeOpacity=".4" strokeWidth="5" strokeLinecap="round" />
      <rect x="-12" y="-38" width="24" height="40" rx="12" fill="#8a5a38" stroke={ST} strokeWidth="4" />
      <rect x="-40" y="-46" width="20" height="20" rx="4" fill="#bfe8f5" stroke={ST} strokeWidth="3.5" /><rect x="22" y="-46" width="20" height="20" rx="4" fill="#bfe8f5" stroke={ST} strokeWidth="3.5" />
    </g>
  )
}

export function Windmill({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="4" rx="40" ry="8" fill="#000" opacity=".18" />
      <path d="M-30 0L-18 -100H18L30 0z" fill="#fff3d8" stroke={ST} strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M-22 -100L0 -128L22 -100z" fill="#E9627A" stroke={ST} strokeWidth="4.5" strokeLinejoin="round" />
      <rect x="-9" y="-30" width="18" height="30" rx="9" fill="#8a5a38" stroke={ST} strokeWidth="3.5" />
      <g transform="translate(0 -96)"><g className="anim-swirl" style={{ animationDuration: '9s', transformOrigin: '0 0' }}>
        {[0, 90, 180, 270].map(a => <g key={a} transform={`rotate(${a})`}><path d="M0 0L-8 -62H8z" fill="#8a5a38" stroke={ST} strokeWidth="3" /><rect x="-16" y="-62" width="32" height="26" rx="3" fill="#fff" stroke={ST} strokeWidth="3.5" /></g>)}
        <circle r="8" fill="#FFD45A" stroke={ST} strokeWidth="3.5" />
      </g></g>
    </g>
  )
}

export function Mountain({ x, y, w, h, c = '#7fb6c9', snow = true }: { x: number; y: number; w: number; h: number; c?: string; snow?: boolean }) {
  const id = useId().replace(/:/g, '')
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={'mg' + id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} /><stop offset="1" stopColor="#ffffff" stopOpacity=".75" /></linearGradient>
      </defs>
      <path d={`M0 0C${w * 0.12} ${-h * 0.2} ${w * 0.26} ${-h * 0.7} ${w * 0.42} ${-h}C${w * 0.5} ${-h * 0.86} ${w * 0.54} ${-h * 0.78} ${w * 0.6} ${-h * 0.74}C${w * 0.68} ${-h * 0.9} ${w * 0.74} ${-h * 0.94} ${w * 0.8} ${-h * 0.82}C${w * 0.9} ${-h * 0.5} ${w * 0.96} ${-h * 0.2} ${w} 0z`} fill={`url(#mg${id})`} />
      <path d={`M${w * 0.42} ${-h}C${w * 0.5} ${-h * 0.86} ${w * 0.54} ${-h * 0.78} ${w * 0.6} ${-h * 0.74}L${w * 0.5} 0H${w * 0.3}z`} fill="#1d4f66" opacity=".12" />
      {snow && <path d={`M${w * 0.3} ${-h * 0.72}C${w * 0.35} ${-h * 0.86} ${w * 0.39} ${-h * 0.95} ${w * 0.42} ${-h}C${w * 0.47} ${-h * 0.9} ${w * 0.5} ${-h * 0.84} ${w * 0.54} ${-h * 0.8}l-14 10l-10 -8l-10 12l-12 -8z`} fill="#fff" opacity=".95" />}
    </g>
  )
}

/** Kuil Bank — bangunan ikon ekonomi di pulau jauh. */
export function Temple({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-70 0V-8H70V0z" fill="#e7dcc0" stroke={ST} strokeWidth="4" />
      <rect x="-62" y="-14" width="124" height="8" fill="#f4ead0" stroke={ST} strokeWidth="3.5" />
      {[-48, -24, 0, 24, 48].map(cx => <rect key={cx} x={cx - 7} y="-78" width="14" height="64" rx="3" fill="#fff6dc" stroke={ST} strokeWidth="3.5" />)}
      <path d="M-70 -78H70L0 -120z" fill="#FFD45A" stroke={ST} strokeWidth="4.5" strokeLinejoin="round" />
      <circle cx="0" cy="-92" r="9" fill="#fff" stroke={ST} strokeWidth="3" /><text x="0" y="-87" textAnchor="middle" fontFamily="'Lilita One'" fontSize="13" fill={ST}>E</text>
      <path d="M0 -120v-18" stroke={ST} strokeWidth="4" /><path d="M0 -138l20 6-20 6z" fill="#E9627A" stroke={ST} strokeWidth="3" strokeLinejoin="round" />
    </g>
  )
}

export function Cloud({ x, y, s = 1, o = 1 }: { x: number; y: number; s?: number; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d="M-70 0q-24 0-24-22t26-24q8-26 40-22q22-24 52-4q36-6 44 24q26 2 24 24q0 24-30 24h-104q-28 0-28-0z" fill="#fff" />
      <path d="M-70 0q-24 0-24-22t26-24q8-26 40-22q22-24 52-4q36-6 44 24q26 2 24 24q0 24-30 24h-104q-28 0-28 0z" fill="none" stroke="#cfe8f2" strokeWidth="3" />
      <path d="M-70 -22q6-14 24-14M10 -52q18-4 28 8" fill="none" stroke="#e3f4fb" strokeWidth="6" strokeLinecap="round" />
    </g>
  )
}

export function Waterfall({ x, y, w = 40, h = 200 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width={w} height={h} rx={w / 2.5} fill="#bfeaf7" opacity=".92" />
      {[0.2, 0.5, 0.78].map((p, i) => <rect key={i} x={w * p - 2} y="8" width="4" height={h - 20} rx="2" fill="#fff" opacity=".85"><animate attributeName="opacity" values=".35;.95;.35" dur={`${1.6 + i * 0.5}s`} repeatCount="indefinite" /></rect>)}
      <ellipse cx={w / 2} cy={h + 4} rx={w * 0.9} ry="12" fill="#fff" opacity=".75" />
      <ellipse cx={w / 2} cy={h + 8} rx={w * 0.55} ry="7" fill="#bfeaf7" opacity=".8" />
    </g>
  )
}

/** Pulau melayang dengan rumput, tanah, dan stalaktit batu. children digambar di atas rumput (origin = tengah permukaan). */
export function FloatingIsland({ w = 320, children, grass = '#79B85A', grass2 = '#9ad26f', rock = '#a67a52', className = '', style, depth = 120 }: { w?: number; children?: ReactNode; grass?: string; grass2?: string; rock?: string; className?: string; style?: React.CSSProperties; depth?: number }) {
  const id = useId().replace(/:/g, '')
  const h = w * 0.26
  return (
    <svg viewBox={`${-w / 2 - 20} -175 ${w + 40} ${175 + h + depth + 30}`} className={className} style={{ overflow: 'visible', ...style }} aria-hidden="true">
      <defs>
        <linearGradient id={'g' + id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={grass2} /><stop offset="1" stopColor={grass} /></linearGradient>
        <linearGradient id={'r' + id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={rock} /><stop offset="1" stopColor="#6e4a2f" /></linearGradient>
      </defs>
      <ellipse cx="0" cy={h + depth + 18} rx={w * 0.24} ry="9" fill="#000" opacity=".12" />
      <path d={`M${-w / 2} 6 Q${-w / 2 + 8} ${h * 0.9} ${-w * 0.3} ${h + 26} Q${-w * 0.14} ${h + depth * 0.62} ${-w * 0.06} ${h + depth} Q${w * 0.04} ${h + depth * 0.5} ${w * 0.16} ${h + 38} Q${w * 0.4} ${h + 18} ${w / 2} 6z`} fill={`url(#r${id})`} stroke={ST} strokeWidth="5" strokeLinejoin="round" />
      <path d={`M${-w * 0.3} ${h + 26} q${w * 0.1} -14 ${w * 0.22} -2M${w * 0.1} ${h + 40} q${w * 0.08} -20 ${w * 0.2} -14`} fill="none" stroke="#4b3220" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
      <path d={`M${-w / 2} 6 Q${-w / 2} -30 ${-w * 0.32} -26 Q0 -44 ${w * 0.32} -26 Q${w / 2} -30 ${w / 2} 6 Q${w * 0.3} ${h * 0.34} 0 ${h * 0.3} Q${-w * 0.3} ${h * 0.34} ${-w / 2} 6z`} fill={`url(#g${id})`} stroke={ST} strokeWidth="5" strokeLinejoin="round" />
      <path d={`M${-w * 0.42} -4q${w * 0.1} 12 ${w * 0.22} 4`} stroke="#fff" strokeOpacity=".45" strokeWidth="6" fill="none" strokeLinecap="round" />
      <g>{children}</g>
    </svg>
  )
}

/* ---------------- Backdrop: full-screen layered world ---------------- */
export type World = 'home' | 'map' | 'valley' | 'village' | 'jungle' | 'sunset'

const SKY: Record<World, [string, string, string]> = {
  home: ['#5fbfe6', '#a8e0f4', '#fff3d8'],
  map: ['#6ccbea', '#b9ecf7', '#fff3d8'],
  valley: ['#7ccbe8', '#ffe9b0', '#ffd08a'],
  village: ['#78C9E8', '#c8f0f5', '#eaf9d0'],
  jungle: ['#3f9bb3', '#8fd2b4', '#cfe9a8'],
  sunset: ['#f7a35c', '#ffd08a', '#fff0c4'],
}

export function Backdrop({ world = 'home' }: { world?: World }) {
  const [a, b, c] = SKY[world]
  const jungle = world === 'jungle'
  const valley = world === 'valley'
  const village = world === 'village'
  const farHill = jungle ? '#2f8a5a' : valley ? '#d9a35e' : '#5fa86a'
  const midHill = jungle ? '#237a49' : valley ? '#c98d4a' : '#79B85A'
  const nearHill = jungle ? '#1d6a3f' : valley ? '#e6b56a' : '#8cc866'
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0, background: `linear-gradient(180deg, ${a} 0%, ${b} 55%, ${c} 100%)` }} aria-hidden="true">
      {/* sun */}
      <div className="absolute rounded-full" style={{ top: '5%', right: '10%', width: 'min(18vw,180px)', aspectRatio: '1', background: 'radial-gradient(circle at 40% 35%, #fffbe0, #FFD45A 55%, #ffb73d)', boxShadow: '0 0 0 18px rgba(255,236,160,.35), 0 0 0 42px rgba(255,236,160,.2), 0 0 120px 40px rgba(255,220,120,.5)', opacity: jungle ? 0.55 : 1 }} />
      {/* light rays */}
      <div className="absolute inset-0" style={{ background: 'conic-gradient(from 195deg at 88% -6%, transparent 0deg, rgba(255,246,200,.28) 8deg, transparent 16deg, rgba(255,246,200,.2) 26deg, transparent 36deg, rgba(255,246,200,.16) 46deg, transparent 58deg)', opacity: jungle ? .7 : 1 }} />
      {/* distant floating islands */}
      {(world === 'home' || world === 'map' || world === 'sunset' || village) && (<>
        <FloatingIsland w={300} className="absolute anim-floaty-s" style={{ left: '2%', top: '9%', width: 'min(20vw,230px)', opacity: .92 }} depth={150}>
          <Waterfall x={40} y={14} w={22} h={150} /><Tree x={-70} y={-8} s={0.8} /><Tree x={-20} y={-4} s={0.55} c1="#9ad26f" c2="#5da84a" /><Bush x={-110} y={0} s={0.5} />
        </FloatingIsland>
        <FloatingIsland w={340} className="absolute anim-floaty" style={{ right: '5%', top: '7%', width: 'min(24vw,290px)', opacity: .95, animationDelay: '-2s' }} depth={150} grass="#8ccb6a" grass2="#b0df80">
          <Temple x={10} y={-10} s={0.9} /><Waterfall x={-120} y={14} w={22} h={140} /><PalmTree x={110} y={-6} s={0.45} lean={8} />
        </FloatingIsland>
      </>)}
      {/* clouds */}
      {[[8, 0.9, 70, 26], [28, 0.6, 56, 38], [46, 1.1, 90, 20], [66, 0.7, 62, 44]].map(([top, sc, dur, delay], i) => (
        <svg key={i} className="absolute drift" style={{ top: `${top}%`, left: 0, width: 260 * Number(sc), animationDuration: `${dur}s`, animationDelay: `-${delay}s`, opacity: jungle ? 0.6 : 0.95 }} viewBox="-110 -80 250 110"><Cloud x={0} y={0} /></svg>
      ))}
      {/* world layers */}
      <svg className="absolute inset-x-0 bottom-0 w-full h-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
        <defs><linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".7" /></linearGradient></defs>
        {/* far mountains */}
        {!valley && <g opacity=".85"><Mountain x={-60} y={620} w={620} h={300} c={jungle ? '#4b9a86' : '#8fc7dc'} /><Mountain x={380} y={640} w={760} h={380} c={jungle ? '#3d8d78' : '#7fb8d3'} /><Mountain x={1020} y={620} w={640} h={300} c={jungle ? '#4b9a86' : '#8fc7dc'} /></g>}
        {valley && <g><path d="M0 560q120-120 260-60t200-40q80-60 160 10t200-20 200 30 200-40 180 50v370H0z" fill="#e8a45a" stroke={ST} strokeOpacity=".4" strokeWidth="4" /><path d="M1100 380q60-80 120-30t110-20 270 40V900H1100z" fill="#d68c46" opacity=".75" /></g>}
        <rect x="0" y="560" width="1600" height="150" fill="url(#mist)" />
        {/* far hill */}
        <path d={`M0 700q200-90 420-40t460-20q260 40 440-30t280 40V900H0z`} fill={farHill} stroke={ST} strokeOpacity=".5" strokeWidth="4" />
        {!valley && [[140, 690], [260, 680], [980, 650], [1120, 662], [1340, 640]].map(([x, y], i) => <Tree key={i} x={x} y={y} s={0.7} c1="#8fcf6d" c2="#5da84a" />)}
        {village && <><Windmill x={420} y={700} s={0.8} /><Hut x={1180} y={706} s={0.7} /></>}
        {valley && <><Tree x={200} y={700} s={0.6} c1="#c9b45a" c2="#a38f3a" /><Tree x={1380} y={690} s={0.6} c1="#c9b45a" c2="#a38f3a" /></>}
        {/* mid hill */}
        <path d="M0 780q260-70 520-20t560-10q280 40 520-20V900H0z" fill={midHill} stroke={ST} strokeOpacity=".6" strokeWidth="4.5" />
        {/* near ground */}
        <path d="M0 830q300-40 600-10t620 6q220 6 380-26V900H0z" fill={nearHill} stroke={ST} strokeWidth="5" />
        <path d="M0 846q300-30 600 0t620 0q220 8 380-18" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="6" strokeLinecap="round" />
        {[160, 330, 520, 760, 1010, 1190, 1420].map((x, i) => (
          <g key={x} transform={`translate(${x} ${866 + (i % 3) * 8})`}>
            <path d="M0 0q-3-14-9-20M0 0q1-16 0-24M0 0q4-12 10-18" stroke="#2f7d3f" strokeWidth="4" fill="none" strokeLinecap="round" />
            {i % 2 === 0 && <><circle cx="0" cy="-26" r="6" fill={['#FFD45A', '#E9627A', '#fff'][i % 3]} stroke={ST} strokeWidth="2.5" /></>}
          </g>
        ))}
        {/* foreground foliage corners */}
        <g>
          <PalmTree x={70} y={880} s={1.5} lean={-18} />
          <PalmTree x={1540} y={880} s={1.7} lean={22} />
          {!valley && <Bush x={250} y={880} s={1.2} c="#5da84a" />}
          <Bush x={1360} y={884} s={1.3} c="#6bb553" />
          {jungle && <>{[120, 360, 640, 980, 1250, 1480].map((x, i) => <path key={i} d={`M${x} -10q${i % 2 ? 40 : -40} 120 0 ${180 + (i % 3) * 60}`} stroke="#1d6a3f" strokeWidth="10" fill="none" strokeLinecap="round" />)}</>}
        </g>
      </svg>
      {/* jungle fireflies / valley sparkles */}
      {(jungle || valley || world === 'sunset') && [...Array(14)].map((_, i) => (
        <span key={i} className="absolute rounded-full anim-twinkle" style={{ left: `${(i * 73) % 100}%`, top: `${20 + ((i * 41) % 60)}%`, width: 7, height: 7, background: valley || world === 'sunset' ? '#fff3b0' : '#e8ff9a', boxShadow: '0 0 12px 4px rgba(255,240,150,.8)', animationDelay: `${(i % 6) * 0.4}s` }} />
      ))}
    </div>
  )
}
