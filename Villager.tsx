import { useId } from 'react'

export type Mood = 'happy' | 'ok' | 'sad'

const LOOK: Record<string, { skin: string; shirt: string; shirt2: string; pants: string }> = {
  petani: { skin: '#C98A55', shirt: '#79B85A', shirt2: '#4f8f3a', pants: '#8a5a38' },
  pedagang: { skin: '#E3A877', shirt: '#F28C45', shirt2: '#c8662a', pants: '#6b4328' },
  umkm: { skin: '#F1BE8B', shirt: '#E9627A', shirt2: '#c24560', pants: '#4a5568' },
  pekerja: { skin: '#B97845', shirt: '#4aa3d4', shirt2: '#2f7ba6', pants: '#3b4a7a' },
  pelajar: { skin: '#F5C79B', shirt: '#ffffff', shirt2: '#dfe6e0', pants: '#7a8590' },
}

export default function Villager({ role, mood = 'ok', className = '', style }: { role: string; mood?: Mood; className?: string; style?: React.CSSProperties }) {
  const id = useId().replace(/:/g, '')
  const l = LOOK[role] ?? LOOK.petani
  const ST = '#60432F'
  return (
    <svg viewBox="0 0 140 200" className={className} style={style} role="img" aria-label={`Penduduk: ${role}`}>
      <defs>
        <radialGradient id={'s' + id} cx=".4" cy=".3" r=".9"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset=".5" stopColor={l.skin} /><stop offset="1" stopColor={l.skin} stopOpacity=".85" /></radialGradient>
        <linearGradient id={'t' + id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={l.shirt} /><stop offset="1" stopColor={l.shirt2} /></linearGradient>
      </defs>
      <ellipse cx="70" cy="192" rx="42" ry="7" fill="#3a2410" opacity=".28" />

      {/* legs */}
      <rect x="46" y="140" width="20" height="44" rx="9" fill={l.pants} stroke={ST} strokeWidth="4.5" />
      <rect x="74" y="140" width="20" height="44" rx="9" fill={l.pants} stroke={ST} strokeWidth="4.5" />
      <path d="M42 184q2-9 14-8h10v10H46q-4 0-4-2zM98 184q-2-9-14-8H74v10h20q4 0 4-2z" fill="#5a3a24" stroke={ST} strokeWidth="4" strokeLinejoin="round" />
      {role === 'pekerja' && <path d="M46 150h20M74 150h20" stroke="#ffd45a" strokeWidth="4" />}

      {/* backpack for student (behind) */}
      {role === 'pelajar' && <rect x="86" y="92" width="30" height="48" rx="12" fill="#e9627a" stroke={ST} strokeWidth="4.5" />}

      {/* body */}
      <path d="M40 98q30-14 60 0l5 52q-35 10-70 0z" fill={`url(#t${id})`} stroke={ST} strokeWidth="5" strokeLinejoin="round" />
      {role === 'pekerja' && <><path d="M52 108h36v40q-18 6-36 0z" fill="#3b64b5" stroke={ST} strokeWidth="4" strokeLinejoin="round" /><circle cx="56" cy="110" r="3" fill="#ffd45a" /><circle cx="84" cy="110" r="3" fill="#ffd45a" /></>}
      {role === 'pedagang' && <path d="M50 112h40l4 38q-24 8-48 0z" fill="#fff3d8" stroke={ST} strokeWidth="4" strokeLinejoin="round" />}
      {role === 'umkm' && <path d="M52 110h36l4 40q-22 8-44 0z" fill="#ffd45a" stroke={ST} strokeWidth="4" strokeLinejoin="round" />}
      {role === 'pelajar' && <><path d="M62 98l8 16 8-16" fill="#fff" stroke={ST} strokeWidth="3.5" strokeLinejoin="round" /><path d="M68 110l2 14 2-14z" fill="#d9472b" stroke={ST} strokeWidth="2.5" strokeLinejoin="round" /></>}
      {role === 'petani' && <path d="M50 104l20 22 20-22" fill="none" stroke="#4f8f3a" strokeWidth="5" strokeLinecap="round" />}

      {/* arms */}
      <path d="M44 104q-18 14-14 40" fill="none" stroke={ST} strokeWidth="19" strokeLinecap="round" />
      <path d="M44 104q-18 14-14 40" fill="none" stroke={l.shirt2} strokeWidth="11" strokeLinecap="round" />
      <path d="M96 104q18 14 14 40" fill="none" stroke={ST} strokeWidth="19" strokeLinecap="round" />
      <path d="M96 104q18 14 14 40" fill="none" stroke={l.shirt2} strokeWidth="11" strokeLinecap="round" />
      <circle cx="30" cy="148" r="10" fill={`url(#s${id})`} stroke={ST} strokeWidth="4" />
      <circle cx="110" cy="148" r="10" fill={`url(#s${id})`} stroke={ST} strokeWidth="4" />

      {/* props */}
      {role === 'petani' && <g><path d="M112 156l8-70" stroke="#8a5a38" strokeWidth="6" strokeLinecap="round" /><path d="M110 88q16-6 24 6" fill="none" stroke="#9aa5a0" strokeWidth="6" strokeLinecap="round" /></g>}
      {role === 'pedagang' && <g><path d="M8 152h32l-4 24H12z" fill="#c98a4b" stroke={ST} strokeWidth="4" strokeLinejoin="round" /><circle cx="18" cy="150" r="6" fill="#e9627a" stroke={ST} strokeWidth="3" /><circle cx="30" cy="148" r="6" fill="#79B85A" stroke={ST} strokeWidth="3" /></g>}
      {role === 'umkm' && <g><rect x="98" y="138" width="30" height="22" rx="4" fill="#c98a4b" stroke={ST} strokeWidth="4" /><path d="M98 148h30" stroke={ST} strokeWidth="3" /></g>}
      {role === 'pekerja' && <g><path d="M112 150l12-26" stroke="#8a5a38" strokeWidth="6" strokeLinecap="round" /><rect x="112" y="112" width="26" height="14" rx="3" fill="#9aa5a0" stroke={ST} strokeWidth="4" /></g>}
      {role === 'pelajar' && <g><rect x="94" y="140" width="26" height="20" rx="3" fill="#4aa3d4" stroke={ST} strokeWidth="4" /><path d="M99 146h16" stroke="#fff" strokeWidth="3" /></g>}

      {/* head */}
      <ellipse cx="70" cy="62" rx="31" ry="30" fill={`url(#s${id})`} stroke={ST} strokeWidth="5" />
      <ellipse cx="53" cy="74" rx="6" ry="4" fill="#ff8a7a" opacity=".5" />
      <ellipse cx="87" cy="74" rx="6" ry="4" fill="#ff8a7a" opacity=".5" />
      <g>
        <ellipse cx="58" cy="62" rx="5.5" ry="7" fill="#fff" stroke={ST} strokeWidth="3" />
        <ellipse cx="82" cy="62" rx="5.5" ry="7" fill="#fff" stroke={ST} strokeWidth="3" />
        <circle cx="59" cy={mood === 'sad' ? 65 : 63} r="3.2" fill="#3a2410" /><circle cx="83" cy={mood === 'sad' ? 65 : 63} r="3.2" fill="#3a2410" />
        <circle cx="60" cy="61" r="1.2" fill="#fff" /><circle cx="84" cy="61" r="1.2" fill="#fff" />
      </g>
      <g stroke={ST} strokeWidth="3.5" strokeLinecap="round" fill="none">
        {mood === 'sad' ? (<><path d="M52 50q6-4 12 2" /><path d="M76 52q6-6 12-2" /></>) : mood === 'happy' ? (<><path d="M52 50q6-5 12 0" /><path d="M76 50q6-5 12 0" /></>) : (<><path d="M52 52h12" /><path d="M76 52h12" /></>)}
        {mood === 'happy' && <path d="M58 80q12 12 24 0" strokeWidth="4" />}
        {mood === 'ok' && <path d="M61 82q9 5 18 0" strokeWidth="4" />}
        {mood === 'sad' && <path d="M60 86q10-9 20 0" strokeWidth="4" />}
      </g>
      {mood === 'sad' && <path d="M50 70q-5 8 0 12q5-4 0-12z" fill="#78C9E8" stroke={ST} strokeWidth="2" />}

      {/* headwear / hair */}
      {role === 'petani' && <><path d="M12 48q58-40 116 0q-8 10-20 6q-38-12-76 0q-12 4-20-6z" fill="#f4d27a" stroke={ST} strokeWidth="5" strokeLinejoin="round" /><path d="M44 34q26-20 52 0" fill="#e8b94d" stroke={ST} strokeWidth="4.5" strokeLinejoin="round" /><path d="M48 46q22-6 44 0" stroke="#c98a2a" strokeWidth="3" fill="none" /></>}
      {role === 'pedagang' && <><path d="M40 44q30-26 60 0q-30-8-60 0z" fill="#e9627a" stroke={ST} strokeWidth="5" strokeLinejoin="round" /><path d="M38 46q32-8 64 0" stroke={ST} strokeWidth="4.5" fill="none" strokeLinecap="round" /></>}
      {role === 'umkm' && <><path d="M38 60q-6-34 32-36q38 2 32 36q-6-18-32-18T38 60z" fill="#3a2410" stroke={ST} strokeWidth="4.5" strokeLinejoin="round" /><path d="M96 40q16 10 10 40" fill="none" stroke="#3a2410" strokeWidth="9" strokeLinecap="round" /><circle cx="58" cy="62" r="10" fill="none" stroke="#fff" strokeWidth="2.5" opacity=".0" /></>}
      {role === 'pekerja' && <><path d="M38 52q0-30 32-30t32 30z" fill="#ffd45a" stroke={ST} strokeWidth="5" strokeLinejoin="round" /><rect x="32" y="48" width="76" height="9" rx="4.5" fill="#f0b82e" stroke={ST} strokeWidth="4.5" /><path d="M56 30q14-8 28 0" stroke="#fff" strokeOpacity=".6" strokeWidth="4" fill="none" strokeLinecap="round" /></>}
      {role === 'pelajar' && <><path d="M38 58q-4-34 32-34t32 34q-8-16-32-16T38 58z" fill="#2a1c12" stroke={ST} strokeWidth="4.5" strokeLinejoin="round" /></>}
    </svg>
  )
}
