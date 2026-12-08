export type Portal = 'masuk' | 'tidak'
export type PdbMode = 'easy' | 'normal' | 'challenge'

export interface PdbCard {
  id: number
  text: string
  emoji: string
  answer: Portal
  /** label konsep singkat */
  concept: string
  /** penjelasan setelah menjawab */
  explain: string
  /** petunjuk (mode Easy) */
  hint: string
  /** alasan (mode Challenge) – index 0 selalu benar sebelum diacak */
  reasons: [string, string, string]
}

export const pdbCards: PdbCard[] = [
  {
    id: 1, emoji: '👟', answer: 'masuk', concept: 'Produksi barang akhir domestik',
    text: 'Perusahaan memproduksi sepatu di Indonesia.',
    explain: 'Sepatu adalah barang akhir yang diproduksi di dalam wilayah Indonesia pada periode tertentu, sehingga nilainya dihitung dalam PDB.',
    hint: 'Apakah ini barang/jasa baru yang diproduksi di dalam negeri?',
    reasons: ['Barang akhir hasil produksi di wilayah domestik', 'Karena melibatkan uang', 'Karena perusahaannya besar'],
  },
  {
    id: 2, emoji: '🥬', answer: 'masuk', concept: 'Konsumsi rumah tangga',
    text: 'Ibu membeli sayuran di pasar.',
    explain: 'Sayuran yang dibeli untuk dikonsumsi adalah barang akhir. Nilainya tercatat sebagai konsumsi rumah tangga (C) dalam PDB.',
    hint: 'Barang dibeli untuk dikonsumsi langsung — barang akhir atau bukan?',
    reasons: ['Pembelian barang akhir oleh rumah tangga (konsumsi)', 'Karena dibeli di pasar tradisional', 'Karena sayuran murah'],
  },
  {
    id: 3, emoji: '🌉', answer: 'masuk', concept: 'Belanja pemerintah / investasi publik',
    text: 'Pemerintah membangun jembatan.',
    explain: 'Pembangunan jembatan adalah produksi barang modal di dalam negeri dan tercatat sebagai belanja pemerintah/investasi (G/I) dalam PDB.',
    hint: 'Pemerintah membeli barang dan jasa untuk membangun sesuatu yang baru.',
    reasons: ['Belanja pemerintah untuk menghasilkan barang modal baru', 'Karena jembatan tidak bisa dijual', 'Karena dibiayai pajak'],
  },
  {
    id: 4, emoji: '💌', answer: 'tidak', concept: 'Transfer (bukan produksi)',
    text: 'Seorang siswa menerima uang saku dari orang tuanya.',
    explain: 'Uang saku hanyalah pemindahan uang dalam keluarga (transfer). Tidak ada barang atau jasa baru yang diproduksi, sehingga tidak masuk PDB.',
    hint: 'Apakah ada barang atau jasa baru yang tercipta?',
    reasons: ['Transfer: tidak ada produksi barang/jasa baru', 'Karena jumlahnya kecil', 'Karena terjadi di rumah'],
  },
  {
    id: 5, emoji: '🚢', answer: 'masuk', concept: 'Ekspor (produksi domestik)',
    text: 'Perusahaan Indonesia menjual produk ke luar negeri.',
    explain: 'Produk tersebut diproduksi di wilayah Indonesia, sehingga nilainya masuk PDB. Dalam perhitungan pengeluaran, ekspor menambah komponen (X − M).',
    hint: 'Yang dihitung PDB adalah tempat produksinya, bukan siapa pembelinya.',
    reasons: ['Diproduksi di dalam wilayah domestik meski dijual ke luar negeri', 'Karena pembelinya orang asing', 'Karena menghasilkan devisa'],
  },
  {
    id: 6, emoji: '🚗', answer: 'tidak', concept: 'Barang bekas (bukan produksi baru)',
    text: 'Seorang warga membeli mobil bekas dari tetangganya.',
    explain: 'Mobil bekas sudah dihitung pada saat diproduksi. Jual-beli antar warga hanya memindahkan kepemilikan. (Jika lewat dealer, hanya jasa/komisi dealer yang dihitung.)',
    hint: 'Apakah mobil ini baru diproduksi pada periode ini?',
    reasons: ['Barang bekas sudah dihitung saat diproduksi; hanya pindah kepemilikan', 'Karena harganya murah', 'Karena mobil bukan barang konsumsi'],
  },
  {
    id: 7, emoji: '🏭', answer: 'masuk', concept: 'Investasi (pembentukan modal)',
    text: 'Perusahaan membangun pabrik baru.',
    explain: 'Pembangunan pabrik adalah investasi pada barang modal baru di dalam negeri sehingga masuk komponen investasi (I) dalam PDB.',
    hint: 'Pabrik baru = barang modal yang baru dibangun.',
    reasons: ['Investasi pada barang modal baru di dalam negeri', 'Karena pabrik menyerap tenaga kerja', 'Karena pabrik menghasilkan pajak'],
  },
  {
    id: 8, emoji: '🎁', answer: 'tidak', concept: 'Transfer pemerintah',
    text: 'Seorang warga menerima bantuan sosial dari pemerintah.',
    explain: 'Bantuan sosial adalah pembayaran transfer: uang berpindah tanpa ada barang/jasa yang diproduksi sebagai imbalannya. Saat bantuan dibelanjakan, barang yang dibeli itulah yang dihitung.',
    hint: 'Pemerintah memberi uang tanpa menerima barang/jasa sebagai imbalan.',
    reasons: ['Transfer: tidak ada produksi barang/jasa sebagai imbalan', 'Karena warganya miskin', 'Karena pemerintah tidak punya anggaran'],
  },
  {
    id: 9, emoji: '🧵', answer: 'tidak', concept: 'Barang antara (tidak dihitung terpisah)',
    text: 'Perusahaan membeli bahan baku untuk produksi.',
    explain: 'Bahan baku adalah barang antara. Nilainya sudah tercakup dalam harga barang akhir, sehingga tidak dihitung lagi secara terpisah agar tidak terjadi perhitungan ganda.',
    hint: 'Bahan baku akan diolah menjadi barang lain. Kapan nilainya dihitung?',
    reasons: ['Barang antara: nilainya sudah ada di barang akhir (hindari hitung ganda)', 'Karena bahan baku tidak berharga', 'Karena dibeli oleh perusahaan'],
  },
  {
    id: 10, emoji: '💈', answer: 'masuk', concept: 'Produksi jasa',
    text: 'Seorang warga membayar jasa potong rambut.',
    explain: 'Jasa potong rambut adalah jasa akhir yang diproduksi di dalam negeri. PDB mencakup barang dan jasa.',
    hint: 'PDB menghitung barang DAN jasa akhir.',
    reasons: ['Jasa akhir yang diproduksi di dalam negeri', 'Karena tukang cukur memakai gunting', 'Karena harganya tetap'],
  },
  {
    id: 11, emoji: '🍜', answer: 'masuk', concept: 'Konsumsi rumah tangga',
    text: 'Rumah tangga membeli makanan di restoran.',
    explain: 'Makanan restoran adalah barang/jasa akhir yang dikonsumsi rumah tangga, sehingga masuk PDB sebagai konsumsi.',
    hint: 'Apakah makanan itu dikonsumsi langsung oleh pembeli?',
    reasons: ['Barang/jasa akhir yang dikonsumsi rumah tangga', 'Karena restoran membayar pajak', 'Karena makanannya mahal'],
  },
  {
    id: 12, emoji: '👷', answer: 'masuk', concept: 'Pendapatan faktor produksi (nilai tambah)',
    text: 'Perusahaan membayar upah pekerja.',
    explain: 'Dari sisi pendekatan pendapatan, upah adalah balas jasa tenaga kerja dan merupakan bagian dari nilai tambah (PDB). Ingat: nilai tambah ini hanya dihitung satu kali — tidak dijumlahkan lagi di atas nilai barang akhir.',
    hint: 'Pendekatan pendapatan: upah, sewa, bunga, dan laba adalah balas jasa faktor produksi.',
    reasons: ['Balas jasa faktor produksi — komponen nilai tambah (pendekatan pendapatan)', 'Karena upah adalah transfer', 'Karena pekerja membayar pajak'],
  },
  {
    id: 13, emoji: '📈', answer: 'tidak', concept: 'Transaksi aset keuangan',
    text: 'Seseorang membeli saham di pasar modal.',
    explain: 'Membeli saham hanya memindahkan kepemilikan aset keuangan. Tidak ada barang/jasa baru yang diproduksi, sehingga bukan bagian PDB.',
    hint: 'Saham adalah aset keuangan, bukan barang atau jasa hasil produksi.',
    reasons: ['Transaksi aset keuangan: tidak ada produksi barang/jasa baru', 'Karena saham berisiko', 'Karena terjadi di bursa'],
  },
  {
    id: 14, emoji: '🪑', answer: 'masuk', concept: 'Produksi barang akhir domestik',
    text: 'Seorang pengusaha menghasilkan furnitur baru di bengkelnya.',
    explain: 'Furnitur baru adalah barang yang diproduksi di dalam negeri pada periode ini, sehingga nilainya masuk PDB.',
    hint: 'Barang baru, dibuat di dalam negeri, pada periode ini.',
    reasons: ['Barang baru yang diproduksi di dalam negeri pada periode ini', 'Karena furnitur terbuat dari kayu', 'Karena pengusahanya sukses'],
  },
  {
    id: 15, emoji: '🎓', answer: 'tidak', concept: 'Transfer pemerintah',
    text: 'Pemerintah memberikan beasiswa pendidikan kepada seorang pelajar.',
    explain: 'Beasiswa adalah pembayaran transfer, bukan pembelian barang/jasa oleh pemerintah. Layanan pendidikan yang dihasilkan sekolah dihitung tersendiri sebagai produksi jasa.',
    hint: 'Apakah pemerintah menerima barang/jasa sebagai imbalan beasiswa?',
    reasons: ['Transfer: tidak ada barang/jasa yang dibeli pemerintah sebagai imbalan', 'Karena penerimanya pelajar', 'Karena nilainya kecil'],
  },
]

export const EASY_IDS = [1, 2, 3, 4, 8, 10, 13, 14, 6, 11]

export const pdbModes: Record<PdbMode, { label: string; desc: string; emoji: string; count: number; hints: boolean; reasons: boolean }> = {
  easy: { label: 'Easy', emoji: '🌱', desc: '10 kartu pilihan, ada petunjuk.', count: EASY_IDS.length, hints: true, reasons: false },
  normal: { label: 'Normal', emoji: '🧭', desc: '15 kartu, tanpa petunjuk.', count: 15, hints: false, reasons: false },
  challenge: { label: 'Challenge', emoji: '🔥', desc: '15 kartu + pilih alasan konsepnya.', count: 15, hints: false, reasons: true },
}
