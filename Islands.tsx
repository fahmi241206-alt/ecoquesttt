import { FloatingIsland, Tree, PalmTree, Bush, Hut, Windmill, Waterfall } from './Scenery'
import { Chest, Cookie, Coin } from './Items'
import { PortalRing } from './Items'
import type { GameId } from '../store/types'

const ST = '#60432F'

function ValleyIsland({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <FloatingIsland w={340} grass="#8ccb6a" grass2="#b0df80" rock="#c18a55" className={className} style={style}>
      <Waterfall x={110} y={20} w={26} h={90} />
      <g transform="translate(-70 -140)">
        <path d="M-26 140V60q0-58 26-58t26 58v80z" fill="#9aa59d" stroke={ST} strokeWidth="5" transform="translate(0 -0)" />
        <path d="M-14 140V66q0-36 14-36t14 36v74z" fill="#78C9E8" stroke={ST} strokeWidth="4" /><path d="M-8 60q4-22 8-24" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".8" />
      </g>
      <g transform="translate(-52 -70)"><Chest size={96} open /></g>
      <Tree x={118} y={-6} s={0.9} c1="#a9d85f" c2="#79B85A" />
      <PalmTree x={-132} y={-4} s={0.55} lean={-8} />
      <g transform="translate(80 -60)"><Coin size={36} spin /></g>
      <g transform="translate(-20 -72)"><Coin size={28} spin /></g>
      <Bush x={30} y={0} s={0.7} />
    </FloatingIsland>
  )
}

function VillageIsland({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <FloatingIsland w={340} grass="#79B85A" grass2="#a4d978" rock="#a67a52" className={className} style={style}>
      <Windmill x={-86} y={-6} s={0.9} />
      <Hut x={30} y={-4} s={0.8} />
      <Hut x={116} y={-2} s={0.55} wall="#fff3d8" roof="#E9627A" />
      <Tree x={-140} y={-4} s={0.7} />
      <Bush x={70} y={6} s={0.6} />
      <g transform="translate(-28 -20)"><Cookie size={30} /></g><g transform="translate(-8 -14)"><Cookie size={24} /></g>
      <path d="M-150 6h60M60 12h70" stroke="#8a5a38" strokeWidth="6" strokeLinecap="round" opacity=".0" />
    </FloatingIsland>
  )
}

function JungleIsland({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <FloatingIsland w={340} grass="#4f9d4a" grass2="#74bf5a" rock="#8d6a48" className={className} style={style}>
      <Tree x={-120} y={-4} s={1.05} c1="#4fa34f" c2="#2f7d3f" />
      <Tree x={-60} y={4} s={0.85} c1="#69b957" c2="#3a8a47" />
      <Tree x={118} y={-2} s={1.1} c1="#4fa34f" c2="#2f7d3f" />
      <PalmTree x={150} y={-6} s={0.6} lean={10} />
      {/* tent + magnifier */}
      <g transform="translate(20 -6)">
        <path d="M-44 0L0 -66L44 0z" fill="#F28C45" stroke={ST} strokeWidth="5" strokeLinejoin="round" />
        <path d="M0 -66L18 0H-18z" fill="#c8662a" stroke={ST} strokeWidth="4" strokeLinejoin="round" />
        <path d="M0 -66v-16" stroke={ST} strokeWidth="5" /><path d="M0 -82l22 6-22 6z" fill="#FFD45A" stroke={ST} strokeWidth="3.5" strokeLinejoin="round" />
      </g>
      <g transform="translate(86 -52)" className="anim-floaty-s"><circle r="22" fill="#bfeaf7" fillOpacity=".7" stroke={ST} strokeWidth="6" /><path d="M16 16l20 20" stroke={ST} strokeWidth="10" strokeLinecap="round" /><path d="M-10 -8q6-8 14-6" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" /></g>
      <Bush x={-8} y={8} s={0.6} c="#3a8a47" />
      <Waterfall x={-170} y={20} w={22} h={80} />
    </FloatingIsland>
  )
}

export function IslandArt({ id, className, style }: { id: GameId; className?: string; style?: React.CSSProperties }) {
  return id === 'pdb' ? <ValleyIsland className={className} style={style} /> : id === 'cookie' ? <VillageIsland className={className} style={style} /> : <JungleIsland className={className} style={style} />
}

export { PortalRing }
