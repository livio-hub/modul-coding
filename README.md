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
│   └── index.html                    # Panel Admin (pantau progres pengguna & tambahkan peserta)
├── modul/
│   ├── dasar-logika/
│   │   └── index.html                # Modul 01: Algoritma & Logika Dasar (Lab Pseudocode Bahasa Indonesia)
│   └── html-css-dasar/
│       └── index.html                # Modul 02: HTML & CSS Dasar (Live Studio Desktop & HP)
├── src/firebase-client.js            # Sumber modul klien autentikasi & sinkronisasi data
├── assets/firebase-client.js         # Hasil bundle ES module siap pakai
├── server.js                         # Server Node.js/Express untuk Cloud Run
├── firestore.rules                   # Aturan keamanan Firestore
└── firebase-blueprint.json           # Skema model data aplikasi
```

## Modul yang Tersedia

1. **Modul 01 — Algoritma & Logika Dasar** (`modul/dasar-logika/`)
   - 6 bab: *Apa Itu Algoritma?*, *Variabel & Tipe Data*, *Percabangan*, *Perulangan*, *Fungsi & Dekomposisi*, dan *Proyek Mini*.
   - **Lab Pseudocode Bahasa Indonesia** dengan mode Jalankan, Animasi, Langkah Maju/Mundur, Memori Variabel, dan Jejak Logika.
2. **Modul 02 — HTML & CSS Dasar** (`modul/html-css-dasar/`)
   - 6 bab: *Struktur Dasar HTML*, *HTML Semantik & Form*, *CSS: Warna, Font & Selektor*, *CSS Box Model*, *Flexbox & CSS Grid*, dan *Responsif & Proyek Mini*.
   - **Live Studio HTML & CSS** dengan pratinjau langsung mode **Desktop** dan **HP (375px)**, tantangan praktik, dan simpan kode ke akun.

## Cara Menambah Modul Baru

1. Buat folder baru di dalam `modul/`, misalnya `modul/javascript-praktis/index.html`.
2. Tambahkan entri modul baru pada array `LEARNING_PATH` di `index.html` dan `ACTIVE_MODULES` di `admin/index.html`.
3. Commit, push ke `main`, dan deploy ulang ke Cloud Run.
