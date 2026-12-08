import { motion } from 'framer-motion'
import { Btn, WoodBanner } from '../components/ui'
import { Medal } from '../art/Items'
import Eco from '../art/Eco'
import { useGame } from '../store/GameProvider'
import { BADGES, levelOf, levelTitle } from '../store/types'
import { missions } from '../data/missions'
import type { Route } from '../lib/route'

const QUESTIONS: [keyof import('../store/types').ReflectionAnswers, string][] = [
  ['learned', 'Apa konsep terpenting yang kamu pelajari dari ketiga misi?'],
  ['surprising', 'Temuan apa yang paling mengejutkan bagimu?'],
  ['action', 'Menurutmu, apa satu langkah nyata untuk mengurangi kesenjangan ekonomi?'],
]

export default function Results({ go }: { go: (r: Route) => void }) {
  const { state, dispatch } = useGame()
  const done = missions.filter(m => state.completed[m.id])
  const total = missions.reduce((a, m) => a + (state.scores[m.id]?.best ?? 0), 0)
  const all = done.length === 3
  const lv = levelOf(state.exp)
  const name = state.profile.name || 'Petualang'

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="text-center">
        <h1 className="title-pop text-[clamp(2.4rem,8vw,4.6rem)] leading-none">{all ? 'ECONOMY HERO!' : 'HASIL PETUALANGAN'}</h1>
        <p className="glass mt-3 inline-block px-4 py-1 text-sm font-black">{name}{state.profile.group ? ` · ${state.profile.group}` : ''} · Level {lv} {levelTitle(lv)}</p>
      </div>

      <section className="panel-wood p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Eco mood={all ? 'celebrate' : 'happy'} className="h-48 w-36 anim-floaty-s" />
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-widest">Total poin</p>
            <p className="font-display text-7xl leading-none text-orange" style={{ WebkitTextStroke: '5px #60432F', paintOrder: 'stroke fill', textShadow: '0 5px 0 #60432F' }}>{total}</p>
            <p className="text-sm font-black">dari 300 · {done.length}/3 misi selesai</p>
            <div className="mt-2 flex justify-center gap-2"><span className="chip bg-sun">⚡ {state.exp} EXP</span><span className="chip">🪙 {state.coins} koin</span></div>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {missions.map((m, i) => {
            const sc = state.scores[m.id]
            return (
              <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-2xl border-[3px] border-bark bg-white/80 p-3 text-center">
                <span className="chip" style={{ background: m.color }}>AREA {m.no}</span>
                <p className="mt-1 font-display text-lg leading-tight">{m.title}</p>
                <p className="font-display text-5xl text-jungle">{sc ? sc.best : '—'}</p>
                <p className="text-xs">{state.completed[m.id] ? `Selesai · ${sc?.attempts}× main` : 'Belum dimainkan'}</p>
                {!state.completed[m.id] && <Btn tone="sun" size="sm" className="mt-2" onClick={() => go({ name: 'game', id: m.id })}>Mainkan</Btn>}
              </motion.div>
            )
          })}
        </div>
      </section>

      <section className="panel-wood p-5 sm:p-7">
        <WoodBanner><span className="text-lg">Badge diperoleh</span></WoodBanner>
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {BADGES.map(b => (
            <div key={b.id} className="flex flex-col items-center text-center"><Medal emoji={b.emoji} color={b.color} size={72} locked={!state.badges[b.id]} /><p className="text-[11px] font-black leading-tight">{b.name}</p></div>
          ))}
        </div>
      </section>

      <section className="panel-leaf p-5 text-white sm:p-7">
        <h2 className="font-display text-2xl" style={{ textShadow: '0 2px 0 #174a30' }}>Ringkasan konsep</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm sm:text-base">
          <li><b>PDB</b> menghitung barang/jasa akhir yang diproduksi di wilayah domestik. Transfer, aset keuangan, barang bekas, dan barang antara tidak dihitung terpisah.</li>
          <li><b>Distribusi</b> yang sama jumlahnya bisa berbeda ketimpangannya (Gini). Jumlah kekayaan sama tidak selalu berarti kesejahteraan sama.</li>
          <li><b>Kesenjangan</b> dipengaruhi pendidikan/SDM, infrastruktur dan wilayah, akses modal dan lapangan kerja, serta kebijakan dan struktur pasar.</li>
        </ul>
      </section>

      <section className="panel-wood space-y-3 p-5 sm:p-7">
        <h2 className="font-display text-2xl text-jungle">Pertanyaan refleksi</h2>
        {QUESTIONS.map(([k, q]) => (
          <label key={k} className="block text-sm font-black">{q}
            <textarea className="field mt-1" rows={3} value={state.reflection[k]} onChange={e => dispatch({ type: 'reflection', patch: { [k]: e.target.value } })} placeholder="Tulis jawabanmu… (tersimpan otomatis)" /></label>
        ))}
        {state.groupConclusion && <p className="rounded-xl bg-[#fff0b8] p-3 text-sm"><b>Kesimpulan kelompok:</b> {state.groupConclusion}</p>}
      </section>

      <div className="flex flex-wrap items-center justify-center gap-x-3">
        <Btn tone="orange" onClick={() => go({ name: 'map' })}>PLAY AGAIN</Btn>
        <Btn tone="green" onClick={() => go({ name: 'map' })}>BACK TO MAP</Btn>
        <Btn tone="sky" onClick={() => go({ name: 'progress' })}>VIEW MY PROGRESS</Btn>
      </div>
    </div>
  )
}
