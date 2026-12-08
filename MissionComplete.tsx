import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Modal, Btn } from './ui'
import Confetti from './Confetti'
import Eco from '../art/Eco'
import { Coin, Medal, Sparkle } from '../art/Items'
import { sfx } from '../lib/sound'
import { BADGES } from '../store/types'
import type { FinishInfo } from '../store/reducer'

export default function MissionComplete({ open, title, score, info, onAgain, onMap, onResults, nextLabel }: {
  open: boolean; title: string; score: number; info: FinishInfo | null
  onAgain: () => void; onMap: () => void; onResults?: () => void; nextLabel?: string
}) {
  useEffect(() => { if (open) { sfx('win'); if (info?.newBadges.length) setTimeout(() => sfx('badge'), 900) } }, [open, info])
  const stars = score >= 85 ? 3 : score >= 60 ? 2 : 1
  return (
    <>
      {open && <Confetti />}
      <Modal open={open} dismissible={false} title="Misi selesai" wide>
        <div className="text-center">
          <motion.div initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }}>
            <h2 className="title-pop text-4xl sm:text-5xl">MISSION<br />COMPLETE!</h2>
          </motion.div>
          <p className="mt-3 font-black text-jungle">{title}</p>
          <div className="mt-2 flex items-end justify-center gap-4">
            <Eco mood="celebrate" className="h-44 w-[132px]" />
            <div className="pb-2">
              <div className="flex justify-center gap-1">
                {[1, 2, 3].map(i => (
                  <motion.div key={i} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.3 + i * 0.2, type: 'spring' }}>
                    <Sparkle size={i === 2 ? 54 : 44} color={i <= stars ? '#FFD45A' : '#d8c9a6'} />
                  </motion.div>
                ))}
              </div>
              <p className="font-display text-6xl text-orange" style={{ WebkitTextStroke: '5px #60432F', paintOrder: 'stroke fill', textShadow: '0 4px 0 #60432F' }}>{score}</p>
              <p className="text-xs font-black uppercase tracking-wider">skor misi</p>
            </div>
          </div>
          {info && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
              <span className="chip text-base"><Coin size={26} /> +{info.gainedCoins} koin</span>
              <span className="chip text-base">⚡ +{info.gainedExp} EXP</span>
              {info.firstTime && <span className="chip bg-sun">🎉 Bonus pertama kali</span>}
              {!info.firstTime && info.gainedExp === 0 && <span className="chip">Skor terbaikmu belum terlampaui — coba lagi!</span>}
            </div>
          )}
          {info && info.newBadges.length > 0 && (
            <div className="mt-4 rounded-2xl border-[3px] border-bark bg-white/70 p-3">
              <p className="font-display text-lg text-jungle">Badge baru!</p>
              <div className="mt-1 flex flex-wrap justify-center gap-3">
                {info.newBadges.map((id, i) => {
                  const b = BADGES.find(x => x.id === id)!
                  return (
                    <motion.div key={id} initial={{ y: 40, opacity: 0, scale: 0.5 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ delay: 0.8 + i * 0.25, type: 'spring' }} className="flex w-28 flex-col items-center">
                      <Medal emoji={b.emoji} color={b.color} size={70} />
                      <span className="text-xs font-black leading-tight">{b.name}</span>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          )}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3">
            {onResults && <Btn tone="sun" onClick={onResults}>{nextLabel ?? 'Lihat Hasil'}</Btn>}
            <Btn tone="green" onClick={onMap}>Kembali ke Peta</Btn>
            <Btn tone="sky" onClick={onAgain}>Main Lagi</Btn>
          </div>
        </div>
      </Modal>
    </>
  )
}
