export type CaseId = 'edu' | 'infra' | 'capital' | 'policy'
export type ClueKind = 'akar' | 'pendukung' | 'pengecoh'

export interface Clue { id: string; text: string; kind: ClueKind; why: string }
export interface MatchPair { cause: string; impact: string }

export interface CaseData {
  id: CaseId
  no: number
  code: string
  title: string
  subtitle: string
  emoji: string
  tone: string
  story: string[]
  facts: string[]
  clues: Clue[]
  matches: MatchPair[]
  /** dampak pengecoh tambahan */
  extraImpacts: string[]
  questions: string[]
  keyPoints: string[]
}

export const cases: CaseData[] = [
  {
    id: 'edu', no: 1, code: 'CASE 1', title: 'Education & Human Resources', subtitle: 'Pendidikan dan kualitas SDM',
    emoji: '🎓', tone: '#79B85A',
    story: [
      'Rani dan Dimas lulus SMP pada tahun yang sama. Rani tinggal di kota dan bersekolah di SMA dengan laboratorium komputer, guru berkualifikasi, dan kursus bahasa asing.',
      'Dimas tinggal di desa pesisir. SMA terdekat berjarak 2 jam perjalanan, gurunya sedikit, dan tidak ada pelatihan keterampilan. Tiga tahun kemudian Rani diterima kerja di perusahaan teknologi, sedangkan Dimas bekerja serabutan dengan upah harian yang tidak tetap.',
    ],
    facts: [
      'Kualitas pendidikan dan pelatihan berbeda antar daerah dan antar keluarga.',
      'Pekerjaan dengan upah tinggi umumnya menuntut keterampilan khusus.',
      'Pekerja berketerampilan rendah lebih mudah digantikan sehingga posisi tawarnya lemah.',
    ],
    clues: [
      { id: 'e1', text: 'Kualitas sekolah dan guru yang timpang antara kota dan desa', kind: 'akar', why: 'Perbedaan kualitas pendidikan adalah akar yang membentuk perbedaan kualitas SDM.' },
      { id: 'e2', text: 'Keterbatasan akses pelatihan keterampilan bagi pemuda desa', kind: 'akar', why: 'Tanpa pelatihan, keterampilan tidak berkembang sehingga sulit bersaing di pasar kerja.' },
      { id: 'e3', text: 'Lowongan kerja berupah tinggi mensyaratkan keterampilan khusus', kind: 'pendukung', why: 'Ini memperkuat ketimpangan: yang berketerampilan tinggi memperoleh peluang lebih baik.' },
      { id: 'e4', text: 'Produktivitas pekerja berketerampilan rendah cenderung kecil sehingga upahnya rendah', kind: 'pendukung', why: 'Rendahnya kualitas SDM berpengaruh langsung pada tingkat pendapatan.' },
      { id: 'e5', text: 'Rani lebih rajin berdoa dibanding Dimas', kind: 'pengecoh', why: 'Tidak ada bukti dalam kasus dan bukan faktor ekonomi struktural.' },
      { id: 'e6', text: 'Harga sepatu sekolah naik 5% tahun lalu', kind: 'pengecoh', why: 'Tidak berhubungan langsung dengan perbedaan kualitas SDM dalam kasus ini.' },
    ],
    matches: [
      { cause: 'Kualitas sekolah yang timpang', impact: 'Kualitas SDM dan keterampilan berbeda jauh' },
      { cause: 'Minimnya pelatihan keterampilan', impact: 'Sulit masuk pekerjaan formal berupah tinggi' },
      { cause: 'Persyaratan keterampilan khusus', impact: 'Pekerja berketerampilan rendah terjebak upah rendah' },
      { cause: 'Perbedaan kesempatan kerja', impact: 'Jurang pendapatan antar kelompok semakin lebar' },
    ],
    extraImpacts: ['Harga barang pokok turun di semua daerah'],
    questions: [
      'Bagaimana kualitas pendidikan hari ini memengaruhi pendapatan seseorang 10 tahun lagi?',
      'Kebijakan apa yang dapat membantu pemuda seperti Dimas meningkatkan keterampilannya?',
    ],
    keyPoints: [
      'Kualitas pendidikan yang timpang → kualitas SDM berbeda.',
      'Keterampilan menentukan peluang kerja dan tingkat upah.',
      'Perbedaan pendapatan antar kelompok melebar dari waktu ke waktu.',
    ],
  },
  {
    id: 'infra', no: 2, code: 'CASE 2', title: 'Infrastructure & Regional Differences', subtitle: 'Infrastruktur dan perbedaan wilayah',
    emoji: '🛣️', tone: '#78C9E8',
    story: [
      'Di Kota Bahari, jalan mulus, internet cepat, rumah sakit dan sekolah lengkap. Pedagang di sana dapat menjual produknya secara online ke seluruh negeri.',
      'Di Desa Bukit, jalan tanah berlubang dan hanya bisa dilalui motor. Sinyal internet sering hilang, puskesmas jauh, dan sekolah kekurangan fasilitas. Petani kopi di desa ini harus membayar ongkos angkut mahal sehingga keuntungannya tipis.',
    ],
    facts: [
      'Pembangunan sering terkonsentrasi di wilayah yang sudah maju.',
      'Biaya transportasi yang tinggi menekan harga yang diterima produsen.',
      'Akses internet menentukan jangkauan pasar dan akses informasi.',
    ],
    clues: [
      { id: 'i1', text: 'Pembangunan infrastruktur terpusat di wilayah yang sudah maju', kind: 'akar', why: 'Ketimpangan pembangunan wilayah adalah akar perbedaan kemajuan antar daerah.' },
      { id: 'i2', text: 'Jalan dan transportasi terbatas di daerah terpencil', kind: 'akar', why: 'Biaya distribusi tinggi menurunkan keuntungan produsen daerah.' },
      { id: 'i3', text: 'Akses internet tidak merata antara kota dan desa', kind: 'pendukung', why: 'Pelaku usaha desa sulit menjangkau pasar online dan informasi harga.' },
      { id: 'i4', text: 'Fasilitas pendidikan dan kesehatan di desa kurang memadai', kind: 'pendukung', why: 'Mengurangi kualitas SDM dan produktivitas penduduk desa.' },
      { id: 'i5', text: 'Kopi dari Desa Bukit berwarna lebih gelap', kind: 'pengecoh', why: 'Karakteristik produk tidak menjelaskan ketimpangan wilayah.' },
      { id: 'i6', text: 'Kota Bahari memiliki pantai yang indah', kind: 'pengecoh', why: 'Bukan faktor utama dalam kasus; infrastrukturlah yang berperan.' },
    ],
    matches: [
      { cause: 'Pembangunan terpusat di wilayah maju', impact: 'Daerah tertinggal sulit mengejar kemajuan' },
      { cause: 'Jalan dan transportasi terbatas', impact: 'Ongkos angkut tinggi, keuntungan petani kecil' },
      { cause: 'Akses internet timpang', impact: 'Usaha desa sulit menjangkau pasar yang lebih luas' },
      { cause: 'Fasilitas pendidikan dan kesehatan kurang', impact: 'Kualitas SDM dan produktivitas desa rendah' },
    ],
    extraImpacts: ['Semua wilayah memiliki pendapatan yang sama'],
    questions: [
      'Mengapa pembangunan jalan dan internet di daerah terpencil dapat menurunkan kesenjangan?',
      'Apa kerugian bagi negara jika pembangunan hanya terpusat di satu wilayah?',
    ],
    keyPoints: [
      'Pembangunan terpusat → wilayah maju makin maju, wilayah tertinggal tertinggal.',
      'Jalan, internet, sekolah, dan layanan kesehatan memengaruhi produktivitas.',
      'Perbedaan wilayah menciptakan perbedaan pendapatan.',
    ],
  },
  {
    id: 'capital', no: 3, code: 'CASE 3', title: 'Capital & Employment Access', subtitle: 'Akses modal dan kesempatan kerja',
    emoji: '💰', tone: '#FFD45A',
    story: [
      'Bu Sari memiliki usaha keripik singkong yang laris di desanya. Ia ingin membeli mesin pengiris agar produksinya naik, tetapi bank meminta jaminan dan laporan keuangan yang belum ia miliki. Ia akhirnya meminjam dari rentenir dengan bunga tinggi.',
      'Sementara itu, perusahaan besar dengan jaminan aset mudah memperoleh kredit murah. Di sekitar desa Bu Sari, lapangan kerja sedikit sehingga banyak pemuda merantau atau menganggur.',
    ],
    facts: [
      'Pelaku UMKM sering tidak memiliki agunan dan pencatatan keuangan formal.',
      'Modal memungkinkan usaha membeli mesin, menambah produksi, dan membuka lapangan kerja.',
      'Bunga pinjaman informal umumnya jauh lebih tinggi daripada kredit bank.',
    ],
    clues: [
      { id: 'c1', text: 'UMKM kesulitan mendapat pembiayaan karena tidak punya agunan', kind: 'akar', why: 'Keterbatasan akses modal menghambat UMKM berkembang.' },
      { id: 'c2', text: 'Akses terhadap sumber daya ekonomi (modal, teknologi) berbeda antar pelaku usaha', kind: 'akar', why: 'Pelaku besar punya akses lebih luas dibanding pelaku kecil.' },
      { id: 'c3', text: 'Lapangan kerja terbatas di daerah dengan usaha kecil', kind: 'pendukung', why: 'Usaha yang tidak berkembang menciptakan sedikit pekerjaan.' },
      { id: 'c4', text: 'Pinjaman informal berbunga tinggi membebani usaha kecil', kind: 'pendukung', why: 'Beban bunga memperkecil laba dan menahan pertumbuhan usaha.' },
      { id: 'c5', text: 'Keripik singkong kurang digemari konsumen', kind: 'pengecoh', why: 'Kasus menyebut keripik itu laris, jadi masalahnya bukan permintaan.' },
      { id: 'c6', text: 'Bu Sari belum memiliki akun media sosial', kind: 'pengecoh', why: 'Bukan penyebab utama; hambatan terbesar adalah akses pembiayaan.' },
    ],
    matches: [
      { cause: 'UMKM sulit mendapat pembiayaan', impact: 'Usaha sulit naik kelas dan berproduksi lebih besar' },
      { cause: 'Akses sumber daya ekonomi tidak merata', impact: 'Pelaku besar semakin kuat, pelaku kecil tertinggal' },
      { cause: 'Lapangan kerja terbatas', impact: 'Pengangguran dan migrasi pemuda dari desa' },
      { cause: 'Bunga pinjaman informal tinggi', impact: 'Laba usaha kecil tergerus dan sulit menabung' },
    ],
    extraImpacts: ['Semua UMKM otomatis menjadi perusahaan besar'],
    questions: [
      'Bagaimana akses modal bagi UMKM dapat menciptakan lapangan kerja baru?',
      'Alternatif pembiayaan apa yang cocok bagi usaha kecil yang tidak punya agunan?',
    ],
    keyPoints: [
      'Akses modal terbatas → UMKM sulit berkembang.',
      'Lapangan kerja yang sedikit memperbesar pengangguran dan kemiskinan.',
      'Ketimpangan akses sumber daya memperlebar jarak pendapatan.',
    ],
  },
  {
    id: 'policy', no: 4, code: 'CASE 4', title: 'Policy & Market Structure', subtitle: 'Kebijakan dan struktur pasar',
    emoji: '⚖️', tone: '#F28C45',
    story: [
      'Di Pasar Raya, satu jaringan toko besar menguasai sebagian besar penjualan beras dan minyak goreng. Karena membeli dalam jumlah besar, ia mendapat harga pemasok yang jauh lebih murah dan dapat menetapkan harga jual yang menekan toko kecil.',
      'Sebuah kebijakan perizinan yang rumit membuat pedagang kecil sulit memperoleh tempat di pusat perdagangan. Kebijakan subsidi pun lebih banyak dinikmati pelaku besar yang mampu memenuhi syarat administrasinya.',
    ],
    facts: [
      'Pelaku pasar yang besar memiliki kekuatan tawar dan skala ekonomi yang lebih tinggi.',
      'Kebijakan yang tidak tepat sasaran dapat menguntungkan kelompok yang sudah kuat.',
      'Sumber daya ekonomi yang terkonsentrasi mempersempit ruang bagi pelaku kecil.',
    ],
    clues: [
      { id: 'p1', text: 'Kekuatan pelaku pasar berbeda: pelaku besar mendominasi harga dan pemasok', kind: 'akar', why: 'Perbedaan kekuatan pasar membuat pelaku kecil sulit bersaing.' },
      { id: 'p2', text: 'Kebijakan perizinan dan subsidi tidak tepat sasaran', kind: 'akar', why: 'Kebijakan pemerintah dapat memperlebar atau mempersempit kesenjangan.' },
      { id: 'p3', text: 'Konsentrasi sumber daya ekonomi pada segelintir pelaku', kind: 'pendukung', why: 'Penguasaan sumber daya oleh sedikit pihak memperkuat dominasinya.' },
      { id: 'p4', text: 'Akses pasar sulit bagi pedagang kecil (lokasi, izin, distribusi)', kind: 'pendukung', why: 'Hambatan masuk membuat pelaku kecil sulit menjangkau pembeli.' },
      { id: 'p5', text: 'Cuaca di Pasar Raya sering hujan', kind: 'pengecoh', why: 'Tidak berhubungan dengan struktur pasar dalam kasus ini.' },
      { id: 'p6', text: 'Beras berwarna putih bersih', kind: 'pengecoh', why: 'Kualitas fisik produk bukan penyebab ketimpangan akses pasar.' },
    ],
    matches: [
      { cause: 'Pelaku besar menguasai pasar', impact: 'Toko kecil tertekan harga dan kehilangan pelanggan' },
      { cause: 'Kebijakan tidak tepat sasaran', impact: 'Manfaat subsidi lebih banyak dinikmati yang sudah kuat' },
      { cause: 'Sumber daya ekonomi terkonsentrasi', impact: 'Kekayaan menumpuk pada segelintir pelaku' },
      { cause: 'Akses pasar sulit bagi pelaku kecil', impact: 'Pelaku kecil sulit naik kelas dan berpenghasilan rendah' },
    ],
    extraImpacts: ['Persaingan makin sehat tanpa perubahan kebijakan apa pun'],
    questions: [
      'Bagaimana kebijakan pemerintah dapat membantu pelaku usaha kecil bersaing secara adil?',
      'Mengapa konsentrasi sumber daya ekonomi dapat memperbesar kesenjangan?',
    ],
    keyPoints: [
      'Kebijakan yang tidak tepat dapat menguntungkan pihak yang sudah kuat.',
      'Perbedaan kekuatan pasar menekan pelaku kecil.',
      'Konsentrasi sumber daya → kesenjangan makin besar.',
    ],
  },
]

export const caseById = (id: CaseId) => cases.find(c => c.id === id)!
