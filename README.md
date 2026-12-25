# Modul Coding

Kumpulan modul pembelajaran coding interaktif berbasis web untuk pemula mandiri, dilengkapi login akun Google, sinkronisasi progres & riwayat belajar cloud, serta Panel Admin.

- **Akses Live (Custom Domain):** https://modul-coding-spu.cloud.run
- **Panel Admin:** https://modul-coding-spu.cloud.run/admin/
- **URL Alternatif (GitHub Pages):** https://livio-hub.github.io/modul-coding/

## Struktur Folder

```text
modul-coding/
├── index.html                        # Halaman beranda Jalur Belajar + Panel Lanjut Belajar & Riwayat
├── admin/
│   └── index.html                    # Panel Admin (pantau progres M1–M4 & tambahkan peserta)
├── modul/
│   ├── dasar-logika/
│   │   └── index.html                # Modul 01: Algoritma & Logika Dasar (Lab Pseudocode)
│   ├── html-css-dasar/
│   │   └── index.html                # Modul 02: HTML & CSS Dasar (Live Studio Desktop & HP)
│   ├── javascript-praktis/
│   │   └── index.html                # Modul 03: JavaScript Praktis (Live Studio JS & DOM + Konsol)
│   └── python-otomasi/
│       ├── index.html                # Modul 04: Python & Otomatisasi Dasar (Lab Python + File Virtual)
│       └── py-engine.js              # Interpreter Python 3 bawaan tanpa dependensi eksternal
│   └── sql-database/
│       ├── index.html                # Modul 05: Database Relasional & SQL Interaktif (SQL Lab + Skema)
│       ├── sql-engine.js             # Mesin SQL relasional bawaan (teruji paritas SQLite 3)
│       └── curriculum.js             # Kurikulum 6 bab SQL (18 preset, 18 latihan, 24 soal)
├── src/firebase-client.js            # Sumber modul klien autentikasi & sinkronisasi data
├── assets/
│   ├── firebase-client.js            # Hasil bundle ES module autentikasi & sinkronisasi
│   └── syllabus-enhancer.js          # Komponen Target Praktik, Debugging & Latihan Bertingkat 3 Level
├── server.js                         # Server Node.js/Express untuk Cloud Run
├── firestore.rules                   # Aturan keamanan Firestore
└── firebase-blueprint.json           # Skema model data aplikasi
```

## Modul yang Tersedia (5 Modul Aktif · 30 Bab · 90 Latihan Bertingkat)

Setiap bab mengikuti standar **Silabus Kuliah Praktik (RPS + Bootcamp)**: Target & Capaian Praktik, kotak **Kesalahan Umum vs Praktik Benar (*Debugging*)**, 3–4 studi kasus Lab interaktif, **Latihan Bertingkat 3 Level** (`Dasar`, `Menengah`, `Proyek Mini`) lengkap dengan petunjuk & solusi tiap level, serta **4 soal evaluasi analitis** (**120 soal total**).

1. **Modul 01 — Algoritma & Logika Dasar** (`modul/dasar-logika/`)
   - 6 bab + **Lab Pseudocode Bahasa Indonesia** (26 preset studi kasus & debugging, 18 latihan bertingkat, 24 soal evaluasi).
2. **Modul 02 — HTML & CSS Dasar** (`modul/html-css-dasar/`)
   - 6 bab + **Live Studio HTML & CSS** mode **Desktop** dan **HP (340px)** (studi kasus UI nyata, 18 latihan bertingkat, 24 soal evaluasi).
3. **Modul 03 — JavaScript Praktis untuk Web** (`modul/javascript-praktis/`)
   - 6 bab + **Live Studio JavaScript & DOM** dengan Output Konsol real-time & arsitektur `State → Render` (18 latihan bertingkat, 24 soal evaluasi).
4. **Modul 04 — Python & Otomatisasi Dasar** (`modul/python-otomasi/`)
   - 6 bab + **Lab Python 3 bawaan** (36/36 skrip teruji identik CPython 3.12, file data virtual `.csv`/`.txt`, Inspektor Variabel, dan File Output siap unduh).
5. **Modul 05 — Database Relasional & SQL Interaktif** (`modul/sql-database/`)
   - 6 bab + **SQL Lab Interaktif** dengan dataset e-commerce 4 tabel (`pelanggan`, `produk`, `pesanan`, `item_pesanan`), Inspektor Skema `PK`/`FK`, Riwayat Sesi, `JOIN`/`GROUP BY`/`HAVING`/`CASE WHEN`/CRUD (**36/36 query teruji identik SQLite 3**).

### Rencana Fase 4 (Tahap Berikutnya)
6. **Modul 06** — Git, GitHub & Alur Kerja Developer
7. **Modul 07** — API, JSON & Integrasi Layanan Web

## Cara Menambah Modul Baru

1. Buat folder baru di dalam `modul/`, misalnya `modul/sql-database/index.html`.
2. Tambahkan entri modul baru pada array `LEARNING_PATH` di `index.html` dan `ACTIVE_MODULES` di `admin/index.html`.
3. Commit, push ke `main`, dan deploy ulang ke Cloud Run.
