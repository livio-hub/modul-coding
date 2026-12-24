# Modul Coding

Kumpulan modul pembelajaran coding interaktif berbasis web untuk pemula yang ingin belajar secara mandiri langsung dari browser.

**Akses Online (GitHub Pages):** https://livio-hub.github.io/modul-coding/

## Struktur Folder

Struktur ini dirancang agar repository mudah berkembang setiap kali ada modul baru:

```text
modul-coding/
├── index.html                      # Halaman beranda katalog semua modul
├── modul/
│   └── dasar-logika/
│       └── index.html              # Modul 01: Algoritma & Logika Dasar (Netral Bahasa)
└── README.md
```

## Modul yang Tersedia

1. **Modul 01 — Algoritma & Logika Dasar** (`modul/dasar-logika/`)
   - 6 bab terstruktur: *Apa Itu Algoritma?*, *Variabel & Tipe Data*, *Percabangan*, *Perulangan*, *Fungsi & Dekomposisi*, dan *Proyek Mini*.
   - **Lab Pseudocode Bahasa Indonesia** yang bisa dijalankan langsung, dianimasikan, atau ditelusuri langkah demi langkah (maju & mundur).
   - Visualisasi **Memori Variabel**, **Jejak Logika**, **Padanan Python/JavaScript**, **Tantangan Mandiri**, dan **Cek Pemahaman**.

## Cara Menambah Modul Baru

1. Buat folder baru di dalam `modul/`, misalnya `modul/html-css/index.html`.
2. Tambahkan entri modul baru pada array `LEARNING_PATH` di file `index.html` bagian root.
3. Commit dan push ke branch `main` — GitHub Pages akan memperbarui situs secara otomatis.
