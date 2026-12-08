import type { AppState, GameId } from '../store/types'

export interface Mission {
  id: GameId
  area: string
  no: number
  title: string
  tagline: string
  desc: string
  goals: string[]
  minutes: string
  color: string
}

export const missions: Mission[] = [
  {
    id: 'pdb', no: 1, area: 'PDB Treasure Valley', title: 'Masuk PDB atau Tidak?', tagline: 'Pilah transaksi, temukan harta PDB!',
    desc: 'Kamu adalah detektif ekonomi. Kartu transaksi muncul satu per satu — arahkan ke Portal Masuk PDB atau Portal Tidak Masuk PDB berdasarkan konsep produksi barang dan jasa akhir di wilayah domestik.',
    goals: ['Menjelaskan konsep PDB sebagai nilai barang/jasa akhir yang diproduksi di dalam wilayah suatu negara.', 'Membedakan produksi baru dengan transfer, transaksi aset keuangan, dan barang bekas.', 'Menjelaskan barang antara dan mengapa nilainya tidak dihitung dua kali.'],
    minutes: '8–12 menit', color: '#FFD45A',
  },
  {
    id: 'cookie', no: 2, area: 'Cookie Distribution Village', title: 'Simulasi Bagi Kue', tagline: '20 token, 5 penduduk, 3 cara membagi.',
    desc: 'Bagikan 20 token kepada lima penduduk desa dengan tiga skenario berbeda. Amati grafik, hitung ketimpangannya, lalu jawab pertanyaan refleksi tentang kesenjangan ekonomi.',
    goals: ['Mendeskripsikan distribusi pendapatan/kekayaan yang merata dan timpang.', 'Membandingkan tingkat ketimpangan antar skenario menggunakan data dan grafik.', 'Menghubungkan simulasi dengan kesenjangan ekonomi di kehidupan nyata.'],
    minutes: '10–15 menit', color: '#F28C45',
  },
  {
    id: 'detective', no: 3, area: 'Economic Detective Jungle', title: 'Jigsaw Economic Detective', tagline: 'Pecahkan 4 kasus penyebab kesenjangan.',
    desc: 'Pilih kartu kasus, baca ceritanya, susun faktor penyebab, cocokkan dengan dampaknya, lalu catat hasil diskusi. Bagikan temuanmu ke kelompok asal untuk menyusun kesimpulan bersama.',
    goals: ['Menganalisis penyebab kesenjangan: pendidikan/SDM, infrastruktur dan wilayah, modal dan lapangan kerja, kebijakan dan struktur pasar.', 'Menghubungkan faktor penyebab dengan dampaknya.', 'Berkolaborasi dan menyimpulkan hasil diskusi kelompok.'],
    minutes: '20–30 menit', color: '#79B85A',
  },
]

export type MissionStatus = 'locked' | 'available' | 'completed'

export function missionStatus(s: AppState, id: GameId): MissionStatus {
  if (s.completed[id]) return 'completed'
  if (s.settings.openAll) return 'available'
  if (id === 'pdb') return 'available'
  if (id === 'cookie') return s.completed.pdb ? 'available' : 'locked'
  return s.completed.cookie ? 'available' : 'locked'
}

export const lockReason = (id: GameId) => id === 'cookie' ? 'Selesaikan Misi 1 untuk membuka area ini.' : id === 'detective' ? 'Selesaikan Misi 2 untuk membuka area ini.' : ''
export const missionById = (id: GameId) => missions.find(m => m.id === id)!
