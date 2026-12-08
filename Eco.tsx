import { useId } from 'react'

export type EcoMood = 'happy' | 'think' | 'surprised' | 'hint' | 'celebrate'

const SKIN = '#F4B67E', SKIN_D = '#D98F57'

/** ECO — maskot orisinal ECOQUEST: penjelajah muda dengan topi hijau, jaket hijau-oranye, tas kecil dan peta. */
export default function Eco({ mood = 'happy', className = '', style }: { mood?: EcoMood; className?: string; style?: React.CSSProperties }) {
  const id = useId().replace(/:/g, '')
  const g = (n: string) => `url(#${n}${id})`
  const celebrate = mood === 'celebrate'
  const surprised = mood === 'surprised'
  const think = mood === 'think'
  const hint = mood === 'hint'

  return (
    <svg viewBox="0 0 240 320" className={className} style={style} role="img" aria-label={`ECO, maskot ECOQUEST (${mood})`}>
      <defs>
        <radialGradient id={'sk' + id} cx=".38" cy=".3" r=".85"><stop offset="0" stopColor="#FFD9AE" /><stop offset=".6" stopColor={SKIN} /><stop offset="1" stopColor={SKIN_D} /></radialGradient>
        <linearGradient id={'jk' + id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4fa35e" /><stop offset=".6" stopColor="#2f8147" /><stop offset="1" stopColor="#1f5c35" /></linearGradient>
        <linearGradient id={'ht' + id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6cc36a" /><stop offset="1" stopColor="#2d8446" /></linearGradient>
        <linearGradient id={'or' + id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffab6b" /><stop offset="1" stopColor="#e57a31" /></linearGradient>
        <linearGradient id={'br' + id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe48a" /><stop offset="1" stopColor="#efb93a" /></linearGradient>
        <linearGradient id={'mp' + id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffbe8" /><stop offset="1" stopColor="#f0dcab" /></linearGradient>
        <radialGradient id={'sh' + id}><stop offset="0" stopColor="#3a2410" stopOpacity=".45" /><stop offset="1" stopColor="#3a2410" stopOpacity="0" /></radialGradient>
      </defs>

      <ellipse cx="120" cy="305" rx="78" ry="12" fill={g('sh')} />

      {celebrate && [[30, 60, '#FFD45A'], [205, 50, '#F28C45'], [20, 150, '#78C9E8'], [218, 140, '#79B85A'], [60, 20, '#F28C45'], [180, 18, '#FFD45A']].map(([x, y, c], i) => (
        <path key={i} className="anim-twinkle" style={{ animationDelay: `${i * 0.25}s` }} d={`M${x} ${Number(y) - 10} l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z`} fill={c as string} stroke="#60432F" strokeWidth="1.6" strokeLinejoin="round" />
      ))}

      {/* backpack */}
      <g>
        <rect x="150" y="165" width="56" height="76" rx="20" fill={g('or')} stroke="#60432F" strokeWidth="5" />
        <rect x="158" y="196" width="40" height="30" rx="10" fill="#e07a30" stroke="#60432F" strokeWidth="4" />
        <path d="M168 205h20" stroke="#FFD45A" strokeWidth="5" strokeLinecap="round" />
        <path d="M160 175q10-6 24 0" stroke="#fff" strokeOpacity=".5" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>

      {/* legs */}
      <g stroke="#60432F" strokeWidth="5" strokeLinejoin="round">
        <path d="M88 238h26v40q0 12-14 12H78q-8 0-8-9 0-6 8-8h10z" fill="#8a5a38" />
        <path d="M126 238h26v40q0 12-14 12h-24q-8 0-8-9 0-6 8-8h12z" fill="#8a5a38" />
        <rect x="86" y="232" width="30" height="42" rx="12" fill="#c98a4b" />
        <rect x="124" y="232" width="30" height="42" rx="12" fill="#c98a4b" />
        <path d="M70 288q2-14 20-12v14H76q-6 0-6-2z" fill="#6b4328" />
        <path d="M170 288q-2-14-20-12v14h14q6 0 6-2z" fill="#6b4328" />
      </g>

      {/* body */}
      <path d="M78 150q42-14 84 0l8 90q-50 16-100 0z" fill={g('jk')} stroke="#60432F" strokeWidth="5" strokeLinejoin="round" />
      <path d="M106 152l14 56 14-56" fill="#FFF3D8" stroke="#60432F" strokeWidth="4" strokeLinejoin="round" />
      <path d="M82 226q38 14 76 0" stroke="#F28C45" strokeWidth="9" fill="none" strokeLinecap="round" />
      <rect x="112" y="216" width="16" height="16" rx="4" fill="#FFD45A" stroke="#60432F" strokeWidth="3.5" />
      <path d="M86 165q8-8 20-10" stroke="#fff" strokeOpacity=".35" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* strap */}
      <path d="M150 158q-14 30-8 70" stroke="#F28C45" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M150 158q-14 30-8 70" stroke="#60432F" strokeWidth="3" strokeDasharray="1 9" fill="none" strokeLinecap="round" />

      {/* left arm (viewer's left): holds map / varies */}
      {think ? (
        <g>
          <path d="M82 166q-34 14-28 50q4 20 34 14" fill="none" stroke="#60432F" strokeWidth="23" strokeLinecap="round" />
          <path d="M82 166q-34 14-28 50q4 20 34 14" fill="none" stroke="#3c9150" strokeWidth="14" strokeLinecap="round" />
          <circle cx="92" cy="226" r="13" fill={g('sk')} stroke="#60432F" strokeWidth="4.5" />
        </g>
      ) : (
        <g>
          <path d={celebrate || surprised ? 'M82 164q-40-6-50-52' : 'M82 168q-30 14-32 46'} fill="none" stroke="#60432F" strokeWidth="23" strokeLinecap="round" />
          <path d={celebrate || surprised ? 'M82 164q-40-6-50-52' : 'M82 168q-30 14-32 46'} fill="none" stroke="#3c9150" strokeWidth="14" strokeLinecap="round" />
          <circle cx={celebrate || surprised ? 30 : 49} cy={celebrate || surprised ? 106 : 220} r="13" fill={g('sk')} stroke="#60432F" strokeWidth="4.5" />
          {!(celebrate || surprised) && (
            <g transform="rotate(-18 44 238)">
              <rect x="22" y="224" width="46" height="34" rx="5" fill={g('mp')} stroke="#60432F" strokeWidth="4" />
              <path d="M30 236q8-6 14 2t14-2M30 247h26" stroke="#2f8147" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <circle cx="56" cy="250" r="3.5" fill="#d9472b" />
              <circle cx="49" cy="222" r="13" fill={g('sk')} stroke="#60432F" strokeWidth="4.5" />
            </g>
          )}
        </g>
      )}

      {/* right arm */}
      <g>
        {hint ? (
          <>
            <path d="M160 166q34-8 46-44" fill="none" stroke="#60432F" strokeWidth="23" strokeLinecap="round" />
            <path d="M160 166q34-8 46-44" fill="none" stroke="#3c9150" strokeWidth="14" strokeLinecap="round" />
            <circle cx="208" cy="114" r="13" fill={g('sk')} stroke="#60432F" strokeWidth="4.5" />
            <path d="M208 104l-2-26" stroke="#60432F" strokeWidth="13" strokeLinecap="round" />
            <path d="M208 104l-2-26" stroke={SKIN} strokeWidth="6" strokeLinecap="round" />
          </>
        ) : celebrate || surprised ? (
          <>
            <path d="M160 164q40-6 50-52" fill="none" stroke="#60432F" strokeWidth="23" strokeLinecap="round" />
            <path d="M160 164q40-6 50-52" fill="none" stroke="#3c9150" strokeWidth="14" strokeLinecap="round" />
            <circle cx="212" cy="106" r="13" fill={g('sk')} stroke="#60432F" strokeWidth="4.5" />
          </>
        ) : (
          <>
            <path d="M160 168q30 4 38 36" fill="none" stroke="#60432F" strokeWidth="23" strokeLinecap="round" />
            <path d="M160 168q30 4 38 36" fill="none" stroke="#3c9150" strokeWidth="14" strokeLinecap="round" />
            <circle cx="198" cy="210" r="13" fill={g('sk')} stroke="#60432F" strokeWidth="4.5" />
          </>
        )}
      </g>

      {/* head */}
      <g>
        <ellipse cx="68" cy="100" rx="12" ry="14" fill={g('sk')} stroke="#60432F" strokeWidth="4.5" />
        <ellipse cx="172" cy="100" rx="12" ry="14" fill={g('sk')} stroke="#60432F" strokeWidth="4.5" />
        <path d="M120 38c-46 0-60 34-56 66 4 32 28 46 56 46s52-14 56-46c4-32-10-66-56-66z" fill={g('sk')} stroke="#60432F" strokeWidth="5.5" strokeLinejoin="round" />
        {/* cheeks */}
        <ellipse cx="86" cy="118" rx="11" ry="7" fill="#ff8a7a" opacity=".55" />
        <ellipse cx="154" cy="118" rx="11" ry="7" fill="#ff8a7a" opacity=".55" />
        {/* brows */}
        <g stroke="#60432F" strokeWidth="5" strokeLinecap="round" fill="none">
          {surprised ? (<><path d="M86 66q10-9 22 0" /><path d="M132 66q10-9 22 0" /></>)
            : think ? (<><path d="M86 72q10-6 22 0" /><path d="M132 66q12-8 22 2" /></>)
            : celebrate ? (<><path d="M86 70q10-9 22 0" /><path d="M132 70q10-9 22 0" /></>)
            : (<><path d="M86 71q10-6 22-1" /><path d="M132 70q12-5 22 1" /></>)}
        </g>
        {/* eyes */}
        {celebrate ? (
          <g stroke="#60432F" strokeWidth="6" strokeLinecap="round" fill="none"><path d="M86 92q11-14 22 0" /><path d="M132 92q11-14 22 0" /></g>
        ) : (
          <g className="anim-blink">
            {[97, 143].map(cx => (
              <g key={cx}>
                <ellipse cx={cx} cy="92" rx={surprised ? 14 : 12} ry={surprised ? 17 : 15} fill="#fff" stroke="#60432F" strokeWidth="4.5" />
                <circle cx={cx + (think ? 4 : 0)} cy={think ? 86 : 94} r={surprised ? 6 : 8} fill="#3a2410" />
                <circle cx={cx + (think ? 7 : 3)} cy={think ? 82 : 90} r="3" fill="#fff" />
              </g>
            ))}
          </g>
        )}
        {/* nose */}
        <path d="M117 106q3 4 6 0" stroke="#b86d3c" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        {/* mouth */}
        {surprised ? <ellipse cx="120" cy="130" rx="9" ry="11" fill="#7a2a1a" stroke="#60432F" strokeWidth="4" />
          : celebrate ? <path d="M98 120q22 34 44 0z" fill="#7a2a1a" stroke="#60432F" strokeWidth="4.5" strokeLinejoin="round" />
          : think ? <path d="M108 130q8-3 18 2" stroke="#60432F" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          : <path d="M102 122q18 20 36 0" stroke="#60432F" strokeWidth="5" fill="none" strokeLinecap="round" />}
        {celebrate && <path d="M105 133q15 10 30 0" fill="#ff7a72" />}
        {/* freckles */}
        <g fill="#c07a46" opacity=".6"><circle cx="82" cy="108" r="1.8" /><circle cx="90" cy="112" r="1.8" /><circle cx="150" cy="112" r="1.8" /><circle cx="158" cy="108" r="1.8" /></g>
      </g>

      {/* hat */}
      <g>
        <path d="M62 68q58-26 116 0q-2 14-8 18q-50-18-100 0q-6-4-8-18z" fill={g('br')} stroke="#60432F" strokeWidth="5" strokeLinejoin="round" />
        <path d="M76 66c0-30 22-44 44-44s44 14 44 44q-44-14-88 0z" fill={g('ht')} stroke="#60432F" strokeWidth="5.5" strokeLinejoin="round" />
        <path d="M74 64q46-14 92 0l-2 11q-44-12-88 0z" fill={g('or')} stroke="#60432F" strokeWidth="4" strokeLinejoin="round" />
        <path d="M92 34q10-8 22-9" stroke="#fff" strokeOpacity=".5" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M150 62q20-26 36-24-6 22-30 30z" fill="#79B85A" stroke="#60432F" strokeWidth="4" strokeLinejoin="round" />
        <path d="M154 62q14-14 26-20" stroke="#2f8147" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="120" cy="70" r="7" fill="#FFD45A" stroke="#60432F" strokeWidth="3.5" />
      </g>

      {think && (
        <g className="anim-floaty-s">
          <path d="M30 28q-18 0-18 16t18 16q4 10 14 6" fill="#fff" stroke="#60432F" strokeWidth="4" />
          <text x="22" y="52" fontFamily="'Lilita One', sans-serif" fontSize="34" fill="#F28C45" stroke="#60432F" strokeWidth="2" paintOrder="stroke">?</text>
        </g>
      )}
      {hint && (
        <g className="anim-floaty-s">
          <circle cx="205" cy="48" r="20" fill="#FFD45A" stroke="#60432F" strokeWidth="4.5" />
          <path d="M198 66h14v6q0 4-7 4t-7-4z" fill="#d9a521" stroke="#60432F" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M198 48q7-12 14 0" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {[0, 1, 2, 3].map(i => <path key={i} d="M205 18v-8" stroke="#F28C45" strokeWidth="4" strokeLinecap="round" transform={`rotate(${-60 + i * 40} 205 48)`} />)}
        </g>
      )}
      {surprised && <text x="190" y="40" fontFamily="'Lilita One', sans-serif" fontSize="44" fill="#F28C45" stroke="#60432F" strokeWidth="2.5" paintOrder="stroke" className="anim-floaty-s">!</text>}
    </svg>
  )
}
