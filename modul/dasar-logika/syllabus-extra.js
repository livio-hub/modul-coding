/**
 * syllabus-extra.js — Pengayaan Silabus Praktis (RPS + Bootcamp) Modul 01: Algoritma & Logika Dasar
 * Menambahkan Target Praktik, Kesalahan Umum & Debugging, 2 Preset Studi Kasus/Debugging per bab,
 * Latihan Level 2 (Menengah) & Level 3 (Proyek Mini), serta 2 Soal Kuis Analitis per bab.
 */

export const SYLLABUS_EXTRA_M1 = {
  bab1: {
    duration: "25 menit",
    focus: "Alur Sekuensial & IPO",
    outcomes: [
      "Merancang urutan langkah yang jelas (tidak ambigu) untuk masalah sehari-hari maupun transaksi bisnis.",
      "Memetakan masalah nyata ke pola <strong>Input → Proses → Output</strong> sebelum menulis kode.",
      "Menemukan dan memperbaiki bug akibat urutan perintah yang terbalik saat tracing."
    ],
    pitfalls: [
      {
        title: "Menggunakan variabel sebelum dihitung/didefinisikan",
        wrong: `SIMPAN kembalian = uang - total\nSIMPAN total = 25000\nSIMPAN uang = 50000`,
        whyWrong: "Komputer membaca dari atas ke bawah. Pada baris 1, 'uang' dan 'total' belum ada di memori.",
        right: `SIMPAN total = 25000\nSIMPAN uang = 50000\nSIMPAN kembalian = uang - total`,
        whyRight: "Input didefinisikan dulu, baru diproses menjadi kembalian."
      },
      {
        title: "Lupa memperbarui nilai setelah perhitungan",
        wrong: `SIMPAN harga = 40000\nharga - 5000\nTAMPILKAN harga`,
        whyWrong: "Hasil pengurangan tidak disimpan kembali ke variabel sehingga harga tetap 40000.",
        right: `SIMPAN harga = 40000\nharga = harga - 5000\nTAMPILKAN harga`,
        whyRight: "Tanda '=' menyimpan hasil baru kembali ke kotak memori 'harga'."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Estimasi Ongkir & Waktu Kirim",
        code: `// Studi Kasus: Kalkulator Kurir Instan
SIMPAN jarakKm = 7
SIMPAN tarifPerKm = 3500
SIMPAN biayaAdmin = 4000
SIMPAN kecepatanKmPerJam = 28

SIMPAN ongkir = (jarakKm * tarifPerKm) + biayaAdmin
SIMPAN estimasiMenit = BULATKAN((jarakKm / kecepatanKmPerJam) * 60)

TAMPILKAN "=== Ringkasan Pengiriman ==="
TAMPILKAN "Jarak tempuh   : " + jarakKm + " km"
TAMPILKAN "Total ongkir   : Rp" + ongkir
TAMPILKAN "Estimasi tiba  : " + estimasiMenit + " menit"`
      },
      {
        label: "Debugging: Perbaiki Urutan Kasir yang Salah",
        code: `// BUG HUNT: Urutan hitung struk di bawah ini keliru!
// Perhatikan kenapa totalBayar tidak ikut pajak, lalu perbaiki urutannya.
SIMPAN subtotal = 80000
SIMPAN pajak = subtotal * 10 / 100
SIMPAN totalBayar = subtotal
// Seharusnya pajak ditambahkan sebelum menampilkan totalBayar!
totalBayar = subtotal + pajak

TAMPILKAN "Subtotal : Rp" + subtotal
TAMPILKAN "Pajak 10%: Rp" + pajak
TAMPILKAN "Total    : Rp" + totalBayar`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Kafe: Buat algoritma hitung struk untuk <code>2 kopi (@22000)</code> dan <code>1 roti (@18000)</code>, tambahkan biaya layanan <code>5%</code> dari subtotal, lalu tampilkan subtotal, biaya layanan, dan total akhirnya.",
        hint: "Hitung <code>subtotal = (2 * 22000) + 18000</code>, lalu <code>layanan = subtotal * 5 / 100</code>, dan <code>total = subtotal + layanan</code>.",
        solution: `// Level 2: Struk Kafe dengan Biaya Layanan 5%
SIMPAN kopi = 22000
SIMPAN roti = 18000

SIMPAN subtotal = (kopi * 2) + roti
SIMPAN layanan = subtotal * 5 / 100
SIMPAN totalAkhir = subtotal + layanan

TAMPILKAN "Subtotal      : Rp" + subtotal
TAMPILKAN "Layanan (5%)  : Rp" + layanan
TAMPILKAN "Total Bayar   : Rp" + totalAkhir`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Patungan Liburan: 4 teman patungan sewa vila <code>Rp1.200.000</code>, makan bersama <code>Rp360.000</code>, dan bensin <code>Rp140.000</code>. Hitung total biaya, biaya per orang, dan sisa uang jika tiap orang menyetor <code>Rp500.000</code>.",
        hint: "Jumlahkan ketiga pos ke <code>totalBiaya</code>, bagi 4 untuk <code>perOrang</code>, lalu hitung <code>sisaPerOrang = 500000 - perOrang</code>.",
        solution: `// Level 3: Kalkulator Patungan Liburan (4 Orang)
SIMPAN jumlahOrang = 4
SIMPAN vila = 1200000
SIMPAN makan = 360000
SIMPAN bensin = 140000
SIMPAN setoranPerOrang = 500000

SIMPAN totalBiaya = vila + makan + bensin
SIMPAN biayaPerOrang = totalBiaya / jumlahOrang
SIMPAN sisaPerOrang = setoranPerOrang - biayaPerOrang

TAMPILKAN "=== Rekap Patungan Liburan ==="
TAMPILKAN "Total biaya      : Rp" + totalBiaya
TAMPILKAN "Biaya per orang  : Rp" + biayaPerOrang
TAMPILKAN "Sisa per orang   : Rp" + sisaPerOrang`
      }
    ],
    quiz: [
      {
        q: "Trace kode berikut: SIMPAN a = 10 -> SIMPAN b = a + 5 -> a = 20 -> TAMPILKAN b. Apa yang tampil di layar?",
        options: ["25", "15", "20", "Error"],
        answer: 1,
        explain: "Saat baris b = a + 5 dijalankan, nilai a masih 10 sehingga b menyimpan 15. Mengubah a belakangan tidak mengubah isi b."
      },
      {
        q: "Manakah instruksi yang paling TIDAK ambigu untuk komputer?",
        options: [
          "Tambahkan diskon secukupnya jika pelanggan ramah",
          "Kurangi harga sebesar 15 persen dari harga awal lalu simpan ke hargaAkhir",
          "Buat harganya lebih murah sedikit",
          "Hitung total seperti biasa"
        ],
        answer: 1,
        explain: "Algoritma wajib spesifik dan terukur agar komputer menghasilkan output yang pasti setiap kali dijalankan."
      }
    ]
  },

  bab2: {
    duration: "30 menit",
    focus: "Memori Variabel, Tipe Data & Indeks Daftar",
    outcomes: [
      "Membedakan perilaku operasi pada <strong>Angka, Teks, Boolean, dan Daftar (List)</strong> di memori.",
      "Menggunakan operator <code>%</code> (sisa bagi) dan fungsi <code>BULATKAN</code>/<code>PANJANG</code> untuk perhitungan nyata.",
      "Mengakses elemen daftar menggunakan indeks mulai dari <code>0</code> tanpa terkena kesalahan <em>off-by-one</em>."
    ],
    pitfalls: [
      {
        title: "Salah mengakses elemen terakhir daftar (Off-by-One)",
        wrong: `SIMPAN kota = ["Jakarta", "Bandung", "Surabaya"]\nTAMPILKAN kota[3]`,
        whyWrong: "Panjang daftar adalah 3, tetapi indeksnya hanya 0, 1, dan 2. Indeks 3 berada di luar batas!",
        right: `SIMPAN kota = ["Jakarta", "Bandung", "Surabaya"]\nTAMPILKAN kota[PANJANG(kota) - 1]`,
        whyRight: "Elemen terakhir selalu berada di indeks PANJANG(daftar) - 1 (yaitu indeks 2)."
      },
      {
        title: "Tukar isi 2 variabel tanpa variabel sementara (temp)",
        wrong: `SIMPAN a = 10\nSIMPAN b = 20\na = b\nb = a`,
        whyWrong: "Nilai lama a (10) sudah tertimpa 20 di baris 3, sehingga keduanya berakhir bernilai 20.",
        right: `SIMPAN a = 10\nSIMPAN b = 20\nSIMPAN temp = a\na = b\nb = temp`,
        whyRight: "Variabel sementara 'temp' mengamankan nilai awal a sebelum tertimpa b."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Konversi Menit ke Jam & Sisa Menit",
        code: `// Studi Kasus: Durasi Video / Podcast dengan Modulo (%)
SIMPAN totalMenit = 145
SIMPAN sisaMenit = totalMenit % 60
SIMPAN jam = (totalMenit - sisaMenit) / 60

TAMPILKAN "Durasi mentah : " + totalMenit + " menit"
TAMPILKAN "Format rapi   : " + jam + " jam " + sisaMenit + " menit"`
      },
      {
        label: "Kasus Nyata: Antrean & Menukar Posisi (Swap)",
        code: `// Studi Kasus: Menukar isi dua variabel dengan 'temp'
SIMPAN kursiA = "Rani"
SIMPAN kursiB = "Bima"

TAMPILKAN "Sebelum tukar -> A: " + kursiA + ", B: " + kursiB

SIMPAN sementara = kursiA
kursiA = kursiB
kursiB = sementara

TAMPILKAN "Sesudah tukar -> A: " + kursiA + ", B: " + kursiB`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Kasus Jadwal Belajar: Diberikan <code>totalDetik = 3725</code>. Hitung berapa <code>jam</code>, <code>menit</code>, dan <code>detik</code> sisanya memakai operator <code>%</code>, lalu tampilkan dalam format <code>1 jam 2 menit 5 detik</code>.",
        hint: "Cari <code>detik = totalDetik % 60</code>, lalu <code>totalMenit = (totalDetik - detik) / 60</code>, kemudian ulangi cara yang sama untuk <code>menit</code> dan <code>jam</code>.",
        solution: `// Level 2: Konversi Detik ke Jam, Menit, Detik
SIMPAN totalDetik = 3725
SIMPAN detik = totalDetik % 60
SIMPAN totalMenit = (totalDetik - detik) / 60
SIMPAN menit = totalMenit % 60
SIMPAN jam = (totalMenit - menit) / 60

TAMPILKAN jam + " jam " + menit + " menit " + detik + " detik"`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Indeks Massa Tubuh (BMI) & Ringkasan Daftar: Simpan <code>beratKg = 68</code>, <code>tinggiMeter = 1.72</code>, dan daftar <code>targetMingguan = [5000, 7500, 8000]</code>. Hitung <code>bmi = BULATKAN((beratKg / (tinggiMeter * tinggiMeter)) * 10) / 10</code>, lalu tampilkan BMI, hari pertama, dan hari terakhir target langkah.",
        hint: "Akses hari pertama dengan <code>targetMingguan[0]</code> dan hari terakhir dengan <code>targetMingguan[PANJANG(targetMingguan) - 1]</code>.",
        solution: `// Level 3: Profil Kesehatan & Target Langkah
SIMPAN beratKg = 68
SIMPAN tinggiMeter = 1.72
SIMPAN targetMingguan = [5000, 7500, 8000]

SIMPAN bmi = BULATKAN((beratKg / (tinggiMeter * tinggiMeter)) * 10) / 10
SIMPAN hariPertama = targetMingguan[0]
SIMPAN hariTerakhir = targetMingguan[PANJANG(targetMingguan) - 1]

TAMPILKAN "BMI Anda          : " + bmi
TAMPILKAN "Target hari ke-1  : " + hariPertama + " langkah"
TAMPILKAN "Target hari akhir : " + hariTerakhir + " langkah"`
      }
    ],
    quiz: [
      {
        q: "Apa hasil dari operasi sisa bagi (modulo) 17 % 5?",
        options: ["3", "2", "3.4", "5"],
        answer: 1,
        explain: "17 dibagi 5 hasilnya 3 dengan sisa 2. Operator % mengembalikan sisanya, yaitu 2."
      },
      {
        q: "Jika SIMPAN nilai = [70, 85, 90, 95], ekspresi mana yang mengambil angka 90?",
        options: ["nilai[3]", "nilai[2]", "nilai[1]", "nilai[4]"],
        answer: 1,
        explain: "Indeks dimulai dari 0: indeks 0=70, indeks 1=85, indeks 2=90, indeks 3=95."
      }
    ]
  },

  bab3: {
    duration: "35 menit",
    focus: "Logika Bisnis, DAN/ATAU & Urutan Kondisi",
    outcomes: [
      "Menyusun aturan keputusan bertingkat (tarif parkir, diskon belanja, grade nilai) dengan urutan kondisi yang akurat.",
      "Menggabungkan beberapa syarat sekaligus menggunakan operator logika <code>DAN</code>, <code>ATAU</code>, dan <code>BUKAN</code>.",
      "Mendeteksi bug klasik urutan <code>JIKA / SELAIN JIKA</code> yang tumpang tindih."
    ],
    pitfalls: [
      {
        title: "Urutan rentang kondisi terbalik (terjebak cabang pertama)",
        wrong: `JIKA nilai >= 60 MAKA\n  TAMPILKAN "C"\nSELAIN JIKA nilai >= 85 MAKA\n  TAMPILKAN "A"\nSELESAI`,
        whyWrong: "Nilai 90 sudah memenuhi >= 60, sehingga langsung mencetak 'C' dan cabang >= 85 tidak pernah disentuh!",
        right: `JIKA nilai >= 85 MAKA\n  TAMPILKAN "A"\nSELAIN JIKA nilai >= 60 MAKA\n  TAMPILKAN "C"\nSELESAI`,
        whyRight: "Selalu uji batas yang paling ketat (tertinggi) lebih dulu, lalu turun bertahap."
      },
      {
        title: "Tertukar antara operator DAN dan ATAU",
        wrong: `// Ingin cek apakah usia di luar rentang 17..60\nJIKA usia < 17 DAN usia > 60 MAKA`,
        whyWrong: "Tidak ada angka yang sekaligus lebih kecil dari 17 DAN lebih besar dari 60, jadi kondisinya selalu SALAH.",
        right: `JIKA usia < 17 ATAU usia > 60 MAKA`,
        whyRight: "Untuk cek di luar rentang gunakan ATAU; untuk cek di dalam rentang (17..60) gunakan DAN."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Tarif Parkir Progresif",
        code: `// Studi Kasus: Parkir 2 jam pertama Rp5.000, tiap jam berikutnya +Rp3.000, maks Rp25.000
SIMPAN lamaJam = 6
SIMPAN tarif = 0

JIKA lamaJam <= 2 MAKA
  tarif = 5000
SELAINNYA
  tarif = 5000 + ((lamaJam - 2) * 3000)
SELESAI

JIKA tarif > 25000 MAKA
  tarif = 25000
SELESAI

TAMPILKAN "Lama parkir : " + lamaJam + " jam"
TAMPILKAN "Total tarif : Rp" + tarif`
      },
      {
        label: "Kasus Nyata: Promo Ongkir & Voucher E-Commerce",
        code: `// Studi Kasus: Aturan Gratis Ongkir & Diskon Member
SIMPAN totalBelanja = 180000
SIMPAN adalahMember = BENAR
SIMPAN punyaVoucher = SALAH
SIMPAN ongkir = 20000

JIKA totalBelanja >= 150000 DAN (adalahMember ATAU punyaVoucher) MAKA
  ongkir = 0
  TAMPILKAN "Selamat! Anda mendapat GRATIS ONGKIR."
SELAIN JIKA totalBelanja >= 100000 MAKA
  ongkir = 10000
  TAMPILKAN "Anda mendapat subsidi ongkir 50%."
SELAINNYA
  TAMPILKAN "Ongkir reguler berlaku."
SELESAI

TAMPILKAN "Total bayar: Rp" + (totalBelanja + ongkir)`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Kasus Tiket Bioskop: Buat aturan harga tiket berdasarkan <code>usia</code> dan <code>akhirPekan</code> (<code>BENAR</code>/<code>SALAH</code>). Anak (<code>usia &lt; 12</code>) atau Lansia (<code>usia &gt;= 60</code>) bayar Rp30.000; selain itu Rp45.000. Jika <code>akhirPekan == BENAR</code>, tambah Rp10.000.",
        hint: "Tentukan dulu <code>harga</code> dengan <code>JIKA usia < 12 ATAU usia >= 60 MAKA</code>, lalu tambahkan blok <code>JIKA akhirPekan MAKA harga = harga + 10000 SELESAI</code>.",
        solution: `// Level 2: Kalkulator Tiket Bioskop
SIMPAN usia = 24
SIMPAN akhirPekan = BENAR
SIMPAN harga = 45000

JIKA usia < 12 ATAU usia >= 60 MAKA
  harga = 30000
SELESAI

JIKA akhirPekan MAKA
  harga = harga + 10000
SELESAI

TAMPILKAN "Usia pengunjung : " + usia
TAMPILKAN "Harga tiket     : Rp" + harga`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Validasi Tahun Kabisat & Kelayakan KPR: Cek apakah <code>tahun = 2024</code> adalah tahun kabisat (habis dibagi 400, ATAU habis dibagi 4 DAN tidak habis dibagi 100). Tampilkan status kabisat dan jumlah hari bulan Februari (29 atau 28).",
        hint: "Gunakan <code>(tahun % 400 == 0) ATAU ((tahun % 4 == 0) DAN (tahun % 100 != 0))</code>.",
        solution: `// Level 3: Penentu Tahun Kabisat
SIMPAN tahun = 2024
SIMPAN adalahKabisat = (tahun % 400 == 0) ATAU ((tahun % 4 == 0) DAN (tahun % 100 != 0))

JIKA adalahKabisat MAKA
  TAMPILKAN tahun + " adalah TAHUN KABISAT (Februari = 29 hari)"
SELAINNYA
  TAMPILKAN tahun + " adalah tahun biasa (Februari = 28 hari)"
SELESAI`
      }
    ],
    quiz: [
      {
        q: "Jika x = 80, apa hasil blok berikut? JIKA x >= 50 MAKA TAMPILKAN 'Lulus' SELAIN JIKA x >= 75 MAKA TAMPILKAN 'Sangat Baik' SELESAI",
        options: ["Sangat Baik", "Lulus", "Lulus dan Sangat Baik", "Tidak menampilkan apa-apa"],
        answer: 1,
        explain: "Karena cabang pertama (x >= 50) langsung BENAR untuk x=80, komputer hanya menjalankan cabang pertama dan melompati SELAIN JIKA."
      },
      {
        q: "Kapan ekspresi (nilai >= 75 DAN hadir >= 80) ATAU nilai == 100 bernilai BENAR?",
        options: [
          "Hanya jika nilai 100 DAN hadir >= 80",
          "Jika nilai >= 75 dengan hadir >= 80, ATAU jika nilainya tepat 100 meski hadir < 80",
          "Jika salah satu dari nilai >= 75 atau hadir >= 80 terpenuhi",
          "Selalu SALAH"
        ],
        answer: 1,
        explain: "Operator ATAU membuat syarat kanan (nilai == 100) cukup berdiri sendiri meski syarat kiri bernilai SALAH."
      }
    ]
  },

  bab4: {
    duration: "35 menit",
    focus: "Akumulator, Pencarian Data & Loop Bersyarat",
    outcomes: [
      "Menerapkan pola <strong>akumulator</strong> (total, hitung jumlah memenuhi syarat, cari nilai maksimum/minimum) pada daftar data.",
      "Memilih perulangan yang tepat: <code>UNTUK</code> untuk jumlah/indeks pasti vs <code>SELAMA</code> untuk kondisi dinamis.",
      "Mencegah <em>infinite loop</em> dengan memastikan variabel penghenti selalu berubah di setiap putaran."
    ],
    pitfalls: [
      {
        title: "Mereset akumulator di dalam loop",
        wrong: `UNTUK i DARI 1 SAMPAI 5\n  SIMPAN total = 0\n  total = total + i\nSELESAI`,
        whyWrong: "Setiap putaran, total di-nol-kan kembali sehingga hasil akhirnya cuma 5, bukan 15.",
        right: `SIMPAN total = 0\nUNTUK i DARI 1 SAMPAI 5\n  total = total + i\nSELESAI`,
        whyRight: "Inisialisasi akumulator wajib berada SEBELUM perulangan dimulai."
      },
      {
        title: "Lupa memperbarui variabel kondisi pada SELAMA",
        wrong: `SIMPAN stok = 3\nSELAMA stok > 0\n  TAMPILKAN "Kirim barang"\nSELESAI`,
        whyWrong: "Nilai stok selalu 3 sehingga loop berjalan tanpa henti (infinite loop)!",
        right: `SIMPAN stok = 3\nSELAMA stok > 0\n  TAMPILKAN "Kirim barang, sisa: " + (stok - 1)\n  stok = stok - 1\nSELESAI`,
        whyRight: "Stok berkurang 1 di tiap putaran sehingga pasti mencapai 0 dan berhenti."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Rekap Penjualan & Hari Terbaik",
        code: `// Studi Kasus: Mencari total, rata-rata, dan omzet tertinggi dari daftar 5 hari
SIMPAN omzet = [320000, 480000, 290000, 610000, 540000]
SIMPAN total = 0
SIMPAN tertinggi = omzet[0]
SIMPAN hariTerbaik = 1

UNTUK i DARI 0 SAMPAI PANJANG(omzet) - 1
  total = total + omzet[i]
  JIKA omzet[i] > tertinggi MAKA
    tertinggi = omzet[i]
    hariTerbaik = i + 1
  SELESAI
SELESAI

TAMPILKAN "Total 5 hari   : Rp" + total
TAMPILKAN "Rata-rata/hari : Rp" + (total / PANJANG(omzet))
TAMPILKAN "Hari terbaik   : Hari ke-" + hariTerbaik + " (Rp" + tertinggi + ")"`
      },
      {
        label: "Kasus Nyata: Simulasi Pelunasan Cicilan (SELAMA)",
        code: `// Studi Kasus: Berapa bulan sampai utang Rp1.000.000 lunas jika cicil Rp275.000/bulan?
SIMPAN sisaUtang = 1000000
SIMPAN cicilan = 275000
SIMPAN bulan = 0

SELAMA sisaUtang > 0
  bulan = bulan + 1
  sisaUtang = sisaUtang - cicilan
  JIKA sisaUtang < 0 MAKA
    sisaUtang = 0
  SELESAI
  TAMPILKAN "Bulan " + bulan + " -> Sisa utang: Rp" + sisaUtang
SELESAI

TAMPILKAN "Lunas dalam " + bulan + " bulan!"`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Kasus Rekap Kelulusan: Diberikan <code>nilai = [62, 78, 91, 55, 84, 73, 88]</code>. Gunakan <code>UNTUK</code> untuk menghitung berapa siswa yang lulus (<code>&gt;= 75</code>) dan berapa yang perlu remedial (<code>&lt; 75</code>).",
        hint: "Siapkan dua penghitung: <code>SIMPAN lulus = 0</code> dan <code>SIMPAN remedial = 0</code> sebelum loop, lalu tambah salah satunya memakai <code>JIKA ... SELAINNYA</code>.",
        solution: `// Level 2: Hitung Lulus vs Remedial
SIMPAN nilai = [62, 78, 91, 55, 84, 73, 88]
SIMPAN lulus = 0
SIMPAN remedial = 0

UNTUK i DARI 0 SAMPAI PANJANG(nilai) - 1
  JIKA nilai[i] >= 75 MAKA
    lulus = lulus + 1
  SELAINNYA
    remedial = remedial + 1
  SELESAI
SELESAI

TAMPILKAN "Total siswa : " + PANJANG(nilai)
TAMPILKAN "Lulus       : " + lulus
TAMPILKAN "Remedial    : " + remedial`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Generator Deret Fibonacci & FizzBuzz: Gunakan <code>UNTUK i DARI 1 SAMPAI 15</code>. Jika <code>i</code> habis dibagi 3 DAN 5 tampilkan <code>FizzBuzz</code>, jika habis dibagi 3 tampilkan <code>Fizz</code>, jika habis dibagi 5 tampilkan <code>Buzz</code>, selain itu tampilkan <code>i</code>.",
        hint: "Uji kondisi <code>i % 3 == 0 DAN i % 5 == 0</code> PALING AWAL sebelum menguji dibagi 3 atau 5 secara terpisah!",
        solution: `// Level 3: Tantangan Klasik Interview — FizzBuzz (1..15)
UNTUK i DARI 1 SAMPAI 15
  JIKA i % 3 == 0 DAN i % 5 == 0 MAKA
    TAMPILKAN "FizzBuzz"
  SELAIN JIKA i % 3 == 0 MAKA
    TAMPILKAN "Fizz"
  SELAIN JIKA i % 5 == 0 MAKA
    TAMPILKAN "Buzz"
  SELAINNYA
    TAMPILKAN i
  SELESAI
SELESAI`
      }
    ],
    quiz: [
      {
        q: "Berapa nilai akhir variabel 'hasil' setelah loop ini? SIMPAN hasil = 0 -> UNTUK i DARI 2 SAMPAI 8 LANGKAH 2 -> hasil = hasil + i -> SELESAI",
        options: ["12", "20", "14", "28"],
        answer: 1,
        explain: "Nilai i yang diproses adalah 2, 4, 6, 8. Jumlahnya: 2 + 4 + 6 + 8 = 20."
      },
      {
        q: "Mengapa perulangan SELAMA lebih tepat dipakai untuk simulasi menabung sampai mencapai target daripada UNTUK?",
        options: [
          "Karena UNTUK tidak bisa menjumlahkan angka",
          "Karena kita belum tahu pasti berapa kali ulangan yang dibutuhkan hingga target tercapai",
          "Karena SELAMA selalu berjalan lebih cepat",
          "Karena SELAMA tidak butuh kata SELESAI"
        ],
        answer: 1,
        explain: "Gunakan SELAMA ketika kondisi berhenti bergantung pada hasil perhitungan dinamis, bukan jumlah putaran tetap."
      }
    ]
  },

  bab5: {
    duration: "35 menit",
    focus: "Fungsi Modular, Parameter & Nilai Kembalian",
    outcomes: [
      "Memecah program panjang menjadi fungsi kecil dengan tanggung jawab tunggal (prinsip <strong>DRY: Don't Repeat Yourself</strong>).",
      "Membedakan fungsi yang hanya mencetak (<code>TAMPILKAN</code>) vs fungsi yang mengembalikan hasil (<code>KEMBALIKAN</code>) agar bisa dihitung lanjut.",
      "Merangkai beberapa fungsi kecil agar saling memanggil untuk menyusun alur bisnis rapi."
    ],
    pitfalls: [
      {
        title: "Memakai TAMPILKAN padahal nilainya mau dihitung lagi",
        wrong: `FUNGSI pajak(n)\n  TAMPILKAN n * 0.1\nSELESAI\nSIMPAN total = 50000 + pajak(50000)`,
        whyWrong: "Fungsi tidak memakai KEMBALIKAN sehingga nilainya kosong dan tidak bisa dijumlahkan ke total.",
        right: `FUNGSI pajak(n)\n  KEMBALIKAN n * 0.1\nSELESAI\nSIMPAN total = 50000 + pajak(50000)`,
        whyRight: "KEMBALIKAN mengirim nilai hasil keluar dari fungsi agar bisa dipakai dalam rumus lain."
      },
      {
        title: "Kode setelah KEMBALIKAN tidak akan pernah dijalankan",
        wrong: `FUNGSI cek(x)\n  KEMBALIKAN x * 2\n  TAMPILKAN "Selesai!"\nSELESAI`,
        whyWrong: "Begitu KEMBALIKAN dieksekusi, fungsi langsung keluar sehingga baris TAMPILKAN terabaikan.",
        right: `FUNGSI cek(x)\n  TAMPILKAN "Menghitung..."\n  KEMBALIKAN x * 2\nSELESAI`,
        whyRight: "Letakkan perintah log/persiapan sebelum KEMBALIKAN."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Modularisasi Hitung Gaji Bersih",
        code: `// Studi Kasus: Memecah perhitungan gaji menjadi 2 fungsi fokus
FUNGSI hitungLembur(jamLembur, tarifJam)
  KEMBALIKAN jamLembur * tarifJam
SELESAI

FUNGSI hitungPajak(gajiKotor)
  JIKA gajiKotor > 5000000 MAKA
    KEMBALIKAN gajiKotor * 5 / 100
  SELAINNYA
    KEMBALIKAN 0
  SELESAI
SELESAI

SIMPAN gajiPokok = 4800000
SIMPAN lembur = hitungLembur(12, 45000)
SIMPAN kotor = gajiPokok + lembur
SIMPAN pajak = hitungPajak(kotor)
SIMPAN bersih = kotor - pajak

TAMPILKAN "Gaji Kotor  : Rp" + kotor
TAMPILKAN "Pajak (5%)  : Rp" + pajak
TAMPILKAN "Gaji Bersih : Rp" + bersih`
      },
      {
        label: "Kasus Nyata: Fungsi Validasi & Konversi Grade",
        code: `FUNGSI nilaiAkhir(tugas, uts, uas)
  KEMBALIKAN BULATKAN((tugas * 0.3) + (uts * 0.3) + (uas * 0.4))
SELESAI

FUNGSI predikat(skor)
  JIKA skor >= 85 MAKA
    KEMBALIKAN "A (Sangat Baik)"
  SELAIN JIKA skor >= 75 MAKA
    KEMBALIKAN "B (Baik)"
  SELAIN JIKA skor >= 65 MAKA
    KEMBALIKAN "C (Cukup)"
  SELAINNYA
    KEMBALIKAN "D (Perlu Bimbingan)"
  SELESAI
SELESAI

SIMPAN s1 = nilaiAkhir(88, 80, 92)
SIMPAN s2 = nilaiAkhir(70, 68, 72)

TAMPILKAN "Rani -> " + s1 + " | " + predikat(s1)
TAMPILKAN "Doni -> " + s2 + " | " + predikat(s2)`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Kasus E-Commerce: Buat fungsi <code>hargaSetelahDiskon(harga, persen)</code> yang mengembalikan harga setelah diskon, lalu panggil fungsi tersebut untuk 3 barang: <code>120000 (10%)</code>, <code>250000 (20%)</code>, dan <code>80000 (5%)</code> serta tampilkan total semuanya.",
        hint: "Di dalam fungsi tulis <code>KEMBALIKAN harga - (harga * persen / 100)</code>, lalu jumlahkan 3 hasil panggilan fungsinya.",
        solution: `// Level 2: Fungsi Diskon Reusable
FUNGSI hargaSetelahDiskon(harga, persen)
  KEMBALIKAN harga - (harga * persen / 100)
SELESAI

SIMPAN b1 = hargaSetelahDiskon(120000, 10)
SIMPAN b2 = hargaSetelahDiskon(250000, 20)
SIMPAN b3 = hargaSetelahDiskon(80000, 5)
SIMPAN total = b1 + b2 + b3

TAMPILKAN "Barang 1 : Rp" + b1
TAMPILKAN "Barang 2 : Rp" + b2
TAMPILKAN "Barang 3 : Rp" + b3
TAMPILKAN "Total    : Rp" + total`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Fungsi Statistik Daftar: Buat dua fungsi: <code>hitungRataRata(daftar)</code> dan <code>cariTertinggi(daftar)</code>. Uji keduanya pada <code>skorTim = [76, 89, 94, 81, 70]</code> dan tampilkan selisih antara nilai tertinggi dengan rata-ratanya.",
        hint: "Di dalam masing-masing fungsi gunakan <code>UNTUK i DARI 0 SAMPAI PANJANG(daftar) - 1</code> lalu <code>KEMBALIKAN</code> hasilnya.",
        solution: `// Level 3: Library Mini Statistik Daftar
FUNGSI hitungRataRata(daftar)
  SIMPAN total = 0
  UNTUK i DARI 0 SAMPAI PANJANG(daftar) - 1
    total = total + daftar[i]
  SELESAI
  KEMBALIKAN total / PANJANG(daftar)
SELESAI

FUNGSI cariTertinggi(daftar)
  SIMPAN maks = daftar[0]
  UNTUK i DARI 1 SAMPAI PANJANG(daftar) - 1
    JIKA daftar[i] > maks MAKA
      maks = daftar[i]
    SELESAI
  SELESAI
  KEMBALIKAN maks
SELESAI

SIMPAN skorTim = [76, 89, 94, 81, 70]
SIMPAN rata = hitungRataRata(skorTim)
SIMPAN tertinggi = cariTertinggi(skorTim)

TAMPILKAN "Rata-rata : " + rata
TAMPILKAN "Tertinggi : " + tertinggi
TAMPILKAN "Selisih   : " + (tertinggi - rata)`
      }
    ],
    quiz: [
      {
        q: "Trace kode: FUNGSI f(x) -> KEMBALIKAN x * 2 + 1 -> SELESAI. Berapa hasil f(f(3))?",
        options: ["7", "15", "13", "14"],
        answer: 1,
        explain: "f(3) menghasilkan 3*2+1 = 7. Lalu f(7) menghasilkan 7*2+1 = 15."
      },
      {
        q: "Mengapa prinsip DRY (Don't Repeat Yourself) dengan fungsi penting dalam proyek nyata?",
        options: [
          "Agar file kode menjadi lebih besar",
          "Jika aturan bisnis berubah (misal tarif pajak naik), kita cukup mengubah di satu fungsi saja",
          "Karena komputer tidak bisa menjalankan kode yang mirip dua kali",
          "Agar tidak perlu memakai variabel lagi"
        ],
        answer: 1,
        explain: "Menyatukan logika di satu fungsi mencegah bug lupa memperbarui salinan kode di tempat lain."
      },
      {
        q: "Apa yang terjadi pada baris perintah yang ditulis tepat SETELAH baris KEMBALIKAN di dalam sebuah fungsi?",
        options: [
          "Dijalankan dua kali",
          "Tidak pernah dijalankan karena fungsi langsung keluar saat menemui KEMBALIKAN",
          "Otomatis dipindahkan ke bagian atas program",
          "Menghapus nilai yang dikembalikan"
        ],
        answer: 1,
        explain: "Perintah KEMBALIKAN (return) langsung menghentikan eksekusi fungsi dan mengirim nilainya kembali ke pemanggil."
      }
    ]
  },

  bab6: {
    duration: "40 menit",
    focus: "Integrasi End-to-End & Studi Kasus Lengkap",
    outcomes: [
      "Menggabungkan <strong>daftar, perulangan, percabangan, dan fungsi</strong> untuk membangun aplikasi logika utuh.",
      "Melakukan <em>edge-case testing</em> (menguji kasus batas seperti nilai 0, batas diskon pas, atau stok habis).",
      "Siap menerjemahkan pola algoritma yang sama ke HTML/CSS, JavaScript, dan Python di modul berikutnya."
    ],
    pitfalls: [
      {
        title: "Tidak menguji kasus batas (Edge Cases)",
        wrong: `// Menganggap diskon > 100000 artinya 100000 dapat diskon\nJIKA total > 100000 MAKA`,
        whyWrong: "Saat pelanggan belanja PAS Rp100.000, kondisi > 100000 bernilai SALAH!",
        right: `JIKA total >= 100000 MAKA`,
        whyRight: "Selalu periksa apakah aturan bisnis memakai 'minimal' (>=) atau 'lebih dari' (>)."
      },
      {
        title: "Menumpuk semua logika dalam satu blok panjang tanpa fungsi",
        wrong: `// 50 baris bercampur hitung pajak, diskon, dan cetak struk`,
        whyWrong: "Sulit dilacak jika angka total salah karena semua tanggung jawab tercampur.",
        right: `// Pisahkan: hitungSubtotal(), hitungDiskon(), cetakStruk()`,
        whyRight: "Dekomposisi membuat setiap bagian mudah diuji dan dibaca oleh anggota tim lain."
      }
    ],
    presets: [
      {
        label: "Proyek 2: Simulasi Mesin ATM Mini",
        code: `// Proyek Mini: Simulasi Transaksi ATM dengan Validasi Saldo
SIMPAN saldo = 750000
SIMPAN transaksi = [-200000, 150000, -800000, -300000]

TAMPILKAN "Saldo awal: Rp" + saldo

UNTUK i DARI 0 SAMPAI PANJANG(transaksi) - 1
  SIMPAN nominal = transaksi[i]
  JIKA nominal > 0 MAKA
    saldo = saldo + nominal
    TAMPILKAN "[SETOR] +Rp" + nominal + " -> Saldo: Rp" + saldo
  SELAINNYA
    SIMPAN tarik = -nominal
    JIKA tarik <= saldo MAKA
      saldo = saldo - tarik
      TAMPILKAN "[TARIK] -Rp" + tarik + " -> Saldo: Rp" + saldo
    SELAINNYA
      TAMPILKAN "[DITOLAK] Tarik Rp" + tarik + " melebihi saldo (Rp" + saldo + ")"
    SELESAI
  SELESAI
SELESAI

TAMPILKAN "Saldo akhir: Rp" + saldo`
      },
      {
        label: "Proyek 3: Rekap Absensi & Status Kehadiran",
        code: `// Proyek Mini: Evaluasi Kehadiran Tim (1 = Hadir, 0 = Absen)
FUNGSI statusHadir(persen)
  JIKA persen >= 85 MAKA
    KEMBALIKAN "Sangat Disiplin"
  SELAIN JIKA persen >= 70 MAKA
    KEMBALIKAN "Cukup"
  SELAINNYA
    KEMBALIKAN "Peringatan"
  SELESAI
SELESAI

SIMPAN nama = ["Rani", "Bima", "Citra"]
SIMPAN hadir = [18, 14, 11]
SIMPAN totalHari = 20

UNTUK i DARI 0 SAMPAI PANJANG(nama) - 1
  SIMPAN pct = BULATKAN((hadir[i] / totalHari) * 100)
  TAMPILKAN nama[i] + " : " + pct + "% -> " + statusHadir(pct)
SELESAI`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Kasus Gudang Otomatis: Diberikan daftar <code>stokBarang = [12, 3, 0, 25, 4]</code> dan <code>namaBarang = [\"Kertas\", \"Tinta\", \"Map\", \"Pulpen\", \"Spidol\"]</code>. Tampilkan hanya barang yang perlu di-restock (<code>stok &lt; 5</code>) beserta status <code>HABIS</code> jika 0 atau <code>MENIPIS</code> jika 1–4.",
        hint: "Loop dengan indeks <code>i</code> dari 0 sampai <code>PANJANG(stokBarang) - 1</code>, cek <code>stokBarang[i] == 0</code> dan <code>stokBarang[i] < 5</code>.",
        solution: `// Level 2: Monitor Stok Gudang Kritis
SIMPAN namaBarang = ["Kertas", "Tinta", "Map", "Pulpen", "Spidol"]
SIMPAN stokBarang = [12, 3, 0, 25, 4]
SIMPAN jumlahKritis = 0

UNTUK i DARI 0 SAMPAI PANJANG(stokBarang) - 1
  JIKA stokBarang[i] == 0 MAKA
    TAMPILKAN "[HABIS]   " + namaBarang[i] + " (stok 0)"
    jumlahKritis = jumlahKritis + 1
  SELAIN JIKA stokBarang[i] < 5 MAKA
    TAMPILKAN "[MENIPIS] " + namaBarang[i] + " (sisa " + stokBarang[i] + ")"
    jumlahKritis = jumlahKritis + 1
  SELESAI
SELESAI

TAMPILKAN "Total barang perlu restock: " + jumlahKritis`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Akhir Modul 01 — Kalkulator Rapor & Peringkat Kelas: Diberikan <code>siswa = [\"Rani\", \"Bima\", \"Citra\", \"Doni\"]</code> dan <code>skor = [88, 72, 94, 65]</code>. Buat fungsi <code>predikat(n)</code>, tampilkan rapor semua siswa, hitung rata-rata kelas, dan temukan siapa peraih nilai tertinggi.",
        hint: "Simpan <code>juaraNama = siswa[0]</code> dan <code>juaraSkor = skor[0]</code> sebelum loop, lalu perbarui keduanya setiap menemukan <code>skor[i] > juaraSkor</code>.",
        solution: `// Level 3: Proyek Akhir Modul 01 — Rapor & Juara Kelas
FUNGSI predikat(n)
  JIKA n >= 85 MAKA
    KEMBALIKAN "A"
  SELAIN JIKA n >= 75 MAKA
    KEMBALIKAN "B"
  SELAIN JIKA n >= 65 MAKA
    KEMBALIKAN "C"
  SELAINNYA
    KEMBALIKAN "D"
  SELESAI
SELESAI

SIMPAN siswa = ["Rani", "Bima", "Citra", "Doni"]
SIMPAN skor = [88, 72, 94, 65]
SIMPAN total = 0
SIMPAN juaraNama = siswa[0]
SIMPAN juaraSkor = skor[0]

TAMPILKAN "=== RAPOR KELAS ==="
UNTUK i DARI 0 SAMPAI PANJANG(siswa) - 1
  total = total + skor[i]
  TAMPILKAN siswa[i] + " | Skor: " + skor[i] + " | Predikat: " + predikat(skor[i])
  JIKA skor[i] > juaraSkor MAKA
    juaraSkor = skor[i]
    juaraNama = siswa[i]
  SELESAI
SELESAI

TAMPILKAN "---------------------------"
TAMPILKAN "Rata-rata kelas : " + (total / PANJANG(skor))
TAMPILKAN "Peringkat #1    : " + juaraNama + " (" + juaraSkor + ")"`
      }
    ],
    quiz: [
      {
        q: "Apa yang dimaksud dengan 'edge case' saat menguji algoritma?",
        options: [
          "Menghias tampilan kode agar berwarna-warni",
          "Menguji nilai batas atau kondisi tak biasa (seperti 0, angka negatif, atau daftar kosong) untuk memastikan program tidak error",
          "Mengganti nama variabel menjadi lebih pendek",
          "Menjalankan kode hanya sekali pada kasus paling mudah"
        ],
        answer: 1,
        explain: "Pengujian kasus batas (edge case) adalah kebiasaan utama programmer profesional untuk menangkap bug sebelum dipakai pengguna."
      },
      {
        q: "Apa pola utama yang selalu muncul di Modul 01, JavaScript, maupun Python?",
        options: [
          "Tanda titik koma wajib di semua bahasa",
          "Konsep variabel, percabangan, perulangan, daftar, dan fungsi sama—hanya cara penulisan (sintaks) yang berbeda",
          "Setiap bahasa punya logika matematika yang berbeda",
          "Fungsi hanya ada di pseudocode"
        ],
        answer: 1,
        explain: "Setelah menguasai pola berpikir algoritmik di Modul 01, berpindah ke JavaScript atau Python jauh lebih cepat!"
      },
      {
        q: "Saat saldo ATM Rp500.000 dan pengguna menarik Rp500.000, operator perbandingan mana yang paling tepat untuk mengizinkan penarikan?",
        options: ["tarik < saldo", "tarik <= saldo", "tarik > saldo", "tarik != saldo"],
        answer: 1,
        explain: "Dengan tarik <= saldo, penarikan tepat sejumlah sisa saldo (Rp500.000) tetap diizinkan dan saldo akhir menjadi 0."
      }
    ]
  }
};
