export interface Scenario {
  id: 'A' | 'B' | 'C'
  name: string
  shares: number[]
  note: string
}

export const TOTAL_TOKENS = 20

export const scenarios: Scenario[] = [
  { id: 'A', name: 'Kelompok A', shares: [10, 5, 3, 1, 1], note: 'Satu penduduk memegang separuh token.' },
  { id: 'B', name: 'Kelompok B', shares: [4, 4, 4, 4, 4], note: 'Semua penduduk memegang jumlah yang sama.' },
  { id: 'C', name: 'Kelompok C', shares: [8, 6, 3, 2, 1], note: 'Token menumpuk di dua penduduk pertama.' },
]

export interface Villager {
  id: string
  name: string
  role: string
  roleEn: string
  area: 'desa' | 'kota'
}

export const villagers: Villager[] = [
  { id: 'petani', name: 'Pak Tani', role: 'Petani', roleEn: 'farmer', area: 'desa' },
  { id: 'pedagang', name: 'Bu Dagang', role: 'Pedagang', roleEn: 'trader', area: 'desa' },
  { id: 'umkm', name: 'Mbak Usaha', role: 'Pengusaha UMKM', roleEn: 'msme', area: 'kota' },
  { id: 'pekerja', name: 'Mas Karya', role: 'Pekerja', roleEn: 'worker', area: 'kota' },
  { id: 'pelajar', name: 'Dik Pelajar', role: 'Pelajar', roleEn: 'student', area: 'kota' },
]

/** Koefisien Gini untuk daftar kepemilikan (0 = merata sempurna). */
export function gini(values: number[]): number {
  const n = values.length
  const total = values.reduce((a, b) => a + b, 0)
  if (n === 0 || total === 0) return 0
  let diff = 0
  for (const a of values) for (const b of values) diff += Math.abs(a - b)
  return diff / (2 * n * total)
}

export function inequalityLabel(g: number): string {
  if (g < 0.05) return 'Sangat merata'
  if (g < 0.25) return 'Cukup merata'
  if (g < 0.4) return 'Timpang sedang'
  return 'Timpang tinggi'
}

export const reflectionQuestions = {
  q1: { text: 'Kelompok mana yang memiliki pembagian paling merata?', answer: 'B' },
  q2: { text: 'Kelompok mana yang memiliki ketimpangan paling besar?', answer: 'A' },
  q3: {
    text: 'Apakah jumlah kekayaan yang sama selalu berarti kesejahteraan yang sama?',
    options: [
      { id: 'a', text: 'Ya, jumlah yang sama pasti membuat semua orang sama sejahteranya.' },
      { id: 'b', text: 'Tidak selalu — kebutuhan, harga, akses layanan, dan kondisi tiap orang berbeda.' },
      { id: 'c', text: 'Tidak, karena kekayaan tidak ada hubungannya dengan kesejahteraan.' },
    ],
    answer: 'b',
    explain: 'Token hanyalah satu ukuran. Kesejahteraan juga dipengaruhi kebutuhan, harga, kesehatan, pendidikan, dan akses terhadap layanan.',
  },
  q4: 'Bagaimana perasaan karakter yang menerima token paling sedikit? Tuliskan menurutmu.',
  q5: 'Apa hubungan simulasi ini dengan kesenjangan ekonomi dalam kehidupan nyata?',
}
