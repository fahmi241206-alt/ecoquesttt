import { useEffect, useState } from 'react'
import { Cloud, CloudOff, LogOut, UserRound, KeyRound, Mail } from 'lucide-react'
import { Btn, Modal } from './ui'
import Eco from '../art/Eco'
import { friendlyAuthError, useGame } from '../store/GameProvider'

type Tab = 'guest' | 'signin' | 'signup'

export default function ProfileModal({ open, onClose, onDone }: { open: boolean; onClose: () => void; onDone?: () => void }) {
  const { state, dispatch, auth } = useGame()
  const [tab, setTab] = useState<Tab>('guest')
  const [name, setName] = useState('')
  const [group, setGroup] = useState('')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (open) { setName(state.profile.name); setGroup(state.profile.group); setErr(''); setTab('guest') }
  }, [open, state.profile.name, state.profile.group])

  const signedIn = !!auth.user
  const save = (e?: React.FormEvent) => {
    e?.preventDefault()
    const n = name.trim()
    if (n.length < 2) { setErr('Tulis nama (minimal 2 huruf) dulu ya.'); return }
    dispatch({ type: 'profile', profile: { name: n, group: group.trim() }, onboarded: true })
    onClose(); onDone?.()
  }
  const submitAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setErr('')
    if (tab === 'signup' && name.trim().length < 2) { setErr('Tulis nama (minimal 2 huruf) dulu ya.'); return }
    setBusy(true)
    try {
      if (tab === 'signup') { await auth.signUp(name.trim(), email.trim(), pw); dispatch({ type: 'profile', profile: { group: group.trim() }, onboarded: true }) }
      else await auth.signIn(email.trim(), pw)
      onClose(); onDone?.()
    } catch (x) { setErr(friendlyAuthError(x)) } finally { setBusy(false) }
  }

  const tabBtn = (t: Tab, label: string) => (
    <button type="button" onClick={() => { setTab(t); setErr('') }} className={`flex-1 rounded-xl border-[3px] border-bark px-2 py-2 text-sm font-black ${tab === t ? 'bg-sun shadow-[0_3px_0_#60432F]' : 'bg-white/70'}`} aria-pressed={tab === t}>{label}</button>
  )

  return (
    <Modal open={open} onClose={onClose} title="Profil petualang">
      <div className="flex items-center gap-3">
        <Eco mood="happy" className="h-24 w-[72px] shrink-0" />
        <div>
          <h2 className="font-display text-2xl leading-tight text-jungle">{signedIn ? 'Profil Petualang' : 'Siapa namamu, Petualang?'}</h2>
          <p className="text-sm">{signedIn ? 'Progresmu tersimpan otomatis di akun.' : 'Isi nama agar hasilmu tercatat. Tanpa akun pun bisa!'}</p>
        </div>
      </div>

      {signedIn ? (
        <form onSubmit={save} className="mt-4 space-y-3">
          <p className="chip"><Cloud size={14} /> {auth.user?.email}</p>
          <label className="block text-sm font-black">Nama<input className="field mt-1" value={name} onChange={e => setName(e.target.value)} maxLength={30} /></label>
          <label className="block text-sm font-black">Nama kelompok (opsional)<input className="field mt-1" value={group} onChange={e => setGroup(e.target.value)} maxLength={30} placeholder="mis. Kelompok Elang" /></label>
          {err && <p role="alert" className="text-sm font-black text-red-700">{err}</p>}
          <div className="flex flex-wrap gap-2 pt-1">
            <Btn type="submit" tone="green" size="sm">Simpan</Btn>
            <Btn type="button" tone="wood" size="sm" onClick={async () => { await auth.signOut(); onClose() }}><LogOut size={16} /> Keluar</Btn>
          </div>
        </form>
      ) : (
        <>
          <div className="mt-4 flex gap-2" role="tablist">{tabBtn('guest', '🎒 Main sebagai Tamu')}{tabBtn('signin', 'Masuk')}{tabBtn('signup', 'Daftar')}</div>
          {tab === 'guest' ? (
            <form onSubmit={save} className="mt-4 space-y-3">
              <label className="block text-sm font-black">Nama<input className="field mt-1" value={name} onChange={e => setName(e.target.value)} maxLength={30} placeholder="Nama siswa" autoFocus /></label>
              <label className="block text-sm font-black">Nama kelompok (opsional)<input className="field mt-1" value={group} onChange={e => setGroup(e.target.value)} maxLength={30} placeholder="mis. Kelompok Elang" /></label>
              <p className="flex items-start gap-2 rounded-xl bg-white/70 p-2 text-xs"><CloudOff size={16} className="mt-0.5 shrink-0" /> Mode tamu menyimpan progres di perangkat ini (browser). Buat akun agar progres bisa dibuka di perangkat lain.</p>
              {err && <p role="alert" className="text-sm font-black text-red-700">{err}</p>}
              <Btn type="submit" tone="green"><UserRound size={18} /> Mulai Petualangan</Btn>
            </form>
          ) : !auth.enabled ? (
            <div className="mt-4 rounded-2xl border-[3px] border-dashed border-bark bg-white/70 p-4 text-sm">
              <p className="font-black">Login belum diaktifkan di versi ini.</p>
              <p className="mt-1">Admin perlu mengisi konfigurasi Firebase (lihat README). Sementara itu kamu tetap bisa bermain sebagai tamu.</p>
              <Btn tone="sun" size="sm" className="mt-3" onClick={() => setTab('guest')}>Main sebagai Tamu</Btn>
            </div>
          ) : (
            <form onSubmit={submitAuth} className="mt-4 space-y-3">
              {tab === 'signup' && <>
                <label className="block text-sm font-black">Nama<input className="field mt-1" value={name} onChange={e => setName(e.target.value)} maxLength={30} /></label>
                <label className="block text-sm font-black">Nama kelompok (opsional)<input className="field mt-1" value={group} onChange={e => setGroup(e.target.value)} maxLength={30} /></label>
              </>}
              <label className="block text-sm font-black"><span className="flex items-center gap-1"><Mail size={14} /> Email</span><input type="email" required className="field mt-1" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" /></label>
              <label className="block text-sm font-black"><span className="flex items-center gap-1"><KeyRound size={14} /> Kata sandi</span><input type="password" required minLength={6} className="field mt-1" value={pw} onChange={e => setPw(e.target.value)} autoComplete={tab === 'signup' ? 'new-password' : 'current-password'} /></label>
              {err && <p role="alert" className="text-sm font-black text-red-700">{err}</p>}
              <Btn type="submit" tone="green" disabled={busy}>{busy ? 'Tunggu…' : tab === 'signup' ? 'Buat Akun' : 'Masuk'}</Btn>
            </form>
          )}
        </>
      )}
    </Modal>
  )
}
