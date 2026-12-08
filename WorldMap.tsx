import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Lock, Check, Play } from 'lucide-react'
import { IslandArt } from '../art/Islands'
import { missions, missionStatus } from '../data/missions'
import type { MissionStatus } from '../data/missions'
import { useGame } from '../store/GameProvider'
import type { GameId } from '../store/types'
import { sfx } from '../lib/sound'

function useNarrow() {
  const [n, setN] = useState(() => window.innerWidth < 720)
  useEffect(() => { const on = () => setN(window.innerWidth < 720); window.addEventListener('resize', on); return () => window.removeEventListener('resize', on) }, [])
  return n
}

const WIDE: Record<GameId, { x: number; y: number; w: number }> = { pdb: { x: 17, y: 60, w: 31 }, cookie: { x: 50, y: 34, w: 31 }, detective: { x: 83, y: 60, w: 31 } }
const NARROW: Record<GameId, { x: number; y: number; w: number }> = { pdb: { x: 32, y: 80, w: 62 }, cookie: { x: 68, y: 51, w: 62 }, detective: { x: 32, y: 22, w: 62 } }

export default function WorldMap({ selected, onSelect, compact }: { selected?: GameId | null; onSelect: (id: GameId) => void; compact?: boolean }) {
  const { state } = useGame()
  const narrow = useNarrow()
  const pos = narrow ? NARROW : WIDE
  const st = (id: GameId) => missionStatus(state, id)
  const order: GameId[] = ['pdb', 'cookie', 'detective']
  const pts = order.map(id => pos[id])
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x * 10} ${p.y * 10 + 40}`).join(' ')

  return (
    <div className="relative w-full overflow-visible" style={{ aspectRatio: narrow ? '3 / 5.8' : compact ? '16 / 8.6' : '16 / 9' }}>
      {/* sea / path */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <path d={path} fill="none" stroke="#60432F" strokeOpacity=".28" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 44" />
        <path d={path} fill="none" stroke="#fff" strokeOpacity=".95" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 44" />
      </svg>
      {order.map((id, i) => {
        const m = missions[i]
        const p = pos[id]
        const s: MissionStatus = st(id)
        const locked = s === 'locked'
        const isSel = selected === id
        return (
          <motion.button
            key={id}
            onClick={() => { sfx(locked ? 'wrong' : 'whoosh'); onSelect(id) }}
            className="group absolute -translate-x-1/2 -translate-y-1/2 text-center"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%` }}
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 * i, type: 'spring', stiffness: 120 }}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            aria-label={`Area ${m.no}: ${m.area} — ${s === 'locked' ? 'terkunci' : s === 'completed' ? 'selesai' : 'tersedia'}`}
            aria-pressed={isSel}
          >
            <div className={s === 'available' ? 'anim-floaty' : 'anim-floaty-s'} style={{ animationDelay: `${i * 0.7}s` }}>
              <IslandArt id={id} className="w-full drop-shadow-[0_16px_14px_rgba(40,25,10,.25)]" style={{ filter: locked ? 'saturate(.35) brightness(.88)' : undefined }} />
            </div>
            {/* sign */}
            <div className={`relative -mt-[2%] inline-block max-w-full rounded-xl border-[3px] border-bark px-3 py-1.5 shadow-[0_4px_0_#60432F] transition-transform ${isSel ? 'scale-110 bg-sun' : 'bg-cream'}`}>
              <p className="font-display text-[11px] leading-none tracking-wider text-orange-deep sm:text-xs">AREA {m.no}</p>
              <p className="font-display text-sm leading-tight text-bark sm:text-lg">{m.area}</p>
              <span className="absolute -right-4 -top-5">
                {locked && <span className="grid h-10 w-10 place-items-center rounded-full border-[3px] border-bark bg-[#9aa59d] shadow-[0_3px_0_#60432F]"><Lock size={18} className="text-white" strokeWidth={3} /></span>}
                {s === 'completed' && <span className="grid h-10 w-10 place-items-center rounded-full border-[3px] border-bark bg-leaf shadow-[0_3px_0_#246B45]"><Check size={22} className="text-white" strokeWidth={4} /></span>}
                {s === 'available' && <span className="grid h-10 w-10 animate-bounce place-items-center rounded-full border-[3px] border-bark bg-sun shadow-[0_3px_0_#d9a521]"><Play size={18} className="fill-bark text-bark" strokeWidth={3} /></span>}
              </span>
            </div>
          </motion.button>
        )
      })}
    </div>
  )
}
