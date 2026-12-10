// Capaian kinerja Kabupaten Tangerang 2024–2025.
// Sumber: Satu Data / Open Data Kabupaten Tangerang (opendata.tangerangkab.go.id), diunduh 10 Des 2026.
// Nilai disalin apa adanya dari CSV OPD; baris "computed" dihitung dari dataset sumber (lihat catatan).
// better: "up" = makin tinggi makin baik, "down" = makin rendah makin baik.

const OD = "https://opendata.tangerangkab.go.id/dataset/";

export const CAPAIAN_UPDATED = "10 Desember 2026";

export const CAPAIAN_GROUPS = [
  {
    id: "makro",
    title: "Ekonomi Makro & Kesejahteraan",
    sector: "ekonomi",
    items: [
      { label: "Indeks Pembangunan Manusia (IPM)", unit: "indeks", better: "up", values: { 2023: 75.56, 2024: 76.19 }, opd: "Bappeda", dataset: "indeks-pembangunan-manusia-tahun-2015-2024", note: "Angka 2025 belum dirilis di portal." },
      { label: "Persentase penduduk miskin", unit: "%", better: "down", values: { 2023: 6.93, 2024: 6.55, 2025: 6.42 }, opd: "Bappeda", dataset: "persentase-penduduk-yang-hidup-di-bawah-garis-kemiskinan-nasional-menurut-jenis-kelamin-dan" },
      { label: "Tingkat Pengangguran Terbuka (TPT)", unit: "%", better: "down", values: { 2023: 6.94, 2024: 6.06 }, opd: "Bappeda", dataset: "angka-tingkat-pengangguran-terbuka-tpt-kabupaten-tangerang-tahun-2013-2024" },
      { label: "Laju pertumbuhan ekonomi", unit: "%", better: "up", values: { 2023: 5.18, 2024: 5.0 }, opd: "Bappeda", dataset: "laju-pertumbuhan-ekonomi-kabupaten-tangerang-tahun-2013-2024" },
      { label: "PDRB per kapita", unit: "juta Rp", better: "up", values: { 2024: 54.73, 2025: 58.17 }, opd: "Bappeda", dataset: "pdrb-kapita", note: "Portal mencatat 54.728,69 dan 58.174,78 (ribu Rupiah)." },
    ],
  },
  {
    id: "investasi",
    title: "Investasi & UMKM",
    sector: "ekonomi",
    items: [
      { label: "Nilai realisasi investasi (PMA + PMDN)", unit: "triliun Rp", better: "up", values: { 2024: 26.27, 2025: 37.62 }, opd: "DPMPTSP", dataset: "nilai-realisasi-investasi" },
      { label: "Realisasi investasi terhadap target", unit: "%", better: "up", values: { 2024: 110.8, 2025: 154.1 }, opd: "DPMPTSP", dataset: "realisasi-total-terhadap-target-investasi" },
      { label: "Usaha mikro tercatat", unit: "unit usaha", better: "up", values: { 2024: 61011, 2025: 78506 }, opd: "Dinas Koperasi dan Usaha Mikro", dataset: "jumlah-usaha-mikro-menurut-kecamatan", note: "Jumlah dari data per kecamatan." },
      { label: "Koperasi aktif", unit: "%", better: "up", values: { 2024: 31.2, 2025: 35.2 }, opd: "Dinas Koperasi dan Usaha Mikro", dataset: "persentase-koperasi-aktif" },
      { label: "Koperasi & usaha mikro difasilitasi dana UPDB", unit: "%", better: "up", values: { 2025: 53.24 }, opd: "Dinas Koperasi dan Usaha Mikro", dataset: "persentase-koperasi-dan-usaha-mikro-yang-terfasilitasi-dana-pemerintah-melalui-updb" },
    ],
  },
  {
    id: "infrastruktur",
    title: "Jalan & Infrastruktur",
    sector: "infrastruktur",
    items: [
      { label: "Tingkat kemantapan jalan kabupaten", unit: "%", better: "up", values: { 2024: 73.94, 2025: 76.06 }, opd: "DBMSDA", dataset: "tingkat-kemantapan-jalan-kabupatenkota", computed: true, note: "2025 dihitung dari panjang jalan kondisi baik + sedang terhadap total (portal mencatat 833,82 km jalan mantap)." },
      { label: "Panjang jalan kondisi baik", unit: "km", better: "up", values: { 2024: 684.08, 2025: 689.32 }, opd: "DBMSDA", dataset: "panjang-jalan-menurut-kondisi-jalan", computed: true, note: "Jumlah dari data per kecamatan." },
      { label: "Panjang jalan rusak berat", unit: "km", better: "down", values: { 2024: 98.89, 2025: 97.41 }, opd: "DBMSDA", dataset: "panjang-jalan-menurut-kondisi-jalan", computed: true },
    ],
  },
  {
    id: "permukiman",
    title: "Perumahan & Permukiman",
    sector: "lingkungan",
    items: [
      { label: "Rumah layak huni", unit: "%", better: "up", values: { 2024: 97.1, 2025: 97.1 }, opd: "DPPP", dataset: "persentase-rumah-layak-huni" },
      { label: "Rumah tidak layak huni (RTLH)", unit: "unit", better: "down", values: { 2024: 31977, 2025: 30770 }, opd: "DPPP", dataset: "jumlah-rumah-layak-huni-di-kabupaten-tangerang", computed: true, note: "Jumlah dari data per kecamatan." },
      { label: "Rumah tinggal bersanitasi", unit: "%", better: "up", values: { 2024: 89, 2025: 99 }, opd: "DPPP", dataset: "persentase-rumah-tinggal-bersanitasi" },
    ],
  },
  {
    id: "kesehatan",
    title: "Kesehatan",
    sector: "kesehatan",
    items: [
      { label: "Angka Kematian Ibu", unit: "per 100.000 KH", better: "down", values: { 2023: 57.38, 2024: 58.39, 2025: 36.97 }, opd: "Dinas Kesehatan", dataset: "angka-kematian-ibu-100000-kelahiran-hidup" },
      { label: "Angka Kematian Bayi", unit: "per 1.000 KH", better: "down", values: { 2023: 2.1, 2024: 3.67, 2025: 3.44 }, opd: "Dinas Kesehatan", dataset: "angka-kematian-bayi-akb-1000-kelahiran-hidup" },
      { label: "Cakupan imunisasi dasar lengkap bayi", unit: "%", better: "up", values: { 2024: 102.3, 2025: 101.9 }, opd: "Dinas Kesehatan", dataset: "cakupan-imunisasi-dasar-lengkap-pada-bayi-menurut-jenis-kelamin-kecamatan-dan-puskesmas", computed: true, note: "Dihitung dari total bayi diimunisasi lengkap terhadap sasaran di semua puskesmas." },
    ],
  },
  {
    id: "lingkungan",
    title: "Lingkungan Hidup",
    sector: "lingkungan",
    items: [
      { label: "Indeks Kualitas Lingkungan Hidup (IKLH)", unit: "indeks", better: "up", values: { 2023: 49.79, 2024: 55.87, 2025: 60.18 }, targets: { 2023: 55.7, 2024: 51.08, 2025: 61.57 }, opd: "DLHK", dataset: "data-target-dan-capaian-iklh-di-kabupaten-tangerang" },
      { label: "Indeks Kualitas Air (IKA)", unit: "indeks", better: "up", values: { 2024: 55.69, 2025: 64.16 }, targets: { 2024: 44.57, 2025: 61.86 }, opd: "DLHK", dataset: "data-target-dan-capaian-iklh-di-kabupaten-tangerang" },
    ],
  },
  {
    id: "tatakelola",
    title: "Tata Kelola Pemerintahan",
    sector: "layanan",
    items: [
      { label: "Opini BPK atas Laporan Keuangan", unit: "", better: "up", values: { 2024: "WTP", 2025: "WTP" }, opd: "BPKAD", dataset: "opini-bpk-terhadap-laporan-keuangan-kabupaten-tangerang" },
      { label: "Indeks Reformasi Birokrasi", unit: "indeks", better: "up", values: { 2023: 76.67, 2024: 84.44, 2025: 88.07 }, opd: "Setda", dataset: "indeks-reformasi-birokrasi" },
      { label: "Predikat kinerja penyelenggaraan Pemda", unit: "", better: "up", values: { 2023: "Sedang", 2024: "Baik", 2025: "Baik" }, opd: "Setda", dataset: "predikat-kinerja-penyelenggaraan-pemerintahan-daerah" },
      { label: "Indeks SPBE", unit: "poin", better: "up", values: { 2023: 3.37, 2024: 3.91 }, opd: "Diskominfo", dataset: "indeks-spbe-kabupaten-tangerang" },
    ],
  },
  {
    id: "kependudukan",
    title: "Kependudukan & Pendidikan",
    sector: "pendidikan",
    items: [
      { label: "Jumlah penduduk", unit: "jiwa", better: "neutral", values: { 2024: 3459706, 2025: 3567531 }, opd: "Disdukcapil", dataset: "jumlah-penduduk-kabupaten-tangerang-menurut-kecamatan", computed: true, note: "Jumlah dari data per kecamatan." },
      { label: "Penerima beasiswa siswa/mahasiswa kurang mampu & berprestasi", unit: "peserta didik", better: "up", values: { 2025: 8910 }, opd: "Dinas Pendidikan", dataset: "terselenggaranya-pemberian-bantuan-beasiswa-bagi-siswamahasiswa-kurang-mampu-berprestasi" },
    ],
  },
].map((g) => ({ ...g, items: g.items.map((i) => ({ ...i, url: OD + i.dataset })) }));

// Sorotan angka besar untuk bagian atas halaman (diambil dari daftar di atas).
export const CAPAIAN_HEADLINES = [
  { label: "Realisasi investasi 2025", value: "Rp37,6 T", sub: "154% dari target · naik 43% dari 2024" },
  { label: "Penduduk miskin 2025", value: "6,42%", sub: "turun dari 6,93% (2023)" },
  { label: "Indeks Reformasi Birokrasi 2025", value: "88,07", sub: "naik dari 76,67 (2023)" },
  { label: "Opini BPK", value: "WTP", sub: "2024 dan 2025" },
];

// Catatan data yang tidak ditampilkan karena tampak keliru di sumber.
export const CAPAIAN_EXCLUDED = [
  "Persentase irigasi kondisi baik (2023: 65,43% → 2024–2025: 100%) — lonjakan perlu konfirmasi DBMSDA.",
  "APK PAUD (2024: 100 → 2025: 55,41) — perubahan metode perlu konfirmasi Dinas Pendidikan.",
  "Persentase penduduk di atas garis kemiskinan 2024 tercatat 100% — tidak konsisten dengan data kemiskinan.",
];
