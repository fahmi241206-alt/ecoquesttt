import { useId } from 'react'

const ST = '#60432F'

export function Coin({ size = 40, spin = false, className = '', glyph = 'E' }: { size?: number; spin?: boolean; className?: string; glyph?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" className={`${spin ? 'anim-coin' : ''} ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id={'c' + id} cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#fff6b8" /><stop offset=".45" stopColor="#FFD45A" /><stop offset="1" stopColor="#e0a21f" /></radialGradient>
      </defs>
      <circle cx="30" cy="32" r="26" fill="#b87d12" />
      <circle cx="30" cy="29" r="26" fill={`url(#c${id})`} stroke={ST} strokeWidth="4" />
      <circle cx="30" cy="29" r="18.5" fill="none" stroke="#c98a14" strokeWidth="3" />
      <text x="30" y="38" textAnchor="middle" fontFamily="'Lilita One', sans-serif" fontSize="25" fill="#c98a14" stroke="#fff3b0" strokeWidth=".8">{glyph}</text>
      <path d="M14 20q6-10 18-11" stroke="#fff" strokeOpacity=".8" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function Cookie({ size = 40, className = '' }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" className={className} aria-hidden="true">
      <defs><radialGradient id={'k' + id} cx=".35" cy=".3" r=".95"><stop offset="0" stopColor="#f6c98a" /><stop offset=".6" stopColor="#dc9a52" /><stop offset="1" stopColor="#b87333" /></radialGradient></defs>
      <path d="M30 6c8 0 11 6 17 7 6 1 11 7 9 15-1 6 3 8 0 14-3 7-10 6-14 10-5 4-10 4-15 2-6-2-12 0-16-6-4-6-1-10-3-15-2-7 4-11 8-15 4-4 8-12 14-12z" fill="#8c561f" transform="translate(0 3)" />
      <path d="M30 6c8 0 11 6 17 7 6 1 11 7 9 15-1 6 3 8 0 14-3 7-10 6-14 10-5 4-10 4-15 2-6-2-12 0-16-6-4-6-1-10-3-15-2-7 4-11 8-15 4-4 8-12 14-12z" fill={`url(#k${id})`} stroke={ST} strokeWidth="3.5" strokeLinejoin="round" />
      {[[20, 20], [38, 17], [31, 32], [18, 40], [42, 38]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="4.2" ry="3.4" fill="#4b2a14" transform={`rotate(${i * 40} ${x} ${y})`} />)}
      <path d="M14 22q4-8 12-10" stroke="#fff" strokeOpacity=".55" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function Chest({ size = 120, open = false, className = '' }: { size?: number; open?: boolean; className?: string }) {
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 150 120" className={className} aria-hidden="true">
      <ellipse cx="75" cy="112" rx="58" ry="7" fill="#3a2410" opacity=".3" />
      {open && <g><ellipse cx="75" cy="52" rx="50" ry="16" fill="#FFD45A" opacity=".5" className="anim-glow" />{[[48, 46], [75, 38], [102, 46], [62, 32], [90, 30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill="#FFD45A" stroke={ST} strokeWidth="3" />)}</g>}
      <rect x="18" y="52" width="114" height="56" rx="8" fill="#9b6b45" stroke={ST} strokeWidth="5" />
      <path d="M18 70h114M18 88h114" stroke="#7a4f2e" strokeWidth="3" />
      {open
        ? <path d="M18 52q0-34 57-34t57 34z" fill="#b27c52" stroke={ST} strokeWidth="5" transform="translate(0 -22) rotate(-6 18 52)" />
        : <path d="M18 54q0-34 57-34t57 34z" fill="#b27c52" stroke={ST} strokeWidth="5" />}
      <rect x="10" y="50" width="130" height="10" rx="5" fill="#F28C45" stroke={ST} strokeWidth="4" />
      <rect x="64" y="52" width="22" height="26" rx="6" fill="#FFD45A" stroke={ST} strokeWidth="4" />
      <circle cx="75" cy="64" r="4" fill={ST} />
      {[28, 122].map(x => <rect key={x} x={x - 5} y="52" width="10" height="56" fill="#F28C45" stroke={ST} strokeWidth="3.5" />)}
    </svg>
  )
}

/** Portal pulau: cincin bergradasi dengan pusaran. */
export function PortalRing({ color = '#78C9E8', color2 = '#246B45', size = 160, className = '' }: { color?: string; color2?: string; size?: number; className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 160 192" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={'p' + id} cx=".5" cy=".5" r=".6"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".35" stopColor={color} /><stop offset="1" stopColor={color2} /></radialGradient>
        <linearGradient id={'r' + id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9aa59d" /><stop offset="1" stopColor="#59635b" /></linearGradient>
      </defs>
      <ellipse cx="80" cy="182" rx="62" ry="8" fill="#3a2410" opacity=".3" />
      <ellipse cx="80" cy="96" rx="64" ry="86" fill={color} opacity=".35" className="anim-glow" />
      <ellipse cx="80" cy="96" rx="48" ry="72" fill={`url(#p${id})`} />
      <g className="anim-swirl" style={{ transformOrigin: '80px 96px' }}>
        <path d="M80 96m-38 0a38 56 0 1 1 76 0" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="5" strokeLinecap="round" strokeDasharray="30 24" />
        <path d="M80 96m-24 0a24 38 0 1 0 48 0" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="4" strokeLinecap="round" strokeDasharray="20 20" />
      </g>
      <ellipse cx="80" cy="96" rx="56" ry="80" fill="none" stroke={`url(#r${id})`} strokeWidth="16" />
      <ellipse cx="80" cy="96" rx="56" ry="80" fill="none" stroke={ST} strokeWidth="4" strokeOpacity=".9" transform="translate(0 0)" />
      <ellipse cx="80" cy="96" rx="48" ry="72" fill="none" stroke={ST} strokeWidth="3" />
      {[[46, 36], [114, 48], [34, 100], [126, 112], [50, 160], [112, 156]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#c3ccc5" stroke={ST} strokeWidth="2.5" />)}
      <path d="M36 70q4-30 28-44" stroke="#fff" strokeOpacity=".5" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function Medal({ emoji, color = '#FFD45A', size = 84, locked = false }: { emoji: string; color?: string; size?: number; locked?: boolean }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg width={size} height={size * 1.15} viewBox="0 0 90 104" aria-hidden="true" style={{ filter: locked ? 'grayscale(1) brightness(.85)' : undefined, opacity: locked ? .7 : 1 }}>
      <defs><radialGradient id={'m' + id} cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset=".35" stopColor={color} /><stop offset="1" stopColor={color} stopOpacity=".7" /></radialGradient></defs>
      <path d="M26 2h14l9 34H35zM64 2H50l-9 34h14z" fill="#e9627a" stroke={ST} strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="45" cy="64" r="34" fill="#3a2410" opacity=".3" transform="translate(0 4)" />
      <circle cx="45" cy="62" r="33" fill={`url(#m${id})`} stroke={ST} strokeWidth="4.5" />
      <circle cx="45" cy="62" r="25" fill="none" stroke={ST} strokeOpacity=".45" strokeWidth="2.5" strokeDasharray="3 4" />
      <text x="45" y="73" textAnchor="middle" fontSize="30">{locked ? '🔒' : emoji}</text>
    </svg>
  )
}

export function Sparkle({ size = 24, color = '#FFD45A', className = '', style }: { size?: number; color?: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d="M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={color} stroke={ST} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}
