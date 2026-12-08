import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import type { ReactNode, Dispatch } from 'react'
import {
  onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signOut as fbSignOut, updateProfile,
} from 'firebase/auth'
import type { User } from 'firebase/auth'
import { doc, getDoc, setDoc, writeBatch } from 'firebase/firestore'
import { auth, db, firebaseEnabled } from '../lib/firebase'
import { setSoundEnabled } from '../lib/sound'
import { emptyState, GAME_IDS, levelOf } from './types'
import type { AppState } from './types'
import { mergeStates, reducer } from './reducer'
import type { Action } from './reducer'

const LS_PREFIX = 'ecoquest:v1:'

function readLocal(key: string): AppState | null {
  try {
    const raw = localStorage.getItem(LS_PREFIX + key)
    if (!raw) return null
    const parsed = JSON.parse(raw) as AppState
    if (parsed?.v !== 1) return null
    return { ...emptyState(), ...parsed }
  } catch { return null }
}
function writeLocal(key: string, s: AppState) {
  try { localStorage.setItem(LS_PREFIX + key, JSON.stringify(s)) } catch { /* penyimpanan penuh / diblokir */ }
}

export type SyncStatus = 'local' | 'idle' | 'saving' | 'saved' | 'error'

interface AuthApi {
  enabled: boolean
  user: User | null
  ready: boolean
  status: SyncStatus
  signUp: (name: string, email: string, password: string) => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

interface Ctx { state: AppState; dispatch: Dispatch<Action>; auth: AuthApi }
const GameCtx = createContext<Ctx | null>(null)

export function useGame() {
  const c = useContext(GameCtx)
  if (!c) throw new Error('useGame harus di dalam GameProvider')
  return c
}

export function friendlyAuthError(e: unknown): string {
  const code = (e as { code?: string })?.code ?? ''
  if (code.includes('invalid-email')) return 'Format email belum benar.'
  if (code.includes('weak-password')) return 'Kata sandi minimal 6 karakter.'
  if (code.includes('email-already-in-use')) return 'Email ini sudah terdaftar. Coba masuk.'
  if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found')) return 'Email atau kata sandi salah.'
  if (code.includes('network')) return 'Tidak ada koneksi internet.'
  if (code.includes('too-many')) return 'Terlalu banyak percobaan. Tunggu sebentar.'
  return 'Terjadi kendala. Coba lagi.'
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, null, () => readLocal('guest') ?? emptyState())
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(!firebaseEnabled)
  const [status, setStatus] = useState<SyncStatus>('local')
  const uidRef = useRef<string | null>(null)
  const syncedRef = useRef(false)
  const stateRef = useRef(state)
  stateRef.current = state

  // Auth listener
  useEffect(() => {
    if (!auth) return
    return onAuthStateChanged(auth, async u => {
      setUser(u)
      if (!u) {
        const hadUser = uidRef.current !== null
        uidRef.current = null
        syncedRef.current = false
        setStatus('local')
        if (hadUser) dispatch({ type: 'load', state: readLocal('guest') ?? emptyState() })
        setReady(true)
        return
      }
      uidRef.current = u.uid
      setStatus('saving')
      try {
        const snap = await getDoc(doc(db!, 'game_progress', u.uid))
        const local = stateRef.current
        let merged = local
        if (snap.exists()) {
          const cloud = JSON.parse(snap.data().snapshot as string) as AppState
          merged = mergeStates(local, { ...emptyState(), ...cloud })
        }
        if (!merged.profile.name && u.displayName) merged = { ...merged, profile: { ...merged.profile, name: u.displayName }, onboarded: true }
        dispatch({ type: 'load', state: merged })
        syncedRef.current = true
        setStatus('saved')
      } catch {
        syncedRef.current = false
        setStatus('error')
      }
      setReady(true)
    })
  }, [])

  // Simpan lokal & suara
  useEffect(() => {
    writeLocal(uidRef.current ?? 'guest', state)
    // snapshot tamu tetap utuh saat login: simpan juga ke key akun
    setSoundEnabled(state.settings.sound)
  }, [state])

  // Sinkronisasi cloud (debounce)
  useEffect(() => {
    if (!db || !uidRef.current || !syncedRef.current) return
    const uid = uidRef.current
    setStatus('saving')
    const t = window.setTimeout(async () => {
      try {
        const s = stateRef.current
        const b = writeBatch(db!)
        const ts = new Date().toISOString()
        b.set(doc(db!, 'users', uid), {
          uid, displayName: s.profile.name, group: s.profile.group, groupRole: s.profile.groupRole,
          exp: s.exp, coins: s.coins, level: levelOf(s.exp), updatedAt: ts,
        }, { merge: true })
        b.set(doc(db!, 'game_progress', uid), { uid, snapshot: JSON.stringify(s), updatedAt: ts })
        for (const g of GAME_IDS) {
          const sc = s.scores[g]
          if (sc) b.set(doc(db!, 'game_scores', `${uid}_${g}`), { uid, gameId: g, ...sc, updatedAt: ts })
          if (s.completed[g]) b.set(doc(db!, 'mission_completion', `${uid}_${g}`), { uid, gameId: g, completedAt: s.completed[g] })
        }
        for (const [id, at] of Object.entries(s.badges)) b.set(doc(db!, 'achievements', `${uid}_${id}`), { uid, badgeId: id, earnedAt: at })
        for (const [id, c] of Object.entries(s.cases)) {
          if (!c) continue
          b.set(doc(db!, 'group_results', `${uid}_${id}`), {
            uid, caseId: id, groupName: s.profile.group, groupRole: s.profile.groupRole,
            status: c.status, score: c.score, answers: c.answers, sharedNote: c.sharedNote ?? '',
            conclusion: s.groupConclusion, updatedAt: c.updatedAt ?? ts,
          })
        }
        await b.commit()
        setStatus('saved')
      } catch { setStatus('error') }
    }, 1200)
    return () => window.clearTimeout(t)
  }, [state])

  const signUp = useCallback(async (name: string, email: string, password: string) => {
    if (!auth) throw new Error('Firebase belum dikonfigurasi')
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(cred.user, { displayName: name })
    dispatch({ type: 'profile', profile: { name }, onboarded: true })
    if (db) await setDoc(doc(db, 'users', cred.user.uid), { uid: cred.user.uid, displayName: name, createdAt: new Date().toISOString() }, { merge: true })
  }, [])
  const signIn = useCallback(async (email: string, password: string) => {
    if (!auth) throw new Error('Firebase belum dikonfigurasi')
    await signInWithEmailAndPassword(auth, email, password)
  }, [])
  const signOut = useCallback(async () => { if (auth) await fbSignOut(auth) }, [])

  const value = useMemo<Ctx>(() => ({
    state, dispatch,
    auth: { enabled: firebaseEnabled, user, ready, status, signUp, signIn, signOut },
  }), [state, user, ready, status, signUp, signIn, signOut])

  return <GameCtx.Provider value={value}>{children}</GameCtx.Provider>
}

/** Menyimpan state sesi sebuah game ke progres sehingga bisa dilanjutkan setelah pindah halaman / refresh. */
export function useSession<T>(key: string, initial: () => T): [T, (v: T | ((p: T) => T)) => void, () => void] {
  const { state, dispatch } = useGame()
  const stored = state.sessions[key] as T | undefined
  const [local, setLocal] = useState<T>(() => stored ?? initial())
  const localRef = useRef(local)
  localRef.current = local
  const set = useCallback((v: T | ((p: T) => T)) => {
    const nv = typeof v === 'function' ? (v as (p: T) => T)(localRef.current) : v
    localRef.current = nv
    setLocal(nv)
    dispatch({ type: 'session', key, value: nv })
  }, [dispatch, key])
  const clear = useCallback(() => {
    const nv = initial()
    localRef.current = nv
    setLocal(nv)
    dispatch({ type: 'session', key, value: null })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, key])
  return [local, set, clear]
}
