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
├── src/firebase-client.js            # Sumber modul klien autentikasi & sinkronisasi data
├── assets/firebase-client.js         # Hasil bundle ES module siap pakai
├── server.js                         # Server Node.js/Express untuk Cloud Run
├── firestore.rules                   # Aturan keamanan Firestore
└── firebase-blueprint.json           # Skema model data aplikasi
```

## Modul yang Tersedia (4 Modul · 24 Bab)

1. **Modul 01 — Algoritma & Logika Dasar** (`modul/dasar-logika/`)
   - 6 bab: *Apa Itu Algoritma?*, *Variabel & Tipe Data*, *Percabangan*, *Perulangan*, *Fungsi & Dekomposisi*, dan *Proyek Mini*.
   - **Lab Pseudocode Bahasa Indonesia** dengan mode Jalankan, Animasi, Langkah Maju/Mundur, Memori Variabel, dan Jejak Logika.
2. **Modul 02 — HTML & CSS Dasar** (`modul/html-css-dasar/`)
   - 6 bab: *Struktur Dasar HTML*, *HTML Semantik & Form*, *CSS: Warna, Font & Selektor*, *CSS Box Model*, *Flexbox & CSS Grid*, dan *Responsif & Proyek Mini*.
   - **Live Studio HTML & CSS** dengan pratinjau langsung mode **Desktop** dan **HP (340px)**.
3. **Modul 03 — JavaScript Praktis untuk Web** (`modul/javascript-praktis/`)
   - 6 bab: *Sintaks Dasar JS*, *Logika, Loop & Fungsi JS*, *Array & Object*, *Manipulasi DOM*, *Event Interaktif*, dan *Proyek Mini Aplikasi Web* (To-Do List & Kalkulator Patungan).
   - **Live Studio JavaScript & DOM** dengan editor `script.js`/`index.html`/`style.css`, pratinjau interaktif terisolasi, dan Output Konsol real-time.
4. **Modul 04 — Python & Otomatisasi Dasar** (`modul/python-otomasi/`)
   - 6 bab: *Sintaks Dasar Python & f-String*, *Percabangan & Perulangan Python*, *List, Dictionary & Fungsi (`def`)*, *Pengolahan Teks & Pembersihan Data*, *Otomatisasi File Teks & CSV (`open`)*, dan *Proyek Mini Otomatisasi Nyata*.
   - **Lab Python & Otomatisasi** dengan interpreter Python 3 bawaan tanpa instalasi, tab file data virtual (`.csv`/`.txt`), Inspektor Variabel, dan panel File Output siap unduh.

## Cara Menambah Modul Baru

1. Buat folder baru di dalam `modul/`, misalnya `modul/git-dan-kolaborasi/index.html`.
2. Tambahkan entri modul baru pada array `LEARNING_PATH` di `index.html` dan `ACTIVE_MODULES` di `admin/index.html`.
3. Commit, push ke `main`, dan deploy ulang ke Cloud Run.
