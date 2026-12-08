import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Lock, Play, RotateCcw, CheckCircle2, Clock, Target } from 'lucide-react'
import WorldMap from '../components/WorldMap'
import { Btn, EcoSays } from '../components/ui'
import { useGame } from '../store/GameProvider'
import { lockReason, missionById, missionStatus, missions } from '../data/missions'
import type { GameId } from '../store/types'
import type { Route } from '../lib/route'
import { useUI } from '../components/Layout'

export default function MapPage({ go }: { go: (r: Route) => void }) {
  const { state, dispatch } = useGame()
  const { openProfile } = useUI()
  const firstOpen = missions.find(m => missionStatus(state, m.id) !== 'completed')?.id ?? 'pdb'
  const [sel, setSel] = useState<GameId>(firstOpen)
  const m = missionById(sel)
  const status = missionStatus(state, sel)
  const score = state.scores[sel]
  const play = () => { const run = () => go({ name: 'game', id: sel }); if (!state.onboarded) openProfile(run); else run() }

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h1 className="title-sm text-4xl sm:text-5xl">MISSION MAP</h1>
        <p className="glass mx-auto mt-2 inline-block px-4 py-1 text-sm font-black">Pilih sebuah pulau untuk melihat misinya.</p>
      </div>
      <WorldMap selected={sel} onSelect={setSel} />
      <AnimatePresence mode="wait">
        <motion.section key={sel} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}
          className="panel-wood mx-auto grid max-w-4xl gap-5 p-5 sm:p-7 md:grid-cols-[1.25fr_1fr]" aria-live="polite">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip" style={{ background: m.color }}>AREA {m.no}</span>
              {status === 'locked' && <span className="chip bg-[#cfd6d1]"><Lock size={14} /> Locked</span>}
              {status === 'available' && <span className="chip bg-sun"><Play size={14} /> Available</span>}
              {status === 'completed' && <span className="chip bg-leaf text-white"><CheckCircle2 size={14} /> Completed</span>}
              <span className="chip"><Clock size={14} /> {m.minutes}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl leading-tight text-jungle sm:text-4xl">{m.area}</h2>
            <p className="font-display text-xl text-orange">{m.title}</p>
            <p className="mt-2 text-sm sm:text-base">{m.desc}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-3">
              {status === 'locked' ? (
                <Btn tone="wood" disabled><Lock size={18} /> LOCKED</Btn>
              ) : (
                <Btn tone="orange" size="lg" onClick={play}>{status === 'completed' ? <><RotateCcw size={22} /> PLAY AGAIN</> : <><Play size={22} className="fill-white" /> PLAY MISSION</>}</Btn>
              )}
            </div>
            {status === 'locked' && <p className="mt-1 text-sm font-black text-orange-deep">{lockReason(sel)}</p>}
            {score && <p className="mt-1 text-sm">Skor terbaik: <b>{score.best}</b> · Percobaan: <b>{score.attempts}</b></p>}
          </div>
          <div className="rounded-2xl border-[3px] border-bark bg-white/70 p-4">
            <h3 className="flex items-center gap-2 font-display text-xl text-jungle"><Target size={20} /> Tujuan Pembelajaran</h3>
            <ul className="mt-2 space-y-2 text-sm">
              {m.goals.map(g => <li key={g} className="flex gap-2"><span className="mt-1 h-3 w-3 shrink-0 rounded-full border-2 border-bark" style={{ background: m.color }} />{g}</li>)}
            </ul>
          </div>
        </motion.section>
      </AnimatePresence>
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <EcoSays mood="hint" size={84}>Mainkan berurutan untuk membuka area baru. Mau bebas memilih? Aktifkan Mode Bebas ➜</EcoSays>
        <label className="glass flex cursor-pointer items-center gap-3 px-4 py-2 text-sm font-black">
          <input type="checkbox" className="h-5 w-5 accent-[#246B45]" checked={state.settings.openAll} onChange={e => dispatch({ type: 'settings', patch: { openAll: e.target.checked } })} />
          Mode Bebas — buka semua area
        </label>
      </div>
    </div>
  )
}
