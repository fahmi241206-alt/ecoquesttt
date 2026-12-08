import { motion } from 'framer-motion'
import { useMemo } from 'react'

const COLORS = ['#FFD45A', '#F28C45', '#79B85A', '#78C9E8', '#E9627A', '#ffffff']

export default function Confetti({ count = 46 }: { count?: number }) {
  const pieces = useMemo(() => Array.from({ length: count }, (_, i) => ({
    x: Math.random() * 100, delay: Math.random() * 0.6, dur: 2.2 + Math.random() * 1.6,
    rot: Math.random() * 720 - 360, c: COLORS[i % COLORS.length], w: 8 + Math.random() * 8, round: i % 3 === 0, drift: Math.random() * 80 - 40,
  })), [count])
  return (
    <div className="pointer-events-none fixed inset-0 z-[120] overflow-hidden" aria-hidden="true">
      {pieces.map((p, i) => (
        <motion.span key={i} className="absolute top-0 border-2 border-bark/60"
          style={{ left: `${p.x}%`, width: p.w, height: p.w * (p.round ? 1 : 1.6), background: p.c, borderRadius: p.round ? '50%' : 3 }}
          initial={{ y: -40, opacity: 1, rotate: 0 }}
          animate={{ y: '105vh', x: p.drift, rotate: p.rot, opacity: [1, 1, 0.8] }}
          transition={{ duration: p.dur, delay: p.delay, ease: 'easeIn' }} />
      ))}
    </div>
  )
}
