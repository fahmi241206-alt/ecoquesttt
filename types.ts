import type { CaseId, ClueKind } from '../data/cases'

export type GameId = 'pdb' | 'cookie' | 'detective'
export const GAME_IDS: GameId[] = ['pdb', 'cookie', 'detective']

export interface CaseResult {
  status: 'todo' | 'done' | 'shared'
  score: number
  buckets: Record<string, ClueKind | null>
  matches: Record<string, string>
  answers: [string, string]
  sharedNote?: string
  updatedAt?: string
}

export interface Profile {
  name: string
  group: string
  groupRole: 'expert' | 'home'
}

export interface ReflectionAnswers { learned: string; surprising: string; action: string }

export interface AppState {
  v: 1
  profile: Profile
  onboarded: boolean
  exp: number
  coins: number
  scores: Partial<Record<GameId, { best: number; last: number; attempts: number }>>
  completed: Partial<Record<GameId, string>>
  badges: Record<string, string>
  cases: Partial<Record<CaseId, CaseResult>>
  groupConclusion: string
  reflection: ReflectionAnswers
  sessions: Record<string, unknown>
  settings: { sound: boolean; openAll: boolean }
  updatedAt: string
}

export const emptyState = (): AppState => ({
  v: 1,
  profile: { name: '', group: '', groupRole: 'expert' },
  onboarded: false,
  exp: 0,
  coins: 0,
  scores: {},
  completed: {},
  badges: {},
  cases: {},
  groupConclusion: '',
  reflection: { learned: '', surprising: '', action: '' },
  sessions: {},
  settings: { sound: true, openAll: false },
  updatedAt: new Date(0).toISOString(),
})

export interface BadgeDef { id: string; name: string; desc: string; emoji: string; color: string }

export const BADGES: BadgeDef[] = [
  { id: 'pdb_explorer', name: 'PDB Explorer', desc: 'Menyelesaikan misi Masuk PDB atau Tidak?', emoji: '🧭', color: '#79B85A' },
  { id: 'distribution_master', name: 'Distribution Master', desc: 'Menyelesaikan Simulasi Bagi Kue.', emoji: '🍪', color: '#F28C45' },
  { id: 'economic_detective', name: 'Economic Detective', desc: 'Menyelesaikan kasus di Detective Jungle.', emoji: '🔍', color: '#78C9E8' },
  { id: 'economy_hero', name: 'Economy Hero', desc: 'Menyelesaikan ketiga misi ECOQUEST.', emoji: '🏆', color: '#FFD45A' },
  { id: 'perfect_portal', name: 'Perfect Portal', desc: 'Skor 100 di misi PDB.', emoji: '🌀', color: '#B78CF2' },
  { id: 'sharp_mind', name: 'Sharp Mind', desc: 'Skor 90+ di Simulasi Bagi Kue.', emoji: '🧠', color: '#F2708C' },
]

export const LEVEL_EXP = 100
export const LEVEL_TITLES = ['Penjelajah Baru', 'Pencari Jejak', 'Detektif Muda', 'Penjaga Ekonomi', 'Economy Hero']
export const levelOf = (exp: number) => Math.floor(exp / LEVEL_EXP) + 1
export const levelTitle = (lv: number) => LEVEL_TITLES[Math.min(lv, LEVEL_TITLES.length) - 1]
