"""Menyusun backend/data_resmi_2026.json dari berita resmi Pemkab Tangerang.

Sumber utama: https://tangerangkab.go.id/berita-by-kategori/all (diakses 10 Des 2026).
Jalankan: python backend/build_data_resmi.py
Koordinat memakai titik tengah kecamatan (perkiraan) — perbaiki lewat Panel Admin.
"""
import json
from pathlib import Path

from seed import KECAMATAN_SEEDS, slugify

ROOT = Path(__file__).parent
KEC = {slugify(n): (n, lat, lng) for n, lat, lng in KECAMATAN_SEEDS}
NEWS = "https://tangerangkab.go.id/detail-berita/"
IMG = "https://cdn.tangerangkab.go.id/web-terpadu/images/"
NOW = "2026-12-10T09:00:00+00:00"


def project(pid, name, sector, kec, status, desc, *, benefit="", budget=0, funding="", opd="",
            start="", end="", progress=0, stages=None, news="", img="", news_date="", address="",
            highlight=True, offset=(0.0, 0.0)):
    kname, lat, lng = KEC[kec]
    return {
        "id": f"resmi-{pid}",
        "name": name,
        "sector_id": sector,
        "kecamatan_id": kec,
        "kecamatan_name": kname,
        "address": address or f"Kecamatan {kname}, Kabupaten Tangerang",
        "status": status,
        "progress_pct": progress,
        "latitude": round(lat + offset[0], 5),
        "longitude": round(lng + offset[1], 5),
        "location_approximate": True,
        "description": desc,
        "benefit": benefit,
        "budget": budget,
        "funding_source": funding,
        "opd": opd,
        "year": 2026,
        "start_date": start,
        "target_end_date": end,
        "stages": stages or [],
        "before_photo_url": "",
        "after_photo_url": "",
        "cover_photo_url": IMG + img if img else "",
        "gallery": [IMG + img] if img else [],
        "source_url": NEWS + news if news else "",
        "source_label": f"Berita resmi tangerangkab.go.id, {news_date}" if news_date else "",
        "highlight": highlight,
        "verification_status": "tayang",
        "verification_note": "Dihimpun dari berita resmi Pemkab Tangerang. Mohon konfirmasi angka progres ke OPD pelaksana.",
        "last_edited_by": "data-resmi-2026",
        "last_edited_at": NOW,
        "created_at": NOW,
        "updated_at": NOW,
    }


def stages(*done_labels, todo=()):
    return [{"label": l, "done": True} for l in done_labels] + [{"label": l, "done": False} for l in todo]


PROJECTS = [
    project("underpass-bitung", "Pembangunan Underpass Bitung", "infrastruktur", "curug", "berjalan",
            "Underpass di Bitung, Kecamatan Curug, untuk mengurai kemacetan di simpul Bitung. "
            "Ditinjau Menko Infrastruktur dan Pembangunan Kewilayahan bersama Gubernur Banten dan Bupati Tangerang pada 6 November 2026.",
            benefit="Mengurai kemacetan dan melancarkan arus kendaraan di kawasan Bitung–Curug.",
            budget=87_000_000_000, progress=71,
            stages=stages("Perencanaan", "Lelang", todo=("Pelaksanaan", "Serah terima (PHO)")),
            news="bupati-tangerang-bersama-gubernur-banten-dampjngi-ahy-tinjau-underpass-bitung-progres-capai-707-persen",
            img="berita-41facf9d-adeb-4be3-afe3-2f95526ff654.jpeg", news_date="6 Nov 2026",
            address="Simpang Bitung, Kecamatan Curug"),
    project("jembatan-kalibaru", "Duplikasi Jembatan Kalibaru–Tanjung Burung", "infrastruktur", "teluknaga", "berjalan",
            "Pembangunan jembatan duplikasi di samping jembatan eksisting berusia sekitar 36 tahun yang menjadi titik kemacetan "
            "pada jam sibuk pagi dan sore. Peletakan batu pertama 25 November 2026.",
            benefit="Memangkas waktu tempuh warga yang bisa mencapai 1,5–2 jam saat jam sibuk dan meningkatkan keselamatan.",
            budget=91_000_000_000, opd="Dinas Bina Marga dan Sumber Daya Air", start="2026-11-25",
            stages=stages("Perencanaan", "Lelang", "Peletakan batu pertama", todo=("Konstruksi", "Serah terima")),
            news="bupati-tangerang-groundbreaking-pembangunan-jembatan-kalibaru-tanjung-burung",
            img="berita-2d71053f-edb4-4d15-bdf4-130427deafb0.jpeg", news_date="25 Nov 2026",
            address="Kalibaru–Tanjung Burung, Kecamatan Teluknaga"),
    project("tanggul-cimanceuri", "Tanggul Sungai Cimanceuri (Multiyears 2026–2027)", "lingkungan", "pagedangan", "berjalan",
            "Penanganan longsor tebing Sungai Cimanceuri di Desa Karang Tengah: dinding kantilever/tembok penahan tanah "
            "98 m (tinggi rata-rata 6 m) dan bronjong 168 m. Kontrak tahun jamak 2026–2027.",
            benefit="Memulihkan akses jalan warga yang sempat harus memutar hampir 700 meter dan mencegah longsor susulan.",
            opd="Dinas Bina Marga dan Sumber Daya Air", start="2026-11-17", end="2027-12-31",
            stages=stages("Perencanaan", "Lelang", "Peletakan batu pertama", todo=("Konstruksi 2026", "Konstruksi 2027", "Serah terima")),
            news="bupati-tangerang-lakukan-ground-breaking-pembangunan-tanggul-sungai-cimanceuri-pagedangan",
            img="berita-048fbe9d-8453-4ab0-be73-426013b64f45.jpeg", news_date="17 Nov 2026",
            address="Desa Karang Tengah, Kecamatan Pagedangan"),
    project("jalan-cangkudu-cisoka", "Rekonstruksi Jalan Cangkudu–Cisoka (1,38 km)", "infrastruktur", "cisoka", "berjalan",
            "Rekonstruksi 1,38 km dari sekitar 1,58 km ruas yang rusak berat (panjang ruas ±4 km). "
            "Masa kerja 150 hari kalender, 27 Juli – 23 Desember 2026.",
            benefit="Jalan penghubung Balaraja–Cisoka kembali mantap untuk mobilitas dan distribusi barang.",
            opd="Dinas Bina Marga dan Sumber Daya Air", start="2026-07-27", end="2026-12-23",
            stages=stages("Perencanaan", "Lelang", todo=("Pelaksanaan", "Serah terima")),
            news="tinjau-rekonstruksi-jalan-cangkudu-cisoka-bupati-tangerang-targetkan-138-kilometer-rampung-akhir-2026",
            img="berita-84c94692-a77a-47c3-baf3-ec3d4846542a.jpeg", news_date="24 Agu 2026",
            address="Ruas Cangkudu–Cisoka", offset=(0.01, -0.01)),
    project("jalan-cadas-sepatan-jati", "Rekonstruksi Jalan Cadas–Sepatan–Jati (2,225 km beton)", "infrastruktur", "sepatan", "berjalan",
            "Penanganan tipe beton (tebal 30 cm, mutu Fs 45 MPa) sepanjang 2,225 km pada titik rusak dari ruas 9,47 km, "
            "terbagi tiga segmen. Masa kerja 150 hari kalender mulai 27 Juli 2026.",
            benefit="Ruas penghubung Sepatan–Pakuhaji–Sukadiri lebih awet dan aman dilalui.",
            opd="Dinas Bina Marga dan Sumber Daya Air", start="2026-07-27", end="2026-12-23",
            stages=stages("Perencanaan", "Lelang", todo=("Pelaksanaan", "Serah terima")),
            news="rekonstruksi-ruas-jalan-cadas-sepatan-jati-dan-gardu-tanah-merah-dimulai",
            img="berita-21903158-7eac-4363-a1d6-f711382023c9.jpeg", news_date="29 Jul 2026",
            address="Ruas Cadas–Sepatan–Jati"),
    project("jalan-gardu-tanah-merah", "Rekonstruksi Jalan Gardu–Tanah Merah (2,63 km beton)", "infrastruktur", "sukadiri", "berjalan",
            "Penanganan tipe beton 2,63 km (lebar 7 m) dari ruas 8,41 km yang rusak berat 4,25 km. "
            "Sisa 1,62 km dialokasikan pada anggaran berikutnya, ditargetkan tuntas paling lambat 2027.",
            benefit="Akses warga Sukadiri, Pakuhaji, Mauk, dan sekitarnya lebih lancar.",
            opd="Dinas Bina Marga dan Sumber Daya Air", start="2026-07-27", end="2026-12-23",
            stages=stages("Perencanaan", "Lelang", todo=("Pelaksanaan 2026", "Lanjutan 1,62 km (2027)")),
            news="rekonstruksi-ruas-jalan-cadas-sepatan-jati-dan-gardu-tanah-merah-dimulai",
            img="berita-21903158-7eac-4363-a1d6-f711382023c9.jpeg", news_date="29 Jul 2026",
            address="Ruas Gardu–Tanah Merah"),
    project("jalan-ceplak-kronjo", "Rekonstruksi Jalan Pasar Ceplak – Tugu Kronjo (>11 km)", "infrastruktur", "kronjo", "berjalan",
            "Rekonstruksi jalan dari Pasar Ceplak hingga perbatasan Tugu Kronjo sepanjang lebih dari 11 km. "
            "Peletakan batu pertama 3 Agustus 2026, target 150 hari kalender.",
            benefit="Koridor utara–barat kabupaten tersambung jalan yang mantap.",
            opd="Dinas Bina Marga dan Sumber Daya Air", start="2026-08-03",
            stages=stages("Perencanaan", "Lelang", "Peletakan batu pertama", todo=("Pelaksanaan", "Serah terima")),
            news="groundbreaking-jalan-ceplak-kronjo-bupati-maesyal-pastikan-pembangunan-sesuai-spesifikasi",
            img="berita-9c521130-45b5-4894-b719-e463c6c94d7e.jpeg", news_date="3 Agu 2026",
            address="Pasar Ceplak – Tugu Kronjo"),
    project("smp-satya-muda", "Pembangunan 8 Ruang Kelas SMP Satya Muda Gemilang", "pendidikan", "tigaraksa", "berjalan",
            "Pembangunan delapan ruang kelas baru: empat dari CSR Bank BJB dan empat dari CSR PDAM. "
            "Peletakan batu pertama 4 Desember 2026.",
            benefit="Anak dari keluarga dengan keterbatasan ekonomi belajar di ruang kelas yang aman dan nyaman.",
            funding="CSR Bank BJB & PDAM", start="2026-12-04",
            stages=stages("Perencanaan", "Peletakan batu pertama", todo=("Konstruksi", "Serah terima")),
            news="bupati-maesyal-letakkan-batu-pertama-pembangunan-smp-satya-muda-gemilang-tambah-delapan-ruang-kelas-baru",
            img="berita-3ef200a9-4742-44d4-b555-06b3c315ca3f.jpeg", news_date="4 Des 2026", offset=(0.006, 0.004)),
    project("sdn-pagenjahan", "Pembangunan Kembali Ruang Kelas SDN Pagenjahan", "pendidikan", "kronjo", "berjalan",
            "Ruang kelas yang terbakar dibangun kembali mulai Senin setelah peninjauan Bupati pada 5 Desember 2026; "
            "sementara itu kelas III dan IV belajar bergiliran.",
            benefit="Kegiatan belajar siswa kembali normal di ruang kelas yang layak.",
            opd="Dinas Pendidikan", start="2026-12-07",
            stages=stages("Peninjauan & penanganan darurat", todo=("Pembangunan kembali", "Kelas dipakai kembali")),
            news="gerak-cepat-tangani-sekolah-terbakar-bupati-maesyal-rasyid-instruksikan-sdn-pagenjahan-dibangun-kembali-mulai-senin",
            img="berita-72cd8edd-563e-43dc-a50d-c2f5621ebe69.jpeg", news_date="5 Des 2026",
            address="Desa Pagenjahan, Kecamatan Kronjo", offset=(-0.006, 0.006)),
    project("drainase-kutabaru", "Normalisasi Drainase Jalan Kutabaru (1,3 km)", "lingkungan", "pasar-kemis", "berjalan",
            "Pengerukan lumpur dan pengangkatan sampah saluran 1,3 km di sisi Jalan Kutabaru yang belum ber-U-ditch, "
            "melibatkan sekitar 60 personel gabungan dan alat berat.",
            benefit="Mengurangi genangan dan banjir saat musim hujan.",
            opd="Dinas Bina Marga dan Sumber Daya Air", start="2026-12-02",
            stages=stages("Normalisasi", todo=("Pemasangan U-ditch",)),
            news="jelang-hari-bakti-pu-dbmsda-dan-kelurahan-kutabaru-normalisasi-saluran-drainase-sepanjang-13-kilometer",
            img="berita-9c1c12e3-45eb-4202-8739-313a6d5f90f1.jpeg", news_date="2 Des 2026",
            address="Jalan Kutabaru, Kecamatan Pasar Kemis"),
    project("kabel-bawah-tanah", "Relokasi Kabel Udara ke Bawah Tanah (15 ruas)", "infrastruktur", "tigaraksa", "berjalan",
            "Relokasi kabel fiber optik udara menjadi kabel tanam bersama Apjatel tanpa APBD, dimulai di Jalan Syekh Nawawi. "
            "Target 15 ruas dalam satu tahun, 10 ruas prioritas termasuk Legok–Karawaci.",
            benefit="Jalan lebih rapi dan aman dari kabel menjuntai.",
            funding="Mitra Apjatel (tanpa APBD)", start="2026-04-29",
            stages=stages("Ruas Syekh Nawawi dimulai", todo=("10 ruas prioritas", "15 ruas tuntas")),
            news="gandeng-apjatel-wabup-targetkan-15-ruas-jalan-bebas-kabel-udara-tanpa-gunakan-apbd",
            img="berita-57777267-8d27-449a-8ee6-26935412a6e6.jpeg", news_date="29 Apr 2026",
            address="Jalan Syekh Nawawi, Tigaraksa (awal)", offset=(-0.008, -0.006)),
    project("tps3r-tigaraksa", "Rencana TPS3R Desa Pematang & Pasir Nangka", "lingkungan", "tigaraksa", "rencana",
            "Peninjauan lahan rencana Tempat Pengolahan Sampah Reduce-Reuse-Recycle oleh Wakil Bupati, "
            "bagian dari program SELARAS (sampah, banjir, rumah layak).",
            benefit="Sampah terolah di dekat sumbernya sehingga beban TPA berkurang.",
            stages=stages("Peninjauan lahan", todo=("Penyiapan sarana", "Pembangunan", "Operasional")),
            news="tinjau-lahan-rencana-pembangunan-tps3r-di-desa-pematang-dan-pasir-nangka-kecamatan-tigaraksa-wabup-intan-dorong-pengelolaan-sampah-berbasis-teknologi",
            img="berita-27f3c54e-e7f5-4735-9e5f-763e8840c3ed.jpeg", news_date="6 Agu 2026", offset=(0.01, 0.01)),
    project("lumbung-pangan", "Lumbung Pangan Masyarakat (5 unit 2026)", "pangan", "mekar-baru", "selesai",
            "Lima unit Lumbung Pangan Masyarakat berukuran sekitar 3×4 m berkapasitas lebih dari 3 ton gabah; "
            "kunci bangunan di Desa Gandaria diserahkan 28 Agustus 2026.",
            benefit="Kelompok tani punya cadangan pangan sendiri.", progress=100,
            opd="Dinas Pertanian dan Ketahanan Pangan",
            stages=stages("Pembangunan", "Serah terima"),
            news="perkuat-cadangan-pangan-masyarakat-pemkab-tangerang-bangun-lumbung-pangan-masyarakat",
            img="berita-3cb6a1b4-c665-434c-b3a5-895e48191045.jpeg", news_date="28 Agu 2026",
            address="Desa Gandaria, Kecamatan Mekar Baru"),
    project("jembatan-garuda-patrasana", "Jembatan Garuda Desa Patrasana", "infrastruktur", "kresek", "selesai",
            "Bagian dari 22 Jembatan Garuda Merah Putih kolaborasi TNI (8) dan Polri (14) dengan Pemkab dan dunia usaha. "
            "Diresmikan 29 Juni 2026.",
            benefit="Akses warga, anak sekolah, dan distribusi hasil usaha antardesa lebih cepat.", progress=100,
            funding="Kolaborasi TNI–Polri–Pemkab–swasta",
            stages=stages("Pembangunan", "Peresmian"),
            news="peresmian-jembatan-garuda-di-desa-patrasana-perkuat-akses-dan-perekonomian-warga",
            img="berita-10a9d579-fe56-49b3-ad52-51fa5aa4d674.jpeg", news_date="30 Jun 2026",
            address="Kampung Dukuh, Desa Patrasana, Kecamatan Kresek"),
]


def program(pid, name, sector, category, desc, *, metrics=(), budget=0, opd="", news="", img="", news_date="",
            status="berjalan", kecamatan_id="", highlight=True, order=50, source_url="", source_label=""):
    return {
        "id": f"resmi-{pid}",
        "name": name,
        "sector_id": sector,
        "category": category,
        "kecamatan_id": kecamatan_id,
        "year": 2026,
        "status": status,
        "description": desc,
        "metrics": [{"label": l, "value": v, "unit": u} for l, v, u in metrics],
        "budget": budget,
        "opd": opd,
        "cover_photo_url": IMG + img if img else "",
        "gallery": [IMG + img] if img else [],
        "source_url": source_url or (NEWS + news if news else ""),
        "source_label": source_label or (f"Berita resmi tangerangkab.go.id, {news_date}" if news_date else ""),
        "highlight": highlight,
        "sort_order": order,
        "verification_status": "tayang",
        "created_at": NOW,
        "updated_at": NOW,
    }


PROGRAMS = [
    program("beasiswa-gemilang", "Beasiswa Tangerang Gemilang 2026", "pendidikan", "Beasiswa",
            "Beasiswa kuliah D3–S1 bagi putra-putri Kabupaten Tangerang dari keluarga dengan keterbatasan ekonomi, "
            "bekerja sama dengan 26 perguruan tinggi, termasuk pengiriman ke Universitas Al-Azhar Kairo.",
            metrics=[("Penerima 2026", 1075, "mahasiswa"), ("Penerima 2025", 235, "mahasiswa"),
                     ("Perguruan tinggi mitra", 26, "kampus"), ("Ke Al-Azhar Kairo 2026", 29, "mahasiswa")],
            opd="Pemkab Tangerang", order=1,
            news="perluas-akses-pendidikan-tinggi-pemkab-tangerang-dan-26-perguruan-tinggi-tandatangani-kerja-sama-beasiswa-tangerang-gemilang",
            img="berita-227cfe11-1edf-4845-ae2d-a2ce6fe45041.jpeg", news_date="31 Agu 2026"),
    program("sekolah-swasta-gratis", "Sekolah Swasta Gratis/Setara", "pendidikan", "Pendidikan gratis",
            "Pembebasan biaya pendidikan di SD dan SMP swasta yang ikut program, dengan evaluasi mutu berkala.",
            metrics=[("SD peserta", 71, "sekolah"), ("Siswa SD", 9676, "siswa"),
                     ("SMP peserta", 193, "sekolah"), ("Siswa SMP", 27886, "siswa")],
            budget=68_000_000_000, opd="Dinas Pendidikan", order=2,
            news="bupati-maesyal-tegaskan-program-sekolah-swasta-gratis-harus-diiringi-peningkatan-mutu-pendidikan",
            img="berita-3ae56050-4a3a-4ddd-9eb9-b42b4c9431f0.jpeg", news_date="28 Sep 2026"),
    program("cek-kesehatan-gratis", "Cek Kesehatan Gratis (CKG)", "kesehatan", "Layanan kesehatan",
            "Pemeriksaan kesehatan gratis keliling desa dan kecamatan; jumlah peserta tertinggi secara nasional "
            "menurut apresiasi Menteri Kesehatan.",
            metrics=[("Pemeriksaan s.d. 4 Des 2026", 2_200_000, "pemeriksaan")],
            opd="Dinas Kesehatan", order=3,
            news="pantau-langsung-pelaksanaan-ckg-di-sindang-jaya-bupati-maesyal-rasyid-capaian-kabupaten-tangerang-hampir-22-juta",
            img="berita-5a629e63-33fc-4a3f-afdb-27d93d930fda.jpeg", news_date="4 Des 2026"),
    program("perbaikan-jalan-341m", "Perbaikan Jalan Rusak 2026", "infrastruktur", "Infrastruktur",
            "Anggaran perbaikan jalan rusak se-kabupaten, dimulai April 2026 (lebih cepat dari tahun lalu yang dimulai Juli), "
            "termasuk rekonstruksi beton ruas-ruas prioritas.",
            metrics=[("Anggaran", 341, "miliar Rp")], budget=341_000_000_000,
            opd="Dinas Bina Marga dan Sumber Daya Air", order=4,
            source_url="https://www.liputan6.com/news/read/6294479/bupati-tangerang-ungkap-rp-341-miliar-digelontorkan-untuk-perbaiki-hal-ini",
            source_label="Liputan6, 9 Mar 2026"),
    program("aspontren-sanitren", "Asrama & Sanitasi Pondok Pesantren", "sosial", "Sarana pesantren",
            "Bantuan pembangunan asrama (Aspontren) dan sanitasi (Sanitren) pondok pesantren, "
            "ditargetkan tuntas untuk 1.100 penerima dalam tiga tahun.",
            metrics=[("Penerima 2026", 150, "pesantren"), ("Penerima 2025", 75, "pesantren"), ("Target 3 tahun", 1100, "penerima")],
            order=5,
            news="bupati-tangerang-tegaskan-komitmen-pemkab-tangerang-tuntaskan-program-aspontren-dan-sanitren-3-tahun-ke-depan",
            img="berita-b8db3d03-0bbf-4b07-b11c-24f653fcc740.jpeg", news_date="8 Sep 2026"),
    program("koperasi-merah-putih", "Koperasi Desa/Kelurahan Merah Putih", "ekonomi", "Koperasi",
            "Pembentukan dan operasional KDKMP di seluruh desa/kelurahan, didukung CSR dunia usaha.",
            metrics=[("KDKMP beroperasi penuh", 250, "dari 274"), ("Dukungan CSR", 27.4, "miliar Rp")],
            opd="Dinas Koperasi dan Usaha Mikro", order=6,
            news="optimalkan-ekonomi-desa-bupati-tangerang-hadiri-peresmian-serentak-koperasi-desakelurahan-merah-putih-oleh-presiden-ri",
            img="berita-3376b38b-95e4-4c9e-b803-5ec7d7b0f259.jpeg", news_date="16 Mei 2026"),
    program("updb-kredit-4persen", "Kredit UMKM Bunga 4% (UPDB)", "ekonomi", "Permodalan UMKM",
            "Dana bergulir milik daerah untuk modal usaha mikro dengan bunga 4 persen; diapresiasi Komisi VII DPR RI "
            "sebagai contoh untuk daerah lain.",
            metrics=[("Bunga pinjaman", 4, "persen")], opd="Dinas Koperasi dan Usaha Mikro", order=7,
            news="ketua-komisi-vii-dpr-ri-apresiasi-updb-kabupaten-tangerang-atas-program-kredit-umkm-bunga-4-persen-dan-layak-jadi-program-nasional",
            img="berita-1df8ba97-67e6-4b28-b939-6248404478a6.jpeg", news_date="20 Nov 2026"),
    program("warteksi", "WARTEKSI Gemilang — Sembako Bersubsidi", "ekonomi", "Pengendalian inflasi",
            "Warung Tekan Inflasi yang menjual delapan komoditas pangan di bawah harga pasar; tahap ke-4 tahun 2026 "
            "digelar 24–26 November di Kelapa Dua dan Cisauk.",
            metrics=[("Tahap pelaksanaan 2026", 4, "tahap"), ("Komoditas", 8, "jenis")],
            order=8,
            news="bupati-tangerang-buka-warteksi-gemilang-tahap-ke-4-sediakan-delapan-komoditas-pangan-dengan-harga-subsidi",
            img="berita-45819683-55df-4e09-a6eb-8a5440a21cef.jpeg", news_date="24 Nov 2026"),
    program("bantuan-yatim-janda", "Bantuan Yatim, Janda Pelaku Usaha & Lansia", "sosial", "Bantuan sosial",
            "Bantuan sosial tunai (Rp1 juta) untuk 500 penerima dan bantuan Usaha Ekonomi Produktif (Rp5 juta) untuk "
            "430 penerima, ditambah bantuan 1.200 lansia.",
            metrics=[("Penerima BST", 500, "orang"), ("Penerima UEP", 430, "orang"), ("Lansia", 1200, "orang")],
            budget=3_850_000_000, opd="Dinas Sosial", order=9,
            news="rp265-miliar-digelontorkan-pemkab-tangerang-bupati-tangerang-perkuat-bantuan-untuk-yatim-dan-janda-pelaku-usaha",
            img="berita-4cdb80a4-151b-4417-bd88-0b2e3a337fd8.jpeg", news_date="9 Sep 2026"),
    program("pelatihan-kerja", "Pelatihan Kerja Berbasis Kompetensi Gratis", "ekonomi", "Ketenagakerjaan",
            "Pelatihan gratis di BLK Jayanti dan BLK Kosambi serta pembentukan Wirausaha Baru (WUB) untuk menekan pengangguran.",
            metrics=[("Target peserta 2026", 1700, "orang"), ("Wirausaha baru", 608, "orang")],
            opd="Dinas Tenaga Kerja", order=10,
            news="pemkab-tangerang-buka-pelatihan-kerja-berbasis-kompetensi-gratis-tahun-2026-siapkan-sdm-unggul-dan-siap-kerja",
            img="berita-43b592ac-c8ec-4543-923b-3c8d303e30e7.jpeg", news_date="17 Agu 2026"),
    program("bantuan-ternak-cppd", "Bantuan Ternak & Cadangan Pangan untuk Petani", "pangan", "Ketahanan pangan",
            "Bantuan ternak dan sarana peternakan usulan Musrenbang, serta 10 ton beras CPPD untuk petani terdampak kekeringan.",
            metrics=[("Kelompok penerima ternak", 21, "kelompok"), ("Desa", 19, "desa"), ("Petani penerima beras", 1000, "orang")],
            opd="Dinas Pertanian dan Ketahanan Pangan", order=11,
            news="bupati-tangerang-salurkan-bantuan-ternak-dan-10-ton-beras-untuk-petani-terdampak-kekeringan",
            img="berita-e8560273-45e7-4cb0-8f8d-93403918a556.jpeg", news_date="3 Des 2026"),
    program("sekolah-rakyat", "Sekolah Rakyat Terintegrasi 8", "pendidikan", "Pendidikan",
            "Sekolah berasrama bagi anak dari keluarga miskin; 200 pelajar SMP dan SMA dilepas Bupati untuk tahun ajaran 2026/2027.",
            metrics=[("Siswa angkatan 2026/2027", 200, "pelajar")], order=12, kecamatan_id="curug",
            news="lepas-200-pelajar-calon-siswa-sekolah-rakyat-bupati-maesyal-tekankan-mpls-ramah-anak-dan-penguatan-karakter",
            img="berita-b4d155c5-c866-4dc0-a6b6-b268e0b9bdab.jpeg", news_date="13 Agu 2026"),
    program("mudik-gratis", "Mudik Gratis Lebaran 2026", "layanan", "Layanan publik",
            "Angkutan mudik gratis bekerja sama dengan perusahaan otobus di Kabupaten Tangerang.",
            metrics=[("Peserta", 3000, "orang"), ("Armada bus", 56, "unit"), ("Pendaftar", 10000, "orang")],
            opd="Dinas Perhubungan", order=13, status="selesai",
            news="pemkab-tangerang-berangkatkan-3000-lebih-peserta-mudik-gratis",
            img="berita-19d30c4c-1fa1-44f8-a097-8a9fe642f5c4.jpeg", news_date="18 Mar 2026"),
    program("museum-wangsakara", "Pembangunan Museum Raden Aria Wangsakara", "layanan", "Budaya",
            "Peletakan batu pertama 11 September 2026; museum sejarah dan pusat pendidikan tentang tokoh perjuangan Tangerang.",
            order=14,
            news="letakan-batu-pertama-bupati-tangerang-museum-raden-aria-wangsakara-jadi-rumah-sejarah-dan-pendidikan-generasi-muda",
            img="berita-54b84d75-6b27-4119-8ca7-08857ca46ad5.jpeg", news_date="11 Sep 2026"),
    program("revitalisasi-smkn8", "Revitalisasi & Digitalisasi SMKN 8", "pendidikan", "Sarana sekolah",
            "Bantuan revitalisasi untuk fasilitas praktik Teknik Sepeda Motor, laboratorium IPA, dan tiga toilet, "
            "plus Papan Informasi Digital.",
            metrics=[("Alokasi revitalisasi", 1.09, "miliar Rp"), ("Papan Informasi Digital", 4, "unit")],
            budget=1_090_000_000, order=15,
            news="pemerintah-pusat-tinjau-program-revitalisasi-dan-digitalisasi-pendidikan-di-smkn-8-kabupaten-tangerang",
            img="berita-1ae5f57d-dcfb-4ce9-ba4f-18250c80f3a9.jpeg", news_date="10 Nov 2026"),
]

def kabar(pid, title, body, sector, kec, date, news, img):
    return {
        "id": f"resmi-{pid}", "title": title, "body": body, "photo_url": IMG + img, "video_url": "",
        "sector_id": sector, "kecamatan_id": kec, "date": date, "source_url": NEWS + news,
        "verification_status": "tayang", "created_at": NOW, "updated_at": NOW,
    }


FIELD_UPDATES = [
    kabar("rumah-guru-pppk", "Bupati bangunkan rumah layak huni untuk guru PPPK di Pagedangan",
          "Ibu Iis, guru SDN Pondok Jengkol yang belum memiliki rumah sendiri, mendapat bantuan pembangunan rumah sederhana yang sehat dan layak.",
          "sosial", "pagedangan", "2026-12-08", "bupati-tangerang-bangunkan-rumah-untuk-guru-pppk-di-pagedangan",
          "berita-99a6292a-c3b2-4db0-90fd-0a3adc7a3afa.jpeg"),
    kabar("sdn-pagenjahan", "SDN Pagenjahan yang terbakar segera dibangun kembali",
          "Bupati meninjau langsung dan menginstruksikan pembangunan kembali ruang kelas mulai Senin; siswa kelas III dan IV belajar bergiliran sementara.",
          "pendidikan", "kronjo", "2026-12-05", "gerak-cepat-tangani-sekolah-terbakar-bupati-maesyal-rasyid-instruksikan-sdn-pagenjahan-dibangun-kembali-mulai-senin",
          "berita-72cd8edd-563e-43dc-a50d-c2f5621ebe69.jpeg"),
    kabar("drainase-kutabaru", "Normalisasi saluran 1,3 km di Jalan Kutabaru jelang musim hujan",
          "Sekitar 60 personel gabungan DBMSDA, kecamatan, kelurahan, RT/RW, dibantu alat berat, mengeruk lumpur dan mengangkat sampah saluran.",
          "lingkungan", "pasar-kemis", "2026-12-02", "jelang-hari-bakti-pu-dbmsda-dan-kelurahan-kutabaru-normalisasi-saluran-drainase-sepanjang-13-kilometer",
          "berita-9c1c12e3-45eb-4202-8739-313a6d5f90f1.jpeg"),
    kabar("jembatan-kalibaru", "Peletakan batu pertama duplikasi Jembatan Kalibaru–Tanjung Burung",
          "Jembatan baru dibangun di samping jembatan lama berusia ±36 tahun yang menjadi titik macet pada jam sibuk.",
          "infrastruktur", "teluknaga", "2026-11-25", "bupati-tangerang-groundbreaking-pembangunan-jembatan-kalibaru-tanjung-burung",
          "berita-2d71053f-edb4-4d15-bdf4-130427deafb0.jpeg"),
    kabar("underpass-bitung", "Underpass Bitung capai progres 70,7 persen",
          "Menko Infrastruktur dan Pembangunan Kewilayahan bersama Gubernur Banten dan Bupati Tangerang meninjau progres yang berjalan sesuai jadwal.",
          "infrastruktur", "curug", "2026-11-06", "bupati-tangerang-bersama-gubernur-banten-dampjngi-ahy-tinjau-underpass-bitung-progres-capai-707-persen",
          "berita-41facf9d-adeb-4be3-afe3-2f95526ff654.jpeg"),
    kabar("beasiswa-pembekalan", "Pembekalan 627 penerima Beasiswa Tangerang Gemilang",
          "Sebanyak 593 mahasiswa aktif dan 34 mahasiswa tingkat akhir mengikuti pembekalan di Masjid Agung Al-Amjad, Tigaraksa.",
          "pendidikan", "tigaraksa", "2026-11-19", "pemkab-tangerang-gelar-pembekalan-bagi-627-penerima-beasiswa-tangerang-gemilang-tahun-2026",
          "berita-9f288d37-148c-4115-b311-0d22134e5659.jpeg"),
]

if __name__ == "__main__":
    out = {"version": "2026-12-10", "projects": PROJECTS, "programs": PROGRAMS, "field_updates": FIELD_UPDATES}
    (ROOT / "data_resmi_2026.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(len(PROJECTS), "proyek,", len(PROGRAMS), "program")
