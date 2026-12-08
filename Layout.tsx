import { createContext, useCallback, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { Cloud, CloudOff, Home, Map as MapIcon, Trophy, Volume2, VolumeX, Loader2, AlertTriangle } from 'lucide-react'
import { Backdrop } from '../art/Scenery'
import type { World } from '../art/Scenery'
import { Coin } from '../art/Items'
import { useGame } from '../store/GameProvider'
import { LEVEL_EXP, levelOf, levelTitle } from '../store/types'
import ProfileModal from './ProfileModal'
import { ProgressBar } from './ui'
import type { Route } from '../lib/route'
import { sfx } from '../lib/sound'

interface UiApi { openProfile: (after?: () => void) => void }
const UiCtx = createContext<UiApi>({ openProfile: () => {} })
export const useUI = () => useContext(UiCtx)

function SyncBadge() {
  const { auth } = useGame()
  if (!auth.enabled) return null
  const map = {
    local: { i: <CloudOff size={14} />, t: 'Tamu' },
    idle: { i: <Cloud size={14} />, t: 'Akun' },
    saving: { i: <Loader2 size={14} className="animate-spin" />, t: 'Menyimpan' },
    saved: { i: <Cloud size={14} />, t: 'Tersimpan' },
    error: { i: <AlertTriangle size={14} />, t: 'Gagal sinkron' },
  } as const
  const m = map[auth.status]
  return <span className="chip hidden !py-1 md:inline-flex" title="Status penyimpanan">{m.i}{m.t}</span>
}

function TopBar({ go }: { go: (r: Route) => void }) {
  const { state, dispatch, auth } = useGame()
  const { openProfile } = useUI()
  const lv = levelOf(state.exp)
  const done = Object.keys(state.completed).length
  const name = state.profile.name || (auth.user?.displayName ?? '')
  return (
    <header className="sticky top-0 z-50 px-2 pt-2 sm:px-4 sm:pt-3">
      <div className="panel-plank mx-auto flex max-w-6xl items-center gap-2 px-2 py-1.5 sm:gap-3 sm:px-3">
        <button onClick={() => { sfx('click'); go({ name: 'home' }) }} className="flex items-center gap-2 rounded-xl px-1 text-left" aria-label="ECOQUEST — ke beranda">
          <span className="grid h-10 w-10 place-items-center rounded-full border-[3px] border-bark bg-sun shadow-[0_3px_0_#60432F]"><Coin size={30} glyph="E" /></span>
          <span className="hidden font-display text-xl leading-none sm:block" style={{ textShadow: '0 3px 0 rgba(60,30,5,.7)' }}>ECOQUEST</span>
        </button>
        <nav className="ml-1 flex items-center gap-1" aria-label="Navigasi utama">
          <button className="grid h-10 w-10 place-items-center rounded-xl border-[3px] border-bark bg-cream text-bark shadow-[0_3px_0_#60432F]" onClick={() => { sfx('click'); go({ name: 'map' }) }} aria-label="Peta misi" title="Peta misi"><MapIcon size={18} strokeWidth={2.8} /></button>
          <button className="hidden h-10 w-10 place-items-center rounded-xl border-[3px] border-bark bg-cream text-bark shadow-[0_3px_0_#60432F] sm:grid" onClick={() => { sfx('click'); go({ name: 'home' }) }} aria-label="Beranda" title="Beranda"><Home size={18} strokeWidth={2.8} /></button>
          <button className="grid h-10 w-10 place-items-center rounded-xl border-[3px] border-bark bg-cream text-bark shadow-[0_3px_0_#60432F]" onClick={() => { sfx('click'); go({ name: 'progress' }) }} aria-label="Progres saya" title="Progres saya"><Trophy size={18} strokeWidth={2.8} /></button>
        </nav>
        <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
          <SyncBadge />
          <span className="chip !bg-white !py-1" title="Koin ECO" aria-label={`${state.coins} koin`}><Coin size={22} />{state.coins}</span>
          <div className="hidden w-48 sm:block" title={`Level ${lv} — ${levelTitle(lv)}`}>
            <div className="flex items-center justify-between gap-2 text-[11px] font-black leading-none text-white" style={{ textShadow: '0 1px 0 #60432F' }}><span className="whitespace-nowrap">Lv {lv} · {levelTitle(lv)}</span><span>{state.exp % LEVEL_EXP}/{LEVEL_EXP}</span></div>
            <div className="mt-1"><ProgressBar value={state.exp % LEVEL_EXP} max={LEVEL_EXP} color="#F28C45" label="Progres level" /></div>
          </div>
          <span className="chip !px-2 !py-1 hidden min-[430px]:inline-flex sm:!hidden" aria-label={`Level ${lv}`}>Lv{lv}</span>
          <span className="chip hidden !bg-sun !py-1 lg:inline-flex">✔ {done}/3 misi</span>
          <button onClick={() => { const next = !state.settings.sound; dispatch({ type: 'settings', patch: { sound: next } }); if (next) setTimeout(() => sfx('coin'), 30) }} className="grid h-10 w-10 place-items-center rounded-xl border-[3px] border-bark bg-white text-bark shadow-[0_3px_0_#60432F]" aria-pressed={state.settings.sound} aria-label={state.settings.sound ? 'Matikan suara' : 'Nyalakan suara'} title="Suara">
            {state.settings.sound ? <Volume2 size={18} strokeWidth={2.8} /> : <VolumeX size={18} strokeWidth={2.8} />}
          </button>
          <button onClick={() => { sfx('click'); openProfile() }} className="max-w-[4.2rem] sm:max-w-[9rem] truncate rounded-xl border-[3px] border-bark bg-leaf px-2.5 py-1.5 text-sm font-black text-white shadow-[0_3px_0_#246B45]" style={{ textShadow: '0 1px 0 rgba(0,0,0,.4)' }} aria-label="Profil">
            {name ? name : 'Masuk'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default function Layout({ world, go, children, bare }: { world: World; go: (r: Route) => void; children: ReactNode; bare?: boolean }) {
  const [profileOpen, setProfileOpen] = useState(false)
  const [after, setAfter] = useState<(() => void) | undefined>()
  const openProfile = useCallback((cb?: () => void) => { setAfter(() => cb); setProfileOpen(true) }, [])
  return (
    <UiCtx.Provider value={{ openProfile }}>
      <div className="relative min-h-screen">
        <Backdrop world={world} />
        <TopBar go={go} />
        <main className={`relative z-10 mx-auto w-full ${bare ? '' : 'max-w-6xl px-3 sm:px-5'} pb-20 pt-4`}>{children}</main>
        <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} onDone={() => { after?.(); setAfter(undefined) }} />
      </div>
    </UiCtx.Provider>
  )
}
