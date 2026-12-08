import { useState } from 'react'
import { Btn, Modal, ProgressBar, WoodBanner } from '../components/ui'
import { Medal } from '../art/Items'
import { useGame } from '../store/GameProvider'
import { BADGES, LEVEL_EXP, levelOf, levelTitle } from '../store/types'
import { missions, missionStatus } from '../data/missions'
import { cases } from '../data/cases'
import type { Route } from '../lib/route'

export default function Progress({ go }: { go: (r: Route) => void }) {
  const { state, dispatch } = useGame()
  const [confirm, setConfirm] = useState(false)
  const lv = levelOf(state.exp)
  const done = Object.keys(state.completed).length
  const fmt = (iso?: string) => iso ? new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="text-center"><h1 className="title-sm text-4xl sm:text-5xl">PROGRES SAYA</h1></div>
      <section className="panel-wood p-5 sm:p-7">
        <p className="font-display text-3xl text-jungle">{state.profile.name || 'Petualang'} <span className="text-lg text-orange">· Level {lv} {levelTitle(lv)}</span></p>
        <div className="mt-2 max-w-md"><ProgressBar value={state.exp % LEVEL_EXP} max={LEVEL_EXP} color="#F28C45" label="EXP menuju level berikutnya" /><p className="mt-1 text-xs font-black">{state.exp % LEVEL_EXP}/{LEVEL_EXP} EXP menuju level {lv + 1} · total {state.exp} EXP · {state.coins} koin</p></div>
        <div className="mt-4"><p className="text-xs font-black">Perjalanan: {done}/3 misi</p><ProgressBar value={done} max={3} color="#79B85A" label="Misi selesai" /></div>
      </section>

      <section className="panel-wood p-5 sm:p-7">
        <WoodBanner><span className="text-lg">Misi</span></WoodBanner>
        <ul className="mt-4 space-y-2">
          {missions.map(m => {
            const st = missionStatus(state, m.id); const sc = state.scores[m.id]
            return (
              <li key={m.id} className="flex flex-wrap items-center gap-3 rounded-2xl border-[3px] border-bark bg-white/80 p-3">
                <span className="chip" style={{ background: m.color }}>AREA {m.no}</span>
                <div className="min-w-[160px] flex-1"><p className="font-display text-lg leading-tight">{m.title}</p><p className="text-xs">{st === 'completed' ? `Selesai ${fmt(state.completed[m.id])} · skor terbaik ${sc?.best} · ${sc?.attempts}× main` : st === 'locked' ? 'Terkunci' : 'Tersedia'}</p></div>
                <Btn size="sm" tone={st === 'locked' ? 'wood' : 'green'} disabled={st === 'locked'} onClick={() => go({ name: 'game', id: m.id })}>{st === 'completed' ? 'Main lagi' : 'Mainkan'}</Btn>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="panel-wood p-5 sm:p-7">
        <WoodBanner><span className="text-lg">Achievement</span></WoodBanner>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {BADGES.map(b => (
            <div key={b.id} className="flex items-center gap-3 rounded-2xl border-[3px] border-bark bg-white/80 p-2">
              <Medal emoji={b.emoji} color={b.color} size={56} locked={!state.badges[b.id]} />
              <div><p className="font-display text-base leading-tight">{b.name}</p><p className="text-[11px] leading-tight">{state.badges[b.id] ? `Diraih ${fmt(state.badges[b.id])}` : b.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="panel-wood p-5 sm:p-7">
        <WoodBanner><span className="text-lg">Hasil Kelompok (Detective Jungle)</span></WoodBanner>
        <ul className="mt-4 space-y-2 text-sm">
          {cases.map(c => { const r = state.cases[c.id]; return <li key={c.id} className="flex flex-wrap justify-between gap-2 rounded-xl bg-white/80 p-2"><span>{c.emoji} {c.code} · {c.title}</span><b>{r?.status === 'done' ? `Selesai · ${r.score}` : r?.status === 'shared' ? 'Dari teman' : 'Belum'}</b></li> })}
        </ul>
        {state.groupConclusion && <p className="mt-3 rounded-xl bg-[#fff0b8] p-3 text-sm"><b>Kesimpulan:</b> {state.groupConclusion}</p>}
      </section>

      <div className="flex flex-wrap items-center justify-center gap-x-3">
        <Btn tone="green" onClick={() => go({ name: 'map' })}>Kembali ke Peta</Btn>
        {done === 3 && <Btn tone="sun" onClick={() => go({ name: 'results' })}>Hasil Akhir</Btn>}
        <Btn tone="wood" size="sm" onClick={() => setConfirm(true)}>Reset progres</Btn>
      </div>
      <Modal open={confirm} onClose={() => setConfirm(false)} title="Reset progres">
        <h2 className="font-display text-2xl text-jungle">Hapus semua progres?</h2>
        <p className="mt-1 text-sm">Skor, koin, EXP, badge, dan hasil kelompok akan dihapus. Tindakan ini tidak dapat dibatalkan.</p>
        <div className="mt-3 flex gap-x-3"><Btn tone="wood" size="sm" onClick={() => { dispatch({ type: 'reset' }); setConfirm(false) }}>Ya, reset</Btn><Btn tone="green" size="sm" onClick={() => setConfirm(false)}>Batal</Btn></div>
      </Modal>
    </div>
  )
}
