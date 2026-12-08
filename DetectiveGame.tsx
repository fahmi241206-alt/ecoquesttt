import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, ClipboardCopy, Search, Users, X } from 'lucide-react'
import { cases, caseById } from '../data/cases'
import type { CaseData, CaseId, ClueKind } from '../data/cases'
import CaseArt from '../art/CaseArt'
import { Btn, EcoSays, WoodBanner } from '../components/ui'
import MissionComplete from '../components/MissionComplete'
import { previewFinish } from '../store/reducer'
import type { FinishInfo } from '../store/reducer'
import { useGame, useSession } from '../store/GameProvider'
import type { CaseResult } from '../store/types'
import { sfx } from '../lib/sound'
import type { Route } from '../lib/route'

type Step = 'story' | 'causes' | 'match' | 'discuss' | 'summary'
interface Session { view: 'hub' | 'case' | 'board'; caseId: CaseId; step: Step; checkedA: Record<string, boolean>; checkedB: Record<string, boolean>; score: number; finished: boolean }
const initial = (): Session => ({ view: 'hub', caseId: 'edu', step: 'story', checkedA: {}, checkedB: {}, score: 0, finished: false })

const KIND_LABEL: Record<ClueKind, string> = { akar: 'Akar masalah', pendukung: 'Faktor pendukung', pengecoh: 'Bukan penyebab' }
const KIND_STYLE: Record<ClueKind, string> = { akar: '#ffb36b', pendukung: '#ffe48a', pengecoh: '#cfd6d1' }
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
const stable = <T,>(arr: T[], key: (t: T) => string) => [...arr].sort((a, b) => hash(key(a)) - hash(key(b)))

const blank = (): CaseResult => ({ status: 'todo', score: 0, buckets: {}, matches: {}, answers: ['', ''] })
const scoreCase = (c: CaseData, r: CaseResult) => {
  const a = c.clues.filter(k => r.buckets[k.id] === k.kind).length / c.clues.length * 40
  const b = c.matches.filter(m => r.matches[m.cause] === m.impact).length / c.matches.length * 40
  const d = r.answers.every(x => x.trim().length >= 20) ? 20 : 0
  return Math.round(a + b + d)
}

function summaryText(c: CaseData, r: CaseResult, name: string) {
  const roots = c.clues.filter(k => k.kind === 'akar').map(k => `• ${k.text}`).join('\n')
  const sup = c.clues.filter(k => k.kind === 'pendukung').map(k => `• ${k.text}`).join('\n')
  const imp = c.matches.map(m => `• ${m.cause} → ${m.impact}`).join('\n')
  return `RINGKASAN ${c.code}: ${c.title}\nDetektif: ${name || 'Siswa'}\n\nAkar masalah:\n${roots}\n\nFaktor pendukung:\n${sup}\n\nHubungan sebab → dampak:\n${imp}\n\nDiskusi:\n1) ${c.questions[0]}\n   ${r.answers[0]}\n2) ${c.questions[1]}\n   ${r.answers[1]}`
}

export default function DetectiveGame({ go }: { go: (r: Route) => void }) {
  const { state, dispatch } = useGame()
  const [s, setS, clear] = useSession<Session>('detective', initial)
  const [info, setInfo] = useState<FinishInfo | null>(null)
  const [modal, setModal] = useState(false)
  const [copied, setCopied] = useState(false)
  const [concl, setConcl] = useState(state.groupConclusion)

  const role = state.profile.groupRole
  const res = (id: CaseId): CaseResult => state.cases[id] ?? blank()
  const patch = (id: CaseId, p: Partial<CaseResult>) => dispatch({ type: 'case', id, patch: p })
  const c = caseById(s.caseId)
  const r = res(s.caseId)
  const doneCount = cases.filter(x => res(x.id).status !== 'todo').length
  const everyDone = doneCount === 4

  const clues = useMemo(() => stable(c.clues, k => k.id), [c])
  const impacts = useMemo(() => stable([...c.matches.map(m => m.impact), ...c.extraImpacts], x => x), [c])
  const openCase = (id: CaseId) => { sfx('whoosh'); setS(p => ({ ...p, view: 'case', caseId: id, step: res(id).status !== 'todo' ? 'summary' : 'story' })) }

  const checkA = () => {
    const ok = c.clues.every(k => r.buckets[k.id])
    if (!ok) return
    setS(p => ({ ...p, checkedA: { ...p.checkedA, [c.id]: true } }))
    sfx(c.clues.filter(k => r.buckets[k.id] === k.kind).length >= 5 ? 'correct' : 'wrong')
  }
  const checkB = () => {
    if (!c.matches.every(m => r.matches[m.cause])) return
    setS(p => ({ ...p, checkedB: { ...p.checkedB, [c.id]: true } }))
    sfx(c.matches.filter(m => r.matches[m.cause] === m.impact).length >= 3 ? 'correct' : 'wrong')
  }
  const saveDiscussion = () => {
    const sc = scoreCase(c, r)
    patch(c.id, { status: 'done', score: sc })
    sfx('badge'); setS(p => ({ ...p, step: 'summary' }))
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(summaryText(c, r, state.profile.name)); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { window.prompt('Salin ringkasan:', summaryText(c, r, state.profile.name)) }
  }
  const finish = () => {
    dispatch({ type: 'conclusion', text: concl })
    const total = Math.round(cases.reduce((a, x) => { const q = res(x.id); return a + (q.status === 'done' ? q.score : q.status === 'shared' ? 50 : 0) }, 0) / 4)
    const fin = previewFinish(state, 'detective', total)
    dispatch({ type: 'finish', game: 'detective', score: total })
    setInfo(fin); setModal(true); setS(p => ({ ...p, finished: true, score: total }))
  }
  const again = () => {
    setModal(false); setInfo(null)
    cases.forEach(x => dispatch({ type: 'case', id: x.id, patch: blank() }))
    dispatch({ type: 'conclusion', text: '' }); setConcl(''); clear()
  }

  /* ---------------- HUB ---------------- */
  const Header = (
    <div className="text-center">
      <p className="chip bg-sun">AREA 3</p>
      <h1 className="title-pop mt-2 text-[clamp(2.2rem,7vw,4.2rem)] leading-none">ECONOMIC DETECTIVE<br />JUNGLE</h1>
    </div>
  )

  if (s.view === 'hub' || s.view === 'board') {
    const board = s.view === 'board'
    return (
      <div className="mx-auto max-w-5xl space-y-5">
        <MissionComplete open={modal} title="Economic Detective Jungle" score={s.score} info={info} onAgain={again} onMap={() => go({ name: 'map' })} onResults={() => go({ name: 'results' })} nextLabel="Lihat Hasil Akhir" />
        {Header}
        <EcoSays mood="hint" size={96} className="mx-auto max-w-2xl">
          Ada <b>4 kasus</b> kesenjangan ekonomi. Di <b>Kelompok Ahli</b> kamu mendalami kasus lalu membagikan ringkasannya. Di <b>Kelompok Asal</b> kamu mengumpulkan semua ringkasan dan menulis kesimpulan bersama.
        </EcoSays>
        <div className="mx-auto flex max-w-xl gap-2" role="tablist" aria-label="Mode kelompok">
          {([['expert', 'Kelompok Ahli', 'Selesaikan kasus'], ['home', 'Kelompok Asal', 'Susun kesimpulan']] as const).map(([k, t, d]) => (
            <button key={k} role="tab" aria-selected={role === k} onClick={() => { sfx('click'); dispatch({ type: 'profile', profile: { groupRole: k } }); setS(p => ({ ...p, view: k === 'home' ? 'board' : 'hub' })) }}
              className={`flex-1 rounded-2xl border-[3px] border-bark px-3 py-2 text-left shadow-[0_4px_0_#60432F] ${role === k ? 'bg-sun' : 'bg-white/80'}`}>
              <span className="flex items-center gap-1 font-display text-lg"><Users size={18} />{t}</span><span className="text-xs">{d}</span>
            </button>
          ))}
        </div>

        {!board ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {cases.map((x, i) => {
              const q = res(x.id)
              const started = Object.keys(q.buckets).length > 0
              return (
                <motion.button key={x.id} onClick={() => openCase(x.id)} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ y: -4 }} whileTap={{ scale: 0.98 }}
                  className="panel-wood overflow-hidden text-left" aria-label={`${x.code}: ${x.title}`}>
                  <div className="relative"><CaseArt id={x.id} className="aspect-[16/9] w-full border-b-4 border-bark" />
                    <span className="absolute left-3 top-3 chip" style={{ background: x.tone }}>{x.emoji} {x.code}</span>
                    {q.status !== 'todo' && <span className="absolute right-3 top-3 chip bg-leaf text-white"><Check size={14} strokeWidth={4} /> {q.status === 'done' ? `Selesai · ${q.score}` : 'Dibagikan'}</span>}
                  </div>
                  <div className="p-4"><p className="font-display text-xl leading-tight text-jungle">{x.title}</p><p className="text-sm">{x.subtitle}</p>
                    <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-orange px-3 py-1 text-sm font-black text-white"><Search size={14} />{q.status !== 'todo' ? 'Lihat ringkasan' : started ? 'Lanjutkan' : 'Buka kasus'}</p></div>
                </motion.button>
              )
            })}
          </div>
        ) : (
          <section className="panel-wood space-y-4 p-4 sm:p-6">
            <h2 className="font-display text-3xl text-jungle">Papan Kelompok Asal</h2>
            <p className="text-sm">Setiap anggota ahli membagikan ringkasan kasusnya. Kasus yang sudah kamu selesaikan terisi otomatis. Untuk kasus lain, tulis ringkasan dari temanmu (minimal 30 karakter).</p>
            {cases.map(x => {
              const q = res(x.id)
              return (
                <div key={x.id} className="rounded-2xl border-[3px] border-bark bg-white/80 p-3">
                  <p className="flex flex-wrap items-center gap-2 font-display text-xl"><span>{x.emoji}</span>{x.code} · {x.title}
                    <span className={`chip !text-xs ${q.status !== 'todo' ? '!bg-leaf text-white' : ''}`}>{q.status === 'done' ? 'Dikerjakan sendiri' : q.status === 'shared' ? 'Dari teman' : 'Belum ada'}</span></p>
                  {q.status === 'done' ? (
                    <ul className="mt-1 list-disc pl-5 text-sm">{x.keyPoints.map(k => <li key={k}>{k}</li>)}</ul>
                  ) : (
                    <textarea className="field mt-2" rows={2} value={q.sharedNote ?? ''} placeholder="Ringkasan dari teman ahli: penyebab utama, dampak, dan idenya…"
                      onChange={e => patch(x.id, { sharedNote: e.target.value, status: e.target.value.trim().length >= 30 ? 'shared' : 'todo', score: 0 })} />
                  )}
                </div>
              )
            })}
            <div>
              <label className="font-display text-xl text-jungle" htmlFor="concl">Kesimpulan Kelompok</label>
              <textarea id="concl" className="field mt-1" rows={4} value={concl} onChange={e => setConcl(e.target.value)} onBlur={() => dispatch({ type: 'conclusion', text: concl })} placeholder="Apa penyebab utama kesenjangan ekonomi menurut kelompokmu, dan apa solusinya? (minimal 30 karakter)" />
            </div>
            <div className="flex flex-wrap items-center gap-x-3">
              <Btn tone="green" disabled={!everyDone || concl.trim().length < 30} onClick={finish}><Check size={20} strokeWidth={4} /> {state.completed.detective ? 'Simpan Ulang Hasil' : 'Selesaikan Misi'}</Btn>
              <span className="text-sm font-black text-orange-deep">{!everyDone ? `Lengkapi 4 kasus (${doneCount}/4).` : concl.trim().length < 30 ? 'Tulis kesimpulan kelompok.' : ''}</span>
            </div>
          </section>
        )}
        <div className="flex flex-wrap items-center justify-center gap-x-3">
          <Btn tone="wood" size="sm" onClick={() => go({ name: 'map' })}>← Peta</Btn>
          {!board && <Btn tone="sky" size="sm" onClick={() => { dispatch({ type: 'profile', profile: { groupRole: 'home' } }); setS(p => ({ ...p, view: 'board' })) }}>Ke Papan Kelompok Asal</Btn>}
          {state.completed.pdb && state.completed.cookie && state.completed.detective && <Btn tone="sun" size="sm" onClick={() => go({ name: 'results' })}>Hasil Akhir</Btn>}
        </div>
      </div>
    )
  }

  /* ---------------- CASE ---------------- */
  const steps: [Step, string][] = [['story', 'Cerita'], ['causes', 'Penyebab'], ['match', 'Dampak'], ['discuss', 'Diskusi'], ['summary', 'Ringkasan']]
  const sIdx = steps.findIndex(x => x[0] === s.step)
  const checkedA = !!s.checkedA[c.id], checkedB = !!s.checkedB[c.id]
  const allA = c.clues.every(k => r.buckets[k.id])
  const allB = c.matches.every(m => r.matches[m.cause])
  const discussOk = r.answers.every(a => a.trim().length >= 20)
  const goStep = (st: Step) => setS(p => ({ ...p, step: st }))

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className="glass flex flex-wrap items-center gap-2 px-3 py-2">
        <Btn tone="wood" size="sm" onClick={() => setS(p => ({ ...p, view: role === 'home' ? 'board' : 'hub' }))}>← Kasus</Btn>
        <span className="chip" style={{ background: c.tone }}>{c.emoji} {c.code}</span>
        <ol className="ml-auto flex flex-wrap gap-1 text-xs font-black">{steps.map(([k, t], i) => <li key={k} className={`rounded-full border-2 border-bark px-2 py-0.5 ${i === sIdx ? 'bg-sun' : i < sIdx ? 'bg-leaf text-white' : 'bg-white/70'}`}>{i + 1}. {t}</li>)}</ol>
      </div>

      <motion.section key={s.step} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="panel-wood overflow-hidden">
        {s.step === 'story' && (
          <>
            <CaseArt id={c.id} className="aspect-[16/8] w-full border-b-4 border-bark" />
            <div className="space-y-3 p-5 sm:p-7">
              <h2 className="font-display text-3xl leading-tight text-jungle">{c.title}</h2>
              <p className="text-sm font-black text-orange-deep">{c.subtitle}</p>
              {c.story.map((p, i) => <p key={i} className="text-base">{p}</p>)}
              <div className="rounded-2xl border-[3px] border-bark bg-white/80 p-3"><p className="font-display text-lg text-jungle">🔎 Informasi kasus</p><ul className="mt-1 list-disc space-y-1 pl-5 text-sm">{c.facts.map(f => <li key={f}>{f}</li>)}</ul></div>
              <Btn tone="green" onClick={() => goStep('causes')}>Mulai Analisis <ArrowRight size={20} /></Btn>
            </div>
          </>
        )}

        {s.step === 'causes' && (
          <div className="space-y-3 p-5 sm:p-7">
            <h2 className="font-display text-2xl text-jungle">Tantangan 1 · Susun faktor penyebab</h2>
            <p className="text-sm">Baca setiap petunjuk lalu kelompokkan: <b>Akar masalah</b>, <b>Faktor pendukung</b>, atau <b>Bukan penyebab</b> (pengecoh).</p>
            <ul className="space-y-3">
              {clues.map(k => {
                const pick = r.buckets[k.id]
                const right = pick === k.kind
                return (
                  <li key={k.id} className={`rounded-2xl border-[3px] p-3 ${checkedA ? (right ? 'border-leaf-deep bg-[#e6f7d6]' : 'border-[#c4452a] bg-[#ffe6df]') : 'border-bark bg-white/80'}`}>
                    <p className="text-sm font-black">{k.text}</p>
                    <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={k.text}>
                      {(Object.keys(KIND_LABEL) as ClueKind[]).map(kind => (
                        <button key={kind} role="radio" aria-checked={pick === kind} disabled={checkedA} onClick={() => { sfx('click'); patch(c.id, { buckets: { ...r.buckets, [k.id]: kind } }) }}
                          className="chip !text-xs" style={{ background: pick === kind ? KIND_STYLE[kind] : '#fff', boxShadow: pick === kind ? '0 3px 0 #60432F' : undefined, transform: pick === kind ? 'translateY(-2px)' : undefined }}>{pick === kind && '✔ '}{KIND_LABEL[kind]}</button>
                      ))}
                    </div>
                    {checkedA && <p className="mt-2 text-xs">{right ? <Check size={14} className="mr-1 inline text-leaf-deep" strokeWidth={4} /> : <X size={14} className="mr-1 inline text-[#c4452a]" strokeWidth={4} />}{right ? '' : <b>Seharusnya: {KIND_LABEL[k.kind]}. </b>}{k.why}</p>}
                  </li>
                )
              })}
            </ul>
            <div className="flex flex-wrap items-center gap-x-3">
              {!checkedA ? <Btn tone="sun" disabled={!allA} onClick={checkA}>Periksa Jawaban</Btn> : <>
                <span className="chip bg-sun">{c.clues.filter(k => r.buckets[k.id] === k.kind).length}/{c.clues.length} tepat</span>
                <Btn tone="green" onClick={() => goStep('match')}>Lanjut: Cocokkan Dampak <ArrowRight size={20} /></Btn></>}
            </div>
          </div>
        )}

        {s.step === 'match' && (
          <div className="space-y-3 p-5 sm:p-7">
            <h2 className="font-display text-2xl text-jungle">Tantangan 2 · Cocokkan faktor dengan dampak</h2>
            <p className="text-sm">Pilih dampak yang paling sesuai untuk setiap faktor. Ada satu dampak pengecoh.</p>
            <ul className="space-y-3">
              {c.matches.map(m => {
                const pick = r.matches[m.cause]; const right = pick === m.impact
                return (
                  <li key={m.cause} className={`rounded-2xl border-[3px] p-3 ${checkedB ? (right ? 'border-leaf-deep bg-[#e6f7d6]' : 'border-[#c4452a] bg-[#ffe6df]') : 'border-bark bg-white/80'}`}>
                    <label className="block text-sm font-black">🔗 {m.cause}
                      <select className="field mt-1" disabled={checkedB} value={pick ?? ''} onChange={e => { sfx('click'); patch(c.id, { matches: { ...r.matches, [m.cause]: e.target.value } }) }}>
                        <option value="">— pilih dampak —</option>
                        {impacts.map(im => <option key={im} value={im}>{im}</option>)}
                      </select></label>
                    {checkedB && !right && <p className="mt-1 text-xs"><b>Dampak yang tepat:</b> {m.impact}</p>}
                  </li>
                )
              })}
            </ul>
            <div className="flex flex-wrap items-center gap-x-3">
              {!checkedB ? <Btn tone="sun" disabled={!allB} onClick={checkB}>Periksa Jawaban</Btn> : <>
                <span className="chip bg-sun">{c.matches.filter(m => r.matches[m.cause] === m.impact).length}/{c.matches.length} tepat</span>
                <Btn tone="green" onClick={() => goStep('discuss')}>Lanjut: Diskusi <ArrowRight size={20} /></Btn></>}
            </div>
          </div>
        )}

        {s.step === 'discuss' && (
          <div className="space-y-4 p-5 sm:p-7">
            <h2 className="font-display text-2xl text-jungle">Pertanyaan Diskusi & Kesimpulan</h2>
            {c.questions.map((q, i) => (
              <label key={q} className="block text-sm font-black">{i + 1}. {q}
                <textarea className="field mt-1" rows={3} value={r.answers[i]} onChange={e => { const a: [string, string] = [...r.answers] as [string, string]; a[i] = e.target.value; patch(c.id, { answers: a }) }} placeholder="Tulis hasil diskusimu (minimal 20 karakter)…" /></label>
            ))}
            <div className="flex flex-wrap items-center gap-x-3">
              <Btn tone="green" disabled={!discussOk} onClick={saveDiscussion}><Check size={20} strokeWidth={4} /> Simpan Hasil Diskusi</Btn>
              {!discussOk && <span className="text-sm font-black text-orange-deep">Isi kedua jawaban (min. 20 karakter).</span>}
            </div>
          </div>
        )}

        {s.step === 'summary' && (
          <div className="space-y-3 p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2"><WoodBanner><span className="text-lg">Ringkasan Kasus</span></WoodBanner>{r.status === 'done' && <span className="chip bg-sun">Skor kasus: {r.score}</span>}</div>
            <h2 className="font-display text-2xl text-jungle">{c.code} · {c.title}</h2>
            {r.status === 'todo' ? <p className="text-sm">Kasus ini belum diselesaikan. <button className="underline" onClick={() => goStep('story')}>Mulai dari cerita</button></p> : (
              <>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-2xl border-[3px] border-bark bg-white/80 p-3"><p className="font-display text-lg">🌱 Akar & faktor pendukung</p><ul className="list-disc pl-5 text-sm">{c.clues.filter(k => k.kind !== 'pengecoh').map(k => <li key={k.id}>{k.text}</li>)}</ul></div>
                  <div className="rounded-2xl border-[3px] border-bark bg-white/80 p-3"><p className="font-display text-lg">➡️ Sebab → dampak</p><ul className="list-disc pl-5 text-sm">{c.matches.map(m => <li key={m.cause}><b>{m.cause}</b> → {m.impact}</li>)}</ul></div>
                </div>
                <div className="rounded-2xl border-[3px] border-bark bg-[#fff0b8] p-3 text-sm"><p className="font-display text-lg">💬 Hasil diskusimu</p>{c.questions.map((q, i) => <p key={q} className="mt-1"><b>{q}</b><br />{r.answers[i] || '—'}</p>)}</div>
                <p className="text-xs">Bagikan ringkasan ini ke anggota Kelompok Asal-mu (salin lalu kirim/tempel, atau tunjukkan layar ini).</p>
              </>
            )}
            <div className="flex flex-wrap items-center gap-x-3">
              {r.status !== 'todo' && <Btn tone="sky" onClick={copy}><ClipboardCopy size={18} /> {copied ? 'Tersalin!' : 'Salin Ringkasan'}</Btn>}
              <Btn tone="green" onClick={() => setS(p => ({ ...p, view: 'hub' }))}>Kasus lain</Btn>
              <Btn tone="sun" onClick={() => { dispatch({ type: 'profile', profile: { groupRole: 'home' } }); setS(p => ({ ...p, view: 'board' })) }}>Ke Kelompok Asal</Btn>
            </div>
          </div>
        )}
      </motion.section>
    </div>
  )
}
