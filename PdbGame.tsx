import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Lightbulb, X, Flame, Target } from 'lucide-react'
import { pdbCards, pdbModes, EASY_IDS } from '../data/pdb'
import type { PdbMode, Portal } from '../data/pdb'
import { Btn, EcoSays, ProgressBar, WoodBanner } from '../components/ui'
import MissionComplete from '../components/MissionComplete'
import { PortalRing, Coin } from '../art/Items'
import Eco from '../art/Eco'
import { previewFinish } from '../store/reducer'
import type { FinishInfo } from '../store/reducer'
import { useGame, useSession } from '../store/GameProvider'
import { sfx } from '../lib/sound'
import type { Route } from '../lib/route'

interface Answer { portal: Portal; correct: boolean; reasonIdx?: number; reasonCorrect?: boolean }
interface Session {
  phase: 'intro' | 'play' | 'done'
  mode: PdbMode
  order: number[]
  idx: number
  step: 'choose' | 'reason' | 'feedback'
  pending?: Portal
  answers: Record<number, Answer>
  hintUsed: Record<number, boolean>
  score: number
}

const MODE_MULT: Record<PdbMode, number> = { easy: 0.8, normal: 1, challenge: 1 }
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
const initial = (): Session => ({ phase: 'intro', mode: 'normal', order: [], idx: 0, step: 'choose', answers: {}, hintUsed: {}, score: 0 })

function computeScore(s: Session): number {
  const ids = s.order
  if (!ids.length) return 0
  let pts = 0
  for (const id of ids) {
    const a = s.answers[id]
    if (!a) continue
    if (s.mode === 'challenge') pts += (a.correct ? 0.7 : 0) + (a.correct && a.reasonCorrect ? 0.3 : 0)
    else pts += a.correct ? 1 : 0
  }
  return Math.round((pts / ids.length) * 100 * MODE_MULT[s.mode])
}

const PORTALS: Record<Portal, { title: string; sub: string; c1: string; c2: string }> = {
  masuk: { title: 'PORTAL MASUK PDB', sub: 'barang & jasa akhir hasil produksi domestik', c1: '#8be28a', c2: '#1f7a45' },
  tidak: { title: 'PORTAL TIDAK MASUK PDB', sub: 'transfer · aset keuangan · barang bekas · barang antara', c1: '#ffb36b', c2: '#b4451f' },
}

export default function PdbGame({ go }: { go: (r: Route) => void }) {
  const { state, dispatch } = useGame()
  const [s, setS, clear] = useSession<Session>('pdb', initial)
  const [info, setInfo] = useState<FinishInfo | null>(null)
  const [modal, setModal] = useState(false)
  const [over, setOver] = useState<Portal | null>(null)
  const [fly, setFly] = useState<Portal | null>(null)
  const [hint, setHint] = useState(false)
  const [burst, setBurst] = useState(0)

  const cardId = s.order[s.idx]
  const card = useMemo(() => pdbCards.find(c => c.id === cardId), [cardId])
  const cfg = pdbModes[s.mode]
  const answered = Object.keys(s.answers).length
  const correctCount = Object.values(s.answers).filter(a => a.correct).length
  const liveScore = computeScore({ ...s, order: s.order.slice(0, answered) }) 

  const start = (mode: PdbMode) => {
    const ids = mode === 'easy' ? EASY_IDS : pdbCards.map(c => c.id)
    setS({ ...initial(), phase: 'play', mode, order: shuffle(ids) })
    setInfo(null); setHint(false)
    sfx('whoosh')
  }

  const reasonOrder = useMemo(() => (card ? shuffle([0, 1, 2]) : []), [card?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (portal: Portal) => {
    if (!card || s.step !== 'choose' || fly) return
    sfx('whoosh')
    setFly(portal)
    window.setTimeout(() => {
      setFly(null); setOver(null)
      const ok = portal === card.answer
      if (cfg.reasons) {
        setS(p => ({ ...p, step: 'reason', pending: portal }))
      } else {
        sfx(ok ? 'correct' : 'wrong'); if (ok) { sfx('coin'); setBurst(b => b + 1) }
        setS(p => ({ ...p, step: 'feedback', answers: { ...p.answers, [card.id]: { portal, correct: ok } } }))
      }
    }, 520)
  }

  const pickReason = (ri: number) => {
    if (!card || s.step !== 'reason' || !s.pending) return
    const portal = s.pending
    const ok = portal === card.answer
    const rOk = ri === 0
    sfx(ok && rOk ? 'correct' : 'wrong'); if (ok) { sfx('coin'); setBurst(b => b + 1) }
    setS(p => ({ ...p, step: 'feedback', answers: { ...p.answers, [card.id]: { portal, correct: ok, reasonIdx: ri, reasonCorrect: rOk } } }))
  }

  const next = () => {
    sfx('click'); setHint(false)
    if (s.idx + 1 >= s.order.length) {
      const score = computeScore(s)
      const fin = previewFinish(state, 'pdb', score)
      dispatch({ type: 'finish', game: 'pdb', score })
      setInfo(fin); setModal(true)
      setS(p => ({ ...p, phase: 'done', score }))
    } else setS(p => ({ ...p, idx: p.idx + 1, step: 'choose', pending: undefined }))
  }

  const again = () => { setModal(false); clear(); setInfo(null) }

  /* ---------- INTRO ---------- */
  if (s.phase === 'intro') {
    return (
      <div className="mx-auto max-w-4xl space-y-5">
        <div className="text-center">
          <p className="chip bg-sun">AREA 1</p>
          <h1 className="title-pop mt-2 text-[clamp(2.4rem,8vw,4.6rem)] leading-none">PDB TREASURE<br />VALLEY</h1>
        </div>
        <EcoSays mood="hint" size={110} className="mx-auto max-w-2xl">
          Selamat datang, Detektif! Setiap kartu adalah sebuah transaksi. Seret kartu ke <b>Portal Masuk PDB</b> kalau nilainya dihitung sebagai produksi barang/jasa akhir di dalam negeri, atau ke <b>Portal Tidak Masuk PDB</b> kalau bukan.
        </EcoSays>
        <section className="panel-wood p-5 sm:p-7">
          <h2 className="mb-3 text-center font-display text-2xl text-jungle">Pilih tingkat kesulitan</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {(Object.keys(pdbModes) as PdbMode[]).map(m => {
              const c = pdbModes[m]
              return (
                <button key={m} onClick={() => start(m)} className="group rounded-2xl border-[3px] border-bark bg-white p-4 text-left shadow-[0_5px_0_#60432F] transition hover:-translate-y-1 hover:bg-[#fffbe9] active:translate-y-1 active:shadow-none">
                  <div className="text-4xl">{c.emoji}</div>
                  <p className="font-display text-2xl text-orange">{c.label}</p>
                  <p className="text-sm">{c.desc}</p>
                  <p className="mt-2 text-xs font-black text-jungle">{m === 'easy' ? 'Skor maksimal 80 (ada petunjuk)' : m === 'normal' ? 'Skor maksimal 100' : 'Alasan benar = bonus 30%'}</p>
                  <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-leaf px-3 py-1 text-sm font-black text-white">Mulai <ArrowRight size={16} /></p>
                </button>
              )
            })}
          </div>
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#fff0b8] p-3 text-sm"><Target size={18} className="mt-0.5 shrink-0" /> Skor dihitung dari ketepatan jawaban — bukan dari kecepatan. Ambil waktu untuk berpikir!</p>
        </section>
        <div className="text-center"><Btn tone="wood" size="sm" onClick={() => go({ name: 'map' })}>← Kembali ke Peta</Btn></div>
      </div>
    )
  }

  /* ---------- DONE / REVIEW ---------- */
  if (s.phase === 'done') {
    const total = s.order.length
    return (
      <div className="mx-auto max-w-4xl space-y-5">
        <MissionComplete open={modal} title="PDB Treasure Valley" score={s.score} info={info} onAgain={again} onMap={() => go({ name: 'map' })} onResults={() => setModal(false)} nextLabel="Lihat Ringkasan" />
        <div className="text-center"><h1 className="title-pop text-5xl">HASIL MISI</h1></div>
        <section className="panel-wood p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-center gap-4 text-center">
            <div><p className="font-display text-6xl text-orange">{s.score}</p><p className="text-xs font-black uppercase">Skor ({pdbModes[s.mode].label})</p></div>
            <div><p className="font-display text-5xl text-jungle">{Object.values(s.answers).filter(a => a.correct).length}/{total}</p><p className="text-xs font-black uppercase">Jawaban benar</p></div>
          </div>
          <h2 className="mb-2 mt-5 font-display text-2xl text-jungle">Tinjau kartu</h2>
          <ul className="space-y-2">
            {s.order.map(id => {
              const c = pdbCards.find(x => x.id === id)!
              const a = s.answers[id]
              return (
                <li key={id} className={`rounded-xl border-[3px] p-3 text-sm ${a?.correct ? 'border-leaf-deep bg-[#e6f7d6]' : 'border-[#c4452a] bg-[#ffe6df]'}`}>
                  <p className="flex items-start gap-2 font-black"><span className="text-xl" aria-hidden="true">{c.emoji}</span><span className="flex-1">{c.text}</span>{a?.correct ? <Check className="shrink-0 text-leaf-deep" strokeWidth={4} /> : <X className="shrink-0 text-[#c4452a]" strokeWidth={4} />}</p>
                  <p className="mt-1"><span className="chip !py-0 !text-xs">{c.answer === 'masuk' ? 'Masuk PDB' : 'Tidak masuk PDB'}</span> <b>{c.concept}.</b> {c.explain}</p>
                </li>
              )
            })}
          </ul>
        </section>
        <section className="panel-leaf p-5 text-white">
          <h2 className="font-display text-2xl" style={{ textShadow: '0 2px 0 #174a30' }}>Konsep yang kamu pelajari</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm sm:text-base">
            <li>PDB = nilai barang dan jasa <b>akhir</b> yang diproduksi di <b>wilayah domestik</b> pada periode tertentu.</li>
            <li><b>Transfer</b> (uang saku, bansos, beasiswa), <b>aset keuangan</b> (saham), dan <b>barang bekas</b> bukan produksi baru.</li>
            <li><b>Barang antara</b> tidak dihitung terpisah agar tidak terjadi perhitungan ganda.</li>
          </ul>
        </section>
        <div className="flex flex-wrap items-center justify-center gap-x-3">
          <Btn tone="sky" onClick={again}>Main Lagi</Btn>
          <Btn tone="green" onClick={() => go({ name: 'map' })}>Kembali ke Peta</Btn>
          {state.completed.pdb && state.completed.cookie && state.completed.detective && <Btn tone="sun" onClick={() => go({ name: 'results' })}>Lihat Hasil Akhir</Btn>}
        </div>
      </div>
    )
  }

  /* ---------- PLAY ---------- */
  if (!card) return null
  const ans = s.answers[card.id]
  const showReason = s.step === 'reason'
  const dragEnd = (x: number) => { if (x > 90) choose('tidak'); else if (x < -90) choose('masuk'); setOver(null) }

  return (
    <div className="mx-auto max-w-5xl">
      {/* HUD */}
      <div className="glass mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2">
        <WoodBanner className="!text-base"><span className="text-base sm:text-lg">{pdbModes[s.mode].emoji} {pdbModes[s.mode].label}</span></WoodBanner>
        <div className="min-w-[140px] flex-1">
          <div className="flex justify-between text-xs font-black"><span>Kartu {s.idx + 1} / {s.order.length}</span><span>✔ {correctCount} benar</span></div>
          <ProgressBar value={answered} max={s.order.length} color="#79B85A" label="Progres kartu" />
        </div>
        <span className="chip bg-sun"><Coin size={20} /> Skor {liveScore}</span>
        <button className="chip" onClick={() => { if (confirm('Keluar dari misi? Progres kartu tetap tersimpan.')) go({ name: 'map' }) }}>Keluar</button>
      </div>

      <div className="grid grid-cols-2 items-start gap-x-3 gap-y-3 md:grid-cols-[1fr_1.5fr_1fr]">
        {(['masuk', 'tidak'] as Portal[]).map(p => {
          const P = PORTALS[p]
          const isOver = over === p || fly === p
          const mark = s.step === 'feedback' && ans && card.answer === p
          return (
            <button key={p} onClick={() => choose(p)} disabled={s.step !== 'choose'} aria-label={`${P.title}`}
              className={`relative order-1 flex flex-col items-center rounded-3xl px-2 pb-3 pt-2 text-center transition ${p === 'tidak' ? 'md:order-3' : 'md:order-1'} ${isOver ? 'scale-105' : ''}`}>
              <motion.div animate={{ scale: isOver ? 1.12 : 1 }} className="relative">
                <PortalRing color={P.c1} color2={P.c2} size={typeof window !== 'undefined' && window.innerWidth < 640 ? 96 : 170} />
                {mark && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute left-1/2 top-1/3 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full border-[3px] border-bark bg-sun"><Check strokeWidth={4} /></motion.span>}
              </motion.div>
              <span className={`mt-1 rounded-xl border-[3px] border-bark px-2 py-1 shadow-[0_4px_0_#60432F] ${p === 'masuk' ? 'bg-[#d9f5c6]' : 'bg-[#ffd9bd]'}`}>
                <span className="block font-display text-xs leading-tight sm:text-base">{P.title}</span>
                <span className="hidden text-[11px] leading-tight sm:block">{P.sub}</span>
              </span>
            </button>
          )
        })}

        {/* card zone */}
        <div className="relative order-3 col-span-2 min-h-[260px] md:order-2 md:col-span-1">
          <AnimatePresence mode="wait">
            {s.step === 'choose' && (
              <motion.div key={card.id}
                drag="x" dragSnapToOrigin dragElastic={0.6} dragMomentum={false}
                onDrag={(_, i) => setOver(i.offset.x > 40 ? 'tidak' : i.offset.x < -40 ? 'masuk' : null)}
                onDragEnd={(_, i) => dragEnd(i.offset.x)}
                initial={{ y: -60, opacity: 0, rotate: -4 }}
                animate={fly ? { x: fly === 'masuk' ? -260 : 260, scale: 0.25, rotate: fly === 'masuk' ? -25 : 25, opacity: 0.2 } : { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={fly ? { duration: 0.5, ease: 'easeIn' } : { type: 'spring', stiffness: 220, damping: 18 }}
                whileDrag={{ scale: 1.05, rotate: 2, cursor: 'grabbing' }}
                className="panel-wood no-select cursor-grab p-5 text-center" style={{ touchAction: 'pan-y' }}>
                <p className="text-xs font-black uppercase tracking-widest text-orange-deep">Kartu transaksi</p>
                <div className="my-2 text-6xl" aria-hidden="true">{card.emoji}</div>
                <p className="font-display text-xl leading-snug sm:text-2xl">{card.text}</p>
                <p className="mt-3 hidden text-xs font-black text-bark/70 md:block">⟵ seret ke portal · atau tekan portal ⟶</p>
                {cfg.hints && (
                  <div className="mt-3">
                    {hint ? <p className="rounded-xl bg-[#fff0b8] p-2 text-sm" role="note">💡 {card.hint}</p>
                      : <button className="chip bg-sun" onClick={() => { sfx('click'); setHint(true); setS(p => ({ ...p, hintUsed: { ...p.hintUsed, [card.id]: true } })) }}><Lightbulb size={14} /> Minta petunjuk ECO</button>}
                  </div>
                )}
              </motion.div>
            )}

            {showReason && (
              <motion.div key="reason" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="panel-wood p-4">
                <p className="chip mb-2 bg-sun"><Flame size={14} /> Challenge: pilih alasan konsepnya</p>
                <p className="mb-2 text-sm"><span aria-hidden="true">{card.emoji}</span> {card.text} — kamu memilih <b>{s.pending === 'masuk' ? 'Portal Masuk PDB' : 'Portal Tidak Masuk PDB'}</b>.</p>
                <div className="space-y-2">
                  {reasonOrder.map(ri => <button key={ri} className="choice" onClick={() => pickReason(ri)}>{card.reasons[ri]}</button>)}
                </div>
              </motion.div>
            )}

            {s.step === 'feedback' && ans && (
              <motion.div key="fb" initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} className={`panel-wood p-4 ${ans.correct ? '!border-leaf-deep' : '!border-[#c4452a]'}`} role="status" aria-live="polite">
                <div className="flex items-center gap-3">
                  <motion.div initial={{ rotate: -20, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 300 }}>
                    <Eco mood={ans.correct ? 'celebrate' : 'think'} className="h-24 w-[72px]" />
                  </motion.div>
                  <div className="flex-1">
                    <p className={`font-display text-2xl ${ans.correct ? 'text-leaf-deep' : 'text-[#c4452a]'}`}>{ans.correct ? 'Tepat sekali! +koin' : 'Hampir! Yuk pahami konsepnya'}</p>
                    <p className="text-sm"><span aria-hidden="true">{card.emoji}</span> {card.text}</p>
                  </div>
                </div>
                <p className="mt-2 text-sm"><span className={`chip !py-0 !text-xs ${card.answer === 'masuk' ? 'bg-[#d9f5c6]' : 'bg-[#ffd9bd]'}`}>{card.answer === 'masuk' ? '✔ Masuk PDB' : '✖ Tidak masuk PDB'}</span> <b>{card.concept}.</b> {card.explain}</p>
                {cfg.reasons && ans.reasonIdx !== undefined && <p className={`mt-2 rounded-lg p-2 text-xs font-black ${ans.reasonCorrect ? 'bg-[#e6f7d6]' : 'bg-[#ffe6df]'}`}>{ans.reasonCorrect ? 'Alasanmu benar ✔' : `Alasan yang tepat: ${card.reasons[0]}`}</p>}
                <div className="mt-3 text-center"><Btn tone="green" size="sm" onClick={next} autoFocus>{s.idx + 1 >= s.order.length ? 'Selesai' : 'Kartu berikutnya'} <ArrowRight size={18} /></Btn></div>
              </motion.div>
            )}
          </AnimatePresence>
          {burst > 0 && s.step === 'feedback' && ans?.correct && (
            <div key={burst} className="pointer-events-none absolute inset-0" aria-hidden="true">
              {[...Array(8)].map((_, i) => (
                <motion.span key={i} className="absolute left-1/2 top-1/3" initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }} animate={{ x: Math.cos((i / 8) * Math.PI * 2) * 140, y: Math.sin((i / 8) * Math.PI * 2) * 110 - 30, opacity: 0, scale: 1 }} transition={{ duration: 0.9 }}><Coin size={26} /></motion.span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
