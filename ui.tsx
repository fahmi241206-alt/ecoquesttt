import { useEffect } from 'react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { sfx } from '../lib/sound'
import Eco from '../art/Eco'
import type { EcoMood } from '../art/Eco'

type Tone = 'orange' | 'green' | 'sky' | 'sun' | 'wood'

export function Btn({ tone = 'orange', size, className = '', onClick, children, silent, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone; size?: 'sm' | 'lg'; silent?: boolean }) {
  return (
    <button
      {...rest}
      onClick={e => { if (!silent) sfx('click'); onClick?.(e) }}
      className={`btn3d ${tone === 'orange' ? '' : tone} ${size ?? ''} ${className}`}
    >
      {children}
    </button>
  )
}

export function Modal({ open, onClose, children, title, wide, dismissible = true }: { open: boolean; onClose?: () => void; children: ReactNode; title?: string; wide?: boolean; dismissible?: boolean }) {
  useEffect(() => {
    if (!open || !dismissible) return
    const on = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose?.() }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [open, onClose, dismissible])
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6" style={{ background: 'rgba(30,50,35,.55)', backdropFilter: 'blur(3px)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onMouseDown={e => { if (dismissible && e.target === e.currentTarget) onClose?.() }}>
          <motion.div role="dialog" aria-modal="true" aria-label={title}
            className={`panel-wood w-full ${wide ? 'max-w-3xl' : 'max-w-lg'} max-h-[92vh] overflow-y-auto scroll-soft p-5 sm:p-7`}
            initial={{ scale: 0.8, y: 40, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}>
            {dismissible && onClose && (
              <button aria-label="Tutup" onClick={onClose} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border-[3px] border-bark bg-sun shadow-[0_3px_0_#60432F]"><X size={18} strokeWidth={3} /></button>
            )}
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Papan kayu bergantung untuk judul bagian */
export function WoodBanner({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative inline-block ${className}`}>
      <div className="panel-plank px-6 py-2 text-center font-display text-xl sm:text-2xl tracking-wide" style={{ textShadow: '0 3px 0 rgba(60,30,5,.6)' }}>{children}</div>
      <span className="absolute -left-1 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-[3px] border-bark bg-sun" />
      <span className="absolute -right-1 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-[3px] border-bark bg-sun" />
    </div>
  )
}

export function ProgressBar({ value, max = 100, color = '#79B85A', label }: { value: number; max?: number; color?: string; label?: string }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div className="relative h-5 w-full overflow-hidden rounded-full border-[3px] border-bark bg-[#e7d6b0] shadow-[inset_0_3px_0_rgba(96,67,47,.25)]" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <motion.div className="h-full rounded-full" style={{ background: `linear-gradient(180deg, ${color}, ${color})`, boxShadow: 'inset 0 4px 0 rgba(255,255,255,.4)' }} initial={false} animate={{ width: `${pct}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
    </div>
  )
}

/** ECO dengan gelembung bicara */
export function EcoSays({ mood = 'happy', children, size = 120, side = 'left', className = '' }: { mood?: EcoMood; children: ReactNode; size?: number; side?: 'left' | 'right'; className?: string }) {
  return (
    <div className={`flex items-end gap-2 ${side === 'right' ? 'flex-row-reverse' : ''} ${className}`}>
      <Eco mood={mood} style={{ width: size, height: size * 1.33, flexShrink: 0 }} className="anim-floaty-s" />
      <div className="relative mb-6 max-w-md rounded-2xl border-[3px] border-bark bg-white px-4 py-3 text-sm sm:text-base font-extrabold shadow-[0_4px_0_#60432F]">
        {children}
        <span className={`absolute bottom-3 h-4 w-4 rotate-45 border-bark bg-white ${side === 'right' ? '-right-[10px] border-r-[3px] border-t-[3px]' : '-left-[10px] border-b-[3px] border-l-[3px]'}`} />
      </div>
    </div>
  )
}

export const pageMotion = {
  initial: { opacity: 0, y: 24, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -16 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
}
