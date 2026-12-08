import { emptyState, GAME_IDS } from './types'
import type { AppState, GameId, CaseResult, Profile, ReflectionAnswers } from './types'
import type { CaseId } from '../data/cases'

export type Action =
  | { type: 'load'; state: AppState }
  | { type: 'profile'; profile: Partial<Profile>; onboarded?: boolean }
  | { type: 'finish'; game: GameId; score: number }
  | { type: 'session'; key: string; value: unknown }
  | { type: 'case'; id: CaseId; patch: Partial<CaseResult> }
  | { type: 'conclusion'; text: string }
  | { type: 'reflection'; patch: Partial<ReflectionAnswers> }
  | { type: 'settings'; patch: Partial<AppState['settings']> }
  | { type: 'reset' }

export interface FinishInfo { firstTime: boolean; gainedExp: number; gainedCoins: number; newBadges: string[] }

export const FIRST_CLEAR_EXP = 50
export const FIRST_CLEAR_COINS = 20

const now = () => new Date().toISOString()

export function awardBadges(s: AppState): AppState {
  const b = { ...s.badges }
  const give = (id: string, cond: boolean) => { if (cond && !b[id]) b[id] = now() }
  give('pdb_explorer', !!s.completed.pdb)
  give('distribution_master', !!s.completed.cookie)
  give('economic_detective', !!s.completed.detective)
  give('economy_hero', GAME_IDS.every(g => !!s.completed[g]))
  give('perfect_portal', (s.scores.pdb?.best ?? 0) >= 100)
  give('sharp_mind', (s.scores.cookie?.best ?? 0) >= 90)
  return { ...s, badges: b }
}

/** Menghitung hasil penyelesaian tanpa efek samping, dipakai reducer dan UI untuk menampilkan ganjaran. */
export function previewFinish(s: AppState, game: GameId, score: number): FinishInfo {
  const prev = s.scores[game]
  const firstTime = !s.completed[game]
  const delta = Math.max(0, score - (prev?.best ?? 0))
  const gainedExp = delta + (firstTime ? FIRST_CLEAR_EXP : 0)
  const gainedCoins = Math.round(delta / 4) + (firstTime ? FIRST_CLEAR_COINS : 0)
  const after = applyFinish(s, game, score)
  const newBadges = Object.keys(after.badges).filter(k => !s.badges[k])
  return { firstTime, gainedExp, gainedCoins, newBadges }
}

function applyFinish(s: AppState, game: GameId, score: number): AppState {
  const prev = s.scores[game]
  const firstTime = !s.completed[game]
  const delta = Math.max(0, score - (prev?.best ?? 0))
  const next: AppState = {
    ...s,
    exp: s.exp + delta + (firstTime ? FIRST_CLEAR_EXP : 0),
    coins: s.coins + Math.round(delta / 4) + (firstTime ? FIRST_CLEAR_COINS : 0),
    scores: { ...s.scores, [game]: { best: Math.max(prev?.best ?? 0, score), last: score, attempts: (prev?.attempts ?? 0) + 1 } },
    completed: { ...s.completed, [game]: s.completed[game] ?? now() },
  }
  return awardBadges(next)
}

export function reducer(s: AppState, a: Action): AppState {
  let next: AppState
  switch (a.type) {
    case 'load': return a.state
    case 'reset': return { ...emptyState(), settings: s.settings, updatedAt: now() }
    case 'profile':
      next = { ...s, profile: { ...s.profile, ...a.profile }, onboarded: a.onboarded ?? s.onboarded }
      break
    case 'finish': next = applyFinish(s, a.game, a.score); break
    case 'session': next = { ...s, sessions: { ...s.sessions, [a.key]: a.value } }; break
    case 'case': {
      const base: CaseResult = s.cases[a.id] ?? { status: 'todo', score: 0, buckets: {}, matches: {}, answers: ['', ''] }
      next = { ...s, cases: { ...s.cases, [a.id]: { ...base, ...a.patch, updatedAt: now() } } }
      break
    }
    case 'conclusion': next = { ...s, groupConclusion: a.text }; break
    case 'reflection': next = { ...s, reflection: { ...s.reflection, ...a.patch } }; break
    case 'settings': next = { ...s, settings: { ...s.settings, ...a.patch } }; break
    default: return s
  }
  return { ...next, updatedAt: now() }
}

/** Menggabungkan dua progres (mis. data tamu + data akun) tanpa menghilangkan pencapaian. */
export function mergeStates(a: AppState, b: AppState): AppState {
  const out = emptyState()
  out.profile = { ...b.profile, ...(a.profile.name ? a.profile : {}) }
  out.onboarded = a.onboarded || b.onboarded
  out.exp = Math.max(a.exp, b.exp)
  out.coins = Math.max(a.coins, b.coins)
  for (const g of GAME_IDS) {
    const sa = a.scores[g], sb = b.scores[g]
    if (sa || sb) out.scores[g] = (sa?.best ?? 0) >= (sb?.best ?? 0) ? sa ?? sb : sb ?? sa
    const ca = a.completed[g], cb = b.completed[g]
    if (ca || cb) out.completed[g] = ca && cb ? (ca < cb ? ca : cb) : ca ?? cb
  }
  out.badges = { ...b.badges, ...a.badges }
  const ids = new Set([...Object.keys(a.cases), ...Object.keys(b.cases)]) as Set<CaseId>
  ids.forEach(id => {
    const x = a.cases[id], y = b.cases[id]
    out.cases[id] = !x ? y : !y ? x : (x.score > y.score || (x.score === y.score && (x.updatedAt ?? '') >= (y.updatedAt ?? ''))) ? x : y
  })
  out.groupConclusion = a.groupConclusion || b.groupConclusion
  out.reflection = { ...b.reflection, ...Object.fromEntries(Object.entries(a.reflection).filter(([, v]) => v)) } as ReflectionAnswers
  out.sessions = { ...b.sessions, ...a.sessions }
  out.settings = a.settings
  out.updatedAt = a.updatedAt > b.updatedAt ? a.updatedAt : b.updatedAt
  return awardBadges(out)
}
