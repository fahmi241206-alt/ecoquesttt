import { motion } from 'framer-motion'
import { Compass, Map as MapIcon } from 'lucide-react'
import Eco from '../art/Eco'
import { Chest, Coin, Cookie } from '../art/Items'
import { Btn } from '../components/ui'
import WorldMap from '../components/WorldMap'
import { useUI } from '../components/Layout'
import { useGame } from '../store/GameProvider'
import { levelOf, levelTitle } from '../store/types'
import type { Route } from '../lib/route'
import { missionStatus } from '../data/missions'

export default function Home({ go }: { go: (r: Route) => void }) {
  const { state } = useGame()
  const { openProfile } = useUI()
  const done = Object.keys(state.completed).length
  const lv = levelOf(state.exp)
  const started = state.onboarded
  const nextId = (['pdb', 'cookie', 'detective'] as const).find(id => missionStatus(state, id) === 'available')

  const start = () => {
    const go2 = () => go(nextId && done > 0 && done < 3 ? { name: 'game', id: nextId } : done === 3 ? { name: 'map' } : { name: 'game', id: 'pdb' })
    if (!started) openProfile(go2); else go2()
  }

  return (
    <div className="space-y-10">
      {/* hero / title screen */}
      <section className="relative mx-auto flex min-h-[560px] max-w-5xl flex-col items-center justify-center pt-4 text-center">
        <motion.div className="absolute left-[-2%] top-[18%] hidden w-[22%] max-w-[250px] md:block" initial={{ x: -80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', delay: 0.3 }}>
          <Eco mood="happy" className="anim-floaty drop-shadow-[0_16px_10px_rgba(40,25,10,.3)]" />
        </motion.div>
        <motion.div className="absolute right-[-1%] top-[46%] hidden w-[20%] max-w-[230px] md:block" initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', delay: 0.45 }}>
          <div className="anim-floaty-s relative"><Chest size={230} open className="w-full" /><span className="absolute left-[8%] top-[-8%]"><Coin size={54} spin /></span><span className="absolute right-[6%] top-[4%]"><Cookie size={46} /></span></div>
        </motion.div>

        {/* stone logo plate */}
        <motion.div initial={{ scale: 0.7, opacity: 0, y: -30 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 14 }} className="panel-stone relative z-10 w-full max-w-[640px] px-6 pb-6 pt-5 sm:px-10">
          <span className="pointer-events-none absolute -left-3 -top-3 h-14 w-14 rounded-full bg-[#4f8f3a] opacity-90" style={{ boxShadow: 'inset 0 0 0 4px #2f362f' }} />
          <span className="pointer-events-none absolute -right-3 -top-3 h-12 w-12 rounded-full bg-[#79B85A] opacity-90" style={{ boxShadow: 'inset 0 0 0 4px #2f362f' }} />
          <h1 className="leading-[0.85]">
            <span className="title-pop block text-[clamp(3.6rem,13vw,7.2rem)]">ECOQUEST</span>
            <span className="title-pop blue mt-1 block text-[clamp(1.7rem,6vw,3.2rem)]">THE ECONOMY ADVENTURE</span>
          </h1>
          <div className="relative mx-auto mt-5 max-w-md">
            <div className="panel-plank px-4 py-2 font-display text-base tracking-wide sm:text-xl" style={{ textShadow: '0 3px 0 rgba(60,30,5,.6)', background: 'linear-gradient(180deg,#c28a5a,#9b6b45)' }}>Welcome to the Economy Adventure!</div>
          </div>
        </motion.div>
        <div className="relative z-10 mt-5 rounded-2xl border-[4px] border-[#2f362f] bg-[#3a423c]/95 px-5 py-2.5 font-display text-sm tracking-wider text-white shadow-[0_5px_0_#222822] sm:text-lg">
          Learn Economics <span className="text-sun">•</span> Play the Mission <span className="text-sun">•</span> Save the Economy!
        </div>

        <div className="glass relative z-10 mt-6 max-w-xl px-5 py-3 text-sm sm:text-base">
          Hai, Petualang! Jelajahi pulau-pulau ekonomi lewat <b>tiga misi permainan</b> tentang <b>Pendapatan Nasional</b> dan <b>Kesenjangan Ekonomi</b>. Kumpulkan koin, EXP, dan badge untuk menyelamatkan ekonomi!
        </div>

        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <Btn size="lg" tone="orange" onClick={start}><Compass size={26} strokeWidth={3} /> {done > 0 ? 'CONTINUE ADVENTURE' : 'START ADVENTURE'}</Btn>
          <Btn size="lg" tone="green" onClick={() => go({ name: 'map' })}><MapIcon size={24} strokeWidth={3} /> EXPLORE MISSIONS</Btn>
        </div>
        <div className="mt-2 w-40 md:hidden"><Eco mood="happy" className="anim-floaty-s" /></div>
      </section>

      {/* world preview + progress */}
      <section aria-labelledby="world-title" className="relative">
        <h2 id="world-title" className="mb-1 text-center"><span className="title-sm text-3xl sm:text-4xl">PETA DUNIA ECOQUEST</span></h2>
        <WorldMap compact onSelect={() => go({ name: 'map' })} />
        <div className="mx-auto mt-3 grid max-w-3xl grid-cols-3 gap-2 sm:gap-4">
          {[
            { label: 'Perjalanan', value: `${done}/3`, sub: 'misi selesai', icon: '🗺️' },
            { label: 'Koin ECO', value: String(state.coins), sub: 'terkumpul', icon: '🪙' },
            { label: `Level ${lv}`, value: `${state.exp}`, sub: `EXP · ${levelTitle(lv)}`, icon: '⚡' },
          ].map(c => (
            <div key={c.label} className="panel-wood px-2 py-3 text-center sm:px-4">
              <div className="text-2xl" aria-hidden="true">{c.icon}</div>
              <p className="font-display text-3xl leading-none text-orange sm:text-4xl">{c.value}</p>
              <p className="mt-1 text-[11px] font-black uppercase tracking-wide sm:text-xs">{c.label}</p>
              <p className="text-[11px] leading-tight text-bark/80">{c.sub}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
