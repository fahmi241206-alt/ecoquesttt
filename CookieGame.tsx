import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ArrowRight, Check, Minus, Play, Plus, RotateCcw, Scale, X } from 'lucide-react'
import { scenarios, villagers, TOTAL_TOKENS, gini, inequalityLabel, reflectionQuestions as RQ } from '../data/cookie'
import type { Scenario } from '../data/cookie'
import { Btn, EcoSays, WoodBanner } from '../components/ui'
import MissionComplete from '../components/MissionComplete'
import Villager from '../art/Villager'
import type { Mood } from '../art/Villager'
import { Cookie } from '../art/Items'
import { previewFinish } from '../store/reducer'
import type { FinishInfo } from '../store/reducer'
import { useGame, useSession } from '../store/GameProvider'
import { sfx } from '../lib/sound'
import type { Route } from '../lib/route'

type SId = 'A' | 'B' | 'C'
interface Session {
  phase: 'observe' | 'compare' | 'reflect' | 'done'
  current: SId
  viewed: SId[]
  q1: string; q2: string; q3: string
  feel: string; q4: string; q5: string
  checked: boolean
  score: number
  custom: number[]
}
const initial = (): Session => ({ phase: 'observe', current: 'A', viewed: [], q1: '', q2: '', q3: '', feel: '', q4: '', q5: '', checked: false, score: 0, custom: [4, 4, 4, 4, 4] })

const COLORS: Record<SId, string> = { A: '#F28C45', B: '#79B85A', C: '#4aa3d4' }
const SHORT = ['Petani', 'Pedagang', 'UMKM', 'Pekerja', 'Pelajar']
const FEELS = [{ e: '😊', t: 'Senang' }, { e: '😐', t: 'Biasa saja' }, { e: '😟', t: 'Cemas' }, { e: '😢', t: 'Sedih' }, { e: '😠', t: 'Kesal' }]

const moodFor = (n: number, all: number[]): Mood => n === Math.max(...all) && n > 4 ? 'happy' : n <= 2 ? 'sad' : n >= 5 ? 'happy' : 'ok'

/** Urutan pembagian putaran demi putaran agar terlihat bagaimana token menumpuk. */
function dealSequence(shares: number[]): number[] {
  const rem = [...shares]; const seq: number[] = []
  while (rem.some(r => r > 0)) rem.forEach((r, i) => { if (r > 0) { seq.push(i); rem[i]-- } })
  return seq
}

function Stage({ shares, dealt, mood = true }: { shares: number[]; dealt: number[]; mood?: boolean }) {
  return (
    <div className="grid grid-cols-5 items-end gap-1 sm:gap-3">
      {villagers.map((v, i) => (
        <div key={v.id} className="flex min-w-0 flex-col items-center">
          <motion.div animate={{ y: dealt[i] === shares[i] && shares[i] > 0 ? [0, -8, 0] : 0 }} transition={{ duration: 0.4 }} className="w-full max-w-[110px]">
            <Villager role={v.id} mood={mood && dealt[i] === shares[i] ? moodFor(shares[i], shares) : 'ok'} className="w-full drop-shadow-[0_6px_4px_rgba(40,25,10,.25)]" />
          </motion.div>
          <p className="mt-0.5 truncate text-[10px] font-black leading-none sm:text-xs">{SHORT[i]}</p>
          {/* storage */}
          <div className="relative mt-1 w-full max-w-[104px]">
            <div className="relative flex h-[118px] w-full flex-wrap-reverse content-start justify-center gap-0.5 overflow-visible rounded-b-3xl rounded-t-md border-[3px] border-bark bg-[#c98a4b]/90 px-1 pb-1 pt-1 shadow-[inset_0_6px_0_rgba(0,0,0,.18),0_4px_0_#60432F] sm:h-[132px]" aria-label={`${v.role}: ${dealt[i]} token`}>
              <AnimatePresence>
                {Array.from({ length: dealt[i] }).map((_, k) => (
                  <motion.span key={k} initial={{ y: -220, opacity: 0, scale: 0.4, rotate: -90 }} animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }} className="block">
                    <Cookie size={typeof window !== 'undefined' && window.innerWidth < 640 ? 18 : 28} />
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border-[3px] border-bark bg-sun px-2 font-display text-lg leading-6 shadow-[0_3px_0_#60432F]">{dealt[i]}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function ShareBars({ shares, color }: { shares: number[]; color: string }) {
  return (
    <ul className="space-y-1.5" aria-label="Proporsi kepemilikan">
      {villagers.map((v, i) => {
        const pct = Math.round((shares[i] / TOTAL_TOKENS) * 100)
        return (
          <li key={v.id} className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="w-16 shrink-0 font-black sm:w-20">{SHORT[i]}</span>
            <div className="h-4 flex-1 overflow-hidden rounded-full border-2 border-bark bg-[#eadbb7]"><motion.div className="h-full" style={{ background: color }} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.7 }} /></div>
            <span className="w-28 shrink-0 whitespace-nowrap text-right font-black">{shares[i]} token · {pct}%</span>
          </li>
        )
      })}
    </ul>
  )
}

function GiniBadge({ shares }: { shares: number[] }) {
  const g = gini(shares)
  return (
    <div className="self-start rounded-xl border-[3px] border-bark bg-white/80 p-2 text-center">
      <p className="text-[11px] font-black uppercase tracking-wide">Indeks ketimpangan (Gini)</p>
      <p className="font-display text-3xl leading-none text-orange">{g.toFixed(2)}</p>
      <p className="text-xs font-black text-jungle">{inequalityLabel(g)}</p>
    </div>
  )
}

export default function CookieGame({ go }: { go: (r: Route) => void }) {
  const { state, dispatch } = useGame()
  const [s, setS, clear] = useSession<Session>('cookie', initial)
  const [dealt, setDealt] = useState<number[]>(() => [0, 0, 0, 0, 0])
  const [dealing, setDealing] = useState(false)
  const [info, setInfo] = useState<FinishInfo | null>(null)
  const [modal, setModal] = useState(false)
  const timer = useRef<number | null>(null)

  const sc: Scenario = scenarios.find(x => x.id === s.current)!
  const seen = s.viewed.includes(s.current)

  // saat pindah skenario: tampilkan hasil jika sudah pernah dilihat, kosongkan jika belum
  useEffect(() => {
    if (timer.current) window.clearInterval(timer.current)
    setDealing(false)
    setDealt(s.viewed.includes(s.current) ? sc.shares : [0, 0, 0, 0, 0])
    return () => { if (timer.current) window.clearInterval(timer.current) }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.current])

  const deal = () => {
    if (dealing) return
    setDealing(true); setDealt([0, 0, 0, 0, 0])
    const seq = dealSequence(sc.shares); let k = 0
    timer.current = window.setInterval(() => {
      if (k >= seq.length) {
        if (timer.current) window.clearInterval(timer.current)
        setDealing(false)
        sfx('correct')
        setS(p => p.viewed.includes(p.current) ? p : { ...p, viewed: [...p.viewed, p.current] })
        return
      }
      const idx = seq[k++]
      sfx('drop')
      setDealt(d => d.map((n, i) => (i === idx ? n + 1 : n)))
    }, 190)
  }

  const allViewed = (['A', 'B', 'C'] as SId[]).every(x => s.viewed.includes(x))
  const chartData = useMemo(() => villagers.map((_, i) => ({ name: SHORT[i], 'Kelompok A': scenarios[0].shares[i], 'Kelompok B': scenarios[1].shares[i], 'Kelompok C': scenarios[2].shares[i] })), [])

  const missing = !s.q1 || !s.q2 || !s.q3 || !s.feel || s.q4.trim().length < 10 || s.q5.trim().length < 20
  const scoreOf = (x: Session) => 10 + (x.q1 === RQ.q1.answer ? 20 : 0) + (x.q2 === RQ.q2.answer ? 20 : 0) + (x.q3 === RQ.q3.answer ? 20 : 0) + (x.q4.trim().length >= 10 ? 15 : 0) + (x.q5.trim().length >= 20 ? 15 : 0)

  const submit = () => {
    const score = scoreOf(s)
    const fin = previewFinish(state, 'cookie', score)
    dispatch({ type: 'finish', game: 'cookie', score })
    setInfo(fin)
    setS(p => ({ ...p, checked: true, phase: 'done', score }))
    setModal(true)
  }
  const again = () => { setModal(false); setInfo(null); clear(); setDealt([0, 0, 0, 0, 0]) }
  const custom = s.custom
  const left = TOTAL_TOKENS - custom.reduce((a, b) => a + b, 0)
  const step = (i: number, d: number) => { if (d > 0 && left <= 0) return; if (d < 0 && custom[i] <= 0) return; sfx('click'); setS(p => ({ ...p, custom: p.custom.map((n, k) => (k === i ? n + d : n)) })) }

  const stepIdx = s.phase === 'observe' ? 0 : s.phase === 'compare' ? 1 : 2
  const Stepper = (
    <ol className="mx-auto flex max-w-xl items-center justify-center gap-2 text-xs font-black sm:text-sm" aria-label="Tahapan misi">
      {['1 · Amati', '2 · Bandingkan', '3 · Refleksi'].map((t, i) => (
        <li key={t} className={`rounded-full border-[3px] border-bark px-3 py-1 ${i === stepIdx ? 'bg-sun shadow-[0_3px_0_#60432F]' : i < stepIdx ? 'bg-leaf text-white' : 'bg-white/70'}`}>{t}</li>
      ))}
    </ol>
  )

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <MissionComplete open={modal} title="Cookie Distribution Village" score={s.score} info={info} onAgain={again} onMap={() => go({ name: 'map' })} onResults={() => setModal(false)} nextLabel="Lihat Ringkasan" />
      <div className="text-center">
        <p className="chip bg-sun">AREA 2</p>
        <h1 className="title-pop mt-2 text-[clamp(2.2rem,7vw,4.2rem)] leading-none">COOKIE DISTRIBUTION<br />VILLAGE</h1>
      </div>
      {Stepper}

      {/* ------------ OBSERVE ------------ */}
      {s.phase === 'observe' && (
        <>
          <EcoSays mood={dealing ? 'surprised' : 'hint'} size={96} className="mx-auto max-w-2xl">
            Desa ini punya <b>20 token kue</b> untuk dibagikan kepada <b>5 penduduk</b>. Pilih kelompok, tekan <b>Bagikan</b>, lalu amati siapa yang memegang paling banyak!
          </EcoSays>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {scenarios.map(x => (
              <button key={x.id} onClick={() => { sfx('click'); setS(p => ({ ...p, current: x.id })) }} aria-pressed={s.current === x.id}
                className={`rounded-2xl border-[3px] border-bark px-4 py-2 text-left shadow-[0_4px_0_#60432F] transition ${s.current === x.id ? 'bg-sun -translate-y-1' : 'bg-white'}`}>
                <span className="flex items-center gap-2 font-display text-xl"><span className="grid h-8 w-8 place-items-center rounded-full border-[3px] border-bark text-white" style={{ background: COLORS[x.id] }}>{x.id}</span>{x.name}{s.viewed.includes(x.id) && <Check size={20} className="text-leaf-deep" strokeWidth={4} />}</span>
                <span className="block text-xs">{x.note}</span>
              </button>
            ))}
          </div>
          <section className="panel-wood p-4 pb-8 sm:p-6 sm:pb-10">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <WoodBanner><span className="text-lg">{sc.name}</span></WoodBanner>
              <div className="flex items-center gap-2">
                <span className="chip bg-sun">Total: {dealt.reduce((a, b) => a + b, 0)} / {TOTAL_TOKENS} token</span>
                <Btn tone="green" size="sm" onClick={deal} disabled={dealing}>{seen ? <><RotateCcw size={16} /> Ulangi</> : <><Play size={16} className="fill-white" /> Bagikan token</>}</Btn>
              </div>
            </div>
            <div className="rounded-3xl bg-gradient-to-b from-[#cdeffa]/60 to-[#a9dc86]/70 px-2 pb-6 pt-3 sm:px-4"><Stage shares={sc.shares} dealt={dealt} /></div>
            {seen && !dealing && (
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mt-6 grid gap-4 md:grid-cols-[1.6fr_1fr]">
                <ShareBars shares={sc.shares} color={COLORS[sc.id]} />
                <GiniBadge shares={sc.shares} />
              </motion.div>
            )}
            <p className="mt-4 text-xs text-bark/80">ℹ️ Simulasi ini menggambarkan <b>distribusi token</b>, bukan ukuran lengkap kesejahteraan masyarakat.</p>
          </section>
          <div className="flex flex-wrap items-center justify-center gap-x-3">
            <Btn tone="wood" size="sm" onClick={() => go({ name: 'map' })}>← Peta</Btn>
            <Btn tone="sun" disabled={!allViewed} onClick={() => setS(p => ({ ...p, phase: 'compare' }))}>Bandingkan A, B, C <ArrowRight size={20} /></Btn>
          </div>
          {!allViewed && <p className="text-center text-sm font-black text-white" style={{ textShadow: '0 2px 0 #60432F' }}>Bagikan token di ketiga kelompok ({s.viewed.length}/3) untuk membuka perbandingan.</p>}
        </>
      )}

      {/* ------------ COMPARE ------------ */}
      {s.phase === 'compare' && (
        <>
          <section className="panel-wood p-4 sm:p-6">
            <h2 className="font-display text-2xl text-jungle">Grafik perbandingan distribusi token</h2>
            <div className="mt-2 h-72 w-full" role="img" aria-label="Grafik batang jumlah token tiap penduduk pada kelompok A, B, dan C">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="4 4" stroke="#60432F" strokeOpacity={0.25} />
                  <XAxis dataKey="name" tick={{ fill: '#60432F', fontWeight: 800, fontSize: 12 }} />
                  <YAxis allowDecimals={false} domain={[0, 10]} tick={{ fill: '#60432F', fontWeight: 800, fontSize: 12 }} />
                  <Tooltip cursor={{ fill: 'rgba(96,67,47,.08)' }} contentStyle={{ border: '3px solid #60432F', borderRadius: 12, fontWeight: 800 }} />
                  <Legend wrapperStyle={{ fontWeight: 800 }} />
                  <Bar dataKey="Kelompok A" fill={COLORS.A} stroke="#60432F" strokeWidth={2} radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Kelompok B" fill={COLORS.B} stroke="#60432F" strokeWidth={2} radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Kelompok C" fill={COLORS.C} stroke="#60432F" strokeWidth={2} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {scenarios.map(x => {
                const sorted = [...x.shares].sort((a, b) => b - a)
                return (
                  <div key={x.id} className="rounded-2xl border-[3px] border-bark bg-white/80 p-3">
                    <p className="flex items-center gap-2 font-display text-xl"><span className="grid h-7 w-7 place-items-center rounded-full border-[3px] border-bark text-sm text-white" style={{ background: COLORS[x.id] }}>{x.id}</span>{x.name}</p>
                    <p className="mt-1 text-sm font-black">{x.shares.join(' · ')} <span className="font-semibold">= {x.shares.reduce((a, b) => a + b, 0)} token</span></p>
                    <p className="text-xs">Pemegang terbanyak: <b>{Math.round((sorted[0] / TOTAL_TOKENS) * 100)}%</b> token. Dua terendah: <b>{Math.round(((sorted[3] + sorted[4]) / TOTAL_TOKENS) * 100)}%</b>.</p>
                    <div className="mt-2"><GiniBadge shares={x.shares} /></div>
                  </div>
                )
              })}
            </div>
            <p className="mt-3 rounded-xl bg-[#fff0b8] p-3 text-sm"><b>Cara membaca:</b> Indeks Gini 0 berarti semua memegang jumlah yang sama; makin mendekati 1 berarti makin timpang. Total token ketiganya sama (20), tetapi cara membaginya berbeda.</p>
          </section>

          <section className="panel-leaf p-4 text-white sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-2xl" style={{ textShadow: '0 2px 0 #174a30' }}><Scale size={24} /> Bengkel Distribusi (coba sendiri!)</h2>
            <p className="text-sm">Atur pembagian 20 token versimu. Sisa token: <b>{left}</b></p>
            <div className="mt-3 grid grid-cols-5 gap-1 sm:gap-3">
              {villagers.map((v, i) => (
                <div key={v.id} className="flex flex-col items-center rounded-2xl border-[3px] border-bark bg-cream p-1.5 text-bark sm:p-2">
                  <span className="text-[11px] font-black sm:text-xs">{SHORT[i]}</span>
                  <span className="font-display text-3xl leading-none text-orange">{custom[i]}</span>
                  <div className="mt-1 flex gap-1">
                    <button aria-label={`Kurangi token ${SHORT[i]}`} onClick={() => step(i, -1)} disabled={custom[i] <= 0} className="grid h-8 w-8 place-items-center rounded-lg border-[3px] border-bark bg-white shadow-[0_2px_0_#60432F] disabled:opacity-40"><Minus size={14} strokeWidth={4} /></button>
                    <button aria-label={`Tambah token ${SHORT[i]}`} onClick={() => step(i, 1)} disabled={left <= 0} className="grid h-8 w-8 place-items-center rounded-lg border-[3px] border-bark bg-sun shadow-[0_2px_0_#60432F] disabled:opacity-40"><Plus size={14} strokeWidth={4} /></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 grid gap-3 text-bark md:grid-cols-[1.6fr_1fr]">
              <div className="rounded-2xl bg-cream p-3"><ShareBars shares={custom} color="#9b6bd6" /></div>
              <div><GiniBadge shares={custom} />{left !== 0 && <p className="mt-1 text-center text-xs font-black text-white">Bagikan semua token untuk hasil yang lengkap.</p>}</div>
            </div>
          </section>
          <div className="flex flex-wrap items-center justify-center gap-x-3">
            <Btn tone="wood" size="sm" onClick={() => setS(p => ({ ...p, phase: 'observe' }))}>← Kembali amati</Btn>
            <Btn tone="sun" onClick={() => setS(p => ({ ...p, phase: 'reflect' }))}>Lanjut ke Refleksi <ArrowRight size={20} /></Btn>
          </div>
        </>
      )}

      {/* ------------ REFLECT / DONE ------------ */}
      {(s.phase === 'reflect' || s.phase === 'done') && (() => {
        const done = s.phase === 'done'
        const ok1 = s.q1 === RQ.q1.answer, ok2 = s.q2 === RQ.q2.answer, ok3 = s.q3 === RQ.q3.answer
        const radio = (name: 'q1' | 'q2', ok: boolean) => (
          <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-label={RQ[name].text}>
            {scenarios.map(x => (
              <button key={x.id} role="radio" aria-checked={s[name] === x.id} disabled={done} onClick={() => { sfx('click'); setS(p => ({ ...p, [name]: x.id })) }}
                className={`choice justify-center font-display text-lg ${s[name] === x.id ? (done ? (ok ? 'ok' : 'bad') : 'sel') : done && RQ[name].answer === x.id ? 'ok' : ''}`}>{x.name}</button>
            ))}
          </div>
        )
        return (
          <section className="panel-wood space-y-5 p-4 sm:p-6">
            <h2 className="font-display text-3xl text-jungle">Pertanyaan Refleksi</h2>
            <div>
              <p className="font-black">1. {RQ.q1.text}</p>{radio('q1', ok1)}
              {done && <p className="mt-1 text-sm">{ok1 ? '✔ Tepat.' : '✖ Jawaban: Kelompok B.'} Kelompok B membagi sama rata (Gini {gini(scenarios[1].shares).toFixed(2)}).</p>}
            </div>
            <div>
              <p className="font-black">2. {RQ.q2.text}</p>{radio('q2', ok2)}
              {done && <p className="mt-1 text-sm">{ok2 ? '✔ Tepat.' : '✖ Jawaban: Kelompok A.'} Kelompok A paling timpang (Gini {gini(scenarios[0].shares).toFixed(2)}); satu penduduk memegang 50% token.</p>}
            </div>
            <div>
              <p className="font-black">3. {RQ.q3.text}</p>
              <div className="mt-2 space-y-2">
                {RQ.q3.options.map(o => <button key={o.id} disabled={done} className={`choice ${s.q3 === o.id ? (done ? (ok3 ? 'ok' : 'bad') : 'sel') : done && RQ.q3.answer === o.id ? 'ok' : ''}`} onClick={() => { sfx('click'); setS(p => ({ ...p, q3: o.id })) }}>{o.text}</button>)}
              </div>
              {done && <p className="mt-1 text-sm">{RQ.q3.explain}</p>}
            </div>
            <div>
              <p className="font-black">4. {RQ.q4}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {FEELS.map(f => <button key={f.t} disabled={done} onClick={() => setS(p => ({ ...p, feel: f.t }))} className={`chip !text-sm ${s.feel === f.t ? '!bg-sun' : ''}`} aria-pressed={s.feel === f.t}><span className="text-lg">{f.e}</span>{f.t}</button>)}
              </div>
              <textarea className="field mt-2" rows={3} disabled={done} value={s.q4} onChange={e => setS(p => ({ ...p, q4: e.target.value }))} placeholder="Karena… (minimal 10 karakter)" />
            </div>
            <div>
              <p className="font-black">5. {RQ.q5}</p>
              <textarea className="field mt-2" rows={4} disabled={done} value={s.q5} onChange={e => setS(p => ({ ...p, q5: e.target.value }))} placeholder="Tuliskan hubunganmu antara simulasi dan kehidupan nyata (minimal 20 karakter)" />
            </div>
            <p className="rounded-xl bg-[#fff0b8] p-3 text-sm">ℹ️ Simulasi ini menggambarkan <b>distribusi token</b>, bukan ukuran lengkap kesejahteraan masyarakat. Kesejahteraan juga dipengaruhi kebutuhan, harga, pendidikan, kesehatan, dan akses layanan.</p>
            {!done ? (
              <div className="flex flex-wrap items-center gap-x-3">
                <Btn tone="wood" size="sm" onClick={() => setS(p => ({ ...p, phase: 'compare' }))}>← Kembali</Btn>
                <Btn tone="green" disabled={missing} onClick={submit}><Check size={20} strokeWidth={4} /> Kirim Jawaban</Btn>
                {missing && <span className="text-sm font-black text-orange-deep">Lengkapi semua jawaban dulu ya.</span>}
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-x-3">
                <p className="w-full text-center font-display text-2xl">Skor misi: <span className="text-orange">{s.score}</span></p>
                <Btn tone="sky" onClick={again}>Main Lagi</Btn>
                <Btn tone="green" onClick={() => go({ name: 'map' })}>Kembali ke Peta</Btn>
                {state.completed.pdb && state.completed.cookie && state.completed.detective && <Btn tone="sun" onClick={() => go({ name: 'results' })}>Lihat Hasil Akhir</Btn>}
              </div>
            )}
          </section>
        )
      })()}
    </div>
  )
}
