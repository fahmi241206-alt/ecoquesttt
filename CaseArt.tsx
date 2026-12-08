import type { CaseId } from '../data/cases'
import { Tree, Hut, Bush, Cloud } from './Scenery'

const ST = '#60432F'

function Kid({ x, y, skin = '#F5C79B', shirt = '#4aa3d4', s = 1, sad = false }: { x: number; y: number; skin?: string; shirt?: string; s?: number; sad?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="2" rx="20" ry="4" fill="#000" opacity=".2" />
      <rect x="-9" y="-22" width="8" height="22" rx="4" fill="#4a5568" stroke={ST} strokeWidth="3" /><rect x="1" y="-22" width="8" height="22" rx="4" fill="#4a5568" stroke={ST} strokeWidth="3" />
      <path d="M-14 -22q14-14 28 0v-22q-14-8-28 0z" fill={shirt} stroke={ST} strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="0" cy="-54" r="13" fill={skin} stroke={ST} strokeWidth="3.5" />
      <path d="M-13 -56q0-14 13-14t13 14q-6-8-13-8t-13 8z" fill="#2a1c12" stroke={ST} strokeWidth="3" />
      <circle cx="-4" cy="-54" r="1.8" fill={ST} /><circle cx="5" cy="-54" r="1.8" fill={ST} />
      <path d={sad ? 'M-4 -45q4-4 8 0' : 'M-4 -47q4 5 8 0'} stroke={ST} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </g>
  )
}

function Sky({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 250" className="w-full h-full" role="img" aria-hidden="true">
      <defs><linearGradient id="csky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd5ee" /><stop offset="1" stopColor="#e8f8f0" /></linearGradient></defs>
      <rect width="400" height="250" fill="url(#csky)" />
      <Cloud x={70} y={44} s={0.38} /><Cloud x={320} y={32} s={0.3} />
      {children}
    </svg>
  )
}

function EduScene() {
  return (
    <Sky>
      <path d="M0 196q100-14 200-6t200-12v72H0z" fill="#8cc866" stroke={ST} strokeWidth="4" />
      {/* modern school */}
      <g transform="translate(24 120)">
        <rect x="0" y="0" width="150" height="82" rx="6" fill="#fff" stroke={ST} strokeWidth="4.5" />
        <rect x="-6" y="-12" width="162" height="18" rx="4" fill="#4aa3d4" stroke={ST} strokeWidth="4.5" />
        {[14, 52, 90].map(x => <rect key={x} x={x} y="20" width="30" height="24" rx="3" fill="#bfeaf7" stroke={ST} strokeWidth="3.5" />)}
        <rect x="58" y="52" width="34" height="30" rx="4" fill="#F28C45" stroke={ST} strokeWidth="4" />
        <rect x="108" y="22" width="30" height="20" rx="2" fill="#2f8147" stroke={ST} strokeWidth="3.5" /><rect x="114" y="28" width="18" height="8" fill="#9ae6c0" />
      </g>
      {/* simple hut school */}
      <Hut x={300} y={202} s={0.82} wall="#e8c88a" roof="#9b6b45" />
      <path d="M262 160l8-40M270 120l30 6-30 6" stroke={ST} strokeWidth="3.5" fill="#E9627A" strokeLinejoin="round" />
      <Kid x={116} y={214} shirt="#79B85A" s={0.95} />
      <Kid x={340} y={226} skin="#C98A55" shirt="#e9a15a" s={0.95} sad />
      <g transform="translate(132 110)"><rect x="-20" y="-20" width="40" height="30" rx="8" fill="#FFD45A" stroke={ST} strokeWidth="3.5" /><text x="0" y="1" textAnchor="middle" fontFamily="'Lilita One'" fontSize="16" fill={ST}>A+</text></g>
      <g transform="translate(262 100)"><rect x="-22" y="-18" width="44" height="28" rx="8" fill="#fff" stroke={ST} strokeWidth="3.5" /><text x="0" y="1" textAnchor="middle" fontSize="16">❓</text></g>
    </Sky>
  )
}

function InfraScene() {
  return (
    <Sky>
      <path d="M0 190q100-20 200-4t200-16v80H0z" fill="#8cc866" stroke={ST} strokeWidth="4" />
      <path d="M200 190q60-30 200-40v100H200z" fill="#6aa84f" opacity=".6" />
      {/* city */}
      {[[20, 64, 60, '#a8b9c9'], [52, 40, 48, '#8ea4b8'], [84, 78, 56, '#c3d0dc'], [118, 54, 52, '#9bb0c3']].map(([x, h, w, c], i) => (
        <g key={i} transform={`translate(${x} ${200 - Number(h) * 1.5})`}><rect width={w as number} height={Number(h) * 1.5} rx="3" fill={c as string} stroke={ST} strokeWidth="3.5" />{[...Array(3)].map((_, j) => <rect key={j} x="8" y={10 + j * 22} width={Number(w) - 16} height="10" rx="2" fill="#fff6c8" stroke={ST} strokeWidth="2" />)}</g>
      ))}
      {/* road: asphalt -> dirt */}
      <path d="M0 232h196l26-14h178v26H0z" fill="#59635b" stroke={ST} strokeWidth="4" />
      <path d="M8 238h170" stroke="#FFD45A" strokeWidth="4" strokeDasharray="14 12" />
      <path d="M222 218h178v26H208z" fill="#b8844f" stroke={ST} strokeWidth="4" />
      {[250, 290, 340].map((x, i) => <ellipse key={x} cx={x} cy={232 + (i % 2) * 4} rx="10" ry="4" fill="#7a5230" />)}
      {/* village on hill */}
      <Hut x={300} y={186} s={0.6} /><Tree x={366} y={190} s={0.55} /><Bush x={254} y={196} s={0.6} />
      {/* tower with no signal */}
      <g transform="translate(180 110)"><path d="M0 0l-12 90h24z" fill="#9aa5a0" stroke={ST} strokeWidth="3.5" strokeLinejoin="round" /><circle cx="0" cy="-2" r="6" fill="#E9627A" stroke={ST} strokeWidth="3" /></g>
      <g transform="translate(330 96)"><rect x="-30" y="-20" width="60" height="38" rx="10" fill="#fff" stroke={ST} strokeWidth="4" />{[0, 1, 2, 3].map(i => <rect key={i} x={-18 + i * 9} y={10 - i * 5} width="6" height={4 + i * 5} fill={i < 1 ? '#d9472b' : '#d4d4d4'} />)}<path d="M12 -10l12 12m0-12l-12 12" stroke="#d9472b" strokeWidth="3.5" strokeLinecap="round" /></g>
    </Sky>
  )
}

function CapitalScene() {
  return (
    <Sky>
      <path d="M0 200q100-14 200-4t200-12v66H0z" fill="#a6d57e" stroke={ST} strokeWidth="4" />
      {/* bank */}
      <g transform="translate(206 76)">
        <path d="M-6 36L84 -4L174 36z" fill="#FFD45A" stroke={ST} strokeWidth="4.5" strokeLinejoin="round" />
        <rect x="6" y="36" width="156" height="14" fill="#fff3d8" stroke={ST} strokeWidth="4" />
        {[14, 44, 74, 104, 134].map(x => <rect key={x} x={x} y="50" width="14" height="60" fill="#fff" stroke={ST} strokeWidth="3.5" />)}
        <rect x="0" y="110" width="168" height="12" rx="3" fill="#cfd8d2" stroke={ST} strokeWidth="4" />
        <circle cx="84" cy="22" r="10" fill="#fff" stroke={ST} strokeWidth="3" /><text x="84" y="27" textAnchor="middle" fontFamily="'Lilita One'" fontSize="14" fill={ST}>$</text>
        <rect x="64" y="72" width="40" height="38" rx="3" fill="#8a5a38" stroke={ST} strokeWidth="3.5" /><circle cx="94" cy="92" r="3.5" fill="#FFD45A" />
      </g>
      {/* lock on door */}
      <g transform="translate(290 162)"><rect x="-9" y="-6" width="18" height="14" rx="3" fill="#F28C45" stroke={ST} strokeWidth="3" /><path d="M-5 -6v-5a5 5 0 0 1 10 0v5" fill="none" stroke={ST} strokeWidth="3" /></g>
      {/* small stall */}
      <g transform="translate(26 120)">
        <path d="M0 24h110v70H0z" fill="#e8c88a" stroke={ST} strokeWidth="4.5" />
        <path d="M-8 24l14-26h98l14 26z" fill="#E9627A" stroke={ST} strokeWidth="4.5" strokeLinejoin="round" />
        {[6, 34, 62, 90].map((x, i) => <path key={x} d={`M${x} 24h28l-6 8h-16z`} fill={i % 2 ? '#fff' : '#E9627A'} stroke={ST} strokeWidth="2.5" />)}
        <rect x="8" y="52" width="94" height="14" fill="#9b6b45" stroke={ST} strokeWidth="3.5" />
        {[22, 50, 78].map(x => <g key={x}><path d={`M${x - 10} 52q10-16 20 0z`} fill="#f4d27a" stroke={ST} strokeWidth="3" /></g>)}
        <text x="55" y="86" textAnchor="middle" fontFamily="'Lilita One'" fontSize="13" fill={ST}>KERIPIK</text>
      </g>
      {/* coin piles: small vs large */}
      {[0, 1].map(i => <ellipse key={i} cx={150} cy={214 - i * 8} rx="16" ry="6" fill="#FFD45A" stroke={ST} strokeWidth="3" />)}
      {[0, 1, 2, 3, 4, 5].map(i => <ellipse key={i} cx={352} cy={218 - i * 8} rx="22" ry="7" fill="#FFD45A" stroke={ST} strokeWidth="3" />)}
      <Kid x={120} y={226} shirt="#F28C45" s={0.9} skin="#E3A877" sad />
    </Sky>
  )
}

function PolicyScene() {
  return (
    <Sky>
      <path d="M0 200q100-14 200-4t200-12v66H0z" fill="#a6d57e" stroke={ST} strokeWidth="4" />
      {/* big store */}
      <g transform="translate(16 72)">
        <rect x="0" y="22" width="172" height="106" rx="6" fill="#fff" stroke={ST} strokeWidth="4.5" />
        <rect x="-6" y="6" width="184" height="26" rx="5" fill="#2f7ba6" stroke={ST} strokeWidth="4.5" />
        <text x="86" y="26" textAnchor="middle" fontFamily="'Lilita One'" fontSize="17" fill="#fff" letterSpacing="2">SUPERMART</text>
        {[12, 100].map(x => <rect key={x} x={x} y="46" width="60" height="40" rx="4" fill="#bfeaf7" stroke={ST} strokeWidth="3.5" />)}
        <rect x="64" y="86" width="44" height="42" rx="4" fill="#F28C45" stroke={ST} strokeWidth="4" />
      </g>
      {/* tiny stall */}
      <g transform="translate(296 150)"><rect x="0" y="12" width="64" height="44" fill="#e8c88a" stroke={ST} strokeWidth="4" /><path d="M-6 12l10-16h56l10 16z" fill="#E9627A" stroke={ST} strokeWidth="4" strokeLinejoin="round" /><rect x="6" y="30" width="52" height="8" fill="#9b6b45" stroke={ST} strokeWidth="3" /></g>
      {/* scale */}
      <g transform="translate(236 74)">
        <path d="M0 0v118" stroke={ST} strokeWidth="9" strokeLinecap="round" /><path d="M0 0v118" stroke="#c98a4b" strokeWidth="4" strokeLinecap="round" />
        <rect x="-26" y="112" width="52" height="12" rx="4" fill="#8a5a38" stroke={ST} strokeWidth="3.5" />
        <g transform="rotate(-9)"><path d="M-62 0H62" stroke={ST} strokeWidth="8" strokeLinecap="round" /><path d="M-62 0H62" stroke="#FFD45A" strokeWidth="3.5" strokeLinecap="round" /></g>
        <g transform="translate(-61 -10)"><path d="M0 0l-18 34h36z" fill="none" stroke={ST} strokeWidth="2.5" /><path d="M-24 36q24 22 48 0z" fill="#FFD45A" stroke={ST} strokeWidth="3.5" />{[0, 1, 2].map(i => <circle key={i} cx={-10 + i * 10} cy="31" r="6" fill="#F28C45" stroke={ST} strokeWidth="2.5" />)}</g>
        <g transform="translate(61 10)"><path d="M0 0l-18 34h36z" fill="none" stroke={ST} strokeWidth="2.5" /><path d="M-24 36q24 22 48 0z" fill="#FFD45A" stroke={ST} strokeWidth="3.5" /><circle cx="0" cy="31" r="5" fill="#F28C45" stroke={ST} strokeWidth="2.5" /></g>
      </g>
      <Kid x={354} y={226} shirt="#E9627A" s={0.85} sad skin="#C98A55" />
    </Sky>
  )
}

export default function CaseArt({ id, className = '' }: { id: CaseId; className?: string }) {
  const el = id === 'edu' ? <EduScene /> : id === 'infra' ? <InfraScene /> : id === 'capital' ? <CapitalScene /> : <PolicyScene />
  return <div className={`overflow-hidden ${className}`}>{el}</div>
}
