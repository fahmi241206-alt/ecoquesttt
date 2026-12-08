# ECOQUEST — The Economy Adventure

Game edukasi ekonomi bergaya petualangan kartun 3D untuk **SMA Kelas XI Fase F** (Pendapatan Nasional dan Kesenjangan Ekonomi).
*Learn Economics. Play the Mission. Save the Economy!*

## Isi
| Misi | Area | Isi |
|---|---|---|
| 1 | PDB Treasure Valley | **Masuk PDB atau Tidak?** — 15 kartu transaksi, seret ke portal. Mode Easy / Normal / Challenge |
| 2 | Cookie Distribution Village | **Simulasi Bagi Kue** — 20 token × 5 penduduk, skenario A/B/C, grafik, Gini, bengkel distribusi, 5 pertanyaan refleksi |
| 3 | Economic Detective Jungle | **Jigsaw Economic Detective** — 4 kasus, susun penyebab, cocokkan dampak, diskusi, Kelompok Ahli & Kelompok Asal |

Gamifikasi: EXP, koin ECO, level, 6 badge (PDB Explorer, Distribution Master, Economic Detective, Economy Hero, Perfect Portal, Sharp Mind), halaman hasil dan progres.
Skor dihitung dari ketepatan jawaban dan penyelesaian aktivitas, **bukan kecepatan**. Mengulang misi hanya menambah EXP/koin jika melampaui skor terbaik.

## Teknologi
React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Firebase (Auth + Firestore) · Lucide · Recharts · Vite.
Semua ilustrasi (maskot ECO, penduduk, pulau, portal, kasus) adalah SVG orisinal buatan sendiri — tidak ada aset berhak cipta.

## Menjalankan
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc + vite build -> dist/
```

## Firebase (opsional)
Tanpa konfigurasi, aplikasi berjalan penuh dalam **mode tamu** (progres tersimpan di browser). Untuk login dan penyimpanan cloud:

1. Firebase Console → buat project → tambahkan **Web app** → salin config.
2. Aktifkan **Authentication → Sign-in method → Email/Password**.
3. Aktifkan **Firestore Database**, lalu tempel isi `firestore.rules` pada tab Rules.
4. `cp .env.example .env` dan isi `VITE_FIREBASE_*`.

Koleksi Firestore: `users`, `game_progress` (snapshot lengkap untuk memulihkan sesi), `game_scores`, `mission_completion`, `achievements`, `group_results`. Dokumen dinamai `{uid}_{id}` sehingga aturan keamanan membatasi setiap siswa pada datanya sendiri. Saat login pertama kali, progres tamu digabung (nilai terbaik dipertahankan) dengan data akun.

## Deploy ke GitHub + Vercel
```bash
git init && git add . && git commit -m "ECOQUEST"
git remote add origin <url-repo> && git push -u origin main
```
Di Vercel: **Import Project** → framework *Vite* (build `npm run build`, output `dist`). Tambahkan environment variables `VITE_FIREBASE_*` di Settings → Environment Variables. `vercel.json` sudah disertakan.

## Catatan penggunaan di kelas
- **Mode Bebas** di Mission Map membuka semua area (default: berurutan).
- Jigsaw: siswa memilih **Kelompok Ahli** (kerjakan kasus, salin ringkasan) lalu **Kelompok Asal** (kumpulkan ringkasan teman, tulis kesimpulan).
- Soal PDB: upah pekerja dikategorikan *masuk* (pendekatan pendapatan/nilai tambah, tidak dihitung ganda); bahan baku = barang antara; mobil bekas, saham, dan transfer *tidak masuk*. Penjelasan tampil di setiap kartu.
- Tidak ada data siswa atau skor palsu; semua data berasal dari permainan.

## Struktur
```
src/
  art/         ilustrasi SVG (Eco, Villager, Scenery, Islands, CaseArt, Items)
  components/  Layout, ui, WorldMap, ProfileModal, MissionComplete, Confetti
  data/        pdb.ts, cookie.ts, cases.ts, missions.ts
  games/       PdbGame, CookieGame, DetectiveGame
  pages/       Home, MapPage, Results, Progress
  store/       state, reducer, GameProvider (localStorage + Firebase sync)
  lib/         firebase, sound (WebAudio), route (hash router)
```
